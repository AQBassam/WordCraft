import React, { useState, useEffect } from 'react';
import { WordItem } from '../../types';
import { Volume2, RotateCcw, Check } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { FeedbackBanner } from '../FeedbackBanner';
import { wordTiles } from '../../utils/soundTiles';

interface LetterTile {
  id: string;
  char: string;
}

interface UnscrambleGameProps {
  currentWord: WordItem;
  onCorrectAnswer: () => void;
  onWordMistake: (mistake: string) => void;
  onNextWord: () => void;
  uppercaseKeyboard: boolean;
}

export const UnscrambleGame: React.FC<UnscrambleGameProps> = ({
  currentWord,
  onCorrectAnswer,
  onWordMistake,
  onNextWord,
  uppercaseKeyboard,
}) => {
  const [availableTiles, setAvailableTiles] = useState<LetterTile[]>([]);
  const [placedTiles, setPlacedTiles] = useState<(LetterTile | null)[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    // Generate tiles from the word's sounds (sh, ai ... stay together), or letters if untagged
    const rawChars = wordTiles(currentWord);
    const tiles: LetterTile[] = rawChars.map((char, idx) => ({
      id: `${char}-${idx}-${Math.random()}`,
      char,
    }));

    // Shuffle tiles ensuring they aren't identical to the target word
    let shuffled = [...tiles].sort(() => 0.5 - Math.random());
    if (shuffled.map((t) => t.char).join('') === currentWord.word && rawChars.length > 2) {
      shuffled = shuffled.reverse();
    }

    setAvailableTiles(shuffled);
    setPlacedTiles(new Array(rawChars.length).fill(null));
    setStatus('idle');
    setFeedbackMsg('');
  }, [currentWord]);

  const handleSpeak = () => {
    soundService.playTap();
    speechService.speakWord(currentWord.word);
  };

  const handleTapAvailable = (tile: LetterTile) => {
    if (status === 'correct') return;
    soundService.playTap();

    // Find first empty slot
    const firstEmptyIndex = placedTiles.findIndex((t) => t === null);
    if (firstEmptyIndex === -1) return;

    const newPlaced = [...placedTiles];
    newPlaced[firstEmptyIndex] = tile;
    setPlacedTiles(newPlaced);

    // Remove from available
    setAvailableTiles((prev) => prev.filter((t) => t.id !== tile.id));

    // Check if slots are completely filled
    if (newPlaced.every((t) => t !== null)) {
      const spelledWord = newPlaced.map((t) => t?.char || '').join('').toLowerCase();
      if (spelledWord === currentWord.word.toLowerCase()) {
        soundService.playCorrect();
        setStatus('correct');
        setFeedbackMsg('Terrific! You unscrambled the word perfectly!');
        onCorrectAnswer();
      } else {
        soundService.playGentleTryAgain();
        setStatus('try-again');
        setFeedbackMsg('Nice try! Tap any tile to rearrange them.');
        onWordMistake(spelledWord);
      }
    }
  };

  const handleTapPlaced = (index: number) => {
    if (status === 'correct') return;
    const tile = placedTiles[index];
    if (!tile) return;

    soundService.playTap();
    // Return tile to available
    setAvailableTiles((prev) => [...prev, tile]);
    const newPlaced = [...placedTiles];
    newPlaced[index] = null;
    setPlacedTiles(newPlaced);
    setStatus('idle');
  };

  const handleReset = () => {
    soundService.playTap();
    // Move all placed tiles back
    const all = [...availableTiles, ...placedTiles.filter((t): t is LetterTile => t !== null)];
    setAvailableTiles(all.sort(() => 0.5 - Math.random()));
    setPlacedTiles(new Array(wordTiles(currentWord).length).fill(null));
    setStatus('idle');
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-purple-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-4">
          <span className="text-purple-700">Word Unscramble</span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-100/80 text-purple-900 font-bold hover:bg-purple-200 transition-colors"
          >
            <Volume2 className="w-4 h-4 text-purple-600" />
            <span>Hear Word</span>
          </button>
        </div>

        {/* Visual Clue */}
        <div className="my-2 w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-purple-50 border-2 border-purple-200 flex items-center justify-center text-6xl sm:text-7xl shadow-inner select-none">
          <span>{currentWord.iconEmoji}</span>
        </div>

        <p className="text-slate-600 text-sm font-medium mt-2">
          Tap the sound tiles below to build the word in order:
        </p>

        {/* Target Drop Slots */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 my-6">
          {placedTiles.map((tile, idx) => (
            <button
              key={idx}
              onClick={() => handleTapPlaced(idx)}
              disabled={status === 'correct' || !tile}
              className={`min-w-13 h-15 sm:min-w-16 sm:h-18 px-2 rounded-2xl border-3 flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-mono shadow-sm transition-all ${
                tile
                  ? status === 'correct'
                    ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                    : status === 'try-again'
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-purple-400 bg-purple-50 text-purple-900 btn-tactile cursor-pointer'
                  : 'border-dashed border-slate-300 bg-slate-50 text-transparent'
              }`}
              title={tile ? 'Tap to remove letter' : 'Letter slot'}
            >
              {tile ? (uppercaseKeyboard ? tile.char.toUpperCase() : tile.char.toLowerCase()) : '_'}
            </button>
          ))}
        </div>

        {/* Available Shuffled Tiles */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 my-2 min-h-16">
          {availableTiles.map((tile) => (
            <button
              key={tile.id}
              onClick={() => handleTapAvailable(tile)}
              disabled={status === 'correct'}
              className="min-w-13 h-14 sm:min-w-15 sm:h-16 px-2 rounded-2xl bg-amber-100 text-amber-950 border-2 border-amber-300 font-extrabold text-2xl flex items-center justify-center btn-tactile hover:bg-amber-200 active:scale-95 transition-all cursor-pointer"
            >
              {uppercaseKeyboard ? tile.char.toUpperCase() : tile.char.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Reset Action */}
        {placedTiles.some((t) => t !== null) && status !== 'correct' && (
          <button
            onClick={handleReset}
            className="mt-4 px-4 py-2 rounded-xl text-slate-500 hover:text-slate-700 bg-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Tiles</span>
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
