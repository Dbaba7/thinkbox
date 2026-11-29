'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Camera, ImagePlus, Mic, MicOff, Volume2, Square, X, ShieldCheck, Lock, Check, RefreshCw, Layers, ChevronDown,
  ArrowRight, CircleAlert, type LucideIcon,
} from 'lucide-react';
import { compressImage } from '../../impact/images';
import { getPhoto, newId, savePhoto, deletePhoto } from '../../impact/store';
import { checkTeacherPin } from '../../impact/aiClient';
import type { SortingActivity, StoredPhoto } from '../../impact/types';

/** Full-screen layers render at the page root: an animated (transformed) parent would otherwise trap position: fixed. */
const ToBody: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  typeof document === 'undefined' ? null : createPortal(<div className="tb-il-portal">{children}</div>, document.body);

// ─── Layout helpers ──────────────────────────────────────────────────────────

/** Sticky bar at the bottom of every stage: what is missing, and the one next action. */
export const ActionBar: React.FC<{
  label: string;
  onClick: () => void;
  disabled?: boolean;
  hint?: string;
  secondary?: React.ReactNode;
}> = ({ label, onClick, disabled, hint, secondary }) => (
  <div className="tb-il-actionbar">
    <div className="tb-il-actionbar__inner">
      {hint && <p className={`tb-il-actionbar__hint ${disabled ? 'is-todo' : ''}`}>{disabled ? <CircleAlert size={15} /> : <Check size={15} />}{hint}</p>}
      <div className="tb-il-actionbar__buttons">
        {secondary}
        <button type="button" className="tb-il-btn tb-il-btn--primary tb-il-btn--big" disabled={disabled} onClick={onClick}>
          {label} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </div>
);

export const StageHead: React.FC<{ title: string; instruction: string; aside?: React.ReactNode }> = ({ title, instruction, aside }) => (
  <header className="tb-il-stagehead">
    <div>
      <h2>{title}</h2>
      <p>{instruction}</p>
    </div>
    {aside}
  </header>
);

export const Block: React.FC<{ title?: string; icon?: LucideIcon; tone?: 'plain' | 'warn' | 'ai' | 'good'; children: React.ReactNode; className?: string }> = ({
  title, icon: Icon, tone = 'plain', children, className = '',
}) => (
  <section className={`tb-il-block tb-il-block--${tone} ${className}`}>
    {title && <h3 className="tb-il-block__title">{Icon && <Icon size={17} />}{title}</h3>}
    {children}
  </section>
);

export const More: React.FC<{ title: string; icon?: LucideIcon; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, icon: Icon, children, defaultOpen }) => (
  <details className="tb-il-more" open={defaultOpen}>
    <summary>{Icon && <Icon size={17} />}<span>{title}</span><ChevronDown size={18} className="tb-il-more__chev" /></summary>
    <div className="tb-il-more__body">{children}</div>
  </details>
);

export const SubSteps: React.FC<{ steps: { id: string; label: string; done?: boolean }[]; current: string; onSelect?: (id: string) => void }> = ({ steps, current, onSelect }) => (
  <div className="tb-il-substeps" role="tablist">
    {steps.map((s, i) => (
      <button
        key={s.id}
        type="button"
        role="tab"
        aria-selected={s.id === current}
        className={`tb-il-substep ${s.id === current ? 'is-on' : ''} ${s.done ? 'is-done' : ''}`}
        onClick={() => onSelect?.(s.id)}
        disabled={!onSelect}
      >
        <span>{s.done ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
        {s.label}
      </button>
    ))}
  </div>
);

// ─── Photos ──────────────────────────────────────────────────────────────────

export function usePhotoUrl(id: string | undefined) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!id) return;
    let active = true;
    let objectUrl: string | null = null;
    getPhoto(id)
      .then((photo) => {
        if (!active || !photo) return;
        objectUrl = URL.createObjectURL(photo.blob);
        setUrl(objectUrl);
      })
      .catch(() => undefined);
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id]);
  return id ? url : null;
}

