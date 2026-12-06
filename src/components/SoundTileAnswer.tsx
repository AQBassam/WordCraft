import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { WordItem } from '../types';
import { soundService } from '../services/soundService';
import { tileTray, wordTiles } from '../utils/soundTiles';

interface Tile {
  id: string;
  text: string;
}

interface SoundTileAnswerProps {
  word: WordItem;
  /** Wrong tiles mixed in with the word's own tiles. */
  extraTiles?: number;
  uppercase: boolean;
  /** True once the answer is right: tiles stop responding. */
  locked: boolean;
  /** Called with the spelled word when every slot is filled. */
  onComplete: (spelled: string) => void;
  /** Change this number to put all tiles back (e.g. after "Try again"). */
  resetKey?: number;
}

/**
 * Answer by building the word from sound tiles instead of typing (Grades 1-2).
 * Tap a tile to put it in the next empty slot; tap a slot to take its tile back.
 */
export const SoundTileAnswer: React.FC<SoundTileAnswerProps> = ({
  word,
  extraTiles = 2,
  uppercase,
  locked,
  onComplete,
  resetKey = 0,
}) => {
  const slotCount = wordTiles(word).length;
  const [tray, setTray] = useState<Tile[]>([]);
  const [slots, setSlots] = useState<(Tile | null)[]>([]);

  useEffect(() => {
    setTray(tileTray(word, extraTiles).map((text, i) => ({ id: `${word.id}-${i}-${text}`, text })));
    setSlots(new Array(slotCount).fill(null));
  }, [word, extraTiles, slotCount, resetKey]);

  const show = (text: string) => (uppercase ? text.toUpperCase() : text.toLowerCase());

  const placeTile = (tile: Tile) => {
    if (locked) return;
    const empty = slots.findIndex((s) => s === null);
    if (empty === -1) return;
    soundService.playTap();
    const next = [...slots];
    next[empty] = tile;
    setSlots(next);
    setTray((prev) => prev.filter((t) => t.id !== tile.id));
    if (next.every((s) => s !== null)) {
      onComplete(next.map((s) => s!.text).join(''));
    }
  };

  const takeBack = (index: number) => {
    const tile = slots[index];
    if (locked || !tile) return;
    soundService.playTap();
    const next = [...slots];
    next[index] = null;
    setSlots(next);
    setTray((prev) => [...prev, tile]);
  };

  const resetAll = () => {
    if (locked) return;
    soundService.playTap();
    setTray((prev) => [...prev, ...slots.filter((s): s is Tile => s !== null)]);
    setSlots(new Array(slotCount).fill(null));
  };

  return (
    <div className="w-full flex flex-col items-center gap-4" aria-label="Build the word with sound tiles">
      {/* Slots: one per sound */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {slots.map((tile, i) => (
          <button
            key={i}
            type="button"
            onClick={() => takeBack(i)}
            disabled={locked || !tile}
            aria-label={tile ? `Sound ${i + 1}: ${tile.text}. Tap to take it back` : `Empty sound slot ${i + 1}`}
            className={`min-w-14 h-16 sm:min-w-16 sm:h-18 px-2 rounded-2xl border-3 flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-mono shadow-sm transition-all ${
              tile
                ? locked
                  ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                  : 'border-sky-400 bg-sky-50 text-sky-900 cursor-pointer'
                : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
            }`}
          >
            {tile ? show(tile.text) : '_'}
          </button>
        ))}
      </div>

      {/* Tray of tiles to pick from */}
      {!locked && (
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 min-h-16">
          {tray.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => placeTile(tile)}
              className="min-w-13 h-14 sm:min-w-15 sm:h-16 px-2 rounded-2xl bg-amber-100 text-amber-950 border-2 border-amber-300 font-extrabold text-2xl flex items-center justify-center btn-tactile hover:bg-amber-200 active:scale-95 transition-all cursor-pointer"
            >
              {show(tile.text)}
            </button>
          ))}
        </div>
      )}

      {!locked && slots.some((s) => s !== null) && (
        <button
          type="button"
          onClick={resetAll}
          className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-700 bg-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Start again</span>
        </button>
      )}
    </div>
  );
};
