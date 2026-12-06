import type { Grade, WordItem } from '../types';
import { VOCABULARY_LIST } from '../data/vocabulary';
import { PHONICS_STAGES, isWordOpen, stageIndex } from '../data/phonics';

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
   * Open words, or every word when fewer than `minimum` are open.
   * For games that need several extra words (pairs, distractors) and would break with too few.
   */
  public pool(minimum: number): WordItem[] {
    const open = this.openWords();
    return open.length >= minimum ? open : VOCABULARY_LIST;
  }
}

export const wordPoolService = new WordPoolService();