export const PhotoThumb: React.FC<{ id: string; alt: string; onRemove?: () => void; large?: boolean }> = ({ id, alt, onRemove, large }) => {
  const url = usePhotoUrl(id);
  return (
    <figure className={`tb-il-photo ${large ? 'tb-il-photo--large' : ''}`}>
      {/* Local blob: URL from IndexedDB, so next/image does not apply. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {url ? <img src={url} alt={alt} /> : <div className="tb-il-photo__placeholder" aria-hidden="true" />}
      {onRemove && (
        <button type="button" className="tb-il-photo__remove" onClick={onRemove} aria-label={`Remove ${alt}`}>
          <X size={15} />
        </button>
      )}
    </figure>
  );
};

const canUseLiveCamera = () =>
  typeof window !== 'undefined' && window.isSecureContext && Boolean(navigator.mediaDevices?.getUserMedia);

/** Full-screen in-app camera. Optional faint "before" photo helps line up the "after" shot. */
export const CameraCapture: React.FC<{
  title: string;
  guidePhotoId?: string;
  onCapture: (blob: Blob, width: number, height: number) => void;
  onFallback: () => void;
  onClose: () => void;
}> = ({ title, guidePhotoId, onCapture, onFallback, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facing, setFacing] = useState<'environment' | 'user'>('environment');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shot, setShot] = useState<{ blob: Blob; url: string; width: number; height: number } | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const guideUrl = usePhotoUrl(guidePhotoId);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    let cancelled = false;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false })
      .then((stream) => {
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        stop();
        streamRef.current = stream;
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          video.play().then(() => !cancelled && setReady(true)).catch(() => undefined);
        }
      })
      .catch((e: DOMException) => {
        if (cancelled) return;
        setError(
          e?.name === 'NotAllowedError'
            ? 'Camera access was blocked. Allow the camera in your browser settings, or use your phone’s camera app.'
            : 'The camera could not start on this device. You can use your phone’s camera app instead.'
        );
      });
    return () => { cancelled = true; };
  }, [facing, stop]);

  useEffect(() => () => stop(), [stop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const capture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const scale = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
    const width = Math.round(video.videoWidth * scale);
    const height = Math.round(video.videoHeight * scale);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (facing === 'user') { ctx.translate(width, 0); ctx.scale(-1, 1); }
    ctx.drawImage(video, 0, 0, width, height);
    canvas.toBlob((blob) => {
      if (blob) setShot({ blob, url: URL.createObjectURL(blob), width, height });
    }, 'image/jpeg', 0.72);
  };

  const retake = () => {
    if (shot) URL.revokeObjectURL(shot.url);
    setShot(null);
  };

  const switchCamera = () => {
    setReady(false);
    setFacing((f) => (f === 'environment' ? 'user' : 'environment'));
  };

  return (
    <ToBody>
    <div className="tb-il-camera" role="dialog" aria-modal="true" aria-label={title}>
      <div className="tb-il-camera__top">
        <button type="button" className="tb-il-camera__icon" onClick={onClose} aria-label="Close camera"><X size={22} /></button>
        <strong>{title}</strong>
        {guideUrl && !shot ? (
          <button type="button" className={`tb-il-camera__icon ${showGuide ? 'is-on' : ''}`} onClick={() => setShowGuide((v) => !v)} aria-pressed={showGuide} aria-label="Show before photo to line up">
            <Layers size={20} />
          </button>
        ) : <span className="tb-il-camera__icon is-blank" aria-hidden="true" />}
      </div>

      <div className="tb-il-camera__view">
        {shot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shot.url} alt="Your photo" className="tb-il-camera__media tb-il-camera__shot" />
        )}
        <video ref={videoRef} className={`tb-il-camera__media ${facing === 'user' ? 'is-mirrored' : ''}`} playsInline muted hidden={Boolean(shot)} />
        {!shot && guideUrl && showGuide && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={guideUrl} alt="" aria-hidden="true" className="tb-il-camera__guide" />
        )}
        {!shot && <div className="tb-il-camera__grid" aria-hidden="true" />}
        {!shot && !ready && !error && <p className="tb-il-camera__status">Starting camera…</p>}
        {error && (
          <div className="tb-il-camera__error">
            <p>{error}</p>
            <button type="button" className="tb-il-btn tb-il-btn--light" onClick={onFallback}><Camera size={18} /> Use camera app</button>
          </div>
        )}
      </div>

      <p className="tb-il-camera__tip">
        {shot ? 'Is the problem clear, with no faces in the picture?' : guideUrl && showGuide ? 'Line up with your before photo, then take the picture.' : 'Point at the place or the problem, not at people.'}
      </p>

      <div className="tb-il-camera__controls">
        {shot ? (
          <>
            <button type="button" className="tb-il-btn tb-il-btn--light" onClick={retake}><RefreshCw size={18} /> Retake</button>
            <button type="button" className="tb-il-btn tb-il-btn--primary" onClick={() => { stop(); onCapture(shot.blob, shot.width, shot.height); }}>
              <Check size={18} /> Use photo
            </button>
          </>
        ) : (
          <>
            <span className="tb-il-camera__icon is-blank" aria-hidden="true" />
            <button type="button" className="tb-il-camera__shutter" onClick={capture} disabled={!ready} aria-label="Take picture" />
            <button type="button" className="tb-il-camera__icon" onClick={switchCamera} aria-label="Switch camera"><RefreshCw size={20} /></button>
          </>
        )}
      </div>
    </div>
    </ToBody>
  );
};

