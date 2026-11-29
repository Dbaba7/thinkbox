# ThinkBox: Handover

**Last updated:** 29 November 2026
**Repository:** https://github.com/Dbaba7/thinkbox (public)
**Local copy:** `C:\Users\danie\Desktop\ThinkBox\thinkbox-app`

Give this document to whoever (or whichever AI chat) picks up the project next. It explains what ThinkBox is, how it is built, what was done, what is verified, and what is still open.

---

## 1. What ThinkBox is

A children's encyclopedia and learning app for ages 6–14, aimed at Nigerian schools:

- **9 subjects** (Animals, Science & Space, History, People, Places, Arts, Sports, Technology, Reading) with ~50 sub-topics and ~400 topics.
- **Encyclopedia articles** with read-aloud, related topics, Backpack (save), and a 3-question quiz.
- **School curriculum:** 98 lessons from Grade 3 (Primary 3) to Grade 12 (SS 3), each with objectives, notes, worked examples, practice questions and a quiz.
- **Gamification:** XP, levels, streaks, 18 badges and 5 guide characters (D-Baba, Mimi, Dogo, Steph, Badosh).
- **Offline dictionary** (curated words + WordNet 3.1).
- **AI guide chat** (local Ollama model; sign-in required).
- **ImpactLab** (Sustainability & Real-World Problem Solving): learners spot a real problem, investigate, learn, plan, act (after teacher approval), submit evidence and see their impact, saved to an Impact Portfolio. See §11.
- **Product page** with school plans and sign-in, a pitch deck, and admin pages (article CMS, reports, lesson review).

It was extracted from the KayCorp website (`C:\Users\danie\Desktop\ThinkBox\Kay-Website-Services`, route `/system`) into this standalone Next.js app. The KayCorp site still contains the older, unfixed copy.

## 2. Run it

```bash
npm install
cp .env.example .env.local   # fill in what you need, see §5
npm run dev                  # http://localhost:3000/system
# For demos use the production build (much faster):
npm run build && npm start
```

| Route | What it is |
|---|---|
| `/` | Product page: plans, trial enquiry, sign-in |
| `/system` | The learner app (everything happens here) |
| `/pitchdeck` | Pitch deck |
| `/admin/lessons` | Teacher review of lessons (**local dev only**) |
| `/admin/thinkbox`, `/admin/thinkbox/reports` | Article CMS, reports (need MongoDB + admin login) |
| `/dashboard`, `/forgot-password`, `/reset-password` | Account pages |

Old KayCorp URLs (`/products/thinkbox`, `/thinkbox`) redirect.

## 3. Stack and architecture

- Next.js 16.1.6 (App Router, Turbopack), React 19, TypeScript, Tailwind v4 (plus scoped CSS in `app/system/globals.css`, all classes prefixed `tb-`).
- MongoDB/Mongoose (optional), JWT cookie auth (`thinkbox_token`), Resend (email), Gemini/OpenRouter (AI), Ollama (guide chat), WordNet (dictionary).
- The learner app is one client page, `app/system/page.tsx`, acting as a **view-state machine** (HOME, SUBCATEGORIES, ARTICLE, LOADING, ERROR, BACKPACK, PROFILE). There are no per-view URLs.

### Key files
| Area | File |
|---|---|
| Learner app state | `app/system/page.tsx` |
| Home / subject / article / quiz views | `app/system/components/HomeView.tsx`, `SubcategoryView.tsx`, `ArticleView.tsx`, `QuizView.tsx` |
| Article pipeline (client) | `app/system/services/geminiService.ts` → `fetchArticle()` |
| Lessons | `app/system/curriculum.ts` (list), `app/system/services/curriculumNotes.ts` (14 built-in notes + lookup) |
| Surprise Me | `app/system/services/surprise.ts` |
| AI generation (server only) | `lib/articleGeneration.ts`, `app/api/system/generate/route.ts` |
| Saved articles | `lib/articleStore.ts` → `content/articles/` |
| Lesson store / review | `lib/lessonStore.ts`, `app/api/admin/lessons/route.ts`, `app/admin/lessons/page.tsx` |
| Feature flags for the client | `app/api/system/capabilities/route.ts` |
| Auth | `lib/auth.ts`; progress sync `app/api/user/progress/route.ts`, `app/system/cloudSync.ts` |
| ImpactLab | `app/system/impact/` (knowledge base, types, on-device store, logic), `app/system/components/impact/`, `app/system/impact.css`, `lib/impactAI.ts`, `app/api/system/impact/{ai,teacher}` |

