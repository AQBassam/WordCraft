/// <reference types="node" />
/**
 * Checks the word list and the phonics stages before every build.
 * Run: npm run check:words   (Node 22.18+ runs this TypeScript file directly)
 *
 * Fails the build when a word is missing its Arabic meaning, an id repeats,
 * a sentence has no blank, a word's sounds do not match its phonics stage, a misspelling is a
 * real word, two picture-game words share a picture, or a stage has too few picture-game words.
 */
import { VOCABULARY_LIST, CATEGORIES } from '../src/data/vocabulary.ts';
import { PHONICS_STAGES, GRAPHEME_STAGE, isWordOpen, joinGraphemes, stageIndex } from '../src/data/phonics.ts';
import { COMMON_SHORT_WORDS } from '../src/data/commonWords.ts';
import { GRADE1_DRAFT_WORDS } from '../src/data/grade1DraftWords.ts';
import { GRADE2_DRAFT_WORDS } from '../src/data/grade2DraftWords.ts';
import { GRADE3_DRAFT_WORDS } from '../src/data/grade3DraftWords.ts';
import { GRADE4_DRAFT_WORDS } from '../src/data/grade4DraftWords.ts';
import type { GameMode, WordItem } from '../src/types/index.ts';

/** Every word list the app has: words children see, and drafts waiting for teacher review. */
const WORD_LISTS: { name: string; words: WordItem[]; draft: boolean }[] = [
  { name: 'vocabulary', words: VOCABULARY_LIST, draft: false },
  { name: 'grade 1 draft', words: GRADE1_DRAFT_WORDS, draft: true },
  { name: 'grade 2 draft', words: GRADE2_DRAFT_WORDS, draft: true },
  { name: 'grade 3 draft', words: GRADE3_DRAFT_WORDS, draft: true },
  { name: 'grade 4 draft', words: GRADE4_DRAFT_WORDS, draft: true },
];

const GAME_MODES: GameMode[] = [
  'picture-word', 'listen-write', 'missing-letter', 'unscramble', 'choose-word', 'spelling-mistake',
  'memory-match', 'complete-sentence', 'word-builder', 'odd-one-out', 'sentence-scramble', 'word-sprint',
];

/** Words that must never appear in the app (not appropriate for Omani classrooms). */
const BLOCKED_WORDS = new Set(['pig', 'pork', 'ham', 'bacon', 'wine', 'beer']);

const ARABIC_LETTER = /[ء-ي]/;
const TASHKEEL = /[ً-ْ]/;

/** Games where the child names the picture: the picture must say the word and only that word. */
const PICTURE_GAMES: GameMode[] = ['picture-word', 'memory-match'];
const isPictureWord = (w: WordItem) => w.compatibleGames.some((g) => PICTURE_GAMES.includes(g));
/** Memory Match deals this many pairs, so a stage needs this many picture words. */
const MEMORY_MATCH_PAIRS = 4;

/** Spellings that are real words: a misspelling must not be one of them. */
const REAL_WORDS = new Set([...WORD_LISTS.flatMap((l) => l.words.map((w) => w.word)), ...COMMON_SHORT_WORDS]);

/**
 * Problems found when these checks were added, waiting for a decision with the teachers.
 * They are reported as warnings, not errors; any new problem of the same kind fails the build.
 * Remove an entry once it is fixed.
 */
const KNOWN_REAL_WORD_MISSPELLINGS = new Set([
  'bed:bad', 'rug:rag', 'pen:pan', 'pen:pin', 'bag:beg', 'bag:bug', 'dad:bad', 'red:rid', 'boat:boot',
  'cup:cap', 'bat:bet', 'pan:pen', 'map:mop', 'top:tap', 'kite:kit', 'aunt:ant', 'tap:tab',
]);
const KNOWN_SHARED_PICTURES = new Set([
  // Both words are in the app.
  '🧥', '🐶', '🐱', '🍳', '🚲', '👩', '👨', '🛌',
  // A draft word shares the picture of a word in the app (or of another draft).
  '💡', '🌊', '👦', '👧', '🌸', '🏃', '🍽️', '🦵', '🐑', '🧊',
]);

const errors: string[] = [];
const warnings: string[] = [];
const fail = (where: string, message: string) => errors.push(`${where}: ${message}`);
const warn = (where: string, message: string) => warnings.push(`${where}: ${message}`);

// ---------- Phonics stages ----------
const stageIds = new Set<string>();
const firstStageOf = new Map<string, string>();
let previous = { grade: 0, semester: 0 };
for (const stage of PHONICS_STAGES) {
  const where = `stage ${stage.id}`;
  if (stageIds.has(stage.id)) fail(where, 'id is used twice');
  stageIds.add(stage.id);
  if (stage.grade * 10 + stage.semester < previous.grade * 10 + previous.semester) {
    fail(where, 'comes after a later grade or semester; keep stages in teaching order');
  }
  previous = stage;
  for (const g of stage.graphemes) {
    const earlier = firstStageOf.get(g);
    if (earlier) fail(where, `grapheme "${g}" is already taught at ${earlier}`);
    else firstStageOf.set(g, stage.id);
  }
}

// ---------- Words ----------
const categoryIds = new Set(CATEGORIES.map((c) => c.id));
const wordIds = new Set<string>();
const wordTexts = new Map<string, string>(); // spelling -> id