interface PhotoPickerProps {
  projectId: string;
  kind: StoredPhoto['kind'];
  photoIds: string[];
  max?: number;
  onChange: (ids: string[]) => void;
  label: string;
  cameraTitle: string;
  guidePhotoId?: string;
}

export const PhotoPicker: React.FC<PhotoPickerProps> = ({ projectId, kind, photoIds, max = 3, onChange, label, cameraTitle, guidePhotoId }) => {
  const cameraRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);

  const store = async (blob: Blob, width: number, height: number) => {
    const id = newId();
    await savePhoto({ id, projectId, kind, blob, width, height, createdAt: Date.now() });
    return id;
  };

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setError(null);
    const added: string[] = [];
    try {
      for (const file of Array.from(files).slice(0, max - photoIds.length)) {
        const { blob, width, height } = await compressImage(file);
        added.push(await store(blob, width, height));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not add that photo.');
    } finally {
      if (added.length) onChange([...photoIds, ...added]);
      setBusy(false);
      if (cameraRef.current) cameraRef.current.value = '';
      if (uploadRef.current) uploadRef.current.value = '';
    }
  };

  // Live camera needs a secure page (https or localhost). On a plain-http school
  // network the phone's own camera app opens instead.
  const openCamera = () => (canUseLiveCamera() ? setCameraOpen(true) : cameraRef.current?.click());

  const remove = (id: string) => {
    deletePhoto(id).catch(() => undefined);
    onChange(photoIds.filter((p) => p !== id));
  };

  const full = photoIds.length >= max;

  return (
    <div className="tb-il-photos">
      {photoIds.length === 0 ? (
        <div className="tb-il-dropzone">
          <button type="button" className="tb-il-dropzone__main" onClick={openCamera} disabled={busy}>
            <span className="tb-il-dropzone__icon"><Camera size={24} /></span>
            <strong>Take a photo</strong>
            <small>Photograph the place, not people</small>
          </button>
          <button type="button" className="tb-il-link" onClick={() => uploadRef.current?.click()} disabled={busy}>
            <ImagePlus size={17} /> Choose from gallery
          </button>
        </div>
      ) : (
        <div className="tb-il-photo-row">
          {photoIds.map((id, i) => <PhotoThumb key={id} id={id} alt={`${label} ${i + 1}`} onRemove={() => remove(id)} />)}
          {!full && (
            <div className="tb-il-photo-add">
              <button type="button" onClick={openCamera} disabled={busy} aria-label="Take another photo"><Camera size={19} /><span>Camera</span></button>
              <button type="button" onClick={() => uploadRef.current?.click()} disabled={busy} aria-label="Add from gallery"><ImagePlus size={19} /><span>Gallery</span></button>
            </div>
          )}
        </div>
      )}
      {busy && <p className="tb-il-hint" role="status">Saving photo…</p>}
      {error && <p className="tb-il-error" role="alert">{error}</p>}
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => addFiles(e.target.files)} />
      <input ref={uploadRef} type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
      {cameraOpen && (
        <CameraCapture
          title={cameraTitle}
          guidePhotoId={guidePhotoId}
          onClose={() => setCameraOpen(false)}
          onFallback={() => { setCameraOpen(false); cameraRef.current?.click(); }}
          onCapture={async (blob, width, height) => {
            setCameraOpen(false);
            setBusy(true);
            try {
              const id = await store(blob, width, height);
              onChange([...photoIds, id]);
            } catch {
              setError('Could not save the photo.');
            } finally {
              setBusy(false);
            }
          }}
        />
      )}
    </div>
  );
};

