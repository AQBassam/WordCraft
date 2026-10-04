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
}

export type ScreenType =
  | 'home'
  | 'game-select'
  | 'game-play'
  | 'results'
  | 'journey'
  | 'settings'
  | 'teacher-dashboard';
