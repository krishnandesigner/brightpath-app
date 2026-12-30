# BrightPath – Architecture & Prototype Guide

## Initial Stage Scope
- **App Loading Screen** (`src/components/SplashScreen.tsx`): Inspired by `2_frame` — pure white backdrop, floating BrightPath mascot trio, animated loading progress bar, auto-transitions directly into the Dashboard (tap anywhere to skip).
- **Login Screen (Hidden)**: Disabled via `APP_CONFIG.enableLogin = false` in `src/config/appConfig.ts`. Ready to activate when the NestJS authentication API is wired up.
- **Dashboard (`src/components/DashboardHome.tsx`)**: Follows `1529_frame` layout (student header + orange streak badge, rounded search pill, 2-column soft pastel rounded tile grid, steel-blue circular active bottom navigation pill) populated with the 6 core modules:
  1. `01` **Learn** — Textbook chapters, illustrated lessons, audio narration & personal notes
  2. `02` **Practice** — Interactive 2×2 quizzes (`2248`–`2388_frame` style) with hints & instant feedback
  3. `03` **Challenge** — Friendly 1v1 subject duels
  4. `04` **Competition** — Class, school & tournament competitions + leaderboard
  5. `05` **AI Tutor** — Age-appropriate ICSE voice & text study buddy
  6. `06` **My Progress** — Scores, XP points, streak, earned badges & Parent Insights view

## Recommended Production Stack
This prototype frontend is built to integrate cleanly with your recommended stack:

| Layer | Technology | Integration Point |
|---|---|---|
| Web / PWA Frontend | **React.js + TypeScript + Vite + Tailwind CSS** | Current project (`src/`) |
| Backend API | **Node.js + NestJS** | Configure `VITE_API_BASE_URL`; replace `src/services/storageService.ts` |
| Database | **PostgreSQL** | Domain models in `src/types/domain.ts` mirror normalized tables (`users`, `subjects`, `chapters`, `quiz_questions`, `quiz_attempts`, `competitions`, `student_notes`, `student_progress`) |
| Mobile Apps | **React Native (iOS & Android)** | Reuse `src/types/domain.ts`, `src/config/appConfig.ts` & API contracts |
| Cloud | **AWS** (S3 + CloudFront, RDS PostgreSQL, ECS/EC2) | Static PWA bundle + NestJS API + media assets |

## Quick Commands
```bash
npm run dev      # Local development server
npm run build    # Production build + PWA service worker generation
npm run preview  # Preview the production PWA locally
```
