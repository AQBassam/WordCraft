import type { PhonicsStage, WordItem } from '../types';

/**
 * The order in which sounds (graphemes) are taught across Cycle One, Grades 1–4.
 *
 * This follows the usual systematic synthetic phonics order: single letters first,
 * then two-letter sounds, long vowel sounds, split digraphs ("a-e" as in cake),
 * alternative spellings and silent letters. Stage names and examples are our own.
 *
 * A word is open to a child once the teacher has reached the word's `stage`
 * (see `WordItem.stage`). Order in this array is teaching order.
 *
 * Grapheme notation:
 * - one string per sound as it is written: 'sh', 'ai', 'igh', 'ck';
 * - a split digraph is written with a hyphen, 'a-e', and stands where the vowel is:
 *   cake = ['c', 'a-e', 'k'], bike = ['b', 'i-e', 'k'].
 */
export const PHONICS_STAGES: PhonicsStage[] = [
  // ---------- Grade 1, semester 1: single letters ----------
  { id: 'g1-s1-1', grade: 1, semester: 1, label: 'First sounds', example: 'sat, tap', graphemes: ['s', 'a', 't', 'p'], trickyWords: [] },
  { id: 'g1-s1-2', grade: 1, semester: 1, label: 'More letters', example: 'pin, man', graphemes: ['i', 'n', 'm', 'd'], trickyWords: ['the', 'to'] },
  { id: 'g1-s1-3', grade: 1, semester: 1, label: 'g, o, c, k, ck', example: 'dog, sock', graphemes: ['g', 'o', 'c', 'k', 'ck'], trickyWords: [] },
  { id: 'g1-s1-4', grade: 1, semester: 1, label: 'e, u, r', example: 'red, sun', graphemes: ['e', 'u', 'r'], trickyWords: ['I', 'no', 'go'] },
  { id: 'g1-s1-5', grade: 1, semester: 1, label: 'h, b, f, l and double letters', example: 'hat, bell', graphemes: ['h', 'b', 'f', 'ff', 'l', 'll', 'ss', 'gg'], trickyWords: ['into'] },

  // ---------- Grade 1, semester 2: last letters, first digraphs, blends ----------
  { id: 'g1-s2-1', grade: 1, semester: 2, label: 'j, v, w, x', example: 'jam, box', graphemes: ['j', 'v', 'w', 'x'], trickyWords: [] },
  { id: 'g1-s2-2', grade: 1, semester: 2, label: 'y, z, qu', example: 'yes, zip', graphemes: ['y', 'z', 'zz', 'qu'], trickyWords: ['he', 'she', 'we', 'me', 'be'] },
  { id: 'g1-s2-3', grade: 1, semester: 2, label: 'sh, ch, th, ng, nk', example: 'fish, ring', graphemes: ['sh', 'ch', 'th', 'ng', 'nk'], trickyWords: ['was', 'you', 'they', 'all', 'are', 'my', 'her'] },
  { id: 'g1-s2-4', grade: 1, semester: 2, label: 'Two consonants together', example: 'frog, milk', graphemes: [], trickyWords: [] },

  // ---------- Grade 2, semester 1: long vowel sounds ----------
  { id: 'g2-s1-1', grade: 2, semester: 1, label: 'ai, ee, igh, oa', example: 'rain, tree', graphemes: ['ai', 'ee', 'igh', 'oa'], trickyWords: ['said', 'have', 'like', 'so', 'do'] },
  { id: 'g2-s1-2', grade: 2, semester: 1, label: 'oo, ar, or, ur', example: 'moon, star', graphemes: ['oo', 'ar', 'or', 'ur'], trickyWords: ['some', 'come'] },
  { id: 'g2-s1-3', grade: 2, semester: 1, label: 'ow, oi, ear, air, er', example: 'cow, chair', graphemes: ['ow', 'oi', 'ear', 'air', 'er'], trickyWords: ['were', 'there', 'one', 'little'] },
  { id: 'g2-s1-4', grade: 2, semester: 1, label: 'Magic e: a-e, i-e, o-e, u-e, e-e', example: 'cake, bike', graphemes: ['a-e', 'i-e', 'o-e', 'u-e', 'e-e'], trickyWords: ['when', 'what', 'out'] },

  // ---------- Grade 2, semester 2: more vowel spellings ----------
  { id: 'g2-s2-1', grade: 2, semester: 2, label: 'ay, ou, ie, ea', example: 'play, cloud', graphemes: ['ay', 'ou', 'ie', 'ea'], trickyWords: ['oh', 'their', 'people'] },
  { id: 'g2-s2-2', grade: 2, semester: 2, label: 'oy, ir, ue, aw', example: 'toy, bird', graphemes: ['oy', 'ir', 'ue', 'aw'], trickyWords: ['could', 'would', 'should'] },
  { id: 'g2-s2-3', grade: 2, semester: 2, label: 'wh, ph, ew, oe, au', example: 'whale, phone', graphemes: ['wh', 'ph', 'ew', 'oe', 'au'], trickyWords: ['water', 'where', 'who'] },

  // ---------- Grade 3: longer words ----------
  { id: 'g3-s1-1', grade: 3, semester: 1, label: 'ure, are, tch', example: 'picture, watch', graphemes: ['ure', 'are', 'tch'], trickyWords: ['friend', 'school'] },
  { id: 'g3-s1-2', grade: 3, semester: 1, label: 'Three consonants together', example: 'string, spring', graphemes: [], trickyWords: ['once', 'any', 'many'] },
  { id: 'g3-s2-1', grade: 3, semester: 2, label: 'Word endings -s, -es, -ed, -ing, -le, double letters', example: 'swimming, apple', graphemes: ['le', 'bb', 'dd', 'mm', 'nn', 'pp', 'rr', 'tt'], trickyWords: ['again', 'half'] },
  { id: 'g3-s2-2', grade: 3, semester: 2, label: 'Two-syllable words', example: 'garden, rabbit', graphemes: [], trickyWords: ['eye', 'because'] },

  // ---------- Grade 4: alternative spellings and silent letters ----------
  { id: 'g4-s1-1', grade: 4, semester: 1, label: 'eigh, ei, ey', example: 'eight, they', graphemes: ['eigh', 'ei', 'ey'], trickyWords: ['busy', 'beautiful'] },
  { id: 'g4-s1-2', grade: 4, semester: 1, label: 'One sound, many spellings', example: 'fly, light, pie', graphemes: [], trickyWords: ['pretty', 'clothes'] },
  { id: 'g4-s2-1', grade: 4, semester: 2, label: 'Silent letters wr, kn, mb, gn', example: 'write, lamb', graphemes: ['wr', 'kn', 'mb', 'gn'], trickyWords: ['answer', 'island'] },
  { id: 'g4-s2-2', grade: 4, semester: 2, label: 'Soft c and g, dge', example: 'rice, bridge', graphemes: ['dge'], trickyWords: ['through', 'thought'] },
];

