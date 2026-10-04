export interface ValidationResult {
  isCorrect: boolean;
  isHarmlessFormattingIssue: boolean;
  cleanInput: string;
  cleanTarget: string;
  feedbackMessage: string;
  similarity: number; // 0 to 1
  characterMatchCount: number;
}

export const ENCOURAGING_SUCCESS_MESSAGES = [
  'Super star! That was fantastic!',
  'Great job! You spelled it right!',
  'Excellent spelling! Keep it up!',
  'Hooray! Perfect answer!',
  'Wonderful work! You are a word champion!',
  'Brilliant! You mastered that word!',
];

export const ENCOURAGING_TRY_AGAIN_MESSAGES = [
  'Almost there! Take another look.',
  'Great effort! You are so close!',
  'Nice try! Let’s give it another go.',
  'You can do it! Think about the sounds.',
  'Keep going! You are learning fast.',
];

/**
 * Normalizes text by trimming whitespace, removing excessive inner spaces,
 * and converting to lowercase.
 */
export function normalizeWord(input: string): string {
  if (!input) return '';
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/['’]/g, "'"); // Normalize curly quotes
}

/**
 * Validates spelling while distinguishing between formatting differences
 * and genuine spelling mistakes.
 */
export function validateSpelling(rawInput: string, rawTarget: string): ValidationResult {
  const targetClean = normalizeWord(rawTarget);
  const inputClean = normalizeWord(rawInput);

  // Exact match after normalization
  if (inputClean === targetClean) {
    const rawTrimmed = rawInput.trim();
    const hasCapOrSpacingDiff = rawTrimmed !== rawTarget && rawTrimmed.toLowerCase() === targetClean;

    return {
      isCorrect: true,
      isHarmlessFormattingIssue: hasCapOrSpacingDiff,
      cleanInput: inputClean,
      cleanTarget: targetClean,
      feedbackMessage: ENCOURAGING_SUCCESS_MESSAGES[Math.floor(Math.random() * ENCOURAGING_SUCCESS_MESSAGES.length)],
      similarity: 1.0,
      characterMatchCount: targetClean.length,
    };
  }

  // Calculate Levenshtein similarity
  const distance = levenshteinDistance(inputClean, targetClean);
  const maxLength = Math.max(inputClean.length, targetClean.length);
  const similarity = maxLength === 0 ? 1 : 1 - distance / maxLength;

  // Count character matches
  let charMatches = 0;
  for (let i = 0; i < Math.min(inputClean.length, targetClean.length); i++) {
    if (inputClean[i] === targetClean[i]) {
      charMatches++;
    }
  }

  const feedbackMessage = similarity > 0.6
    ? 'Almost there! You are very close!'
    : ENCOURAGING_TRY_AGAIN_MESSAGES[Math.floor(Math.random() * ENCOURAGING_TRY_AGAIN_MESSAGES.length)];

  return {
    isCorrect: false,
    isHarmlessFormattingIssue: false,
    cleanInput: inputClean,
    cleanTarget: targetClean,
    feedbackMessage,
    similarity,
    characterMatchCount: charMatches,
  };
}

/**
 * Generates progressive hint based on hint level (1 to 5)
 */
export function getProgressiveHint(
  targetWord: string,
  hintLevel: number,
  phoneticGuide?: string
): { title: string; hint: string; level: number } {
  const word = targetWord.trim();
  const len = word.length;
  const firstLetter = word[0]?.toUpperCase() || '';
  const lastLetter = word[len - 1]?.toUpperCase() || '';

  switch (hintLevel) {
    case 1:
      return {
        level: 1,
        title: 'Gentle Tip',
        hint: `Listen closely to the sound of each letter. You can do this!`,
      };
    case 2:
      return {
        level: 2,
        title: 'Word Length',
        hint: `This word has ${len} letters in total.`,
      };
    case 3:
      return {
        level: 3,
        title: 'Starting Letter',
        hint: `It starts with the letter "${firstLetter}".`,
      };
    case 4:
      // Show first letter, middle blanks, and last letter
      let pattern = '';
      for (let i = 0; i < len; i++) {
        if (i === 0) pattern += firstLetter + ' ';
        else if (i === len - 1) pattern += lastLetter;
        else pattern += '_ ';
      }
      return {
        level: 4,
        title: 'Letter Pattern',
        hint: `Pattern: ${pattern.trim()} (${phoneticGuide || ''})`,
      };
    case 5:
    default:
      return {
        level: 5,
        title: 'Word Model',
        hint: `The correct word is "${word.toUpperCase()}". Let's practice writing it!`,
      };
  }
}

/**
 * Standard Levenshtein distance calculation
 */
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          Math.min(
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1 // deletion
          )
        );
      }
    }
  }

  return matrix[b.length][a.length];
}