// ─── Voice input (browser speech recognition, where available) ───────────────

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
};

const getRecognition = (): (new () => SpeechRecognitionLike) | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => SpeechRecognitionLike) | null;
};

export const VoiceButton: React.FC<{ onText: (text: string) => void }> = ({ onText }) => {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    // Feature detection must run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(Boolean(getRecognition()));
    return () => recRef.current?.stop();
  }, []);

  if (!supported) return null;

  const toggle = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const Rec = getRecognition();
    if (!Rec) return;
    const rec = new Rec();
    rec.lang = 'en-NG';
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (event) => {
      const text = Array.from(event.results).map((r) => r[0]?.transcript || '').join(' ').trim();
      if (text) onText(text);
    };
    rec.onerror = (event) => {
      const messages: Record<string, string> = {
        network: 'Voice typing needs the internet on this device. You can type instead.',
        'not-allowed': 'The microphone is blocked. Allow it in the browser, or type instead.',
        'service-not-allowed': 'Voice typing is not available in this browser. You can type instead.',
      };
      setError(messages[event.error] || 'Could not hear that. Try again or type.');
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setError(null);
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <span className="tb-il-voice">
      <button
        type="button"
        className={`tb-il-pillbtn ${listening ? 'is-live' : ''}`}
        onClick={toggle}
        aria-pressed={listening}
        aria-label={listening ? 'Stop voice typing' : 'Speak instead of typing'}
      >
        {listening ? <MicOff size={16} /> : <Mic size={16} />} {listening ? 'Listening… tap to stop' : 'Speak'}
      </button>
      {error && <small className="tb-il-error">{error}</small>}
    </span>
  );
};

// ─── Read aloud (offline speech synthesis) ───────────────────────────────────

export const ReadAloud: React.FC<{ text: string }> = ({ text }) => {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => { if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, []);
  if (!supported) return null;
  const toggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };
  return (
    <button type="button" className="tb-il-icon-btn" onClick={toggle} aria-label={speaking ? 'Stop reading' : 'Read aloud'} title={speaking ? 'Stop' : 'Read aloud'}>
      {speaking ? <Square size={15} /> : <Volume2 size={17} />}
    </button>
  );
};

// ─── Teacher PIN dialog ──────────────────────────────────────────────────────

interface TeacherDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  askName?: boolean;
  askNote?: boolean;
  notePlaceholder?: string;
  onConfirm: (details: { name: string; note: string }) => void;
  onClose: () => void;
}

