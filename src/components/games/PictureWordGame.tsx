import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, Check } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { validateSpelling, getProgressiveHint } from '../../utils/spellingValidation';
import { FeedbackBanner } from '../FeedbackBanner';
import { OnScreenKeyboard } from '../OnScreenKeyboard';
import { SoundTileAnswer } from '../SoundTileAnswer';

interface PictureWordGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  showKeyboard: boolean;
  uppercaseKeyboard: boolean;
  /** Grades 1-2: build the word from sound tiles instead of typing. */
  useSoundTiles?: boolean;
}

export const PictureWordGame: React.FC<PictureWordGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  showKeyboard,
  uppercaseKeyboard,
  useSoundTiles = false,
}) => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [hintContent, setHintContent] = useState<{ title: string; hint: string; level: number } | null>(null);
  const [isUppercase, setIsUppercase] = useState(uppercaseKeyboard);
  const [tileReset, setTileReset] = useState(0);

  useEffect(() => {
    // Reset state for new word
    setInput('');
    setStatus('idle');
    setFeedbackMsg('');
    setHintLevel(0);
    setHintContent(null);
  }, [currentWord]);

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word);
  };

  const handleCheck = (answer: string = input) => {
    if (!answer.trim() || status === 'correct') return;

    const result = validateSpelling(answer, currentWord.word);

    if (result.isCorrect) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg(result.feedbackMessage);
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg(result.feedbackMessage);
      onWordMistake(answer);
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

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      {/* Central Visual Card */}
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm flex flex-col items-center text-center">
        {/* Category & Voice Prompt */}
        <div className="flex items-center justify-between w-full mb-3 text-xs sm:text-sm font-semibold text-slate-500">
          <span className="capitalize text-amber-700">Topic: {currentWord.category}</span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 font-bold hover:bg-amber-200 transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
            <span>Hear Word</span>
          </button>
        </div>

        {/* Clear Object Visual Container */}
        <div className="relative my-2 w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-b from-amber-50 to-amber-100/70 border-2 border-amber-200 flex items-center justify-center text-7xl sm:text-8xl shadow-inner select-none transition-transform hover:scale-105">
          <span>{currentWord.iconEmoji}</span>
        </div>

        {/* Child Definition Clue */}
        <p className="text-slate-600 font-medium text-sm sm:text-base mt-2 max-w-md">
          "{currentWord.definition}"
        </p>

        {/* Grades 1-2: build the word from sound tiles */}
        {useSoundTiles ? (
          <div className="mt-5 w-full">
            <SoundTileAnswer
              word={currentWord}
              uppercase={isUppercase}
              locked={status === 'correct'}
              onComplete={(spelled) => handleCheck(spelled)}
              resetKey={tileReset}
            />
          </div>
        ) : (
        /* Letter Boxes / Active Input */
        <div className="mt-5 w-full max-w-md">
          <div className="flex items-center justify-center gap-2 mb-3">
            <input
              type="text"
              value={isUppercase ? input.toUpperCase() : input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck();
              }}
              disabled={status === 'correct'}
              placeholder="Type word here..."
              className="w-full text-center text-2xl sm:text-3xl font-bold tracking-widest py-3 px-4 rounded-2xl border-2 border-amber-300 focus:border-amber-500 focus:outline-hidden bg-amber-50/50 text-slate-900 uppercase placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 placeholder:text-base"
              autoFocus
            />

            <button
              onClick={() => handleCheck()}
              disabled={!input.trim() || status === 'correct'}
              className="h-14 px-5 rounded-2xl bg-amber-600 text-white font-bold text-lg hover:bg-amber-700 active:scale-95 disabled:opacity-40 disabled:hover:bg-amber-600 btn-tactile btn-tactile-amber flex items-center justify-center gap-1 shrink-0"
              title="Check answer"
            >
              <Check className="w-6 h-6 stroke-[3]" />
              <span className="hidden sm:inline">Check</span>
            </button>
          </div>

          {/* Letter count indicator */}
          <div className="text-xs text-slate-400 font-medium">
            Letters: {input.length} / {currentWord.word.length}
          </div>
        </div>
        )}
      </div>

      {/* Smart Supportive Feedback Banner */}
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
          setTileReset((n) => n + 1);
        }}
      />

      {/* Accessible On-Screen Keyboard */}
      {!useSoundTiles && showKeyboard && status !== 'correct' && (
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