### How an article opens (`fetchArticle`)
1. **School lesson?** → `getDynamicCurriculumNote()`: built-in notes, then the lesson library (`content/lessons/index.json`, lazy-loaded chunk).
2. **Published in MongoDB?** (only if a database is configured).
3. **Hand-written curated article** (Yoruba, Seven Wonders).
4. **Saved article** → `GET /api/system/generate?topic=…` from `content/articles/` (instant).
5. **Wikipedia/NASA text** → `POST /api/system/generate` (Gemini, then OpenRouter; server-side keys). The browser waits **12 s**, the server **25 s**; successful results are saved.
6. **Fallback:** if the AI fails or is slow, build a readable article from the source text (labelled "Wikipedia summary"). After one AI failure the client skips AI for **10 minutes** (`tb-ai-cooldown-until` in sessionStorage).
7. Otherwise a friendly error is shown, with **Try again** / **Back to home**.

## 4. Content

| Folder | What | Build command |
|---|---|---|
| `content/authored/*.mjs` | 83 hand-written lessons (source) | `npm run lessons:build` → `content/lessons/*.json` + `index.json` |
| `content/lessons/` | 84 lesson files + index the app loads (83 authored + 1 Gemini-drafted). Status: draft / approved / rejected | `npm run lessons:index` rebuilds the index only |
| `content/authored-articles/demo-topics.mjs` | 16 hand-written encyclopedia articles (Lions, Elephants, Crocodiles, Bees, The Sun, Mars, The Heart, Volcanoes, Ancient Egypt, Mansa Musa, Kingdom of Benin, Nelson Mandela, Nigeria, FIFA World Cup, How Computers Work, Robots) | `npm run articles:build` → `content/articles/` |
| `content/articles/` | Saved articles served instantly (also where AI output is saved) | — |
| `scripts/draft-lessons.mjs` | Gemini lesson drafter with an independent quiz cross-check | `npm run draft:lessons -- --limit 5 --concurrency 6` |

