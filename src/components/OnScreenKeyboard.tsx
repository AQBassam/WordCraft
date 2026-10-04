import React from 'react';
import { Delete, ArrowBigUp, RefreshCw } from 'lucide-react';
import { soundService } from '../services/soundService';

interface OnScreenKeyboardProps {
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  isUppercase?: boolean;
  onToggleCase?: () => void;
  disabled?: boolean;
}

const ROW_1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const ROW_2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
const ROW_3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

export const OnScreenKeyboard: React.FC<OnScreenKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onClear,
  isUppercase = true,
  onToggleCase,
  disabled = false,
}) => {
  const handleKeyClick = (char: string) => {
    if (disabled) return;
    soundService.playTap();
    onKeyPress(isUppercase ? char.toUpperCase() : char.toLowerCase());
  };

  const handleBackspaceClick = () => {
    if (disabled) return;
    soundService.playTap();
    onBackspace();
  };

  const handleClearClick = () => {
    if (disabled) return;
    soundService.playTap();
    onClear();
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-2 sm:p-3 bg-amber-100/80 rounded-2xl border border-amber-200 shadow-sm select-none">
      {/* Row 1 */}
      <div className="flex justify-center gap-1 sm:gap-1.5 mb-1.5">
        {ROW_1.map((char) => (
          <button
            key={char}
            type="button"
            disabled={disabled}
            onClick={() => handleKeyClick(char)}
            className="flex-1 max-w-[48px] h-12 sm:h-14 bg-white text-slate-800 font-bold text-lg sm:text-xl rounded-xl border border-amber-200/90 btn-tactile hover:bg-amber-50 active:bg-amber-100 flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50"
          >
            {isUppercase ? char.toUpperCase() : char.toLowerCase()}
          </button>
        ))}
      </div>

      {/* Row 2 */}
      <div className="flex justify-center gap-1 sm:gap-1.5 mb-1.5 px-3">
        {ROW_2.map((char) => (
          <button
            key={char}
            type="button"
            disabled={disabled}
            onClick={() => handleKeyClick(char)}
            className="flex-1 max-w-[48px] h-12 sm:h-14 bg-white text-slate-800 font-bold text-lg sm:text-xl rounded-xl border border-amber-200/90 btn-tactile hover:bg-amber-50 active:bg-amber-100 flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50"
          >
            {isUppercase ? char.toUpperCase() : char.toLowerCase()}
          </button>
        ))}
      </div>

      {/* Row 3 */}
      <div className="flex justify-center gap-1 sm:gap-1.5 mb-1.5">
        {/* Uppercase Toggle Key */}
        <button
          type="button"
          disabled={disabled}
          onClick={onToggleCase}
          className={`px-3 h-12 sm:h-14 rounded-xl border font-semibold text-sm flex items-center justify-center gap-1 btn-tactile transition-transform active:scale-95 disabled:opacity-50 ${
            isUppercase
              ? 'bg-amber-200 text-amber-900 border-amber-400'
              : 'bg-white text-slate-700 border-amber-200'
          }`}
          title="Toggle letter case"
        >
          <ArrowBigUp className={`w-5 h-5 ${isUppercase ? 'fill-amber-900' : ''}`} />
          <span className="hidden sm:inline font-mono">{isUppercase ? 'ABC' : 'abc'}</span>
        </button>

        {ROW_3.map((char) => (
          <button
            key={char}
            type="button"
            disabled={disabled}
            onClick={() => handleKeyClick(char)}
            className="flex-1 max-w-[48px] h-12 sm:h-14 bg-white text-slate-800 font-bold text-lg sm:text-xl rounded-xl border border-amber-200/90 btn-tactile hover:bg-amber-50 active:bg-amber-100 flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50"
          >
            {isUppercase ? char.toUpperCase() : char.toLowerCase()}
          </button>
        ))}

        {/* Backspace Key */}
        <button
          type="button"
          disabled={disabled}
          onClick={handleBackspaceClick}
          className="px-3 sm:px-4 h-12 sm:h-14 bg-rose-100 text-rose-800 font-bold rounded-xl border border-rose-300 btn-tactile hover:bg-rose-200 active:scale-95 flex items-center justify-center transition-transform disabled:opacity-50"
          title="Backspace"
          aria-label="Backspace"
        >
          <Delete className="w-5 h-5" />
        </button>
      </div>

      {/* Row 4: Utility Bar (Clear & Space) */}
      <div className="flex justify-center gap-2 mt-1">
        <button
          type="button"
          disabled={disabled}
          onClick={handleClearClick}
          className="px-4 h-10 sm:h-11 bg-white text-slate-600 font-semibold text-xs sm:text-sm rounded-xl border border-amber-200 btn-tactile hover:bg-amber-50 active:scale-95 flex items-center gap-1.5 transition-transform disabled:opacity-50"
          title="Clear all letters"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => handleKeyClick(' ')}
          className="flex-1 max-w-xs h-10 sm:h-11 bg-white text-slate-700 font-semibold text-xs sm:text-sm rounded-xl border border-amber-200 btn-tactile hover:bg-amber-50 active:scale-95 flex items-center justify-center transition-transform disabled:opacity-50"
        >
          Space
        </button>
      </div>
    </div>
  );
};
