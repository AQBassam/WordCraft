import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, Check, AlertCircle } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { VOCABULARY_LIST } from '../../data/vocabulary';
import { FeedbackBanner } from '../FeedbackBanner';

interface SpellingMistakeGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

interface WordCardOption {
  id: string;
  word: string;
  isMistake: boolean;
  correctionWord: string;
  iconEmoji: string;
}

export const SpellingMistakeGame: React.FC<SpellingMistakeGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [cards, setCards] = useState<WordCardOption[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    // Current word will be the misspelled one
    const misspellings = currentWord.commonMisspellings || ['wurd'];
    const fakeMisspelling = misspellings[0] || `${currentWord.word}x`;

    const mistakeCard: WordCardOption = {
      id: 'mistake-card',
      word: fakeMisspelling,
      isMistake: true,
      correctionWord: currentWord.word,
      iconEmoji: currentWord.iconEmoji,
    };

    // Pick 2 other words spelled correctly from the vocabulary list
    const otherWords = VOCABULARY_LIST.filter((w) => w.id !== currentWord.id && w.difficulty <= currentWord.difficulty);
    const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random()).slice(0, 2);

    const correctCards: WordCardOption[] = shuffledOthers.map((w, idx) => ({
      id: `correct-card-${idx}`,
      word: w.word,
      isMistake: false,
      correctionWord: w.word,
      iconEmoji: w.iconEmoji,
    }));

    const allCards = [mistakeCard, ...correctCards].sort(() => 0.5 - Math.random());
    setCards(allCards);
    setSelectedCardId(null);
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleCardClick = (card: WordCardOption) => {
    if (status === 'correct') return;
    soundService.playTap();
    setSelectedCardId(card.id);

    if (card.isMistake) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg(`Eagle eye! You spotted the mistake: "${card.word.toUpperCase()}" should be "${card.correctionWord.toUpperCase()}"!`);
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg(`"${card.word.toUpperCase()}" is actually spelled correctly! Look for the sneaky misspelled word.`);
      onWordMistake(card.word);
    }
  };

  const handleSpeak = (word: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundService.playTap();
    speechService.speakWord(word);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-rose-700">Find the Spelling Mistake</span>
          <span className="text-slate-400">Word Detective</span>
        </div>

        <div className="my-2 w-20 h-20 rounded-2xl bg-rose-50 border-2 border-rose-200 flex items-center justify-center text-4xl shadow-inner select-none">
          🔍
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading mt-2">
          One of these words has a spelling mistake!
        </h3>
        <p className="text-slate-500 text-sm mt-1 max-w-md">
          Tap on the sneaky word that is spelled incorrectly:
        </p>

        {/* Word Cards */}
        <div className="w-full max-w-md flex flex-col gap-3 my-6">
          {cards.map((card) => {
            const isSelected = selectedCardId === card.id;
            const showCorrect = isSelected && card.isMistake;
            const showTryAgain = isSelected && !card.isMistake;

            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(card)}
                disabled={status === 'correct'}
                className={`p-4 rounded-2xl border-2 text-xl font-bold flex items-center justify-between transition-all btn-tactile cursor-pointer ${
                  showCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-102 ring-2 ring-emerald-300'
                    : showTryAgain
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/40 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{card.iconEmoji}</span>
                  <span className="font-mono text-2xl tracking-wide">
                    {uppercaseKeyboard ? card.word.toUpperCase() : card.word.toLowerCase()}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {showCorrect && (
                    <span className="text-xs px-2 py-1 bg-emerald-200 text-emerald-900 rounded-lg font-bold">
                      Found it! → {card.correctionWord.toUpperCase()}
                    </span>
                  )}
                  <div
                    onClick={(e) => handleSpeak(card.word, e)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Pronounce"
                  >
                    <Volume2 className="w-4 h-4" />
                  </div>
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
        onRequestHint={() => speechService.speakWord(currentWord.word)}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setSelectedCardId(null);
        }}
      />
    </div>
  );
};
