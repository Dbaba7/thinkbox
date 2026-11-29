'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Compass, GraduationCap, Sprout, Trophy } from 'lucide-react';

/* Each step is presented by one of the ThinkBox guide characters, in the logo's colours. */
const SLIDES = [
  {
    guide: 'D-Baba',
    image: '/ThinkBox/ThinkBox Characters/D-Baba.jpg',
    color: '#9ac83c',
    icon: Compass,
    title: 'Welcome to ThinkBox!',
    text: 'Explore 9 subjects and hundreds of topics. Lessons, quizzes and the dictionary work even without internet.',
  },
  {
    guide: 'Mimi',
    image: '/ThinkBox/ThinkBox Characters/Mimi.jpg',
    color: '#76539b',
    icon: GraduationCap,
    title: 'Your school lessons',
    text: 'Scroll down on the home page and pick your grade, from Primary 3 to SS 3, for lesson notes and a quick quiz.',
  },
  {
    guide: 'Dogo',
    image: '/ThinkBox/ThinkBox Characters/Dogo.jpg',
    color: '#2f7d32',
    icon: Sprout,
    title: 'Solve real problems',
    text: 'In ImpactLab you spot a problem at school, like waste or water, plan a fix with your teacher and show the difference you made.',
  },
  {
    guide: 'Steph',
    image: '/ThinkBox/ThinkBox Characters/Steph.jpg',
    color: '#cf3d32',
    icon: Trophy,
    title: 'Earn XP and badges',
    text: 'Every quiz and project earns XP. Tap your picture at the top to see your progress and badges, or add classmates on a shared device.',
  },
];

export const ONBOARDED_KEY = 'tb-onboarded';

export const Onboarding: React.FC<{ onDone: (openImpactLab?: boolean) => void }> = ({ onDone }) => {
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const last = i === SLIDES.length - 1;
  const Icon = slide.icon;

  const finish = (openImpactLab?: boolean) => {
    try { localStorage.setItem(ONBOARDED_KEY, '1'); } catch { /* ignore */ }
    onDone(openImpactLab);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
      if (e.key === 'ArrowRight') setI((v) => Math.min(SLIDES.length - 1, v + 1));
      if (e.key === 'ArrowLeft') setI((v) => Math.max(0, v - 1));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  return (
    <div className="tb-ob-overlay" role="dialog" aria-modal="true" aria-labelledby="tb-ob-title">
      <div className="tb-ob-card" style={{ ['--ob' as string]: slide.color }}>
        <div className="tb-ob-stripe" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>

        <div className="tb-ob-hero">
          {SLIDES.map((s, n) => (
            <Image
              key={s.guide}
              src={s.image}
              alt={n === i ? `${s.guide}, your ThinkBox guide` : ''}
              fill
              sizes="(max-width: 520px) 92vw, 440px"
              priority={n === 0}
              className={`tb-ob-hero__img ${n === i ? 'is-on' : ''}`}
            />
          ))}
          <span className="tb-ob-guide"><b>{slide.guide}</b> says hi!</span>
          <button type="button" className="tb-ob-skip" onClick={() => finish()}>Skip tour</button>
        </div>

        <div className="tb-ob-body">
          <span className="tb-ob-icon" aria-hidden="true"><Icon size={22} strokeWidth={2.4} /></span>
          <h2 id="tb-ob-title">{slide.title}</h2>
          <p>{slide.text}</p>

          <div className="tb-ob-steps" role="tablist" aria-label="Tour steps">
            {SLIDES.map((s, n) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Step ${n + 1}: ${s.title}`}
                className={n <= i ? 'is-done' : ''}
                style={{ ['--seg' as string]: s.color }}
                onClick={() => setI(n)}
              />
            ))}
          </div>

          <div className="tb-ob-actions">
            {last ? (
              <>
                <button type="button" className="tb-ob-btn tb-ob-btn--ghost" onClick={() => finish(true)}>Try ImpactLab</button>
                <button type="button" className="tb-ob-btn" onClick={() => finish()}>Let&apos;s explore <ArrowRight size={18} /></button>
              </>
            ) : (
              <>
                {i > 0 ? (
                  <button type="button" className="tb-ob-btn tb-ob-btn--ghost" onClick={() => setI(i - 1)} aria-label="Previous step"><ArrowLeft size={18} /></button>
                ) : <span className="tb-ob-count">1 of {SLIDES.length}</span>}
                <button type="button" className="tb-ob-btn" onClick={() => setI(i + 1)}>Next <ArrowRight size={18} /></button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
