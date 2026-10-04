import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Snail, Sparkles, Check } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { validateSpelling, getProgressiveHint } from '../../utils/spellingValidation';
import { FeedbackBanner } from '../FeedbackBanner';
import { OnScreenKeyboard } from '../OnScreenKeyboard';

interface ListenWriteGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  showKeyboard: boolean;
  uppercaseKeyboard: boolean;
}

export const ListenWriteGame: React.FC<ListenWriteGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  showKeyboard,
  uppercaseKeyboard,
}) => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [hintContent, setHintContent] = useState<{ title: string; hint: string; level: number } | null>(null);
  const [isUppercase, setIsUppercase] = useState(uppercaseKeyboard);

  useEffect(() => {
    setInput('');
    setStatus('idle');
    setFeedbackMsg('');
    setHintLevel(0);
    setHintContent(null);

    // Automatically speak the word when new question appears
    const timer = setTimeout(() => {
      speechService.speakWord(currentWord.word);
    }, 400);

    return () => clearTimeout(timer);
  }, [currentWord]);

  const handleSpeakNormal = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word, false);
  };

  const handleSpeakSlow = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word, true);
  };

  const handleCheck = () => {
    if (!input.trim() || status === 'correct') return;

    const result = validateSpelling(input, currentWord.word);

    if (result.isCorrect) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg(result.feedbackMessage);
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg(result.feedbackMessage);
      onWordMistake(input);
    }
  };

  const handleRequestHint = () => {
    soundService.playTap();
    const nextLevel = Math.min(hintLevel + 1, 5);
    setHintLevel(nextLevel);
    setHintContent(getProgressiveHint(currentWord.word, nextLevel, currentWord.phoneticGuide));
  };

  const handleKeyPress = (char: string) => {
    if (status === 'correct') return;
    setInput((prev) => prev + char);
  };

  const handleBackspace = () => {
    if (status === 'correct') return;
    setInput((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (status === 'correct') return;
    setInput('');
  };

  const lettersNeeded = currentWord.word.length;

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      {/* Listening Hub Card */}
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-sky-700">Listen & Write Dictation</span>
          <span className="text-slate-400">{lettersNeeded} Letters</span>
        </div>

        {/* Big Audio Speaker Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-3">
          <button
            onClick={handleSpeakNormal}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-sky-400 to-sky-300 text-white flex flex-col items-center justify-center gap-2 shadow-md hover:from-sky-500 hover:to-sky-400 active:scale-95 transition-all cursor-pointer btn-tactile btn-tactile-sky"
            title="Hear word at normal speed"
          >
            <Volume2 className="w-12 h-12" />
            <span className="font-bold text-sm">Listen</span>
          </button>

          <button
            onClick={handleSpeakSlow}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-amber-100 text-amber-900 border-2 border-amber-300 flex flex-col items-center justify-center gap-1 hover:bg-amber-200 active:scale-95 transition-all cursor-pointer shadow-xs"
            title="Hear word slowly"
          >
            <Snail className="w-7 h-7 text-amber-700" />
            <span className="font-bold text-xs">Slow</span>
          </button>
        </div>

        <p className="text-slate-500 text-sm mt-3">
          Tap the speaker to hear the word, then type it below!
        </p>

        {/* Visual Letter Boxes representation */}
        <div className="flex justify-center gap-2 my-4">
          {Array.from({ length: lettersNeeded }).map((_, idx) => {
            const char = input[idx];
            return (
              <div
                key={idx}
                className={`w-11 h-13 sm:w-13 sm:h-15 rounded-xl border-2 flex items-center justify-center text-2xl font-bold font-mono transition-all ${
                  char
                    ? 'border-sky-500 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                {char ? (isUppercase ? char.toUpperCase() : char) : '_'}
              </div>
            );
          })}
        </div>

        {/* Input & Check Button */}
        <div className="w-full max-w-md flex items-center gap-2 mt-2">
          <input
            type="text"
            value={isUppercase ? input.toUpperCase() : input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCheck();
            }}
            disabled={status === 'correct'}
            placeholder="Type what you hear..."
            className="flex-1 text-center text-xl sm:text-2xl font-bold py-3 px-4 rounded-2xl border-2 border-sky-300 focus:border-sky-500 focus:outline-hidden bg-sky-50/50 text-slate-900 uppercase placeholder:normal-case placeholder:text-slate-400 placeholder:text-sm"
          />

          <button
            onClick={handleCheck}
            disabled={!input.trim() || status === 'correct'}
            className="h-13 px-5 rounded-2xl bg-sky-600 text-white font-bold text-base hover:bg-sky-700 active:scale-95 disabled:opacity-40 btn-tactile btn-tactile-sky flex items-center gap-1"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>Check</span>
          </button>
        </div>
      </div>

      <FeedbackBanner
        status={status}
        message={feedbackMsg}
        targetWord={currentWord}
        hintLevel={hintLevel}
        hintContent={hintContent}
        onRequestHint={handleRequestHint}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setInput('');
        }}
      />

      {showKeyboard && status !== 'correct' && (
        <div className="w-full mt-4">
          <OnScreenKeyboard
            onKeyPress={handleKeyPress}
            onBackspace={handleBackspace}
            onClear={handleClear}
            isUppercase={isUppercase}
            onToggleCase={() => setIsUppercase(!isUppercase)}
          />
        </div>
      )}
    </div>
  );
};
