import React from 'react';
import { Volume2, Lightbulb, ArrowRight, RotateCcw } from 'lucide-react';
import { WordItem } from '../types';
import { speechService } from '../services/speechService';
import { soundService } from '../services/soundService';
import { settingsService } from '../services/settingsService';

interface FeedbackBannerProps {
  status: 'idle' | 'correct' | 'try-again';
  message: string;
  targetWord: WordItem;
  hintLevel: number;
  hintContent?: { title: string; hint: string; level: number } | null;
  onRequestHint: () => void;
  onNextWord: () => void;
  onRetry: () => void;
}

export const FeedbackBanner: React.FC<FeedbackBannerProps> = ({
  status,
  message,
  targetWord,
  hintLevel,
  hintContent,
  onRequestHint,
  onNextWord,
  onRetry,
}) => {
  if (status === 'idle' && !hintContent) {
    return null;
  }

  // On by default; a teacher or parent can turn it off in Settings.
  const showArabic = settingsService.getSettings().showArabicTranslation !== false;

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakWord(targetWord.word);
  };

  const handleSpellOut = () => {
    soundService.playTap();
    speechService.spellLetters(targetWord.word);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-3 transition-all animate-in fade-in slide-in-from-bottom-2 duration-200">
      {/* Result feedback box */}
      {status === 'correct' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-900 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl shrink-0 border border-emerald-300">
              🌟
            </div>
            <div>
              <h3 className="text-lg font-bold text-emerald-950 font-heading">
                {message}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800">
                Word:{' '}
                <span className="font-bold underline decoration-emerald-400 uppercase tracking-wide">
                  {targetWord.word}
                </span>{' '}
                {targetWord.phoneticGuide && <span className="opacity-80">({targetWord.phoneticGuide})</span>}
              </p>
              {showArabic && targetWord.arabicMeaning && (
                <p
                  lang="ar"
                  dir="rtl"
                  className="mt-1.5 inline-block px-3 py-1 rounded-lg bg-emerald-100 text-emerald-950 font-bold text-lg sm:text-xl"
                >
                  {targetWord.arabicMeaning}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleSpeak}
              className="p-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100/60 active:scale-95 transition-transform"
              title="Hear word pronunciation"
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <button
              onClick={onNextWord}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm sm:text-base hover:bg-emerald-700 active:scale-95 transition-all btn-tactile btn-tactile-emerald flex items-center gap-2"
            >
              <span>Next Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {status === 'try-again' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shrink-0 border border-amber-300">
              💡
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-950 font-heading">
                {message}
              </h3>
              <p className="text-xs sm:text-sm text-amber-800">
                Listen closely or tap for a helpful hint!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleSpeak}
              className="p-2.5 rounded-xl bg-white border border-amber-300 text-amber-800 hover:bg-amber-100/60 active:scale-95 transition-transform"
              title="Hear pronunciation again"
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <button
              onClick={onRequestHint}
              className="px-3.5 py-2 rounded-xl bg-amber-200 text-amber-900 border border-amber-300 font-bold text-xs sm:text-sm hover:bg-amber-300 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Hint {hintLevel > 0 ? `(${hintLevel}/5)` : ''}</span>
            </button>
            <button
              onClick={onRetry}
              className="px-4 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-sm hover:bg-amber-700 active:scale-95 transition-all btn-tactile btn-tactile-amber flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}

      {/* Progressive Hint Drawer */}
      {hintContent && (
        <div className="mt-2.5 p-3 sm:p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-950 shadow-xs flex items-start gap-3">
          <div className="p-2 rounded-lg bg-sky-100 text-sky-700 shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-800">
                Hint #{hintContent.level}: {hintContent.title}
              </span>
              {hintContent.level >= 4 && (
                <button
                  onClick={handleSpellOut}
                  className="text-xs text-sky-700 hover:underline font-semibold"
                >
                  Spell letters aloud 🔊
                </button>
              )}
            </div>
            <p className="text-sm font-medium text-sky-900 mt-1">
              {hintContent.hint}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
