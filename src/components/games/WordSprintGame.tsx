import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Timer, Zap, Check, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { wordPoolService } from '../../services/wordPoolService';
import confetti from 'canvas-confetti';

interface WordSprintGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const WordSprintGame: React.FC<WordSprintGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [activeWord, setActiveWord] = useState<WordItem>(currentWord);
  const [options, setOptions] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  // Setup options for current word
  const setupQuestion = (target: WordItem) => {
    setActiveWord(target);
    const misspellings = target.commonMisspellings || [];
    const distractor1 = misspellings[0] || `${target.word}e`;
    const distractor2 = misspellings[1] || `${target.word}s`;
    const pool = [target.word, distractor1, distractor2].sort(() => 0.5 - Math.random());
    setOptions(pool);
  };

  useEffect(() => {
    setupQuestion(currentWord);
    setTimeLeft(45);
    setScore(0);
    setIsFinished(false);
  }, [currentWord]);

  // Timer countdown
  useEffect(() => {
    if (isFinished || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsFinished(true);
          soundService.playFanfare();
          confetti({ particleCount: 50, spread: 60 });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isFinished]);

  const handleSelect = (word: string) => {
    if (isFinished) return;

    if (word.toLowerCase() === activeWord.word.toLowerCase()) {
      soundService.playCorrect();
      setScore((s) => s + 1);
      onCorrectAnswer();

      // Pick next word immediately
      const sprintWords = wordPoolService.pool(1);
      const nextWord = sprintWords[Math.floor(Math.random() * sprintWords.length)];
      setupQuestion(nextWord);
    } else {
      soundService.playGentleTryAgain();
    }
  };

  const handleRestart = () => {
    soundService.playTap();
    setTimeLeft(45);
    setScore(0);
    setIsFinished(false);
    setupQuestion(currentWord);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-sm flex flex-col items-center text-center">
        {/* Sprint HUD */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold mb-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-100 text-rose-900 font-bold">
            <Timer className="w-4 h-4 text-rose-600" />
            <span className="tabular-nums font-mono text-base">{timeLeft}s</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-100 text-amber-900 font-bold">
            <Zap className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span className="tabular-nums font-heading text-base">{score} Correct</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-amber-500 transition-all duration-1000 ease-linear rounded-full"
            style={{ width: `${(timeLeft / 45) * 100}%` }}
          />
        </div>

        {!isFinished ? (
          <>
            {/* Rapid word challenge */}
            <div className="my-2 w-28 h-28 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-6xl shadow-inner select-none">
              <span>{activeWord.iconEmoji}</span>
            </div>

            <p className="text-slate-600 text-sm font-medium mt-2">
              Tap the correct spelling quickly!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-md mt-6">
              {options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className="py-4 px-3 rounded-2xl border-2 border-amber-200 bg-white hover:bg-amber-50 active:scale-95 text-xl font-bold font-mono text-slate-800 btn-tactile cursor-pointer"
                >
                  {uppercaseKeyboard ? opt.toUpperCase() : opt.toLowerCase()}
                </button>
              ))}
            </div>
          </>
        ) : (
          /* Finished Sprint Celebration */
          <div className="py-6 flex flex-col items-center animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center text-4xl mb-3 border-2 border-amber-300">
              ⚡
            </div>
            <h3 className="text-2xl font-bold text-amber-950 font-heading">
              Sprint Finished! Fantastic Speed!
            </h3>
            <p className="text-slate-600 text-base font-medium mt-1">
              You spelled <span className="font-bold text-amber-700">{score}</span> words correctly in 45 seconds!
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleRestart}
                className="px-5 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-sm hover:bg-amber-700 btn-tactile btn-tactile-amber"
              >
                Race Again!
              </button>
              <button
                onClick={onNextWord}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-sm hover:bg-slate-50"
              >
                Finish Session
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