const STAGE_ORDER = new Map(PHONICS_STAGES.map((stage, index) => [stage.id, index]));

/** Position of a stage in teaching order, or -1 if the id is unknown. */
export function stageIndex(stageId: string): number {
  return STAGE_ORDER.get(stageId) ?? -1;
}

/** The stage at which each grapheme is first taught. */
export const GRAPHEME_STAGE: ReadonlyMap<string, string> = new Map(
  PHONICS_STAGES.flatMap((stage) => stage.graphemes.map((g) => [g, stage.id] as [string, string]))
);

/**
 * Rebuild the written word from its graphemes.
 * A split digraph 'a-e' writes 'a' in place and its 'e' after the next grapheme:
 * ['c', 'a-e', 'k'] -> 'cake'.
 */
export function joinGraphemes(graphemes: string[]): string {
  let out = '';
  let pendingE = false;
  for (const g of graphemes) {
    const split = /^([a-z])-e$/.exec(g);
    out += split ? split[1] : g;
    if (pendingE) {
      out += 'e';
      pendingE = false;
    }
    if (split) pendingE = true;
  }
  return pendingE ? out + 'e' : out;
}

/** True when a child taught up to `reachedStageId` can be given this word. */
export function isWordOpen(word: Pick<WordItem, 'stage'>, reachedStageId: string): boolean {
  if (!word.stage) return false;
  const reached = stageIndex(reachedStageId);
  const needed = stageIndex(word.stage);
  return reached >= 0 && needed >= 0 && needed <= reached;
}