export const TeacherDialog: React.FC<TeacherDialogProps> = ({ title, description, confirmLabel, askName = true, askNote = false, notePlaceholder, onConfirm, onClose }) => {
  const [pin, setPin] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (askName && !name.trim()) {
      setError('Please enter your name (for example "Mrs Okafor").');
      return;
    }
    setBusy(true);
    setError(null);
    const result = await checkTeacherPin(pin);
    setBusy(false);
    if (!result.ok) {
      setError(result.message || 'That PIN is not right.');
      return;
    }
    onConfirm({ name: name.trim().slice(0, 60), note: note.trim().slice(0, 300) });
  };

  return (
    <ToBody>
    <div className="tb-il-modal" role="dialog" aria-modal="true" aria-labelledby="tb-il-teacher-title">
      <form className="tb-il-modal__card" onSubmit={submit}>
        <button type="button" className="tb-il-modal__close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <span className="tb-il-modal__icon" aria-hidden="true"><Lock size={20} /></span>
        <h2 id="tb-il-teacher-title">{title}</h2>
        <p>{description}</p>
        <p className="tb-il-hint">For teachers only.</p>
        {askName && (
          <label className="tb-il-field">
            <span>Teacher name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mr Bello" autoComplete="off" />
          </label>
        )}
        {askNote && (
          <label className="tb-il-field">
            <span>Note for the learner (optional)</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder={notePlaceholder || 'e.g. Approved. Do this during break with Mrs Ade.'} />
          </label>
        )}
        <label className="tb-il-field">
          <span>Teacher PIN</span>
          <input value={pin} onChange={(e) => setPin(e.target.value)} type="password" inputMode="numeric" autoComplete="off" required />
        </label>
        {error && <p className="tb-il-error" role="alert">{error}</p>}
        <button type="submit" className="tb-il-btn tb-il-btn--primary tb-il-btn--block" disabled={busy || !pin}>
          <ShieldCheck size={18} /> {busy ? 'Checking…' : confirmLabel}
        </button>
      </form>
    </div>
    </ToBody>
  );
};

// ─── Sorting game ────────────────────────────────────────────────────────────

export const SortingGame: React.FC<{ activity: SortingActivity; onDone: (correct: number, total: number) => void }> = ({ activity, onDone }) => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const item = activity.items[index];
  const total = activity.items.length;

  if (index >= total) {
    return (
      <div className="tb-il-sort tb-il-sort--done">
        <div className="tb-il-score"><b>{correct}</b><span>/ {total}</span></div>
        <p>{correct === total ? 'Perfect sorting!' : correct >= total / 2 ? 'Nice work. You know your bins.' : 'Good try. Play again to beat your score.'}</p>
        <button type="button" className="tb-il-pillbtn" onClick={() => { setIndex(0); setCorrect(0); setPicked(null); }}><RefreshCw size={15} /> Play again</button>
      </div>
    );
  }

  const choose = (bin: string) => {
    if (picked) return;
    setPicked(bin);
    if (bin === item.bin) setCorrect((c) => c + 1);
  };

  const next = () => {
    const nextIndex = index + 1;
    setPicked(null);
    setIndex(nextIndex);
    if (nextIndex >= total) onDone(correct, total);
  };

  const rightBin = activity.bins.find((b) => b.id === item.bin);

  return (
    <div className="tb-il-sort">
      <div className="tb-il-sort__meter" aria-hidden="true"><span style={{ width: `${(index / total) * 100}%` }} /></div>
      <p className="tb-il-sort__progress">Item {index + 1} of {total}</p>
      <div className="tb-il-sort__item" aria-live="polite"><strong>{item.name}</strong></div>
      <div className="tb-il-sort__bins">
        {activity.bins.map((bin) => {
          const state = picked ? (bin.id === item.bin ? 'right' : bin.id === picked ? 'wrong' : 'dim') : '';
          return (
            <button key={bin.id} type="button" className={`tb-il-sort__bin ${state ? `is-${state}` : ''}`} onClick={() => choose(bin.id)} disabled={Boolean(picked)}>
              {bin.label}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`tb-il-sort__feedback ${picked === item.bin ? 'is-right' : 'is-wrong'}`} role="status">
          <p>
            <strong>{picked === item.bin ? 'Correct.' : `It goes in ${rightBin?.label}.`}</strong> {item.tip}
          </p>
          <button type="button" className="tb-il-btn tb-il-btn--primary" onClick={next}>{index + 1 === total ? 'See score' : 'Next item'}</button>
        </div>
      )}
    </div>
  );
};

// ─── Labels for honest impact reporting ──────────────────────────────────────

export const EvidenceLabel: React.FC<{ kind: 'reported' | 'estimated' | 'verified' | 'ai' }> = ({ kind }) => {
  const text = {
    reported: 'Learner-reported',
    estimated: 'Estimated',
    verified: 'Teacher-verified',
    ai: 'AI estimate',
  }[kind];
  return <span className={`tb-il-label tb-il-label--${kind}`}>{text}</span>;
};
