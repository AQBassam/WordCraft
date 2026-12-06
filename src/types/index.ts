export type WordCategory =
  | 'animals'
  | 'food'
  | 'home'
  | 'school'
  | 'family'
  | 'colors'
  | 'nature'
  | 'body'
  | 'transport'
  | 'clothing'
  | 'everyday';

export type GameMode =
  | 'picture-word'
  | 'listen-write'
  | 'missing-letter'
  | 'unscramble'
  | 'choose-word'
  | 'spelling-mistake'
  | 'memory-match'
  | 'complete-sentence'
  | 'word-builder'
  | 'odd-one-out'
  | 'sentence-scramble'
  | 'word-sprint';

export type LearningLevel = 1 | 2 | 3 | 4;

/** School grade in Cycle One. */
export type Grade = 1 | 2 | 3 | 4;
export type Semester = 1 | 2;

/** One step in the order sounds are taught (see src/data/phonics.ts). */
export interface PhonicsStage {
  id: string; // e.g. 'g1-s1-1'
  grade: Grade;
  semester: Semester;
  label: string; // short name shown to teachers
  example: string; // two example words
  graphemes: string[]; // sounds first taught at this stage ('sh', 'ai', 'a-e')
  trickyWords: string[]; // common words taught by sight at this stage
}

export interface WordItem {
  id: string;
  word: string;
  category: WordCategory;
  difficulty: LearningLevel;
  phoneticGuide?: string;
  definition: string;
  arabicMeaning?: string;
  sampleSentence: string;
  sentenceBlank: string;
  commonMisspellings: string[];
  compatibleGames: GameMode[];
  iconEmoji: string;
  themeColor: string; // Tailwind color token like 'emerald', 'sky', 'amber', 'rose', 'indigo'

  // Phonics progression (being added word by word; see src/data/phonics.ts).
  /** The word split into sounds as written; a split digraph is one item: cake = ['c', 'a-e', 'k']. */
  graphemes?: string[];
  /** Id of the first phonics stage at which a child can be given this word. */
  stage?: string;
  /** The sound this word practises, e.g. 'ai' in rain. Must be one of `graphemes`. */
  pattern?: string;
  /** A common word taught by sight because it does not follow the sounds taught so far. */
  tricky?: boolean;
}

export interface ActivityStats {
  played: number;
  completed: number;
  accuracy: number;
  starsEarned: number;
}

export interface WordProgress {
  attempts: number;
  correct: number;
  mastered: boolean;
  lastTested: number;
  lastMistake?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'milestone' | 'mastery' | 'streak' | 'explorer';
  unlockedAt?: string;
}

export interface SessionHistoryItem {
  id: string;
  timestamp: number;
  gameMode: GameMode;
  level: LearningLevel;
  totalQuestions: number;
  correctAnswers: number;
  starsEarned: number;
}

export interface UserProgress {
  currentLevel: LearningLevel;
  totalStars: number;
  streakDays: number;
  lastActiveDate: string;
  wordsMastered: Record<string, WordProgress>;
  weakWords: string[];
  activityStats: Record<GameMode, ActivityStats>;
  badges: Badge[];
  history: SessionHistoryItem[];
}

export interface AppSettings {
  soundEffects: boolean;
  voiceSpeech: boolean;
  speechRate: number; // 0.8, 1.0, 1.2
  soundVolume: number;
  highContrast: boolean;
  dyslexiaFont: boolean;
  uppercaseKeyboard: boolean;
  showOnScreenKeyboard: boolean;
  reducedMotion: boolean;
  showArabicTranslation?: boolean;
  /**
   * Set by the teacher: the last phonics stage the class has been taught (a PHONICS_STAGES id).
   * When set, games only give words whose sounds have been taught. When unset, words are
   * chosen by level as before.
   */
  phonicsStage?: string;
}

export type ScreenType =
  | 'home'
  | 'game-select'
  | 'game-play'
  | 'results'
  | 'journey'
  | 'settings'
  | 'teacher-dashboard';
