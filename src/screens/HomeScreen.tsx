import React from 'react';
import { ScreenType, LearningLevel, GameMode } from '../types';
import { LEVEL_DESCRIPTIONS } from '../data/vocabulary';
import { Sparkles, Play, Award, Compass, Heart, BookOpen, Volume2, ArrowRight } from 'lucide-react';
import { soundService } from '../services/soundService';
import { speechService } from '../services/speechService';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onStartGame: (gameMode: GameMode, level: LearningLevel) => void;
  currentLevel: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  totalStars: number;
  streakDays: number;
  masteredWordsCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onStartGame,
  currentLevel,
  onSelectLevel,
  totalStars,
  streakDays,
  masteredWordsCount,
}) => {
  const handleQuickPlay = () => {
    soundService.playTap();
    onStartGame('picture-word', currentLevel);
  };

  const handleLevelPick = (lvl: LearningLevel) => {
    soundService.playTap();
    onSelectLevel(lvl);
    speechService.speakSentence(`Level ${lvl}! Let's learn!`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 p-6 sm:p-10 text-amber-950 shadow-md overflow-hidden border border-amber-300">
        {/* Decorative background shapes */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/20 blur-xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-amber-600/10 blur-lg pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            {/* Clean unboxed metadata separator */}
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-semibold text-amber-900/90">
              <span>Grades 1 to 4</span>
              <span aria-hidden="true">·</span>
              <span>English Early Literacy & Spelling</span>
              <span aria-hidden="true">·</span>
              <span>{LEVEL_DESCRIPTIONS[currentLevel].grade}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-tight text-amber-950">
              Spell, Read & Play Every Day!
            </h1>

            <p className="text-sm sm:text-base font-medium text-amber-950/80 leading-relaxed">
              Explore 12 playful literacy games. See words come alive with pictures, hear crystal-clear pronunciations, and collect learning stars!
            </p>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={handleQuickPlay}
                className="px-6 py-3.5 rounded-2xl bg-amber-950 text-white font-bold text-base sm:text-lg hover:bg-slate-900 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer btn-tactile"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>Start Quick Adventure</span>
              </button>

              <button
                onClick={() => onNavigate('game-select')}
                className="px-5 py-3.5 rounded-2xl bg-white/90 text-amber-950 font-bold text-sm sm:text-base hover:bg-white active:scale-95 transition-all border border-amber-300 shadow-xs cursor-pointer"
              >
                Choose Game Mode →
              </button>
            </div>
          </div>

          {/* Child-friendly Mascot Visual */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-white/90 backdrop-blur-xs p-4 flex flex-col items-center justify-center border-2 border-amber-200/80 shadow-md transition-transform hover:scale-105">
              <span className="text-6xl sm:text-7xl select-none animate-bounce">🦉</span>
              <span className="mt-2 text-xs font-bold text-amber-900 font-heading">
                Ollie the Reading Owl
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle Achievement & Daily Motivation Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Stars */}
        <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl text-amber-600 border border-amber-300 shrink-0">
            ⭐
          </div>
          <div>
            <div className="text-2xl font-black font-heading text-slate-800 tabular-nums">
              {totalStars} Stars
            </div>
            <div className="text-xs text-slate-500 font-medium">Earned by spelling correctly</div>
          </div>
        </div>

        {/* Mastered Words */}
        <div className="p-5 rounded-2xl bg-white border border-emerald-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl text-emerald-600 border border-emerald-300 shrink-0">
            🌱
          </div>
          <div>
            <div className="text-2xl font-black font-heading text-slate-800 tabular-nums">
              {masteredWordsCount} Words
            </div>
            <div className="text-xs text-slate-500 font-medium">Mastered in your word bank</div>
          </div>
        </div>

        {/* Daily Learning Streak */}
        <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl text-rose-600 border border-rose-300 shrink-0">
            🔥
          </div>
          <div>
            <div className="text-2xl font-black font-heading text-slate-800 tabular-nums">
              {streakDays} Day Streak
            </div>
            <div className="text-xs text-slate-500 font-medium">Consistent daily practice!</div>
          </div>
        </div>
      </div>

      {/* 4 Learning Levels Selection Deck */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading">
              Select Your Learning Level
            </h2>
            <p className="text-slate-500 text-sm">
              Current focus: <span className="font-semibold text-amber-700">{LEVEL_DESCRIPTIONS[currentLevel].title}</span>
            </p>
          </div>
          <button
            onClick={() => onNavigate('journey')}
            className="text-sm font-bold text-amber-700 hover:text-amber-800 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View Full Journey Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {([1, 2, 3, 4] as LearningLevel[]).map((lvl) => {
            const isCurrent = currentLevel === lvl;
            const desc = LEVEL_DESCRIPTIONS[lvl];

            return (
              <button
                key={lvl}
                onClick={() => handleLevelPick(lvl)}
                className={`p-5 rounded-3xl border-2 text-left transition-all btn-tactile cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-amber-50/90 border-amber-500 shadow-md ring-2 ring-amber-300'
                    : 'bg-white border-slate-200/90 hover:border-amber-300 hover:bg-amber-50/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                      {desc.grade}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        ● Active
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    Level {lvl}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                    {desc.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Samples: {desc.wordsSample.slice(0, 3).join(', ')}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Games Quick Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 font-heading">
            Popular Literacy Activities
          </h2>
          <button
            onClick={() => onNavigate('game-select')}
            className="text-sm font-bold text-amber-700 hover:underline"
          >
            All 8 Games →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: Picture to Word */}
          <div
            onClick={() => onStartGame('picture-word', currentLevel)}
            className="p-5 rounded-2xl bg-white border border-amber-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all cursor-pointer btn-tactile flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-2xl flex items-center justify-center mb-3">
                🖼️
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">Picture → Word</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Look at the cheerful object and write its English name.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center text-xs font-bold text-amber-700">
              Play Now →
            </div>
          </div>

          {/* Card 2: Listen to Write */}
          <div
            onClick={() => onStartGame('listen-write', currentLevel)}
            className="p-5 rounded-2xl bg-white border border-sky-200 hover:border-sky-400 hover:bg-sky-50/30 transition-all cursor-pointer btn-tactile flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-2xl flex items-center justify-center mb-3">
                🎧
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">Listen → Write</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Listen to spoken words and write what you hear.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center text-xs font-bold text-sky-700">
              Play Now →
            </div>
          </div>

          {/* Card 3: Missing Letter */}
          <div
            onClick={() => onStartGame('missing-letter', currentLevel)}
            className="p-5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/30 transition-all cursor-pointer btn-tactile flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-2xl flex items-center justify-center mb-3">
                🧩
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">Missing Letter</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Find the missing vowel or consonant in words like <span className="font-mono">b _ g</span>.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center text-xs font-bold text-emerald-700">
              Play Now →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
