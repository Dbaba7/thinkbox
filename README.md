# ThinkBox

**A children's encyclopedia and learning app for ages 6–14.** Learners explore nine subjects, read articles they can listen to, take quizzes that earn XP and badges, follow a Grade 3–12 school curriculum, look words up in an offline dictionary, and ask a friendly level-based AI guide.

Built with Next.js 16 (App Router), React 19, TypeScript and MongoDB.

---

## What works with zero configuration

Clone, install, run. With **no** `.env.local` you can already:

- Browse all 9 subjects and ~50 sub-topics
- Open **school lesson notes** (Grades 3–12) with objectives, worked examples and a quiz. These are fully offline
- Read the curated articles (e.g. *Yoruba*, *Seven Wonders*)
- Take quizzes, earn XP, levels, streaks and badges (saved on the device)
- Save articles to the Backpack and see your Profile
- Use the **offline dictionary** (curated ThinkBox words + WordNet 3.1)
- Search live across subjects, read aloud, and switch to large text or a dyslexia-friendly font

Everything else switches on with configuration (see below).

## Quick start

```bash
npm install
cp .env.example .env.local   # optional, see "Configuration"
npm run dev
```

Open http://localhost:3000. The learner app is at **/system**.

| Route | What it is |
|---|---|
| `/` | Product page: features, school plans, trial enquiry, sign-in |
| `/system` | The learner app |
| `/pitchdeck` | Product pitch deck |
| `/admin/thinkbox` | Article CMS (admin) |
| `/admin/thinkbox/reports` | Learner reports and assignments (admin/teacher) |
| `/dashboard`, `/forgot-password`, `/reset-password` | Account pages |

## Configuration

Copy `.env.example` to `.env.local`. Each block unlocks one feature:

| Feature | Variables |
|---|---|
| Sign-in, cloud progress sync, admin CMS, plan enquiries | `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` |
| Encyclopedia articles for any topic (Wikipedia/NASA text structured by AI) | `GEMINI_API_KEY` **or** `OPENROUTER_API_KEY` (server-only) |
| AI guide chat | [Ollama](https://ollama.com) on the same machine: `ollama run llama3.2:3b` |
| Emails (enquiries, feedback, password reset) | `RESEND_API_KEY`, `EMAIL_FROM` |

Seed the database after setting `MONGODB_URI`:

```bash
npm run seed:thinkbox          # published articles
npm run seed:thinkbox-access   # admin + teacher accounts
```

> The AI guide talks to Ollama at `127.0.0.1`, so it works when the Next.js server and Ollama run on the same machine (e.g. a school server). A cloud host such as Vercel cannot reach an Ollama running on your laptop.

## Project structure

```
app/
  page.tsx                 product page (plans, sign-in)
  system/                  learner app (view-state machine in page.tsx)
    components/            Header, HomeView, ArticleView, QuizView, ...
    services/              article pipeline, curriculum notes, local AI
  api/system/              articles, generate (AI, server-side), assistant, dictionary
  api/user/progress        cloud progress (cookie-authenticated)
  admin/thinkbox/          CMS + reports
lib/                       auth, db, models, dictionary, Ollama client, AI generation
scripts/                   seed and content scripts
```

## Security notes

- AI provider keys are read **only on the server** (`lib/articleGeneration.ts`). The browser sends a topic and public source text; the prompt is built server-side.
- Progress sync identifies the learner from the httpOnly `thinkbox_token` cookie, never from anything the browser sends.
- Rate limits are in-memory (`utils/rateLimit.ts`). Use a shared store such as Redis if you run more than one server instance.

## School lessons and articles (content/)

- **`content/authored/`**: lesson notes for every Grade 3–12 lesson (Nigerian curriculum). Build them with `npm run lessons:build`.
- **`npm run draft:lessons`**: drafts any lesson still missing notes with Gemini (needs `GEMINI_API_KEY`). It cross-checks every quiz answer and flags disagreements.
- **`/admin/lessons`** (local dev only): teachers review each lesson, edit text and quiz answers, then approve or reject it. Approved lessons drop the "Draft lesson" notice. Commit `content/lessons/` to publish.
- **`content/authored-articles/`**: hand-written encyclopedia articles for popular topics. Build them with `npm run articles:build`. They open instantly with no AI.
- **`content/articles/`**: every AI-generated article is saved here automatically, so each topic is generated once and then opens instantly. Commit it to ship them.

If the AI is slow or unavailable, articles fall back to a readable Wikipedia summary, so every topic still opens. For demos you can hide the draft-lesson notice with `NEXT_PUBLIC_SHOW_DRAFT_LESSON_NOTICE=false`.

**For a demo, use the production build** (`npm run build && npm start`): pages and lessons open in well under a second.

## Offline images (optional)

`npm run download:topic-images` downloads topic photos into `public/offline/topic-images/` (git-ignored, ~190 MB). Review them before use: automated matches are sometimes wrong.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` / `npm run typecheck` | Code checks |
