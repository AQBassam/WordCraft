import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, Check, RotateCcw } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { FeedbackBanner } from '../FeedbackBanner';

interface WordBuilderGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const WordBuilderGame: React.FC<WordBuilderGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [currentSlots, setCurrentSlots] = useState<(string | null)[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Segment the target word into letters
  const letters = currentWord.word.split('');

  useEffect(() => {
    setCurrentSlots(new Array(letters.length).fill(null));
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word);
  };

  const handlePickLetter = (slotIdx: number, char: string) => {
    if (status === 'correct') return;
    soundService.playTap();

    const updated = [...currentSlots];
    updated[slotIdx] = char;
    setCurrentSlots(updated);

    // If all slots are filled
    if (updated.every((val) => val !== null)) {
      const spelled = updated.join('').toLowerCase();
      if (spelled === currentWord.word.toLowerCase()) {
        soundService.playCorrect();
        setStatus('correct');
        setFeedbackMsg('Brilliant! You built the word sound by sound!');
        onCorrectAnswer();
      } else {
        soundService.playGentleTryAgain();
        setStatus('try-again');
        setFeedbackMsg('Almost built! Let’s adjust the letters.');
        onWordMistake(spelled);
      }
    }
  };

  const handleClearSlot = (slotIdx: number) => {
    if (status === 'correct') return;
    soundService.playTap();
    const updated = [...currentSlots];
    updated[slotIdx] = null;
    setCurrentSlots(updated);
    setStatus('idle');
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-emerald-700">Phonics Word Builder</span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-bold hover:bg-emerald-200 transition-colors"
          >
            <Volume2 className="w-4 h-4 text-emerald-600" />
            <span>Hear Word</span>
          </button>
        </div>

        <div className="my-2 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-5xl sm:text-6xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        <p className="text-slate-600 text-sm font-medium mt-2">
          Build this word sound by sound! Pick the letter for each block:
        </p>

        {/* Word Construction Blocks */}
        <div className="flex flex-wrap justify-center gap-3 my-6">
          {letters.map((targetChar, slotIdx) => {
            const placed = currentSlots[slotIdx];
            const isCorrectChar = placed?.toLowerCase() === targetChar.toLowerCase();

            // Plausible letter choices for this slot: targetChar + 2 distractors
            const choices = [
              targetChar,
              String.fromCharCode(97 + ((targetChar.charCodeAt(0) - 97 + 3) % 26)),
              String.fromCharCode(97 + ((targetChar.charCodeAt(0) - 97 + 7) % 26)),
            ].sort(() => 0.5 - Math.random());

            return (
              <div key={slotIdx} className="flex flex-col items-center gap-2">
                <button
                  onClick={() => handleClearSlot(slotIdx)}
                  className={`w-14 h-16 sm:w-18 sm:h-20 rounded-2xl border-3 flex items-center justify-center text-2xl sm:text-3xl font-black font-mono shadow-sm transition-all ${
                    placed
                      ? status === 'correct'
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950 scale-105'
                        : isCorrectChar
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : 'border-amber-400 bg-amber-50 text-amber-900'
                      : 'border-dashed border-emerald-300 bg-slate-50 text-slate-300'
                  }`}
                  title={placed ? 'Click to clear this block' : `Sound block ${slotIdx + 1}`}
                >
                  {placed ? (uppercaseKeyboard ? placed.toUpperCase() : placed.toLowerCase()) : '?'}
                </button>

                {/* Choices for this sound position */}
                {status !== 'correct' && !placed && (
                  <div className="flex gap-1">
                    {choices.map((c) => (
                      <button
                        key={c}
                        onClick={() => handlePickLetter(slotIdx, c)}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs hover:bg-emerald-200 active:scale-90 transition-transform"
                      >
                        {uppercaseKeyboard ? c.toUpperCase() : c.toLowerCase()}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <FeedbackBanner
        status={status}
        message={feedbackMsg}
        targetWord={currentWord}
        hintLevel={0}
        onRequestHint={handleSpeak}
        onNextWord={onNextWord}
        onRetry={() => {
          setCurrentSlots(new Array(letters.length).fill(null));
          setStatus('idle');
        }}
      />
    </div>
  );
};
