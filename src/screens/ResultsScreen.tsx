import React, { useEffect } from 'react';
import { GameMode, LearningLevel, WordItem } from '../types';
import { Sparkles, RotateCcw, Compass, ArrowRight, Volume2, CheckCircle2 } from 'lucide-react';
import { soundService } from '../services/soundService';
import { speechService } from '../services/speechService';
import confetti from 'canvas-confetti';

interface ResultsScreenProps {
  results: {
    gameMode: GameMode;
    level: LearningLevel;
    total: number;
    correct: number;
    stars: number;
    wordsPracticed: WordItem[];
  };
  onPlayAgain: () => void;
  onSelectAnotherGame: () => void;
  onGoToJourney: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  results,
  onPlayAgain,
  onSelectAnotherGame,
  onGoToJourney,
}) => {
  useEffect(() => {
    soundService.playFanfare();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
  }, []);

  const handleSpeakWord = (word: string) => {
    soundService.playTap();
    speechService.speakWord(word);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6 animate-in zoom-in-95 duration-200">
      {/* Celebration Header Card */}
      <div className="bg-white rounded-3xl p-8 border border-amber-200 text-center shadow-md flex flex-col items-center">
        <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-5xl mb-3 shadow-inner">
          🌟
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-950 font-heading">
          Awesome Practice Session!
        </h1>

        <p className="text-slate-600 text-base font-medium mt-1 max-w-md">
          You worked on {results.total} English words and earned bright new learning stars!
        </p>

        {/* Stars Banner */}
        <div className="my-6 inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 shadow-xs">
          <Sparkles className="w-7 h-7 text-amber-500 fill-amber-400" />
          <span className="text-3xl font-black font-heading tabular-nums">
            +{results.stars} Stars Earned!
          </span>
        </div>

        {/* Words Practiced Grid */}
        <div className="w-full text-left mt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Words Practiced in This Round:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {results.wordsPracticed.map((word) => (
              <div
                key={word.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-amber-50/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{word.iconEmoji}</span>
                  <div>
                    <span className="font-bold text-slate-800 text-base capitalize">
                      {word.word}
                    </span>
                    <span className="text-xs text-slate-400 block">
                      {word.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSpeakWord(word.word)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-amber-700 transition-colors"
                    title="Pronounce"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
          <button
            onClick={onPlayAgain}
            className="py-3 px-4 rounded-2xl bg-amber-600 text-white font-bold text-sm sm:text-base hover:bg-amber-700 active:scale-95 transition-all btn-tactile btn-tactile-amber flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <button
            onClick={onSelectAnotherGame}
            className="py-3 px-4 rounded-2xl bg-white border-2 border-amber-300 text-amber-950 font-bold text-sm sm:text-base hover:bg-amber-50 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Other Games</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onGoToJourney}
            className="py-3 px-4 rounded-2xl bg-slate-100 text-slate-800 font-bold text-sm sm:text-base hover:bg-slate-200 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Compass className="w-4 h-4 text-amber-600" />
            <span>My Journey</span>
          </button>
        </div>
      </div>
    </div>
  );
};
