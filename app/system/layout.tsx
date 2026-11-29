import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'ThinkBox — Explore Everything',
  description:
    'A modern children\'s educational encyclopedia. Explore animals, science, history, and more.',
};

/*
 * Splash screen shown while the learner app starts.
 * Static (no motion), server-rendered with inline CSS so it paints instantly.
 * The logo file is a square with lots of transparent space, so it is cropped to
 * the artwork and shown large. page.tsx keeps it up for a short minimum time
 * (longer on the first visit of a session), shows "Tap anywhere to start" once
 * the app is ready, then fades it out. If scripts fail, CSS hides it anyway.
 */
const SPLASH_CSS = `
#tb-splash{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;
  background:
    radial-gradient(42% 32% at 8% 10%,rgba(154,200,60,.30) 0%,rgba(154,200,60,0) 100%),
    radial-gradient(38% 30% at 96% 18%,rgba(168,216,232,.55) 0%,rgba(168,216,232,0) 100%),
    radial-gradient(40% 30% at 90% 92%,rgba(255,201,40,.32) 0%,rgba(255,201,40,0) 100%),
    radial-gradient(36% 28% at 6% 90%,rgba(118,83,155,.20) 0%,rgba(118,83,155,0) 100%),
    #fffaf0;
  transition:opacity .5s ease,visibility .5s ease;animation:tbs-safety 0s linear 10s forwards;cursor:default}
#tb-splash.is-done{opacity:0;visibility:hidden;pointer-events:none}
#tb-splash[data-ready="1"]{cursor:pointer}
#tb-splash .tbs-card{display:flex;flex-direction:column;align-items:center;gap:14px;width:max(260px,min(88vw,560px,calc((100vh - 250px) * 1.867)));max-width:94vw;padding:clamp(18px,4vw,34px) clamp(16px,4vw,36px) clamp(20px,4vw,30px);border-radius:32px;background:rgba(255,255,255,.82);border:3px solid #fff;box-shadow:0 8px 0 rgba(23,55,85,.08),0 30px 70px rgba(23,55,85,.12)}
#tb-splash .tbs-logo{position:relative;width:100%;aspect-ratio:1.867;overflow:hidden}
#tb-splash .tbs-logo img{position:absolute;width:119%!important;height:auto!important;max-width:none;left:-9.5%;top:-62.2%}
#tb-splash .tbs-stripe{display:grid;grid-template-columns:repeat(6,1fr);width:150px;height:6px;border-radius:99px;overflow:hidden}
#tb-splash .tbs-stripe i:nth-child(1){background:#9ac83c}#tb-splash .tbs-stripe i:nth-child(2){background:#76539b}#tb-splash .tbs-stripe i:nth-child(3){background:#cf3d32}
#tb-splash .tbs-stripe i:nth-child(4){background:#ffc928}#tb-splash .tbs-stripe i:nth-child(5){background:#a8d8e8}#tb-splash .tbs-stripe i:nth-child(6){background:#173755}
#tb-splash .tbs-tag{margin:0;text-align:center;font:800 clamp(18px,3.6vw,24px)/1.25 var(--font-fredoka,var(--font-nunito,Nunito,system-ui,sans-serif));color:#173755}
#tb-splash .tbs-sub{margin:-6px 0 0;text-align:center;font:600 14.5px/1.4 var(--font-nunito,Nunito,system-ui,sans-serif);color:#5c7183}
#tb-splash .tbs-status{margin:4px 0 0;min-height:22px;font:800 13px/1 var(--font-nunito,Nunito,system-ui,sans-serif);letter-spacing:.08em;text-transform:uppercase;color:#6e9d25}
#tb-splash .tbs-status .tbs-go{display:none}
#tb-splash[data-ready="1"] .tbs-status .tbs-wait{display:none}
#tb-splash[data-ready="1"] .tbs-status .tbs-go{display:inline}
@keyframes tbs-safety{to{opacity:0;visibility:hidden;pointer-events:none}}
@media (prefers-reduced-motion:reduce){#tb-splash{transition:none}}
`;

export default function SystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="thinkbox-root">
      <style dangerouslySetInnerHTML={{ __html: SPLASH_CSS }} />
      <div id="tb-splash" role="status" aria-label="Loading ThinkBox">
        <div className="tbs-card">
          <div className="tbs-logo">
            {/* Optimised WebP copy of the logo (not the 680 KB PNG), cropped to the artwork. */}
            <Image src="/ThinkBox/Think Box Logo.png" alt="ThinkBox by KayCorp" width={540} height={540} sizes="(max-width: 640px) 100vw, 640px" priority />
          </div>
          <div className="tbs-stripe" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <p className="tbs-tag">Explore everything. Learn by doing.</p>
          <p className="tbs-sub">Lessons, quizzes and real-world projects, even offline.</p>
          <p className="tbs-status"><span className="tbs-wait">Getting your lessons ready…</span><span className="tbs-go">Tap anywhere to start</span></p>
        </div>
      </div>
      {children}
    </div>
  );
}
