import type { Grade, WordItem } from '../types';
import { VOCABULARY_LIST } from '../data/vocabulary';
import { PHONICS_STAGES, isWordOpen, stageIndex } from '../data/phonics';

const shuffle = <T,>(items: T[]): T[] => [...items].sort(() => 0.5 - Math.random());

/**
 * Which words a child may be given.
 *
 * When the teacher has set the phonics stage the class has reached, only words whose sounds
 * have been taught are open. Otherwise every word is open (the app chooses by level).
 * settingsService keeps the stage in step with the saved settings.
 */
class WordPoolService {
  private reachedStage: string | undefined;

  public setReachedStage(stageId?: string) {
    this.reachedStage = stageId && stageIndex(stageId) >= 0 ? stageId : undefined;
  }

  public getReachedStage(): string | undefined {
    return this.reachedStage;
  }

  /** The class's grade, from the stage the teacher set; undefined when no stage is set. */
  public getGrade(): Grade | undefined {
    return PHONICS_STAGES.find((stage) => stage.id === this.reachedStage)?.grade;
  }

  /**
   * Grades 1-2 build words from sound tiles instead of typing, and don't get sentence games
   * yet (as in class, where writing grows from words to sentences in Grades 3-4).
   * With no stage set, nothing changes.
   */
  public isEarlyGrade(): boolean {
    const grade = this.getGrade();
    return grade !== undefined && grade <= 2;
  }

  /** Words open at a stage (default: the stage the teacher set). All words when no stage is set. */
  public openWords(stageId: string | undefined = this.reachedStage): WordItem[] {
    if (!stageId) return VOCABULARY_LIST;
    return VOCABULARY_LIST.filter((word) => isWordOpen(word, stageId));
  }

  /**
   * Extra words a game shows next to the current word (wrong choices, other cards, pairs).
   *
   * Taught words come first, so children read words whose sounds they know; other words fill in
   * only when too few taught words fit. Words that `fit` are required; words that are
   * `preferred` (same topic, say) come before the rest. Never returns the current word, or two
   * words spelled the same (orange the fruit and orange the colour). With `distinctPictures`, no
   * two of the words (the current one included) share a picture, so a picture has one answer.
   */
  public extraWords(
    current: WordItem,
    count: number,
    options: {
      fits?: (word: WordItem) => boolean;
      prefer?: (word: WordItem) => boolean;
      distinctPictures?: boolean;
    } = {}
  ): WordItem[] {
    const fits = options.fits ?? (() => true);
    const prefer = options.prefer ?? (() => true);
    const open = this.openWords().filter(fits);
    const all = VOCABULARY_LIST.filter(fits);
    const groups = [
      open.filter(prefer),
      open,
      all.filter(prefer),
      all,
    ];

    const chosen: WordItem[] = [];
    const spellings = new Set([current.word]);
    const pictures = new Set([current.iconEmoji]);
    for (const group of groups) {
      for (const word of shuffle(group)) {
        if (chosen.length === count) return chosen;
        if (word.id === current.id || spellings.has(word.word)) continue;
        if (options.distinctPictures && pictures.has(word.iconEmoji)) continue;
        chosen.push(word);
        spellings.add(word.word);
        pictures.add(word.iconEmoji);
      }
    }
    return chosen;
  }

  /**
   * Single letters the class has been taught, for letter choices (all 26 when no stage is set).
   */
  public taughtLetters(): string[] {
    const reached = this.reachedStage ? stageIndex(this.reachedStage) : PHONICS_STAGES.length - 1;
    return PHONICS_STAGES.slice(0, reached + 1)
      .flatMap((stage) => stage.graphemes)
      .filter((g) => /^[a-z]$/.test(g));
  }

  /**
   * Open words, or every word when fewer than `minimum` are open.
   * For games that need several extra words (pairs, distractors) and would break with too few.
   */
  public pool(minimum: number): WordItem[] {
    const open = this.openWords();
    return open.length >= minimum ? open : VOCABULARY_LIST;
  }
}

export const wordPoolService = new WordPoolService();
