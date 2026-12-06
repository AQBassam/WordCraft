import { UserProgress, LearningLevel, GameMode, WordItem, WordProgress, Badge } from '../types';
import { VOCABULARY_LIST } from '../data/vocabulary';
import { wordPoolService } from './wordPoolService';

const STORAGE_KEY = 'wordcraft_jr_progress_v2';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_word',
    name: 'First Word Wizard',
    description: 'Spell your very first word correctly!',
    icon: '✨',
    category: 'milestone',
  },
  {
    id: 'spelling_bee',
    name: 'Spelling Bee',
    description: 'Master 10 different English words.',
    icon: '🐝',
    category: 'mastery',
  },
  {
    id: 'word_scholar',
    name: 'Word Scholar',
    description: 'Master 25 different English words.',
    icon: '🎓',
    category: 'mastery',
  },
  {
    id: 'star_collector',
    name: 'Super Star',
    description: 'Collect 50 learning stars.',
    icon: '⭐',
    category: 'milestone',
  },
  {
    id: 'memory_master',
    name: 'Memory Champion',
    description: 'Complete the Picture-Word Memory game.',
    icon: '🧠',
    category: 'explorer',
  },
  {
    id: 'sentence_builder',
    name: 'Sentence Weaver',
    description: 'Complete 5 sentence activities.',
    icon: '📝',
    category: 'explorer',
  },
  {
    id: 'perseverance',
    name: 'Never Give Up',
    description: 'Try again with a hint and succeed.',
    icon: '🌱',
    category: 'streak',
  },
  {
    id: 'streak_3',
    name: 'Daily Explorer',
    description: 'Practice 3 days in a row.',
    icon: '🔥',
    category: 'streak',
  },
];

const DEFAULT_ACTIVITY_STATS = {
  'picture-word': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'listen-write': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'missing-letter': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'unscramble': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'choose-word': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'spelling-mistake': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'memory-match': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'complete-sentence': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'word-builder': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'odd-one-out': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'sentence-scramble': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
  'word-sprint': { played: 0, completed: 0, accuracy: 0, starsEarned: 0 },
};

export const INITIAL_PROGRESS: UserProgress = {
  currentLevel: 1,
  totalStars: 5, // Welcoming starter bonus
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  wordsMastered: {},
  weakWords: [],
  activityStats: DEFAULT_ACTIVITY_STATS,
  badges: INITIAL_BADGES,
  history: [],
};

class ProgressService {
  private progress: UserProgress;

  constructor() {
    this.progress = this.loadProgress();
    this.checkDailyStreak();
  }

  public getProgress(): UserProgress {
    return { ...this.progress };
  }

