import type { WordItem } from '../types';

/**
 * Sound tiles: the pieces a child builds a word from.
 *
 * A word tagged with graphemes is split the way sounds are taught, so "ship" is
 * [sh, i, p] and "rain" is [r, ai, n]. A split digraph such as a-e in "cake" is shown
 * as two tiles in writing order: [c, a, k, e]. Words not tagged yet fall back to letters.
 */
export function wordTiles(word: WordItem): string[] {
  if (!word.graphemes?.length) return word.word.split('');
  const tiles: string[] = [];
  let pendingE = false;
  for (const g of word.graphemes) {
    const split = /^([a-z])-e$/.exec(g);
    tiles.push(split ? split[1] : g);
    if (pendingE) {
      tiles.push('e');
      pendingE = false;
    }
    if (split) pendingE = true;
  }
  if (pendingE) tiles.push('e');
  return tiles;
}

/** Sounds children often mix up, used as wrong choices so the choice teaches something. */
const CONFUSABLE: Record<string, string[]> = {
  a: ['e', 'u'], e: ['i', 'a'], i: ['e', 'y'], o: ['u', 'a'], u: ['o', 'a'],
  b: ['d', 'p'], d: ['b', 't'], p: ['b', 'd'], m: ['n', 'w'], n: ['m', 'h'],
  t: ['d', 'f'], s: ['z', 'c'], c: ['k', 's'], k: ['c', 'g'], g: ['j', 'c'], f: ['v', 'th'],
  v: ['f', 'w'], w: ['v', 'y'], r: ['l', 'w'], l: ['r', 'i'], h: ['n', 'k'], j: ['g', 'y'],
  x: ['ks', 'z'], y: ['i', 'j'], z: ['s', 'x'], qu: ['kw', 'q'],
  sh: ['ch', 's'], ch: ['sh', 'j'], th: ['f', 'v'], ng: ['nk', 'n'], nk: ['ng', 'ck'],
  ck: ['k', 'c'], ll: ['l', 'ss'], ss: ['s', 'zz'], ff: ['f', 'v'], gg: ['g', 'ck'], zz: ['z', 'ss'],
  ai: ['ay', 'a'], ay: ['ai', 'a'], ee: ['ea', 'e'], ea: ['ee', 'e'], igh: ['ie', 'i'], ie: ['igh', 'y'],
  oa: ['ow', 'o'], ow: ['ou', 'oa'], ou: ['ow', 'oo'], oo: ['u', 'ue'], ue: ['oo', 'ew'], ew: ['ue', 'oo'],
  ar: ['or', 'a'], or: ['ar', 'aw'], aw: ['or', 'au'], au: ['aw', 'or'], ur: ['er', 'ir'], er: ['ur', 'ir'],
  ir: ['ur', 'er'], oi: ['oy', 'o'], oy: ['oi', 'y'], ear: ['eer', 'er'], air: ['are', 'ear'],
  are: ['air', 'ar'], ure: ['ur', 'er'], wh: ['w', 'h'], ph: ['f', 'p'], tch: ['ch', 'sh'],
  dge: ['ge', 'j'], le: ['el', 'l'], wr: ['r', 'w'], kn: ['n', 'k'], mb: ['m', 'b'],
  bb: ['b', 'dd'], dd: ['d', 'bb'], mm: ['m', 'nn'], nn: ['n', 'mm'], pp: ['p', 'bb'],
  rr: ['r', 'll'], tt: ['t', 'dd'], eigh: ['ay', 'igh'], ei: ['ee', 'ie'], ey: ['ee', 'y'],
  gn: ['n', 'g'],
};

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

/** Two wrong choices for a tile: sounds children often mix it up with. */
export function confusableTiles(tile: string, count = 2): string[] {
  const known = (CONFUSABLE[tile] ?? []).filter((t) => t !== tile);
  const fill = LETTERS.filter((l) => l !== tile && !known.includes(l));
  const out = [...known];
  while (out.length < count) out.push(fill[Math.floor(Math.random() * fill.length)]);
  return out.slice(0, count);
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * The tiles a child picks from: the word's tiles plus `extra` wrong tiles,
 * shuffled so they are not already in order.
 */
export function tileTray(word: WordItem, extra: number): string[] {
  const tiles = wordTiles(word);
  const wrong: string[] = [];
  for (const t of shuffle(tiles)) {
    if (wrong.length >= extra) break;
    const candidate = confusableTiles(t, 1)[0];
    if (!tiles.includes(candidate) && !wrong.includes(candidate)) wrong.push(candidate);
  }
  let tray = shuffle([...tiles, ...wrong]);
  if (tray.length > 1 && tray.slice(0, tiles.length).join('') === tiles.join('')) tray = tray.reverse();
  return tray;
}
