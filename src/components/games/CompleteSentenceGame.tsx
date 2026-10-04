import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Check } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { VOCABULARY_LIST } from '../../data/vocabulary';
import { FeedbackBanner } from '../FeedbackBanner';

interface CompleteSentenceGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const CompleteSentenceGame: React.FC<CompleteSentenceGameProps> = ({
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
    // Generate 3 plausible distractors of similar word class/category
    const otherWords = VOCABULARY_LIST.filter(
      (w) => w.id !== currentWord.id && (w.category === currentWord.category || w.difficulty === currentWord.difficulty)
    );
    const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random()).slice(0, 3);
    const all = [currentWord.word, ...shuffledOthers.map((w) => w.word)].sort(() => 0.5 - Math.random());

    setOptions(all);
    setSelectedWord(null);
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeakSentence = () => {
    soundService.playTap();
    speechService.speakSentence(currentWord.sampleSentence);
  };

  const handleSelectOption = (word: string) => {
    if (status === 'correct') return;
    soundService.playTap();
    setSelectedWord(word);

    if (word.toLowerCase() === currentWord.word.toLowerCase()) {
      soundService.playCorrect();
      setStatus('correct');
      setFeedbackMsg('Great reading! You completed the sentence perfectly!');
      onCorrectAnswer();
      // Read completed sentence aloud
      setTimeout(() => {
        speechService.speakSentence(currentWord.sampleSentence);
      }, 300);
    } else {
      soundService.playGentleTryAgain();
      setStatus('try-again');
      setFeedbackMsg('Think about what fits the story. Let’s try another word!');
      onWordMistake(word);
    }
  };

  // Render sentence with highlight or blank
  const renderSentence = () => {
    const parts = currentWord.sentenceBlank.split('_____');
    const displayWord = selectedWord
      ? uppercaseKeyboard
        ? selectedWord.toUpperCase()
        : selectedWord.toLowerCase()
      : '_______';

    return (
      <p className="text-xl sm:text-2xl font-medium text-slate-800 leading-relaxed my-4">
        {parts[0]}
        <span
          className={`px-3 py-1 mx-1.5 rounded-xl font-bold font-mono transition-all ${
            status === 'correct'
              ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400'
              : status === 'try-again'
              ? 'bg-amber-100 text-amber-900 border-2 border-amber-400'
              : 'bg-amber-50 text-amber-800 border-2 border-dashed border-amber-300'
          }`}
        >
          {displayWord}
        </span>
        {parts[1]}
      </p>
    );
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 shadow-sm flex flex-col items-center text-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-2">
          <span className="text-sky-700">Complete the Sentence</span>
          <button
            onClick={handleSpeakSentence}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-100 text-sky-900 font-bold hover:bg-sky-200 transition-colors"
          >
            <Volume2 className="w-4 h-4 text-sky-600" />
            <span>Read Sentence</span>
          </button>
        </div>

        {/* Visual Clue Object */}
        <div className="my-2 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center text-5xl sm:text-6xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        {/* Interactive Story Sentence */}
        <div className="bg-slate-50/70 p-4 sm:p-6 rounded-2xl border border-slate-200 w-full my-3">
          {renderSentence()}
        </div>

        {/* 4 Word Choices */}
        <div className="w-full max-w-md grid grid-cols-2 gap-3 sm:gap-4 mt-3">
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
                className={`py-3.5 px-4 rounded-2xl border-2 text-lg sm:text-xl font-bold transition-all btn-tactile cursor-pointer ${
                  showCorrect
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : showTryAgain
                    ? 'bg-amber-100 text-amber-950 border-amber-400'
                    : 'bg-white text-slate-800 border-sky-200 hover:bg-sky-50 active:scale-95'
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
        onRequestHint={handleSpeakSentence}
        onNextWord={onNextWord}
        onRetry={() => {
          setStatus('idle');
          setSelectedWord(null);
        }}
      />
    </div>
  );
};
