import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, Check } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { FeedbackBanner } from '../FeedbackBanner';
import { VOCABULARY_LIST } from '../../data/vocabulary';
import { wordPoolService } from '../../services/wordPoolService';
import { shuffle } from '../../utils/soundTiles';

/**
 * Words a wrong letter must not spell: the app's words and common short words children know,
 * so a missing-letter puzzle has only one right answer.
 */
const REAL_WORDS = new Set([
  ...VOCABULARY_LIST.map((w) => w.word),
  'bad', 'bag', 'bat', 'bed', 'beg', 'bet', 'big', 'bin', 'bit', 'bud', 'bug', 'bun', 'but',
  'can', 'cap', 'cop', 'cot', 'cub', 'cup', 'cut', 'dig', 'dim', 'dot', 'dug', 'fan', 'fat', 'fig', 'fin',
  'fit', 'fun', 'got', 'gum', 'had', 'gap', 'has', 'hat', 'hen', 'hid', 'him', 'hip', 'his',
  'hit', 'hop', 'hot', 'hug', 'hum', 'hut', 'jam', 'jet', 'jog', 'kid', 'kit', 'led', 'leg',
  'let', 'lid', 'lip', 'lit', 'log', 'lot', 'mad', 'man', 'map', 'mat', 'men', 'met', 'mix',
  'mop', 'mud', 'mug', 'nap', 'net', 'nod', 'not', 'nut', 'pad', 'pan', 'pat', 'peg', 'pen',
  'pet', 'pin', 'pit', 'pod', 'pop', 'pot', 'pun', 'pup', 'rag', 'ram', 'ran', 'rat',
  'red', 'rib', 'rid', 'rig', 'rip', 'rod', 'rot', 'rub', 'rug', 'run', 'sad', 'sat', 'set', 'sip',
  'sit', 'six', 'sob', 'sun', 'tab', 'tag', 'tan', 'tap', 'ten', 'tin', 'tip', 'top', 'tub',
  'tug', 'van', 'vet', 'wag', 'web', 'wet', 'wig', 'win', 'yes', 'yet', 'zip',
]);

interface MissingLetterGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const MissingLetterGame: React.FC<MissingLetterGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [missingIndex, setMissingIndex] = useState(1);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    // Choose a suitable missing index (favor vowels or middle consonants)
    const len = currentWord.word.length;
    const targetIdx = len > 3 ? Math.floor(Math.random() * (len - 1)) + 1 : 1;
    setMissingIndex(targetIdx);

    const correctLetter = currentWord.word[targetIdx].toLowerCase();

    // 3 wrong letters: a vowel for a vowel, a consonant for a consonant, letters the class has
    // been taught when there are enough, and never a letter that makes another real word
    // (in c_t, "u" would give "cut": two right answers).
    const word = currentWord.word.toLowerCase();
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const commonVowels = ['a', 'e', 'i', 'o', 'u'];
    const isVowel = commonVowels.includes(correctLetter);
    const sameKind = alphabet.filter((c) => commonVowels.includes(c) === isVowel);
    const taught = wordPoolService.taughtLetters();
    const makesWord = (c: string) =>
      REAL_WORDS.has(word.slice(0, targetIdx) + c + word.slice(targetIdx + 1));
    const usable = (letters: string[]) => letters.filter((c) => c !== correctLetter && !makesWord(c));

    const taughtSameKind = usable(sameKind.filter((c) => taught.includes(c)));
    const distractorPool = [
      ...shuffle(taughtSameKind),
      ...shuffle(usable(sameKind).filter((c) => !taughtSameKind.includes(c))),
    ];
    const pickedDistractors = distractorPool.slice(0, 3);

    // Combine and shuffle options
    const allOpts = [correctLetter, ...pickedDistractors].sort(() => 0.5 - Math.random());
    setOptions(allOpts);

    setSelectedLetter(null);
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word);
  };

  const handleSelectOption = (letter: string) => {
    if (status === 'correct') return;
    soundService.playTap();
    setSelectedLetter(letter);

    const correctLetter = currentWord.word[missingIndex].toLowerCase();
    if (letter.toLowerCase() === correctLetter) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg('Super job! You found the missing sound!');
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg('Nice try! Listen to the word and test another letter.');
      onWordMistake(letter);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm flex flex-col items-center text-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-emerald-700">Missing Letter Activity</span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100/80 text-emerald-900 font-bold hover:bg-emerald-200 transition-colors"
          >
            <Volume2 className="w-4 h-4 text-emerald-600" />
            <span>Hear Word</span>
          </button>
        </div>

        {/* Visual Object */}
        <div className="my-2 w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-6xl sm:text-7xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        <p className="text-slate-600 text-sm font-medium mt-2">
          Which letter completes this word?
        </p>

        {/* Word Display with missing slot */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 my-6">
          {currentWord.word.split('').map((char, idx) => {
            const isMissing = idx === missingIndex;
            const displayChar = isMissing
              ? selectedLetter
                ? uppercaseKeyboard
                  ? selectedLetter.toUpperCase()
                  : selectedLetter.toLowerCase()
                : '?'
              : uppercaseKeyboard
              ? char.toUpperCase()
              : char.toLowerCase();

            return (
              <div
                key={idx}
                className={`w-12 h-14 sm:w-16 sm:h-18 rounded-2xl border-3 flex items-center justify-center text-3xl sm:text-4xl font-black font-mono shadow-sm transition-all ${
                  isMissing
                    ? status === 'correct'
                      ? 'border-emerald-500 bg-emerald-100 text-emerald-900 scale-105'
                      : status === 'try-again'
                      ? 'border-amber-400 bg-amber-50 text-amber-900 animate-pulse'
                      : 'border-dashed border-amber-400 bg-amber-50/70 text-amber-700'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                {displayChar}
              </div>
            );
          })}
        </div>

        {/* 4 Letter Option Bubbles */}
        <div className="w-full max-w-md grid grid-cols-4 gap-3 sm:gap-4 mt-2">
          {options.map((opt) => {
            const isChosen = selectedLetter === opt;
            const isCorrectLetter = opt.toLowerCase() === currentWord.word[missingIndex].toLowerCase();
            const showSuccess = isChosen && status === 'correct';

            return (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                disabled={status === 'correct'}
                className={`h-16 sm:h-20 rounded-2xl border-2 text-2xl sm:text-3xl font-extrabold flex items-center justify-center transition-all btn-tactile cursor-pointer disabled:cursor-default ${
                  showSuccess
                    ? 'bg-emerald-500 text-white border-emerald-600 scale-105'
                    : isChosen && status === 'try-again'
                    ? 'bg-amber-100 text-amber-900 border-amber-400'
                    : 'bg-white text-slate-800 border-emerald-200 hover:bg-emerald-50 active:scale-95'
                }`}
              >
                {uppercaseKeyboard ? opt.toUpperCase() : opt.toLowerCase()}
              </button>
            );
          })}
        </div>
      </div>

      <FeedbackBanner
        status={status}
        message={feedbackMsg}
        targetWord={currentWord}
        hintLevel={0}
        onRequestHint={() => {
          speechService.speakWord(currentWord.word);
        }}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setSelectedLetter(null);
        }}
      />
    </div>
  );
};
