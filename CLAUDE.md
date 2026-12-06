# WordCraft Junior

English spelling and early-literacy games for children in Grades 1–4 (Cycle One, Oman), with the
Arabic meaning of every word. Open source under MIT; part of BassamAI Lab
(https://bassamailab.xyz). Repo: https://github.com/AQBassam/WordCraft.

## Status: in a school pilot

The app is being piloted in 3 Cycle One schools in Oman with 15 English teachers. Real children
use it, so:

- keep `main` working; do changes on a branch and merge only after `npm run lint` and
  `npm run build` pass;
- treat teacher feedback (wrong word, wrong Arabic meaning, confusing game) as the top priority;
- a public release on a `bassamailab.xyz` subdomain is planned.

## Privacy rule (non-negotiable)

Children use this app. It must stay:

- **no server**: a static site only (`dist/`), no backend, no API routes;
- **no accounts**: no sign-in, no names, no personal data collected;
- **no trackers**: no analytics, telemetry, error reporting services or ads;
- **no third-party requests**: no CDNs, Google Fonts, external images or APIs at runtime.
  Fonts are bundled via Fontsource; speech uses the browser's built-in `speechSynthesis`.

Progress and settings live only in `localStorage` on the device. Before adding a dependency,
check that it makes no network requests. Never put children's names or data in issues, commits
or test fixtures.

## Stack

React 19, TypeScript, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `motion` for animation,
`lucide-react` icons, `canvas-confetti`. No router and no state library: `src/App.tsx` switches
screens with a `ScreenType` state.

## Commands

Use **npm** (not bun; `package-lock.json` is the lockfile). On this Windows machine npm fails in
Git Bash, so run npm from **PowerShell**.

```powershell
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit (type-check only, there is no ESLint)
npm run check:words  # check the word list and phonics stages
npm run review:words # rewrite docs/word-review/grade-1.md and grade-2.md, the teacher review sheets
npm run build    # runs check:words, then builds the static site in dist/
npm run preview  # serve dist/
```

There are no automated tests yet. Check a change by running `lint`, `build` (which fails if
`scripts/check-vocabulary.ts` finds a problem in the words), and playing the affected game in
the browser.

## Layout

- `src/data/vocabulary.ts`: **all words** (`VOCABULARY_LIST`, 146 words), the 11 themes
  (`CATEGORIES`) and the 4 levels (`LEVEL_DESCRIPTIONS`).
- `src/data/phonics.ts`: `PHONICS_STAGES`, the order sounds are taught from Grade 1 to Grade 4,
  and helpers (`joinGraphemes`, `isWordOpen`). Progression is by sound first, theme second.
- `src/data/grade1DraftWords.ts` and `grade2DraftWords.ts`: new words waiting for teacher
  review. They are not in `VOCABULARY_LIST`, so children don't see them. Once a teacher approves
  a word in `docs/word-review/grade-1.md` or `grade-2.md`, move it into `vocabulary.ts`.
- `src/types/index.ts`: `WordItem`, `WordCategory`, `GameMode` (12 games), `AppSettings`,
  `UserProgress`, `ScreenType`.
- `src/components/games/`: one component per game mode.
- `src/screens/`: Home, GameSelect, Game, Results, Journey, Settings, TeacherDashboard.
- `src/services/`: `progressService` (progress in `localStorage` key
  `wordcraft_jr_progress_v2`), `settingsService` (`wordcraft_jr_settings_v3`, copied once from
  v2), `wordPoolService` (which words are open at the phonics stage the teacher set in the
  dashboard; all words when it is off), `soundService`, `speechService` (browser text-to-speech).
- `src/utils/spellingValidation.ts`: answer checking.
- `src/utils/soundTiles.ts` and `src/components/SoundTileAnswer.tsx`: sound tiles (one tile per
  grapheme, e.g. `sh`). When the teacher's stage is Grade 1–2, children build words from tiles
  instead of typing and the sentence games are hidden (`wordPoolService.isEarlyGrade()`).

## Editing vocabulary

Each `WordItem` needs: a unique `id`, `word`, `category`, `difficulty` (1–4), `phoneticGuide`,
a child-friendly `definition` and `sampleSentence` for Grades 1–4, a `sentenceBlank` with
`_____` in place of the word, an `arabicMeaning` **with diacritics (tashkeel)**, realistic
`commonMisspellings`, `compatibleGames`, `iconEmoji` and `themeColor`. Keep words concrete,
picturable and culturally appropriate for Omani classrooms.

Phonics fields (optional while words are being tagged): `graphemes` (the word split into sounds;
a split digraph is one item, cake = `['c', 'a-e', 'k']`), `stage` (a `PHONICS_STAGES` id),
`pattern` (the sound it practises) and `tricky` (a sight word). A word may only use sounds taught
at or before its stage, unless it is `tricky`. Write our own words: never copy word lists, unit
titles or pictures from the Ministry's Pearson textbooks.

If you change the shape of stored progress or settings, bump the storage key version and
migrate old data rather than losing children's progress.

## Conventions

- UI text for children is in English; Arabic appears as word meanings. Docs (README) are
  bilingual English/Arabic; the maintainer writes in Arabic.
- Keep accessibility settings working: high contrast, dyslexia font, reduced motion,
  on-screen keyboard, uppercase keys, speech rate.
- Small pull requests; describe what changed and why (see `CONTRIBUTING.md`).
