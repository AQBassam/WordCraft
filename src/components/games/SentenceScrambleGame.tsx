import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, RotateCcw, Check, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { FeedbackBanner } from '../FeedbackBanner';

interface SentenceScrambleGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const SentenceScrambleGame: React.FC<SentenceScrambleGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
}) => {
  const [targetSentence, setTargetSentence] = useState('');
  const [availableWords, setAvailableWords] = useState<{ id: string; text: string }[]>([]);
  const [placedWords, setPlacedWords] = useState<{ id: string; text: string }[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    const rawSentence = currentWord.sampleSentence;
    setTargetSentence(rawSentence);

    // Split sentence into words, keeping punctuation attached or simple
    const wordsList = rawSentence.split(' ');
    const items = wordsList.map((w, idx) => ({
      id: `${w}-${idx}-${Math.random()}`,
      text: w,
    }));

    // Shuffle words
    const shuffled = [...items].sort(() => 0.5 - Math.random());
    setAvailableWords(shuffled);
    setPlacedWords([]);
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakSentence(targetSentence);
  };

  const handleTapAvailable = (wordObj: { id: string; text: string }) => {
    if (status === 'correct') return;
    soundService.playTap();

    const newPlaced = [...placedWords, wordObj];
    const newAvail = availableWords.filter((w) => w.id !== wordObj.id);

    setPlacedWords(newPlaced);
    setAvailableWords(newAvail);

    // If all words are placed, verify order
    if (newAvail.length === 0) {
      const constructed = newPlaced.map((w) => w.text).join(' ');
      if (constructed.trim().toLowerCase() === targetSentence.trim().toLowerCase()) {
        soundService.playCorrect();
        setStatus('correct');
        setFeedbackMsg('Brilliant sentence writing! You assembled it in perfect order!');
        onCorrectAnswer();
        setTimeout(() => {
          speechService.speakSentence(targetSentence);
        }, 300);
      } else {
        soundService.playGentleTryAgain();
        setStatus('try-again');
        setFeedbackMsg('Nice try! Tap a placed word to return it and rearrange.');
        onWordMistake(constructed);
      }
    }
  };

  const handleTapPlaced = (wordObj: { id: string; text: string }) => {
    if (status === 'correct') return;
    soundService.playTap();

    setPlacedWords((prev) => prev.filter((w) => w.id !== wordObj.id));
    setAvailableWords((prev) => [...prev, wordObj]);
    setStatus('idle');
  };

  const handleReset = () => {
    soundService.playTap();
    const all = [...availableWords, ...placedWords].sort(() => 0.5 - Math.random());
    setAvailableWords(all);
    setPlacedWords([]);
    setStatus('idle');
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-3">
          <span className="text-sky-700">Sentence Builder</span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-100 text-sky-900 font-bold hover:bg-sky-200 transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-sky-600" />
            <span>Hear Story</span>
          </button>
        </div>

        <div className="my-2 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center text-5xl sm:text-6xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        <p className="text-slate-600 text-sm font-medium mt-1">
          Tap the words in order to write a complete sentence:
        </p>

        {/* Placed Words Tray */}
        <div className="w-full min-h-20 p-4 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/50 flex flex-wrap items-center justify-center gap-2 my-4">
          {placedWords.length === 0 ? (
            <span className="text-slate-400 text-sm italic">
              Tap words below to place them here...
            </span>
          ) : (
            placedWords.map((w) => (
              <button
                key={w.id}
                onClick={() => handleTapPlaced(w)}
                disabled={status === 'correct'}
                className={`px-3.5 py-2 rounded-xl border font-bold text-sm sm:text-base transition-all btn-tactile cursor-pointer ${
                  status === 'correct'
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : status === 'try-again'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-white text-slate-800 border-sky-200 hover:bg-rose-50'
                }`}
                title="Tap to return word"
              >
                {w.text}
              </button>
            ))
          )}
        </div>

        {/* Available Word Blocks */}
        <div className="flex flex-wrap justify-center gap-2 my-2 min-h-12">
          {availableWords.map((w) => (
            <button
              key={w.id}
              onClick={() => handleTapAvailable(w)}
              disabled={status === 'correct'}
              className="px-4 py-2.5 rounded-xl bg-amber-100 text-amber-950 border-2 border-amber-300 font-bold text-sm sm:text-base btn-tactile hover:bg-amber-200 active:scale-95 transition-transform cursor-pointer"
            >
              {w.text}
            </button>
          ))}
        </div>

        {placedWords.length > 0 && status !== 'correct' && (
          <button
            onClick={handleReset}
            className="mt-3 text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1.5 font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Words</span>
          </button>
        )}
      </div>

      <FeedbackBanner
        status={status}
        message={feedbackMsg}
        targetWord={currentWord}
        hintLevel={0}
        onRequestHint={handleSpeak}
        onNextWord={onNextWord}
        onRetry={handleReset}
      />
    </div>
  );
};