for (const { name, words, draft } of WORD_LISTS) for (const item of words) {
  const where = `${name} word "${item.id}"`;

  if (wordIds.has(item.id)) fail(where, 'id is used twice (ids must be unique across all word lists)');
  wordIds.add(item.id);
  const sameSpelling = wordTexts.get(item.word);
  // A new draft must not repeat a word the app already has (the app itself has orange / orange-color).
  if (draft && sameSpelling) fail(where, `"${item.word}" is already in the app as "${sameSpelling}"`);
  wordTexts.set(item.word, item.id);
  if (draft && (!item.stage || !item.graphemes)) fail(where, 'draft words must have a stage and graphemes');

  if (!/^[a-z]+$/.test(item.word)) fail(where, `word "${item.word}" should be lowercase letters only`);
  if (BLOCKED_WORDS.has(item.word)) fail(where, 'this word is not allowed in the app');
  if (!categoryIds.has(item.category)) fail(where, `unknown category "${item.category}"`);
  if (![1, 2, 3, 4].includes(item.difficulty)) fail(where, `difficulty must be 1-4, not ${item.difficulty}`);

  const ar = item.arabicMeaning?.trim();
  if (!ar) fail(where, 'missing Arabic meaning');
  else if (!ARABIC_LETTER.test(ar)) fail(where, `Arabic meaning "${ar}" has no Arabic letters`);
  else if (!TASHKEEL.test(ar)) fail(where, `Arabic meaning "${ar}" needs tashkeel`);

  const blanks = item.sentenceBlank.split('_____').length - 1;
  if (blanks !== 1) fail(where, `sentenceBlank must contain "_____" once (found ${blanks})`);
  if (!item.sampleSentence.toLowerCase().includes(item.word)) {
    fail(where, 'sampleSentence does not contain the word');
  }

  if (item.commonMisspellings.length === 0) fail(where, 'add at least one common misspelling');
  for (const m of item.commonMisspellings) {
    if (m.toLowerCase() === item.word) fail(where, `misspelling "${m}" is the correct spelling`);
    else if (REAL_WORDS.has(m.toLowerCase())) {
      const report = KNOWN_REAL_WORD_MISSPELLINGS.has(`${item.id}:${m}`) ? warn : fail;
      report(where, `misspelling "${m}" is a real word; use a non-word`);
    }
  }

  if (item.compatibleGames.length === 0) fail(where, 'compatibleGames is empty');
  for (const mode of item.compatibleGames) {
    if (!GAME_MODES.includes(mode)) fail(where, `unknown game "${mode}"`);
  }
  if (!item.iconEmoji.trim()) fail(where, 'missing iconEmoji');

  // Phonics fields are optional while words are being tagged, but must agree when present.
  const hasPhonics = item.graphemes || item.stage || item.pattern || item.tricky;
  if (!hasPhonics) continue;

  if (!item.stage) fail(where, 'has phonics fields but no stage');
  else if (stageIndex(item.stage) < 0) fail(where, `unknown stage "${item.stage}"`);

  if (!item.graphemes?.length) {
    fail(where, 'has phonics fields but no graphemes');
    continue;
  }
  const joined = joinGraphemes(item.graphemes);
  if (joined !== item.word) {
    fail(where, `graphemes [${item.graphemes.join(', ')}] spell "${joined}", not "${item.word}"`);
  }
  if (item.pattern && !item.graphemes.includes(item.pattern)) {
    fail(where, `pattern "${item.pattern}" is not one of its graphemes`);
  }
  if (!item.tricky && item.stage) {
    const wordStage = stageIndex(item.stage);
    for (const g of item.graphemes) {
      const taughtAt = GRAPHEME_STAGE.get(g);
      if (!taughtAt) fail(where, `grapheme "${g}" is not taught at any stage`);
      else if (stageIndex(taughtAt) > wordStage) {
        fail(where, `uses "${g}" (taught at ${taughtAt}) before its stage ${item.stage}`);
      }
    }
  }
}

// ---------- Pictures ----------
// Two picture-game words with the same picture (milk and glass were both 🥛) give a child two
// right answers, and two identical cards in Memory Match. Words spelled the same may share one.
const pictureOwner = new Map<string, WordItem>();
for (const { words } of WORD_LISTS) for (const item of words.filter(isPictureWord)) {
  const owner = pictureOwner.get(item.iconEmoji);
  if (owner && owner.word !== item.word) {
    const report = KNOWN_SHARED_PICTURES.has(item.iconEmoji) ? warn : fail;
    report(`word "${item.id}"`, `picture ${item.iconEmoji} is also "${owner.id}"'s; take one of them out of the picture games`);
  } else if (!owner) pictureOwner.set(item.iconEmoji, item);
}

// Memory Match needs enough taught picture words at every stage that has enough words at all.
for (const stage of PHONICS_STAGES) {
  const open = VOCABULARY_LIST.filter((w) => isWordOpen(w, stage.id));
  if (open.length < MEMORY_MATCH_PAIRS) continue;
  const pictures = open.filter((w) => w.compatibleGames.includes('memory-match')).length;
  if (pictures < MEMORY_MATCH_PAIRS) {
    fail(`stage ${stage.id}`, `only ${pictures} Memory Match words are open; it needs ${MEMORY_MATCH_PAIRS}`);
  }
}

// ---------- Report ----------
const tagged = VOCABULARY_LIST.filter((w) => w.stage).length;
if (warnings.length > 0) {
  console.warn(`${warnings.length} known problem(s) to fix with the teachers:`);
  for (const w of warnings) console.warn(`  - ${w}`);
}
if (errors.length > 0) {
  console.error(`Vocabulary check failed with ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exitCode = 1;
} else {
  console.log(
    `Vocabulary check passed: ${VOCABULARY_LIST.length} words (${tagged} tagged with a phonics stage), ` +
      `${GRADE1_DRAFT_WORDS.length} + ${GRADE2_DRAFT_WORDS.length} + ${GRADE3_DRAFT_WORDS.length} + ${GRADE4_DRAFT_WORDS.length} draft words (Grades 1-4), ${PHONICS_STAGES.length} phonics stages.`
  );
}
