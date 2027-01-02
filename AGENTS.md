# BrightPath — New Chapter Checklist (All Areas)

Whenever a new chapter (or poem/unit) is added to BrightPath, wire its data into **every area of the app** so nothing is missed:

1. **Chapters / Learn (`src/data/syllabusData.ts`)**
   - Add the chapter to `LESSON_CHAPTERS` with exact verbatim textbook text, correct `classLevel` (`1` or `4` — keep strictly isolated), `subjectId`, and `term` (for English Ribbon Terms 1–3).
   - Add crisp illustrations or coded animated visual blocks in `public/images/` and `src/components/`.
   - Do **not** leave spoiled `Let's Review` answer boxes inside Learn pages — place them as clickable Practice activities.

2. **Practice (`src/data/*Activities.ts`, `src/data/chapter1Activities.ts`, `src/components/PracticeView.tsx`)**
   - Create `src/data/<subject>Chapter<N>Activities.ts` with all clickable MCQs, Fill in the Blanks, True/False, Match Pairs, and Q&A (`xp` on every question).
   - Register the chapter in `PRACTICE_CHAPTERS` inside `src/data/chapter1Activities.ts` with the **exact same `id`** as `LESSON_CHAPTERS`.
   - Import and connect its `*_QUESTIONS` and `*_MATCH_PAIRS` inside `src/components/PracticeView.tsx`.

3. **Challenge (`src/data/challengeQuestionPool.ts`)**
   - Register the new `*_QUESTIONS` map inside `ALL_ACTIVITY_QUESTION_MAPS` so Challenge duels include the chapter's questions.

4. **Exam / Create Exam (`src/data/examGenerator.ts`, `src/components/CompetitionView.tsx`)**
   - Ensure the chapter's `*_QUESTIONS` map is included in `EXAM_QUESTION_MAPS` inside `src/data/examGenerator.ts`.
   - Confirm the subject appears in **both** School Exams pill tabs and Create Exam subject pills (`English`, `Hindi`, `Malayalam`, `EVS`, `Computer`).

5. **Puzzle (`src/data/puzzleGenerator.ts`, `src/data/puzzleData.ts`)**
   - Add the chapter's `*_QUESTIONS` (and `*_MATCH_PAIRS`) to `ALL_QUESTION_SOURCES` / `MATCH_PAIRS_BY_ACTIVITY` in `src/data/puzzleGenerator.ts` so its **Letter Puzzles** (up to 4 sets, Unicode grapheme-safe for Hindi/Malayalam) are generated automatically.
   - Ensure it has **1 Image Puzzle** (either custom zero-text 1:1 jigsaw art registered in `IMAGE_PUZZLES` in `src/data/puzzleData.ts`, or a clean `imageUrl` from `LESSON_CHAPTERS` picked up automatically by `getImagePuzzlesForChapter()`).

6. **Treasure Hunt (`src/data/treasureHuntGenerator.ts`, `src/data/treasureHuntData.ts`)**
   - Add the chapter's `*_QUESTIONS` (and `*_MATCH_PAIRS`) to `ALL_QUESTION_SOURCES` / `MATCH_PAIRS_BY_ACTIVITY` in `src/data/treasureHuntGenerator.ts` so its strictly sequential **5-stop Treasure Island** (`1 → 2 → 3 → 4 → 5`) with surprise gift boxes and Grand Gift poster is generated automatically.

7. **AI Tutor & Progress**
   - Keep `id`, `subjectId`, `classLevel`, `term`, and `title` identical across `LESSON_CHAPTERS` and `PRACTICE_CHAPTERS` so progress tracking, mastery, and AI Tutor stay automatically synced.

8. **Verify & Deploy**
   - Never alter unrelated existing chapter/activity data or existing app functions.
   - Run `npm run build` (`tsc -b && vite build`) and confirm **0 errors**.
   - Commit only the intended files and push to `main` so Railway auto-redeploys.

## Low-Quota Mode (Default for New Chapters)

To keep token and quota usage low when adding chapters from uploaded textbook photos:

- **No vector/AI images:** Crop figures directly from the uploaded textbook photos into `public/images/` (no `.svg` illustrations, inline `<svg>` drawings, or `image-generator` subagents unless explicitly asked).
- **1 contact sheet for crop verification:** Stitch all newly cropped photos into a single labeled contact-sheet image (in scratch) and inspect it with **1** `read_file` call instead of reading each crop individually.
- **Reuse existing patterns & minimize reads:** Follow the latest matching chapter files directly (for Science: `src/data/scienceTerm2Chapter4Activities.ts` and `src/components/ScienceT2Ch4VisualBlocks.tsx`), read only targeted line ranges of large files (`syllabusData.ts`, `chapter1Activities.ts`, `PracticeView.tsx`), and batch independent edits in parallel.
- **Batch builds:** When adding multiple chapters in sequence, skip `npm run build` between chapters unless the user asks — run one final `npm run build` at the end of the batch.
- **No unnecessary server restarts:** Assume the user may run `npm start` / `npm run dev` in their own terminal; only start/check local servers when explicitly asked.
