import type { WordCategory, WordItem } from '../types';

/**
 * Topics close enough that a child could fairly say a word belongs to either
 * (a pillow is "home" and a blanket is "everyday"). The odd word never comes from a topic
 * close to the group's, so there is only one right answer.
 */
const CLOSE_TOPICS: Partial<Record<WordCategory, WordCategory[]>> = {
  home: ['everyday', 'school'],
  everyday: ['home', 'school', 'clothing'],
  school: ['home', 'everyday'],
  clothing: ['everyday'],
  food: ['colors'], // orange is both
  colors: ['food'],
};

const shuffle = <T,>(items: T[]): T[] => [...items].sort(() => 0.5 - Math.random());

export interface OddOneOutGroup {
  /** The current word and two more from its topic. */
  same: WordItem[];
  /** A word from a clearly different topic. */
  odd: WordItem;
}

/**
 * Choose the four words of an Odd-One-Out round.
 *
 * Words come from `open` (the words the class has been taught) first, and from `all` only when
 * the taught words are too few, so children mostly read words whose sounds they know.
 */
export function pickOddOneOutGroup(current: WordItem, open: WordItem[], all: WordItem[]): OddOneOutGroup {
  const topic = current.category;

  const sameTopic = (w: WordItem) => w.category === topic && w.id !== current.id && w.word !== current.word;
  const sameOpen = shuffle(open.filter(sameTopic));
  const sameMore = shuffle(all.filter((w) => sameTopic(w) && !sameOpen.includes(w)));
  const same = [current];
  for (const w of [...sameOpen, ...sameMore]) {
    if (same.length === 3) break;
    if (!same.some((s) => s.word === w.word)) same.push(w);
  }

  const close = CLOSE_TOPICS[topic] ?? [];
  const isOdd = (w: WordItem) =>
    w.category !== topic && !close.includes(w.category) && !same.some((s) => s.word === w.word);
  const odd = shuffle(open.filter(isOdd))[0] ?? shuffle(all.filter(isOdd))[0];

  return { same, odd };
}
