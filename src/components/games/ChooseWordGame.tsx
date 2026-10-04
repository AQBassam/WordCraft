import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Check, X } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { FeedbackBanner } from '../FeedbackBanner';

interface ChooseWordGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const ChooseWordGame: React.FC<ChooseWordGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [options, setOptions] = useState<string[]>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    // Generate 3 plausible misspellings
    let distractors = [...(currentWord.commonMisspellings || [])];

    // If not enough predefined misspellings, generate algorithmic variations
    if (distractors.length < 3) {
      const w = currentWord.word;
      const variations = [
        w.replace(/ee/g, 'ea').replace(/ea/g, 'ee'),
        w.replace(/c/g, 'k').replace(/k/g, 'c'),
        w.replace(/o/g, 'u').replace(/u/g, 'o'),
        w.slice(0, -1),
        w + 'e',
      ].filter((v) => v !== w);

      distractors = Array.from(new Set([...distractors, ...variations]));
    }

    const pickedDistractors = distractors.slice(0, 3);
    const all = [currentWord.word, ...pickedDistractors].sort(() => 0.5 - Math.random());

    setOptions(all);
    setSelectedWord(null);
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeakWord = (word: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundService.playTap();
    speechService.speakWord(word);
  };

  const handleSelectOption = (word: string) => {
    if (status === 'correct') return;
    soundService.playTap();
    setSelectedWord(word);

    if (word.toLowerCase() === currentWord.word.toLowerCase()) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg('Spot on! You found the exact correct spelling!');
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg('Good try! Look closely at the letters and try again.');
      onWordMistake(word);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-amber-800">Choose the Correct Word</span>
          <button
            onClick={() => handleSpeakWord(currentWord.word)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 font-bold hover:bg-amber-200 transition-colors"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
            <span>Hear Word</span>
          </button>
        </div>

        {/* Visual Object */}
        <div className="my-2 w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-7xl sm:text-8xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        <p className="text-slate-600 text-sm sm:text-base font-medium mt-3">
          Which is the correct spelling for this picture?
        </p>

        {/* 4 Word Cards Grid */}
        <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
          {options.map((opt) => {
            const isChosen = selectedWord === opt;
            const isCorrect = opt.toLowerCase() === currentWord.word.toLowerCase();
            const showCorrect = isChosen && status === 'correct';
            const showTryAgain = isChosen && status === 'try-again';

            return (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                disabled={status === 'correct'}
                className={`p-4 rounded-2xl border-2 text-xl sm:text-2xl font-bold flex items-center justify-between transition-all btn-tactile cursor-pointer ${
                  showCorrect
                    ? 'bg-emerald-500 text-white border-emerald-600 shadow-md scale-102'
                    : showTryAgain
                    ? 'bg-amber-100 text-amber-950 border-amber-400'
                    : 'bg-white text-slate-800 border-amber-200 hover:bg-amber-50 active:scale-98'
                }`}
              >
                <span className="ml-2 font-mono">
                  {uppercaseKeyboard ? opt.toUpperCase() : opt.toLowerCase()}
                </span>

                <div
                  onClick={(e) => handleSpeakWord(opt, e)}
                  className={`p-2 rounded-xl border transition-colors ${
                    showCorrect
                      ? 'bg-emerald-600 border-emerald-400 text-white'
                      : 'bg-amber-100/60 border-amber-200 text-amber-800 hover:bg-amber-200'
                  }`}
                  title="Pronounce this option"
                >
                  <Volume2 className="w-4 h-4" />
                </div>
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
        onRequestHint={() => handleSpeakWord(currentWord.word)}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setSelectedWord(null);
        }}
      />
    </div>
  );
};
