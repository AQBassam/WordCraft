import type { GameMode, WordItem } from '../types';

/**
 * New Grade 1 words, written for WordCraft, waiting for review by pilot teachers.
 *
 * They are NOT in VOCABULARY_LIST yet, so children do not see them. A teacher checks each
 * word's Arabic meaning, sentence and picture (see docs/word-review/grade-1.md); approved words
 * then move into src/data/vocabulary.ts.
 *
 * Together with the tagged words already in VOCABULARY_LIST, they give every Grade 1 phonics
 * stage some words a child can sound out.
 */
const G1_GAMES: GameMode[] = [
  'picture-word', 'listen-write', 'missing-letter', 'unscramble', 'choose-word',
  'spelling-mistake', 'memory-match', 'complete-sentence', 'word-builder',
];

export const GRADE1_DRAFT_WORDS: WordItem[] = [
  // ---------- g1-s1-1: s a t p ----------
  {
    id: 'tap', word: 'tap', category: 'home', difficulty: 1, phoneticGuide: '/tæp/',
    definition: 'The part of a sink that water comes out of.',
    arabicMeaning: 'صُنْبُور',
    sampleSentence: 'I turn off the tap to save water.',
    sentenceBlank: 'I turn off the _____ to save water.',
    commonMisspellings: ['tapp', 'tep', 'tpa'],
    compatibleGames: G1_GAMES, iconEmoji: '🚰', themeColor: 'sky',
    graphemes: ['t', 'a', 'p'], stage: 'g1-s1-1', pattern: 't',
  },

  // ---------- g1-s1-2: i n m d ----------
  {
    id: 'pin', word: 'pin', category: 'school', difficulty: 1, phoneticGuide: '/pɪn/',
    definition: 'A small sharp piece of metal that holds paper on a board.',
    arabicMeaning: 'دَبُّوس',
    sampleSentence: 'My teacher put my picture on the board with a pin.',
    sentenceBlank: 'My teacher put my picture on the board with a _____.',
    commonMisspellings: ['pinn', 'pn', 'pim'],
    compatibleGames: G1_GAMES, iconEmoji: '📌', themeColor: 'purple',
    graphemes: ['p', 'i', 'n'], stage: 'g1-s1-2', pattern: 'i',
  },
  {
    id: 'sad', word: 'sad', category: 'everyday', difficulty: 1, phoneticGuide: '/sæd/',
    definition: 'How you feel when you want to cry.',
    arabicMeaning: 'حَزِين',
    sampleSentence: 'The boy is sad because his toy is broken.',
    sentenceBlank: 'The boy is _____ because his toy is broken.',
    commonMisspellings: ['sadd', 'sed', 'sab'],
    compatibleGames: G1_GAMES, iconEmoji: '😢', themeColor: 'amber',
    graphemes: ['s', 'a', 'd'], stage: 'g1-s1-2', pattern: 'd',
  },

  // ---------- g1-s1-3: g o c k ck ----------
  {
    id: 'can', word: 'can', category: 'food', difficulty: 1, phoneticGuide: '/kæn/',
    definition: 'A metal tin that keeps food or juice inside.',
    arabicMeaning: 'عُلْبَة',
    sampleSentence: 'Mum opened a can of beans for lunch.',
    sentenceBlank: 'Mum opened a _____ of beans for lunch.',
    commonMisspellings: ['kan', 'cann', 'cen'],
    compatibleGames: G1_GAMES, iconEmoji: '🥫', themeColor: 'rose',
    graphemes: ['c', 'a', 'n'], stage: 'g1-s1-3', pattern: 'c',
  },

  // ---------- g1-s1-4: e u r ----------
  {
    id: 'nut', word: 'nut', category: 'food', difficulty: 1, phoneticGuide: '/nʌt/',
    definition: 'A small hard seed that we crack open and eat.',
    arabicMeaning: 'حَبَّةُ مُكَسَّرَات',
    sampleSentence: 'Grandpa gave me a nut and two dates.',
    sentenceBlank: 'Grandpa gave me a _____ and two dates.',
    commonMisspellings: ['nutt', 'nat', 'nuy'],
    compatibleGames: G1_GAMES, iconEmoji: '🥜', themeColor: 'rose',
    graphemes: ['n', 'u', 't'], stage: 'g1-s1-4', pattern: 'u',
  },
  {
    id: 'ten', word: 'ten', category: 'everyday', difficulty: 1, phoneticGuide: '/ten/',
    definition: 'The number after nine.',
    arabicMeaning: 'عَشَرَة',
    sampleSentence: 'I have ten fingers on my hands.',
    sentenceBlank: 'I have _____ fingers on my hands.',
    commonMisspellings: ['tenn', 'tn', 'tem'],
    compatibleGames: G1_GAMES, iconEmoji: '🔟', themeColor: 'amber',
    graphemes: ['t', 'e', 'n'], stage: 'g1-s1-4', pattern: 'e',
  },
  {
    id: 'run', word: 'run', category: 'everyday', difficulty: 1, phoneticGuide: '/rʌn/',
    definition: 'To move your legs very fast.',
    arabicMeaning: 'يَرْكُض',
    sampleSentence: 'We run in the school yard at break time.',
    sentenceBlank: 'We _____ in the school yard at break time.',
    commonMisspellings: ['runn', 'ron', 'rnu'],
    compatibleGames: G1_GAMES, iconEmoji: '🏃', themeColor: 'amber',
    graphemes: ['r', 'u', 'n'], stage: 'g1-s1-4', pattern: 'r',
  },

  // ---------- g1-s1-5: h b f l, double letters ----------
  {
    id: 'hen', word: 'hen', category: 'animals', difficulty: 1, phoneticGuide: '/hen/',
    definition: 'A mother chicken that lays eggs.',
    arabicMeaning: 'دَجَاجَة',
    sampleSentence: 'The hen sits on her eggs.',
    sentenceBlank: 'The _____ sits on her eggs.',
    commonMisspellings: ['henn', 'hin', 'hne'],
    compatibleGames: G1_GAMES, iconEmoji: '🐔', themeColor: 'amber',
    graphemes: ['h', 'e', 'n'], stage: 'g1-s1-5', pattern: 'h',
  },
  {
    id: 'hill', word: 'hill', category: 'nature', difficulty: 1, phoneticGuide: '/hɪl/',
    definition: 'A small mountain.',
    arabicMeaning: 'تَلّ',
    sampleSentence: 'We climbed the hill to see the sea.',
    sentenceBlank: 'We climbed the _____ to see the sea.',
    commonMisspellings: ['hil', 'hiil', 'hilll'],
    compatibleGames: G1_GAMES, iconEmoji: '⛰️', themeColor: 'emerald',
    graphemes: ['h', 'i', 'll'], stage: 'g1-s1-5', pattern: 'll',
  },
  {
    id: 'bug', word: 'bug', category: 'animals', difficulty: 1, phoneticGuide: '/bʌɡ/',
    definition: 'A very small insect.',
    arabicMeaning: 'حَشَرَة',
    sampleSentence: 'A little bug walked on the green leaf.',
    sentenceBlank: 'A little _____ walked on the green leaf.',
    commonMisspellings: ['bugg', 'bgu', 'buq'],
    compatibleGames: G1_GAMES, iconEmoji: '🐛', themeColor: 'amber',
    graphemes: ['b', 'u', 'g'], stage: 'g1-s1-5', pattern: 'b',
  },
  {
    id: 'hug', word: 'hug', category: 'family', difficulty: 1, phoneticGuide: '/hʌɡ/',
    definition: 'To hold someone close with your arms.',
    arabicMeaning: 'عِنَاق',
    sampleSentence: 'I give my grandmother a big hug.',
    sentenceBlank: 'I give my grandmother a big _____.',
    commonMisspellings: ['hugg', 'hag', 'hgu'],
    compatibleGames: G1_GAMES, iconEmoji: '🤗', themeColor: 'pink',
    graphemes: ['h', 'u', 'g'], stage: 'g1-s1-5', pattern: 'h',
  },

  // ---------- g1-s2-1: j v w x ----------
  {
    id: 'six', word: 'six', category: 'everyday', difficulty: 1, phoneticGuide: '/sɪks/',
    definition: 'The number after five.',
    arabicMeaning: 'سِتَّة',
    sampleSentence: 'There are six dates on my plate.',
    sentenceBlank: 'There are _____ dates on my plate.',
    commonMisspellings: ['siks', 'sixe', 'sicks'],
    compatibleGames: G1_GAMES, iconEmoji: '6️⃣', themeColor: 'amber',
    graphemes: ['s', 'i', 'x'], stage: 'g1-s2-1', pattern: 'x',
  },
  {
    id: 'web', word: 'web', category: 'animals', difficulty: 1, phoneticGuide: '/web/',
    definition: 'The thin net a spider makes to catch flies.',
    arabicMeaning: 'بَيْتُ الْعَنْكَبُوت',
    sampleSentence: 'The spider sits in the middle of its web.',
    sentenceBlank: 'The spider sits in the middle of its _____.',
    commonMisspellings: ['wep', 'webb', 'weeb'],
    compatibleGames: G1_GAMES, iconEmoji: '🕸️', themeColor: 'amber',
    graphemes: ['w', 'e', 'b'], stage: 'g1-s2-1', pattern: 'w',
  },
  {
    id: 'win', word: 'win', category: 'everyday', difficulty: 1, phoneticGuide: '/wɪn/',
    definition: 'To come first in a game or a race.',
    arabicMeaning: 'يَفُوز',
    sampleSentence: 'I hope our team will win the race.',
    sentenceBlank: 'I hope our team will _____ the race.',
    commonMisspellings: ['winn', 'wen', 'wni'],
    compatibleGames: G1_GAMES, iconEmoji: '🏆', themeColor: 'amber',
    graphemes: ['w', 'i', 'n'], stage: 'g1-s2-1', pattern: 'w',
  },

  // ---------- g1-s2-3: sh ch th ng nk ----------
  {
    id: 'shell', word: 'shell', category: 'nature', difficulty: 1, phoneticGuide: '/ʃel/',
    definition: 'The hard cover of a small sea animal. We find shells on the beach.',
    arabicMeaning: 'صَدَفَة',
    sampleSentence: 'I found a pretty shell on the beach.',
    sentenceBlank: 'I found a pretty _____ on the beach.',
    commonMisspellings: ['shel', 'chell', 'shal'],
    compatibleGames: G1_GAMES, iconEmoji: '🐚', themeColor: 'emerald',
    graphemes: ['sh', 'e', 'll'], stage: 'g1-s2-3', pattern: 'sh',
  },
  {
    id: 'chick', word: 'chick', category: 'animals', difficulty: 1, phoneticGuide: '/tʃɪk/',
    definition: 'A baby chicken.',
    arabicMeaning: 'كَتْكُوت',
    sampleSentence: 'The little yellow chick says cheep.',
    sentenceBlank: 'The little yellow _____ says cheep.',
    commonMisspellings: ['chik', 'chic', 'shick'],
    compatibleGames: G1_GAMES, iconEmoji: '🐥', themeColor: 'amber',
    graphemes: ['ch', 'i', 'ck'], stage: 'g1-s2-3', pattern: 'ch',
  },
  {
    id: 'bath', word: 'bath', category: 'home', difficulty: 1, phoneticGuide: '/bɑːθ/',
    definition: 'A long tub that we fill with water to wash our body.',
    arabicMeaning: 'حَوْضُ الِاسْتِحْمَام',
    sampleSentence: 'The baby has a warm bath every night.',
    sentenceBlank: 'The baby has a warm _____ every night.',
    commonMisspellings: ['baf', 'bth', 'barth'],
    compatibleGames: G1_GAMES, iconEmoji: '🛁', themeColor: 'sky',
    graphemes: ['b', 'a', 'th'], stage: 'g1-s2-3', pattern: 'th',
  },
  {
    id: 'king', word: 'king', category: 'family', difficulty: 1, phoneticGuide: '/kɪŋ/',
    definition: 'A man who rules a country in a story.',
    arabicMeaning: 'مَلِك',
    sampleSentence: 'The king in the story lives in a big castle.',
    sentenceBlank: 'The _____ in the story lives in a big castle.',
    commonMisspellings: ['keng', 'kinng', 'cing'],
    compatibleGames: G1_GAMES, iconEmoji: '🤴', themeColor: 'pink',
    graphemes: ['k', 'i', 'ng'], stage: 'g1-s2-3', pattern: 'ng',
  },
  {
    id: 'shop', word: 'shop', category: 'everyday', difficulty: 1, phoneticGuide: '/ʃɒp/',
    definition: 'A place where we buy things.',
    arabicMeaning: 'دُكَّان',
    sampleSentence: 'We buy bread from the shop near our house.',
    sentenceBlank: 'We buy bread from the _____ near our house.',
    commonMisspellings: ['shopp', 'shup', 'sop'],
    compatibleGames: G1_GAMES, iconEmoji: '🏪', themeColor: 'amber',
    graphemes: ['sh', 'o', 'p'], stage: 'g1-s2-3', pattern: 'sh',
  },

  // ---------- g1-s2-4: two consonants together ----------
  {
    id: 'tent', word: 'tent', category: 'everyday', difficulty: 1, phoneticGuide: '/tent/',
    definition: 'A cloth house that you can carry and put up outside.',
    arabicMeaning: 'خَيْمَة',
    sampleSentence: 'We slept in a tent in the desert.',
    sentenceBlank: 'We slept in a _____ in the desert.',
    commonMisspellings: ['tet', 'tentt', 'tant'],
    compatibleGames: G1_GAMES, iconEmoji: '⛺', themeColor: 'amber',
    graphemes: ['t', 'e', 'n', 't'], stage: 'g1-s2-4',
  },
  {
    id: 'drum', word: 'drum', category: 'everyday', difficulty: 1, phoneticGuide: '/drʌm/',
    definition: 'A musical instrument that you hit to make a beat.',
    arabicMeaning: 'طَبْل',
    sampleSentence: 'He plays the drum at the school show.',
    sentenceBlank: 'He plays the _____ at the school show.',
    commonMisspellings: ['drumm', 'drom', 'durm'],
    compatibleGames: G1_GAMES, iconEmoji: '🥁', themeColor: 'amber',
    graphemes: ['d', 'r', 'u', 'm'], stage: 'g1-s2-4',
  },
  {
    id: 'crab', word: 'crab', category: 'animals', difficulty: 1, phoneticGuide: '/kræb/',
    definition: 'A sea animal with a hard shell and two big claws.',
    arabicMeaning: 'سَرَطَانُ الْبَحْر',
    sampleSentence: 'A little crab ran across the sand.',
    sentenceBlank: 'A little _____ ran across the sand.',
    commonMisspellings: ['krab', 'crabb', 'crob'],
    compatibleGames: G1_GAMES, iconEmoji: '🦀', themeColor: 'amber',
    graphemes: ['c', 'r', 'a', 'b'], stage: 'g1-s2-4',
  },
  {
    id: 'ant', word: 'ant', category: 'animals', difficulty: 1, phoneticGuide: '/ænt/',
    definition: 'A tiny insect that lives with many other ants.',
    arabicMeaning: 'نَمْلَة',
    sampleSentence: 'An ant carried a crumb of bread.',
    sentenceBlank: 'An _____ carried a crumb of bread.',
    commonMisspellings: ['annt', 'ent', 'andt'],
    compatibleGames: G1_GAMES, iconEmoji: '🐜', themeColor: 'amber',
    graphemes: ['a', 'n', 't'], stage: 'g1-s2-4',
  },
];
