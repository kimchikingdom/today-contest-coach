# Today's Contest Coach — Kaggle Daily Tracker

> **Status: v1.1 complete; deployed on AWS Amplify (2026-12-14).** Improved with Gemini 4 Neon on the web (high reasoning level).
>
> Live site: <https://today-contest-coach.amplify.app/>
> GitHub repository: <https://github.com/kimchikingdom/today-contest-coach>
> Data as of: 2026-12-14 (confirmed best-score snapshot)

A web app submitted to the AWS Amplify Your Ideas Hackathon (`#daily-life-enhancement`). It is a daily tracker for Kaggle participant **kimchikingdom**, bringing together deadlines, daily submission limits, submissions used today, and best scores/ranks for nine active competitions.

## v1.1 changes (2026-12-11, web Gemini)

- Updated competition data as of 2026-12-14: Santa 124,502 (rank 669) · Pokémon 920.7 · Squares 22.0743919049 (rank 222) · Generalist Gaming Agent 0.042 · Enveda 0.532 · Name That LLM 0.588 · Quantum 1.59870 · NFL Writeup submitted (v8 kernel) · Physical Engineering not submitted
- Added filter bar (All / Deadlines within 30 days / Submittable today / Pending, not submitted, or needs attention)
- Improved D-day badges, submission-usage progress bars, and rank-percentile displays
- Accessibility improvements: skip link, `aria-live` status announcements, and `prefers-reduced-motion` support
- Local checks passed: `node --check` and DOM-stub rendering tests (including key data and D-day display)

## Features

- **Competition list (9 competitions):** deadlines (UTC), prizes, daily submission limits, best scores, ranks, and total submissions
- **Today's submissions:** Use each competition's +/− buttons to record how many submissions you have used today and see how many remain. Counts are stored only in `localStorage` under date-specific keys and reset automatically when the date changes. There is no server or backend.
- **Today's checklist:** Items are sorted by nearest deadline (for example, “Today: Enveda CASMI26 — deadline approaching (D-3), 5 submissions left for today”). Deadlines within 7 days are shown in red; those within 30 days are shown in orange.
- **Progress:** Displays each competition's best score and leaderboard percentile in a bar chart. Lower scores are better for Santa and Squares.

## Run locally

There is no build step. The app consists of three static files: `index.html`, `app.js`, and `style.css`.

```bash
git clone https://github.com/kimchikingdom/today-contest-coach.git
cd today-contest-coach
python3 -m http.server 8000
```

Open <http://localhost:8000> in your browser. You can also open `index.html` directly; the app uses no external resources.

## Data sources

Competition information reflects values verified through the Kaggle API as of 2026-12-14. The source file used during development was `~/workspace/kaggle_work/participating_competitions.md`.

Best scores and ranks are static snapshots and are not automatically synced with the Kaggle API.

## Remaining hackathon submission items

1. ~~GitHub repository + README~~ — completed (2026-12-11, `kimchikingdom/today-contest-coach`).
2. ~~AWS Amplify deployment + public live URL~~ — completed (2026-12-14, <https://today-contest-coach.amplify.app/>). Keep the URL available during the judging period.
3. **Proof of Amplify skill installation** — Submission requirements call for proof that the Amplify skill was installed in AWS Agent Toolkit and used.
4. **Demo video (under 3 minutes)** — Script prepared (`DEMO_VIDEO_SCRIPT.md`, target length: 2 minutes 30 seconds); planned recording at the live URL.
5. **Article of at least 500 words** — Draft prepared in `ARTICLE.md`, updated as of 2026-12-14 and including the live URL.
6. ~~Date of birth (DOB)~~ — provided (2026-12-13) to confirm eligibility for participants aged 18 or older.

## Submission deadline

The project submission deadline is **2027-01-15**. See `../aws-amplify-your-ideas-application.md` for the detailed requirements.