  private loadProgress(): UserProgress {
    if (typeof window === 'undefined') return INITIAL_PROGRESS;
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return INITIAL_PROGRESS;
      const parsed = JSON.parse(data) as UserProgress;
      // Merge with default activity stats if missing
      parsed.activityStats = { ...DEFAULT_ACTIVITY_STATS, ...(parsed.activityStats || {}) };
      // Merge badges
      parsed.badges = INITIAL_BADGES.map(b => {
        const existing = parsed.badges?.find(pb => pb.id === b.id);
        return existing || b;
      });
      return parsed;
    } catch {
      return INITIAL_PROGRESS;
    }
  }

  private saveProgress() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch (e) {
      console.error('Failed to save progress', e);
    }
  }

  private checkDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    const last = this.progress.lastActiveDate;

    if (last !== today) {
      const lastDate = new Date(last);
      const currDate = new Date(today);
      const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

      if (diffDays === 1) {
        this.progress.streakDays += 1;
        if (this.progress.streakDays >= 3) {
          this.unlockBadge('streak_3');
        }
      } else if (diffDays > 1) {
        this.progress.streakDays = 1;
      }
      this.progress.lastActiveDate = today;
      this.saveProgress();
    }
  }

  public setLevel(level: LearningLevel) {
    this.progress.currentLevel = level;
    this.saveProgress();
  }

  public recordWordAttempt(wordId: string, isCorrect: boolean, mistakeInput?: string) {
    const existing: WordProgress = this.progress.wordsMastered[wordId] || {
      attempts: 0,
      correct: 0,
      mastered: false,
      lastTested: Date.now(),
    };

    existing.attempts += 1;
    existing.lastTested = Date.now();

    if (isCorrect) {
      existing.correct += 1;
      // If correct 3+ times with at least 70% accuracy, considered mastered
      if (existing.correct >= 2 && (existing.correct / existing.attempts) >= 0.65) {
        existing.mastered = true;
      }
      // Remove from weak words if mastered
      if (existing.mastered) {
        this.progress.weakWords = this.progress.weakWords.filter(id => id !== wordId);
      }
    } else {
      existing.lastMistake = mistakeInput;
      // Add to weak words if missed
      if (!this.progress.weakWords.includes(wordId)) {
        this.progress.weakWords.push(wordId);
      }
    }

    this.progress.wordsMastered[wordId] = existing;

    // Check badges
    const masteredCount = Object.values(this.progress.wordsMastered).filter(w => w.mastered).length;
    if (isCorrect) {
      this.unlockBadge('first_word');
    }
    if (masteredCount >= 10) {
      this.unlockBadge('spelling_bee');
    }
    if (masteredCount >= 25) {
      this.unlockBadge('word_scholar');
    }

    this.saveProgress();
  }

  public recordGameCompletion(
    gameMode: GameMode,
    level: LearningLevel,
    totalQuestions: number,
    correctAnswers: number,
    starsEarned: number
  ) {
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 100;

    // Update activity stats
    const stats = this.progress.activityStats[gameMode] || { played: 0, completed: 0, accuracy: 0, starsEarned: 0 };
    stats.played += 1;
    stats.completed += 1;
    stats.starsEarned += starsEarned;
    stats.accuracy = Math.round((stats.accuracy * (stats.completed - 1) + accuracy) / stats.completed);
    this.progress.activityStats[gameMode] = stats;

    // Update stars
    this.progress.totalStars += starsEarned;

    // Record session history
    this.progress.history.unshift({
      id: Math.random().toString(36).substring(2, 9),
      timestamp: Date.now(),
      gameMode,
      level,
      totalQuestions,
      correctAnswers,
      starsEarned,
    });
    // Keep max 50 session items
    if (this.progress.history.length > 50) {
      this.progress.history = this.progress.history.slice(0, 50);
    }

    // Check star badges
    if (this.progress.totalStars >= 50) {
      this.unlockBadge('star_collector');
    }
    if (gameMode === 'memory-match') {
      this.unlockBadge('memory_master');
    }
    if (gameMode === 'complete-sentence') {
      this.unlockBadge('sentence_builder');
    }

    // Adaptive Level Auto-Recommendation
    if (this.progress.history.length >= 3) {
      const recentThree = this.progress.history.slice(0, 3);
      const avgRecentAcc = recentThree.reduce((acc, h) => acc + (h.correctAnswers / h.totalQuestions), 0) / 3;
      if (avgRecentAcc >= 0.9 && this.progress.currentLevel < 4) {
        // Child is excelling, can softly suggest/bump level
      }
    }

    this.saveProgress();
  }

  public unlockBadge(badgeId: string): boolean {
    const badge = this.progress.badges.find(b => b.id === badgeId);
    if (badge && !badge.unlockedAt) {
      badge.unlockedAt = new Date().toISOString();
      this.saveProgress();
      return true;
    }
    return false;
  }

  /**
   * Adaptive word selector:
   * Prioritizes weak words first, then unmastered words matching the current level,
   * then familiar mastered words for reinforcement.
   *
   * When the teacher has set a phonics stage, only words whose sounds have been taught are
   * used (the level is ignored), and words for the newest sounds come up more often.
   */
  public getAdaptiveWords(
    gameMode: GameMode,
    level: LearningLevel,
    count: number = 5,
    categoryFilter?: string
  ): WordItem[] {
    const isCompat = (item: WordItem) => item.compatibleGames.includes(gameMode);
    const isCategoryMatch = (item: WordItem) => !categoryFilter || item.category === categoryFilter;
    const reachedStage = wordPoolService.getReachedStage();

    let pool: WordItem[] = [];
    if (reachedStage) {
      const taught = wordPoolService.openWords(reachedStage).filter(isCompat);
      pool = taught.filter(isCategoryMatch);
      // Too few taught words in this theme: use all taught words rather than untaught ones.
      if (pool.length < count) pool = taught;
    }

    // No stage set (or no taught word fits this game yet): choose by level as before.
    if (pool.length === 0) {
      pool = VOCABULARY_LIST.filter(item => {
        // Level check: allow items up to current level or selected level
        const isLevelMatch = item.difficulty === level || item.difficulty === (level - 1);
        return isCompat(item) && (isLevelMatch || !level) && isCategoryMatch(item);
      });

      if (pool.length < count) {
        pool = VOCABULARY_LIST.filter(isCompat);
      }
    }

    // Score items for adaptive prioritization
    const scored = pool.map(item => {
      const prog = this.progress.wordsMastered[item.id];
      const isWeak = this.progress.weakWords.includes(item.id);
      let weight = 50;

      if (isWeak) {
        weight += 60; // Weak words heavily prioritized
      } else if (!prog) {
        weight += 40; // Untested words prioritized
      } else if (!prog.mastered) {
        weight += 30; // Unmastered in progress
      } else {
        weight -= 20; // Mastered words appear less often
      }

      // Add a little randomness so same 5 words don't repeat endlessly
      weight += Math.random() * 20;

      return { item, weight };
    });

    scored.sort((a, b) => b.weight - a.weight);

    if (reachedStage) {
      // About 3 in 5 words practise the newest sounds; the rest review earlier sounds.
      const newest = scored.filter(s => s.item.stage === reachedStage);
      const earlier = scored.filter(s => s.item.stage !== reachedStage);
      const newestCount = Math.min(newest.length, Math.ceil(count * 0.6));
      const picked = [...newest.slice(0, newestCount), ...earlier.slice(0, count - newestCount)];
      // Fill any gap (e.g. few earlier words) with the remaining newest words.
      picked.push(...newest.slice(newestCount, newestCount + count - picked.length));
      return picked.sort((a, b) => b.weight - a.weight).map(s => s.item);
    }

    return scored.slice(0, count).map(s => s.item);
  }

  public resetAllProgress() {
    this.progress = { ...INITIAL_PROGRESS };
    this.progress.activityStats = { ...DEFAULT_ACTIVITY_STATS };
    this.progress.badges = INITIAL_BADGES.map(b => ({ ...b }));
    this.saveProgress();
  }
}

export const progressService = new ProgressService();