- All **98** curriculum lessons resolve to real notes with a **3-question quiz**: 83 authored, 1 drafted by Gemini, 14 built in. The 13 built-ins that had one question received two extra questions (`BUILTIN_QUIZ_EXTRAS` in `curriculumNotes.ts`).
- Lessons are **not yet reviewed by a teacher**. They carry `status: draft`. The "Draft lesson" notice is controlled by `NEXT_PUBLIC_SHOW_DRAFT_LESSON_NOTICE` (set to `false` in the owner's local `.env.local` for demos; defaults to showing).
- Two curriculum descriptions in `curriculum.ts` were copy-paste errors (JSS 2 "Geometry & Data", SS 3 "Biology"). The lessons were written to match their titles; the descriptions themselves are still wrong.

## 5. Environment variables (`.env.example`)

| Variable | Unlocks |
|---|---|
| `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Sign-in, cloud progress, admin CMS, plan enquiries, school login |
| `GEMINI_API_KEY` (+ optional `GEMINI_MODEL`, default `gemini-3.8-flash`) or `OPENROUTER_API_KEY` | AI article generation and `draft:lessons` |
| `OLLAMA_BASE_URL`, `OLLAMA_MODEL` | AI guide chat (Ollama must run on the same machine as the server) |
| `RESEND_API_KEY`, `EMAIL_FROM` | Emails (enquiries, feedback, password reset) |
| `NEXT_PUBLIC_SHOW_DRAFT_LESSON_NOTICE` | Show/hide the draft-lesson notice (also the ImpactLab draft-guide notice) |
| `IMPACT_TEACHER_PIN` | ImpactLab teacher approval, verification and AI setting (required for approvals) |
| `IMPACT_AI_MODEL`, `OPENROUTER_VISION_MODEL` | Optional ImpactLab AI model overrides |

With **no** env file the app still works: subjects, all lessons, quizzes/XP, Backpack, Profile, dictionary, demo articles, Surprise Me, and Wikipedia-summary articles.

**Gemini status at handover:** the owner's key hit its quota (429) and the model returned "high demand" (503); live calls timed out at 25 s. `gemini-2.5-flash` has been retired for new users. That is why lessons were hand-written and the fallbacks exist.

## 6. What was changed (summary of the work)

Security
- Progress API now identifies the learner from the auth cookie (it used to trust a client `x-user-id` header, so anyone could read or overwrite any learner's progress).
- AI keys moved server-side (`lib/articleGeneration.ts`); the client bundle was verified to contain no keys.
- The public activity-log endpoint and the broken legacy `/system/admin` were dropped from this app.
- The feedback email escapes HTML; login no longer leaks server errors; feedback is rate-limited.
- Quiz answers were being printed to the browser console (cheating); removed.

Learner bugs
- Progress (XP, level, Backpack, badges, settings) was wiped or ignored on reload; now restored and saved correctly.
- Friendly error copy; **Try again** retries; **Back to home** clears the error.
- Surprise Me used to pick category headings (always failed); it now picks only content that opens instantly.
- Search live-filters the visible subject explorer; the hidden duplicate explorer was removed.
- Dictionary works for guests and shows real errors; the AI guide shows a sign-in prompt.
- Backpack/history reopen by title (title→query map in `tb-topic-queries`); Backpack cards are keyboard-accessible.
- The feedback form is reachable (Profile → Send feedback); lesson quizzes record mastery.
- Quiz could crash with more than 5 questions and showed different XP than awarded; fixed.
- Space-topic detection used substring matching (Starfish → NASA → failure); now whole-word.

Images and loading
- Thumbnails/hero images request resized Wikimedia copies (~36 KB vs ~1 MB originals); Wikipedia calls are cached, deduplicated, capped at 5 concurrent, and back off on 429.
- Offline, branded placeholder images (SVG) instead of the external placehold.co service or a missing `/placeholder.jpg`.
- Shimmer skeletons instead of "…" / "Loading…"; the loader reuses the cached logo.

Responsive
- Every view checked at 375 / 768 / 1280 px: no horizontal overflow, tap targets ≥ 44 px in the app, swipeable subject/sub-topic chips on phones, tighter article padding on phones.

Code health
- `tsc` clean, ESLint **0 errors** (10 warnings: intentional `<img>` for external images), production build passes.

## 7. Verified results (headless Chrome against the running app)

| Check | Result |
|---|---|
| 98/98 lessons have real notes + 3-question quiz (data check) | ✅ |
| 20 lessons across all grades open in the UI, no template text | ✅ ≤ 0.17 s (dev), 0.02–0.07 s (prod) |
| 16 demo articles open with quizzes | ✅ ≤ 0.15 s (dev), 0.03–0.06 s (prod) |
| Unsaved topic (Wikipedia summary fallback) | ✅ first ~14.5 s, then ~1 s while AI cooldown is active |
| Surprise Me 12/12 | ✅ ≤ 0.08 s |
| Quiz awards XP; progress survives reload | ✅ |
| Teacher review page: list, edit, approve, revert | ✅ |
| Browser console errors / failed requests | ✅ none |
| Production first paint | ✅ 0.14–0.22 s |

**Not verified:** sign-in, cloud progress sync, admin CMS/reports, emails, school PIN login (no MongoDB/JWT configured), the AI guide chat (no Ollama), real phones and Safari/Firefox (Chromium emulation only).

## 8. Open issues and next steps (priority order)

1. **Teacher review** of the 84 drafted/authored lessons at `/admin/lessons`, then commit `content/lessons/`.
2. **Gemini:** regenerate the API key (it was shared in a chat) and check quota/billing in Google AI Studio. When it works, generate articles for more topics; they save to `content/articles/` automatically (commit them).
3. **Configure MongoDB + JWT** and test sign-in, progress sync, admin and reports end to end (`npm run seed:thinkbox`, `npm run seed:thinkbox-access`).
4. **URLs per view** (`/system/topic/[slug]` etc.) so Back works and articles can be shared.
5. Fix the two wrong descriptions in `app/system/curriculum.ts` (JSS 2 Geometry & Data, SS 3 Biology).
6. **Image review:** let editors pin the correct photo per topic; a few automatic matches are loose.
7. **Production hardening:** a shared rate-limit store (Redis), error monitoring, automated tests (the checks in §7 can become Playwright tests), and a decision on hosting for Ollama (it cannot run on Vercel).
8. "Daily Hero" badge can never be earned (`completedDailyChallenge` is hard-coded `false` in `page.tsx`).
9. Offline mode: `public/offline/topics.json` is an empty placeholder; `npm run download:topic-images` can fetch images (git-ignored, review them before use).

## 9. Security notes for the owner
- Never commit `.env.local` (git-ignored via `.env*`).
- The Gemini key and an Amazon Cognito access token (account `dbaba_10`) were pasted into a chat. Regenerate the key, and sign that account out of all sessions to revoke the token.
- In the KayCorp repo, the copied Crayola website files were deleted (staged, **not committed**).

## 10. Working conventions used
- Edit lesson content in `content/authored/*.mjs`, then run `npm run lessons:build` (never hand-edit `content/lessons/*.json` except via `/admin/lessons`).
- Approved lessons are never overwritten by the build or draft scripts.
- Keep AI keys server-side; client code only calls `/api/system/*`.
- Before shipping: `npm run typecheck`, `npm run lint`, `npm run build`.

## 11. ImpactLab (added 29 November 2026)

**Flow:** Spot it → Investigate → Learn → Plan (+ teacher approval) → Act → Evidence → Impact → Portfolio. Entry: the home-page card, or the sprout icon in the header. It is a new view state (`ViewState.IMPACTLAB`), loaded lazily.

**Knowledge base:** `app/system/impact/knowledge.ts` has six guides: food waste, water, waste sorting & recycling, energy, responsible consumption, sustainable school. Each has ages 6–9 and 10–14 text, facts with sources, investigation questions, a quiz, a sorting game (food and waste), 2–3 action plans with materials, steps and safety rules, and measurable metrics. All guides are `reviewStatus: 'draft'`. **A teacher must review the content and check the facts and links against the listed sources before deployment.** Links to existing lessons use real curriculum queries.

**Offline-first:** everything works with no network and no AI. Projects and photos are stored in IndexedDB on the device (`thinkbox-impactlab`). Photos are re-encoded to a JPEG of at most 1024 px (about 100–200 KB), which also strips GPS and other metadata. A keyword matcher suggests the right guide offline.

**AI (optional):** `POST /api/system/impact/ai` with tasks `analyze` (problem + optional photo), `coach` (Q&A) and `assess` (before/after). Every request carries the matching guide, and the model is told to use only that guide. Child-safety rules are in the system prompt. Rate-limited to 60/hour per IP; no account needed. Model order: `IMPACT_AI_MODEL` → `GEMINI_MODEL` → `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite` → `gemini-flash-lite-latest`, falling through on 503/429 ("high demand" happens often), then OpenRouter.

**Teacher-managed access:** there are no learner accounts. The teacher PIN (`IMPACT_TEACHER_PIN`, checked on the server) is needed to approve a plan (Act is locked until then), verify results, and open Teacher settings. Teacher settings set the device AI mode: Off, Words only (default; photos never leave the device), or Words + photos (learners must tick a consent box confirming no faces and teacher permission each time).

**Honest impact labels:** Learner-reported (the learner's own before/after numbers), Estimated (simple conversions with the assumption shown, e.g. litres per day, kWh per term), AI estimate (the AI's view, with a confidence level and a caveat), Teacher-verified (after a PIN sign-off). Results that got worse are shown as they are.

**Rewards:** XP per stage (150 per full project) and 4 badges: Problem Spotter, Change Maker, Impact Champion, Verified Impact.

**Config change:** `next.config.ts` Permissions-Policy now allows `microphone=(self), camera=(self)` (needed for voice input).

**Gemini:** the new key works. `GEMINI_MODEL=gemini-3.5-flash-lite` is set in `.env.local` (about 1.5 s per answer). It also speeds up article generation, because `gemini-3.8-flash` was timing out.

**Verified (Chromium, 375 px and 1280 px):** full journey end to end; AI analyze/coach/assess, including a photo; wrong and right PIN; approval gate; quick-tap state bug fixed; reload/resume; AI-off mode hides AI; 24/24 offline matcher checks; estimate maths; production build; no key or PIN in the client bundle.
**Not verified:** voice input on a real phone (Chrome's speech recognition needs internet), the real camera, Safari/Firefox, printing the portfolio, OpenRouter fallback (no key).

**ImpactLab next steps:** teacher review of the six guides; a review page like `/admin/lessons` for guides; cloud sync and a teacher dashboard for projects once MongoDB is set up (photos would need object storage and parental consent under the Nigeria Data Protection Act 2023); an offline speech-to-text option (Whisper in the browser); approvals are recorded on the device only, so a determined learner could edit IndexedDB (fine for a demo, sign them on the server for production).

### ImpactLab UI refresh and preloader (29 November 2026, later)
- **Redesign:**
  - Emoji removed; line icons in coloured tiles (`components/impact/icons.tsx`).
  - Each stage has one heading, one instruction, and a sticky bottom bar that says what is missing or what comes next.
  - Extra detail (causes, sources, safety lists, chat) folds away.
  - Learn is split into Read → Practise → Quick check, and Plan into Choose → Get ready → Approval.
  - A slim 7-segment progress bar replaces the 8-box stepper.
  - The hub shows "Continue where you left off".
- **Camera:** in-app live camera (`CameraCapture` in `components/impact/shared.tsx`) with flip, a thirds grid, review before saving, and a faint "before" photo to line up the "after" shot. It needs a secure page (https or localhost). On plain http (e.g. a school LAN IP) or if permission is denied, it falls back to the phone's own camera app.
- **Full-screen layers:** the camera and dialogs render at `document.body` through a portal, because the stage's animation would otherwise trap `position: fixed`.
- **Phones:** the floating Dictionary/Guide launchers are hidden inside ImpactLab so they don't cover the action bar.
- **Preloader:** `app/system/layout.tsx`. Inline CSS, no extra script bundle; uses an optimised copy of the logo (about 20 KB WebP). It fades out when the app is ready (shown for at least about 1.1 s from page start on the first visit per session) and is skipped instantly on later visits. A CSS fallback hides it after 8 s.
- **Teacher PIN:** set in `.env.local` (`IMPACT_TEACHER_PIN`). Change it before a real deployment.

## 12. Hackathon Track 3 additions (29 November 2026)

**ThinkBox Insights (`/insights`):** decision support built from the four track datasets.
- **Data:** the datasets are in `data/raw/`. `npm run insights:build` (`scripts/build-insights.mjs`) cleans and joins them and writes `content/insights/insights.json` (about 260 KB, loaded with the page, works offline).
- **Priority Index (0–100), from five weighted indicators:**
  - learning shortfall against the high-income learning-adjusted-years average (30%)
  - adults with no schooling (20%)
  - primary-to-secondary enrolment drop (20%)
  - girls behind in secondary (15%)
  - out-of-school count, log scale (15%)

  Countries need 3 or more indicators to be ranked; with 2 they get a labelled partial score (Nigeria: 53, partial).
- **Retention model:** linear regression predicting secondary net enrolment from primary enrolment, learning-adjusted years and adult schooling. 97 countries; leave-one-out R² 0.87, average error 6.8 points. Countries far below their prediction are flagged.
- **2030 projections:** straight-line trends, labelled as such.
- **Recommendations:** rule-based, one set per country.
- **Tabs:** Where to act (ranking, table view, country drawer), Retention model (scatter plot), Learning & gender, Method & data.
- **Chart colours:** checked with the dataviz validator.
- **Data gaps:** no out-of-school count and no secondary enrolment after 2009 for Nigeria. Gaps are shown, never filled in.

**Learner profiles (`app/system/profiles.ts`):** shared class devices, no accounts.
- A "Who's learning today?" picker appears once per session when a device has 2 or more learners. Learners are managed under Profile → Learners on this device.
- Switching learner swaps that learner's progress in and out of browser storage.
- ImpactLab projects carry a `profileId`.
- Disabled for signed-in (cloud) users.

**Teacher dashboard (`/teacher`, needs the teacher PIN):**
- per-learner level, active days, quizzes, average score, topics and ImpactLab projects
- "Needs your attention" (plans to approve, results to verify, low scores, inactive learners)
- SDG 12 results with learner-reported, estimated and verified labels kept apart
- printable report

It covers this device only; combining several devices needs MongoDB.

**Onboarding:** a 4-card first-run tour, skippable, once per learner (`components/Onboarding.tsx`).

**Mobile clean-up:**
- Header shrinks from 193 px to 139 px on phones. The logo PNG is square with padding, so it's shown larger with negative margins. The Dictionary and AI-guide header buttons are hidden on phones (they're also floating buttons).
- Profile: from 6,673 px to about 4,200 px tall. The avatar picker was nested inside the green banner by mistake; stats are now 3 across and badges 2 across, unlocked first; the password form shows only for signed-in users.
- Insights and the teacher dashboard are built mobile-first.

### Entry and first-run update (29 November 2026)
- `/` now redirects straight to the learner app (`/system`). The product, plans and sign-in page moved to `/about`; all sign-in links point there.
- Teachers reach `/teacher` and `/insights` from the "For teachers & schools" panel at the bottom of the home page, and from the settings (gear) menu, which also links to `/about`.
- **Onboarding:** each step is presented by a ThinkBox guide (D-Baba, Mimi, Dogo, Steph), using the logo colour stripe and the app's chunky green buttons.
- **Preloader:** static, no motion. The logo is cropped to its artwork and shown large. It stays at least about 2.6 s on the first visit of a session and about 1.2 s on reloads (never adding time if loading is slower), shows "Tap anywhere to start" once the app is ready, then fades out.
