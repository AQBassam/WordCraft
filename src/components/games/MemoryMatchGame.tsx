import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, Sparkles, RotateCcw, Trophy } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { wordPoolService } from '../../services/wordPoolService';
import confetti from 'canvas-confetti';

interface MemoryCard {
  id: string;
  wordId: string;
  type: 'picture' | 'word';
  content: string; // emoji icon or word text
  wordText: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryMatchGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const MemoryMatchGame: React.FC<MemoryMatchGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [matchedPairsCount, setMatchedPairsCount] = useState(0);
  const [totalPairs, setTotalPairs] = useState(4);
  const [isGameFinished, setIsGameFinished] = useState(false);

  useEffect(() => {
    startNewGame();
  }, [currentWord]);

  const startNewGame = () => {
    // Select 4 words (currentWord + 3 related words)
    // Extra pairs: taught words first, only words whose picture clearly shows them,
    // same topic or level preferred. Always 3 extras, so the board always has 4 pairs.
    const chosenExtras = wordPoolService.extraWords(currentWord, 3, {
      fits: (w) => w.compatibleGames.includes('memory-match'),
      prefer: (w) => w.category === currentWord.category || w.difficulty === currentWord.difficulty,
      distinctPictures: true, // never two identical picture cards
    });
    const gameWords = [currentWord, ...chosenExtras];
    setTotalPairs(gameWords.length);

    // Create 2 cards per word: 1 picture, 1 word text
    const deck: MemoryCard[] = [];
    gameWords.forEach((word) => {
      deck.push({
        id: `card-${word.id}-pic`,
        wordId: word.id,
        type: 'picture',
        content: word.iconEmoji,
        wordText: word.word,
        isFlipped: false,
        isMatched: false,
      });
      deck.push({
        id: `card-${word.id}-txt`,
        wordId: word.id,
        type: 'word',
        content: word.word,
        wordText: word.word,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle deck
    const shuffled = deck.sort(() => 0.5 - Math.random());
    setCards(shuffled);
    setFlippedIndices([]);
    setMatchedPairsCount(0);
    setIsGameFinished(false);
    setIsProcessing(false);
  };

  const handleCardClick = (index: number) => {
    if (isProcessing || isGameFinished) return;
    const clickedCard = cards[index];
    if (clickedCard.isFlipped || clickedCard.isMatched) return;

    soundService.playCardFlip();

    // Flip this card
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setIsProcessing(true);
      const [idx1, idx2] = newFlipped;
      const card1 = updatedCards[idx1];
      const card2 = updatedCards[idx2];

      // Check match: same wordId and different type (one picture, one word)
      if (card1.wordId === card2.wordId && card1.type !== card2.type) {
        // MATCH!
        setTimeout(() => {
          soundService.playCorrect();
          speechService.speakWord(card1.wordText);

          const matchedCards = [...cards];
          matchedCards[idx1].isMatched = true;
          matchedCards[idx2].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          setIsProcessing(false);

          const newMatchCount = matchedPairsCount + 1;
          setMatchedPairsCount(newMatchCount);

          if (newMatchCount >= totalPairs) {
            setIsGameFinished(true);
            soundService.playFanfare();
            confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
            onCorrectAnswer();
          }
        }, 500);
      } else {
        // NO MATCH -> flip back gently
        setTimeout(() => {
          soundService.playGentleTryAgain();
          const unFlippedCards = [...cards];
          unFlippedCards[idx1].isFlipped = false;
          unFlippedCards[idx2].isFlipped = false;
          setCards(unFlippedCards);
          setFlippedIndices([]);
          setIsProcessing(false);
        }, 1100);
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-indigo-200 shadow-sm flex flex-col items-center text-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-indigo-700">Picture–Word Memory</span>
          <span className="text-indigo-900 font-bold">
            Matches: {matchedPairsCount} / {totalPairs}
          </span>
        </div>

        <p className="text-slate-600 text-sm font-medium mb-4">
          Find and match each picture with its written English name:
        </p>

        {/* Memory Grid (4x2 on mobile, 4x2 on desktop) */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-lg my-2">
          {cards.map((card, idx) => {
            const showFace = card.isFlipped || card.isMatched;

            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(idx)}
                disabled={card.isMatched || isProcessing}
                className={`h-24 sm:h-32 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 select-none cursor-pointer btn-tactile ${
                  card.isMatched
                    ? 'bg-emerald-50 border-emerald-400 opacity-90 scale-98 shadow-xs cursor-default'
                    : showFace
                    ? 'bg-white border-indigo-400 shadow-md ring-2 ring-indigo-200'
                    : 'bg-gradient-to-tr from-indigo-500 to-indigo-600 border-indigo-700 text-white hover:brightness-105 active:scale-95'
                }`}
              >
                {showFace ? (
                  card.type === 'picture' ? (
                    <span className="text-4xl sm:text-5xl">{card.content}</span>
                  ) : (
                    <span className="font-mono font-black text-sm sm:text-lg text-indigo-950 px-1 break-all">
                      {uppercaseKeyboard ? card.content.toUpperCase() : card.content.toLowerCase()}
                    </span>
                  )
                ) : (
                  <span className="text-2xl sm:text-3xl opacity-80">❓</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Game Completed Banner */}
        {isGameFinished && (
          <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 w-full flex flex-col items-center animate-in zoom-in-95 duration-200">
            <Trophy className="w-12 h-12 text-amber-500 fill-amber-400 mb-2" />
            <h4 className="text-xl font-bold text-emerald-950 font-heading">
              Memory Champion! All pairs matched!
            </h4>
            <p className="text-sm text-emerald-800 mt-1 mb-4">
              Your memory and reading skills are fantastic!
            </p>
            <div className="flex gap-3">
              <button
                onClick={startNewGame}
                className="px-4 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold text-sm hover:bg-emerald-100 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
              <button
                onClick={onNextWord}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 btn-tactile btn-tactile-emerald"
              >
                Next Activity →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
