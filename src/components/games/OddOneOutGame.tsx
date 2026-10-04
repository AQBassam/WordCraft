import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, Check, HelpCircle } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { VOCABULARY_LIST, CATEGORIES } from '../../data/vocabulary';
import { FeedbackBanner } from '../FeedbackBanner';

interface OddOneOutGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

interface ItemOption {
  item: WordItem;
  isOdd: boolean;
}

export const OddOneOutGame: React.FC<OddOneOutGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [options, setOptions] = useState<ItemOption[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    // Strategy: 3 words of category A, 1 word of category B (the odd one)
    const baseCategory = currentWord.category;
    const sameCatWords = VOCABULARY_LIST.filter(
      (w) => w.category === baseCategory && w.id !== currentWord.id
    );
    const chosenSame = [...sameCatWords].sort(() => 0.5 - Math.random()).slice(0, 2);

    // Pick 1 word from a completely different category
    const diffCatWords = VOCABULARY_LIST.filter((w) => w.category !== baseCategory);
    const oddItem = [...diffCatWords].sort(() => 0.5 - Math.random())[0];

    const groupWords: ItemOption[] = [
      { item: currentWord, isOdd: false },
      ...chosenSame.map((w) => ({ item: w, isOdd: false })),
      { item: oddItem, isOdd: true },
    ];

    const shuffled = groupWords.sort(() => 0.5 - Math.random());
    setOptions(shuffled);
    setSelectedId(null);
    setStatus('idle');
    setFeedbackMsg('');

    const catObj = CATEGORIES.find((c) => c.id === baseCategory);
    const oddCatObj = CATEGORIES.find((c) => c.id === oddItem.category);
    setReason(
      `Three of these are ${catObj?.label || baseCategory}, but "${oddItem.word.toUpperCase()}" is ${oddCatObj?.label || oddItem.category}!`
    );
  }, [currentWord]);

  const handleSpeak = (word: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundService.playTap();
    speechService.speakWord(word);
  };

  const handleSelectOption = (opt: ItemOption) => {
    if (status === 'correct') return;
    soundService.playTap();
    setSelectedId(opt.item.id);

    if (opt.isOdd) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg(`Bingo! You found the odd one out! ${reason}`);
      onCorrectAnswer();
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg(`"${opt.item.word.toUpperCase()}" belongs to the group. Find the one that doesn't fit!`);
      onWordMistake(opt.item.word);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-purple-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-3">
          <span className="text-purple-700">Odd-One-Out Challenge</span>
          <span className="text-slate-400">Word Detective</span>
        </div>

        <div className="my-2 w-20 h-20 rounded-2xl bg-purple-50 border-2 border-purple-200 flex items-center justify-center text-4xl shadow-inner select-none">
          🧩
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading mt-2">
          Which word does NOT belong in this group?
        </h3>
        <p className="text-slate-500 text-sm mt-1 max-w-md">
          Look at the pictures and meanings. Find the one that is different:
        </p>

        {/* 4 Cards Grid */}
        <div className="w-full max-w-lg grid grid-cols-2 gap-3.5 mt-6">
          {options.map((opt) => {
            const isChosen = selectedId === opt.item.id;
            const showSuccess = isChosen && status === 'correct';
            const showTryAgain = isChosen && status === 'try-again';

            return (
              <button
                key={opt.item.id}
                onClick={() => handleSelectOption(opt)}
                disabled={status === 'correct'}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all btn-tactile cursor-pointer ${
                  showSuccess
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-102 ring-2 ring-emerald-300'
                    : showTryAgain
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-purple-50/40 text-slate-800'
                }`}
              >
                <span className="text-4xl sm:text-5xl my-1">{opt.item.iconEmoji}</span>
                <span className="font-mono font-bold text-lg capitalize">
                  {uppercaseKeyboard ? opt.item.word.toUpperCase() : opt.item.word.toLowerCase()}
                </span>

                <div
                  onClick={(e) => handleSpeak(opt.item.word, e)}
                  className="mt-1 p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                  title="Pronounce"
                >
                  <Volume2 className="w-3.5 h-3.5" />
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
        onRequestHint={() => {
          const odd = options.find((o) => o.isOdd);
          if (odd) speechService.speakWord(odd.item.word);
        }}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setSelectedId(null);
        }}
      />
    </div>
  );
};
