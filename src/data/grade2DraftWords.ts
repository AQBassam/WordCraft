import type { GameMode, WordItem } from '../types';

/**
 * New Grade 2 words, written for WordCraft, waiting for review by pilot teachers.
 *
 * They are NOT in VOCABULARY_LIST yet, so children do not see them. A teacher checks each
 * word's Arabic meaning, sentence and picture (see docs/word-review/grade-2.md); approved words
 * then move into src/data/vocabulary.ts.
 *
 * Together with the words already in VOCABULARY_LIST that are tagged with a Grade 2 stage
 * (rain, moon, cake, cloud, bird ...), they give every Grade 2 phonics stage words a child can
 * sound out.
 */
const G2_GAMES: GameMode[] = [
  'picture-word', 'listen-write', 'missing-letter', 'unscramble', 'choose-word',
  'spelling-mistake', 'memory-match', 'complete-sentence', 'word-builder',
];

/** For words no emoji shows clearly: no games where the child must name a picture. */
const G2_NO_PICTURE_GAMES: GameMode[] = G2_GAMES.filter(
  (mode) => mode !== 'picture-word' && mode !== 'memory-match'
);

export const GRADE2_DRAFT_WORDS: WordItem[] = [
  // ---------- g2-s1-1: ai ee igh oa ----------
  {
    id: 'light', word: 'light', category: 'home', difficulty: 2, phoneticGuide: '/laɪt/',
    definition: 'It shines in the room so we can see at night.',
    arabicMeaning: 'ضَوْء',
    sampleSentence: 'Please turn on the light, it is dark.',
    sentenceBlank: 'Please turn on the _____, it is dark.',
    commonMisspellings: ['lite', 'ligt', 'liht'],
    compatibleGames: G2_GAMES, iconEmoji: '💡', themeColor: 'amber',
    graphemes: ['l', 'igh', 't'], stage: 'g2-s1-1', pattern: 'igh',
  },
  {
    id: 'goat', word: 'goat', category: 'animals', difficulty: 2, phoneticGuide: '/ɡoʊt/',
    definition: 'A farm animal with horns that gives us milk.',
    arabicMeaning: 'مَاعِز',
    sampleSentence: 'My grandfather has a white goat on his farm.',
    sentenceBlank: 'My grandfather has a white _____ on his farm.',
    commonMisspellings: ['gote', 'gowt', 'goet'],
    compatibleGames: G2_GAMES, iconEmoji: '🐐', themeColor: 'amber',
    graphemes: ['g', 'oa', 't'], stage: 'g2-s1-1', pattern: 'oa',
  },

  // ---------- g2-s1-2: oo ar or ur ----------
  {
    id: 'corn', word: 'corn', category: 'food', difficulty: 2, phoneticGuide: '/kɔːrn/',
    definition: 'Yellow seeds we eat, cooked or popped.',
    arabicMeaning: 'ذُرَة',
    sampleSentence: 'We eat hot corn at the beach.',
    sentenceBlank: 'We eat hot _____ at the beach.',
    commonMisspellings: ['corne', 'korn', 'cron'],
    compatibleGames: G2_GAMES, iconEmoji: '🌽', themeColor: 'amber',
    graphemes: ['c', 'or', 'n'], stage: 'g2-s1-2', pattern: 'or',
  },
  {
    id: 'curtain', word: 'curtain', category: 'home', difficulty: 3, phoneticGuide: '/ˈkɜːrtən/',
    definition: 'A long piece of cloth that covers a window.',
    arabicMeaning: 'سِتَارَة',
    sampleSentence: 'Mum opens the curtain in the morning.',
    sentenceBlank: 'Mum opens the _____ in the morning.',
    commonMisspellings: ['curtin', 'kurtain', 'curten'],
    compatibleGames: G2_NO_PICTURE_GAMES, iconEmoji: '🪟', themeColor: 'sky',
    graphemes: ['c', 'ur', 't', 'ai', 'n'], stage: 'g2-s1-2', pattern: 'ur',
  },

  // ---------- g2-s1-3: ow oi ear air er ----------
  {
    id: 'owl', word: 'owl', category: 'animals', difficulty: 2, phoneticGuide: '/aʊl/',
    definition: 'A bird with big eyes that is awake at night.',
    arabicMeaning: 'بُومَة',
    sampleSentence: 'The owl sits in the tree at night.',
    sentenceBlank: 'The _____ sits in the tree at night.',
    commonMisspellings: ['oul', 'owll', 'awl'],
    compatibleGames: G2_GAMES, iconEmoji: '🦉', themeColor: 'amber',
    graphemes: ['ow', 'l'], stage: 'g2-s1-3', pattern: 'ow',
  },
  {
    id: 'hair', word: 'hair', category: 'body', difficulty: 2, phoneticGuide: '/hɛər/',
    definition: 'It grows on your head. You brush it every day.',
    arabicMeaning: 'شَعْر',
    sampleSentence: 'I brush my hair before school.',
    sentenceBlank: 'I brush my _____ before school.',
    commonMisspellings: ['hayr', 'hiar', 'har'],
    compatibleGames: G2_GAMES, iconEmoji: '💇', themeColor: 'orange',
    graphemes: ['h', 'air'], stage: 'g2-s1-3', pattern: 'air',
  },
  {
    id: 'burger', word: 'burger', category: 'food', difficulty: 3, phoneticGuide: '/ˈbɜːrɡər/',
    definition: 'Bread with meat or chicken inside.',
    arabicMeaning: 'بَرْجَر',
    sampleSentence: 'I eat a chicken burger with my brother.',
    sentenceBlank: 'I eat a chicken _____ with my brother.',
    commonMisspellings: ['burgar', 'berger', 'burgr'],
    compatibleGames: G2_GAMES, iconEmoji: '🍔', themeColor: 'rose',
    graphemes: ['b', 'ur', 'g', 'er'], stage: 'g2-s1-3', pattern: 'er',
  },

  // ---------- g2-s1-4: magic e ----------
  {
    id: 'bone', word: 'bone', category: 'body', difficulty: 2, phoneticGuide: '/boʊn/',
    definition: 'A hard white part inside your body.',
    arabicMeaning: 'عَظْمَة',
    sampleSentence: 'The dog has a big bone.',
    sentenceBlank: 'The dog has a big _____.',
    commonMisspellings: ['bon', 'boan', 'bonn'],
    compatibleGames: G2_GAMES, iconEmoji: '🦴', themeColor: 'orange',
    graphemes: ['b', 'o-e', 'n'], stage: 'g2-s1-4', pattern: 'o-e',
  },
  {
    id: 'cube', word: 'cube', category: 'everyday', difficulty: 2, phoneticGuide: '/kjuːb/',
    definition: 'A shape like a box with six square sides.',
    arabicMeaning: 'مُكَعَّب',
    sampleSentence: 'I put an ice cube in my juice.',
    sentenceBlank: 'I put an ice _____ in my juice.',
    commonMisspellings: ['qube', 'kube', 'cueb'],
    compatibleGames: G2_GAMES, iconEmoji: '🧊', themeColor: 'sky',
    graphemes: ['c', 'u-e', 'b'], stage: 'g2-s1-4', pattern: 'u-e',
  },
  {
    id: 'snake', word: 'snake', category: 'animals', difficulty: 2, phoneticGuide: '/sneɪk/',
    definition: 'A long animal with no legs.',
    arabicMeaning: 'ثُعْبَان',
    sampleSentence: 'A snake moves on the sand in the desert.',
    sentenceBlank: 'A _____ moves on the sand in the desert.',
    commonMisspellings: ['snak', 'snaik', 'snayk'],
    compatibleGames: G2_GAMES, iconEmoji: '🐍', themeColor: 'emerald',
    graphemes: ['s', 'n', 'a-e', 'k'], stage: 'g2-s1-4', pattern: 'a-e',
  },

  // ---------- g2-s2-1: ay ou ie ea ----------
  {
    id: 'sea', word: 'sea', category: 'nature', difficulty: 2, phoneticGuide: '/siː/',
    definition: 'A lot of salty water where fish live.',
    arabicMeaning: 'بَحْر',
    sampleSentence: 'We swim in the sea in Muscat.',
    sentenceBlank: 'We swim in the _____ in Muscat.',
    commonMisspellings: ['sae', 'se', 'sei'],
    compatibleGames: G2_GAMES, iconEmoji: '🌊', themeColor: 'sky',
    graphemes: ['s', 'ea'], stage: 'g2-s2-1', pattern: 'ea',
  },
  {
    id: 'tea', word: 'tea', category: 'food', difficulty: 2, phoneticGuide: '/tiː/',
    definition: 'A hot drink made with leaves and water.',
    arabicMeaning: 'شَاي',
    sampleSentence: 'Grandma drinks tea with milk.',
    sentenceBlank: 'Grandma drinks _____ with milk.',
    commonMisspellings: ['tae', 'te', 'tey'],
    compatibleGames: G2_GAMES, iconEmoji: '🍵', themeColor: 'emerald',
    graphemes: ['t', 'ea'], stage: 'g2-s2-1', pattern: 'ea',
  },
  {
    id: 'peach', word: 'peach', category: 'food', difficulty: 2, phoneticGuide: '/piːtʃ/',
    definition: 'A soft round fruit with fuzzy skin.',
    arabicMeaning: 'خَوْخ',
    sampleSentence: 'The peach is soft and sweet.',
    sentenceBlank: 'The _____ is soft and sweet.',
    commonMisspellings: ['peech', 'pech', 'peash'],
    compatibleGames: G2_GAMES, iconEmoji: '🍑', themeColor: 'rose',
    graphemes: ['p', 'ea', 'ch'], stage: 'g2-s2-1', pattern: 'ea',
  },
  {
    id: 'seal', word: 'seal', category: 'animals', difficulty: 2, phoneticGuide: '/siːl/',
    definition: 'A sea animal that swims well and claps its flippers.',
    arabicMeaning: 'فُقْمَة',
    sampleSentence: 'The seal swims fast in the cold water.',
    sentenceBlank: 'The _____ swims fast in the cold water.',
    commonMisspellings: ['seel', 'sel', 'siel'],
    compatibleGames: G2_GAMES, iconEmoji: '🦭', themeColor: 'sky',
    graphemes: ['s', 'ea', 'l'], stage: 'g2-s2-1', pattern: 'ea',
  },
  {
    id: 'pie', word: 'pie', category: 'food', difficulty: 2, phoneticGuide: '/paɪ/',
    definition: 'Food baked in pastry, with fruit or meat inside.',
    arabicMeaning: 'فَطِيرَة',
    sampleSentence: 'Mum made an apple pie for us.',
    sentenceBlank: 'Mum made an apple _____ for us.',
    commonMisspellings: ['pye', 'pi', 'pai'],
    compatibleGames: G2_GAMES, iconEmoji: '🥧', themeColor: 'amber',
    graphemes: ['p', 'ie'], stage: 'g2-s2-1', pattern: 'ie',
  },
  {
    id: 'tie', word: 'tie', category: 'clothing', difficulty: 2, phoneticGuide: '/taɪ/',
    definition: 'A long piece of cloth worn around the neck with a shirt.',
    arabicMeaning: 'رَبْطَةُ عُنُق',
    sampleSentence: 'My uncle wears a blue tie to work.',
    sentenceBlank: 'My uncle wears a blue _____ to work.',
    commonMisspellings: ['tye', 'ti', 'tai'],
    compatibleGames: G2_GAMES, iconEmoji: '👔', themeColor: 'indigo',
    graphemes: ['t', 'ie'], stage: 'g2-s2-1', pattern: 'ie',
  },
  {
    id: 'couch', word: 'couch', category: 'home', difficulty: 2, phoneticGuide: '/kaʊtʃ/',
    definition: 'A long soft seat for two or more people.',
    arabicMeaning: 'أَرِيكَة',
    sampleSentence: 'We sit on the couch and read a book.',
    sentenceBlank: 'We sit on the _____ and read a book.',
    commonMisspellings: ['cowch', 'kouch', 'coch'],
    compatibleGames: G2_GAMES, iconEmoji: '🛋️', themeColor: 'sky',
    graphemes: ['c', 'ou', 'ch'], stage: 'g2-s2-1', pattern: 'ou',
  },

  // ---------- g2-s2-2: oy ir ue aw ----------
  {
    id: 'boy', word: 'boy', category: 'family', difficulty: 2, phoneticGuide: '/bɔɪ/',
    definition: 'A young child who will grow up to be a man.',
    arabicMeaning: 'وَلَد',
    sampleSentence: 'The boy kicks the ball.',
    sentenceBlank: 'The _____ kicks the ball.',
    commonMisspellings: ['boi', 'boyy', 'bouy'],
    compatibleGames: G2_GAMES, iconEmoji: '👦', themeColor: 'pink',
    graphemes: ['b', 'oy'], stage: 'g2-s2-2', pattern: 'oy',
  },
  {
    id: 'girl', word: 'girl', category: 'family', difficulty: 2, phoneticGuide: '/ɡɜːrl/',
    definition: 'A young child who will grow up to be a woman.',
    arabicMeaning: 'بِنْت',
    sampleSentence: 'The girl reads a story to her sister.',
    sentenceBlank: 'The _____ reads a story to her sister.',
    commonMisspellings: ['gurl', 'gerl', 'girll'],
    compatibleGames: G2_GAMES, iconEmoji: '👧', themeColor: 'pink',
    graphemes: ['g', 'ir', 'l'], stage: 'g2-s2-2', pattern: 'ir',
  },
  {
    id: 'paw', word: 'paw', category: 'animals', difficulty: 2, phoneticGuide: '/pɔː/',
    definition: 'The foot of a cat or a dog.',
    arabicMeaning: 'كَفُّ الحَيَوَان',
    sampleSentence: 'The cat licks its paw.',
    sentenceBlank: 'The cat licks its _____.',
    commonMisspellings: ['por', 'pau', 'pow'],
    compatibleGames: G2_GAMES, iconEmoji: '🐾', themeColor: 'amber',
    graphemes: ['p', 'aw'], stage: 'g2-s2-2', pattern: 'aw',
  },
  {
    id: 'saw', word: 'saw', category: 'everyday', difficulty: 2, phoneticGuide: '/sɔː/',
    definition: 'A tool with sharp teeth that cuts wood.',
    arabicMeaning: 'مِنْشَار',
    sampleSentence: 'Dad cuts the wood with a saw.',
    sentenceBlank: 'Dad cuts the wood with a _____.',
    commonMisspellings: ['sor', 'sau', 'sawe'],
    compatibleGames: G2_GAMES, iconEmoji: '🪚', themeColor: 'amber',
    graphemes: ['s', 'aw'], stage: 'g2-s2-2', pattern: 'aw',
  },
  {
    id: 'yawn', word: 'yawn', category: 'body', difficulty: 2, phoneticGuide: '/jɔːn/',
    definition: 'Opening your mouth wide when you are sleepy.',
    arabicMeaning: 'تَثَاؤُب',
    sampleSentence: 'I yawn when I am sleepy.',
    sentenceBlank: 'I _____ when I am sleepy.',
    commonMisspellings: ['yorn', 'yaun', 'yon'],
    compatibleGames: G2_GAMES, iconEmoji: '🥱', themeColor: 'orange',
    graphemes: ['y', 'aw', 'n'], stage: 'g2-s2-2', pattern: 'aw',
  },

  // ---------- g2-s2-3: wh ph ew oe au ----------
  {
    id: 'whale', word: 'whale', category: 'animals', difficulty: 2, phoneticGuide: '/weɪl/',
    definition: 'The biggest animal in the sea.',
    arabicMeaning: 'حُوت',
    sampleSentence: 'We saw a whale from the boat.',
    sentenceBlank: 'We saw a _____ from the boat.',
    commonMisspellings: ['whail', 'whal', 'wayl'],
    compatibleGames: G2_GAMES, iconEmoji: '🐋', themeColor: 'sky',
    graphemes: ['wh', 'a-e', 'l'], stage: 'g2-s2-3', pattern: 'wh',
  },
  {
    id: 'wheel', word: 'wheel', category: 'transport', difficulty: 2, phoneticGuide: '/wiːl/',
    definition: 'A round part that turns so a car or bike can move.',
    arabicMeaning: 'عَجَلَة',
    sampleSentence: 'My bike has a new wheel.',
    sentenceBlank: 'My bike has a new _____.',
    commonMisspellings: ['weel', 'wheal', 'whel'],
    compatibleGames: G2_GAMES, iconEmoji: '🛞', themeColor: 'sky',
    graphemes: ['wh', 'ee', 'l'], stage: 'g2-s2-3', pattern: 'wh',
  },
  {
    id: 'phone', word: 'phone', category: 'everyday', difficulty: 2, phoneticGuide: '/foʊn/',
    definition: 'We use it to call and talk to people far away.',
    arabicMeaning: 'هَاتِف',
    sampleSentence: 'Dad calls Grandma on the phone.',
    sentenceBlank: 'Dad calls Grandma on the _____.',
    commonMisspellings: ['fone', 'phon', 'foan'],
    compatibleGames: G2_GAMES, iconEmoji: '📱', themeColor: 'purple',
    graphemes: ['ph', 'o-e', 'n'], stage: 'g2-s2-3', pattern: 'ph',
  },
  {
    id: 'dolphin', word: 'dolphin', category: 'animals', difficulty: 3, phoneticGuide: '/ˈdɒlfɪn/',
    definition: 'A smart sea animal that jumps out of the water.',
    arabicMeaning: 'دُلْفِين',
    sampleSentence: 'We saw a dolphin jump near the boat.',
    sentenceBlank: 'We saw a _____ jump near the boat.',
    commonMisspellings: ['dolfin', 'dolphen', 'dalphin'],
    compatibleGames: G2_GAMES, iconEmoji: '🐬', themeColor: 'sky',
    graphemes: ['d', 'o', 'l', 'ph', 'i', 'n'], stage: 'g2-s2-3', pattern: 'ph',
  },
  {
    id: 'toe', word: 'toe', category: 'body', difficulty: 2, phoneticGuide: '/toʊ/',
    definition: 'One of the five small parts at the end of your foot.',
    arabicMeaning: 'إِصْبَعُ القَدَم',
    sampleSentence: 'I hurt my toe on the door.',
    sentenceBlank: 'I hurt my _____ on the door.',
    commonMisspellings: ['toh', 'toa', 'tou'],
    compatibleGames: G2_NO_PICTURE_GAMES, iconEmoji: '🦶', themeColor: 'orange',
    graphemes: ['t', 'oe'], stage: 'g2-s2-3', pattern: 'oe',
  },
  {
    id: 'stew', word: 'stew', category: 'food', difficulty: 2, phoneticGuide: '/stuː/',
    definition: 'Hot food cooked slowly with meat and vegetables in water.',
    arabicMeaning: 'مَرَق',
    sampleSentence: 'We eat rice with stew for lunch.',
    sentenceBlank: 'We eat rice with _____ for lunch.',
    commonMisspellings: ['stoo', 'stue', 'stu'],
    compatibleGames: G2_GAMES, iconEmoji: '🍲', themeColor: 'rose',
    graphemes: ['s', 't', 'ew'], stage: 'g2-s2-3', pattern: 'ew',
  },
];
