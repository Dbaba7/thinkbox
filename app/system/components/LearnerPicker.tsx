'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Check, Users, Trash2 } from 'lucide-react';
import { addProfile, getActiveProfileId, getProfiles, isSignedIn, removeProfile, switchProfile, type LearnerProfile } from '../profiles';

const COLORS = ['#1f66c1', '#eb6834', '#1baf7a', '#c98500', '#d55181', '#6250d6', '#008300', '#e34948'];
const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

/**
 * "Who's learning?" for shared class devices.
 * overlay: shown at start when the device has 2+ learners.
 * inline: the Profile screen section for switching and adding learners.
 */
export const LearnerPicker: React.FC<{ variant: 'overlay' | 'inline'; onClose?: () => void }> = ({ variant, onClose }) => {
  const [profiles, setProfiles] = useState<LearnerProfile[]>([]);
  const [active, setActive] = useState('');
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    // Profiles live in browser storage, available only after hydration.
    /* eslint-disable react-hooks/set-state-in-effect */
    setProfiles(getProfiles());
    setActive(getActiveProfileId());
    setSignedIn(isSignedIn());
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (signedIn && variant === 'inline') {
    return <p className="tb-lp-note">You are signed in, so your progress is saved to your account. Learner switching is for shared class devices without sign-in.</p>;
  }

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const p = addProfile(name);
    switchProfile(p.id);
  };

  const body = (
    <>
      <div className="tb-lp-grid">
        {profiles.map((p, i) => (
          <div key={p.id} className={`tb-lp-item ${p.id === active ? 'is-active' : ''}`}>
            <button type="button" className="tb-lp-person" onClick={() => { switchProfile(p.id); if (p.id === active) onClose?.(); }}>
              <span className="tb-lp-avatar" style={{ background: COLORS[i % COLORS.length] }}>{initials(p.name)}</span>
              <span className="tb-lp-name">{p.name}</span>
              {p.id === active && <span className="tb-lp-badge"><Check size={12} strokeWidth={3} /> {variant === 'overlay' ? 'Last used' : 'Learning now'}</span>}
            </button>
            {variant === 'inline' && p.id !== active && (
              <button
                type="button"
                className="tb-lp-remove"
                aria-label={`Remove ${p.name} from this device`}
                onClick={() => {
                  if (!window.confirm(`Remove ${p.name} and their progress from this device? This cannot be undone.`)) return;
                  removeProfile(p.id);
                  setProfiles(getProfiles());
                }}
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        ))}
        {!adding ? (
          <button type="button" className="tb-lp-person tb-lp-add" onClick={() => setAdding(true)}>
            <span className="tb-lp-avatar tb-lp-avatar--add"><Plus size={22} /></span>
            <span className="tb-lp-name">Add a learner</span>
          </button>
        ) : (
          <form className="tb-lp-form" onSubmit={create}>
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" maxLength={24} aria-label="Learner first name" />
            <button type="submit" disabled={!name.trim()}>Start</button>
          </form>
        )}
      </div>
    </>
  );

  if (variant === 'inline') {
    return (
      <section className="tb-lp-inline">
        <h2><Users size={20} /> Learners on this device</h2>
        <p className="tb-lp-note">Sharing a tablet or computer? Each learner keeps their own XP, lessons and ImpactLab projects. No password needed.</p>
        {body}
      </section>
    );
  }

  return (
    <div className="tb-lp-overlay" role="dialog" aria-modal="true" aria-labelledby="tb-lp-title">
      <div className="tb-lp-card">
        <h2 id="tb-lp-title">Who&apos;s learning today?</h2>
        <p className="tb-lp-note">Tap your name so your progress is saved to you.</p>
        {body}
      </div>
    </div>
  );
};
