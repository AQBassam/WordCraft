import React, { useState } from 'react';
import { GameMode, LearningLevel, WordCategory } from '../types';
import { CATEGORIES, LEVEL_DESCRIPTIONS } from '../data/vocabulary';
import { Sparkles, Play, Volume2, ArrowLeft } from 'lucide-react';
import { soundService } from '../services/soundService';
import { wordPoolService } from '../services/wordPoolService';

interface GameSelectScreenProps {
  onStartGame: (gameMode: GameMode, level: LearningLevel, categoryFilter?: WordCategory) => void;
  currentLevel: LearningLevel;
  onBack: () => void;
}

interface GameDefinition {
  mode: GameMode;
  title: string;
  icon: string;
  badgeText: string;
  description: string;
  colorScheme: 'amber' | 'sky' | 'emerald' | 'purple' | 'rose' | 'indigo';
}

const GAME_DEFINITIONS: GameDefinition[] = [
  {
    mode: 'picture-word',
    title: '1. Picture → Word',
    icon: '🖼️',
    badgeText: 'Writing & Typing',
    description: 'Look at the clear object illustration and type or tap its English name.',
    colorScheme: 'amber',
  },
  {
    mode: 'listen-write',
    title: '2. Listen → Write',
    icon: '🎧',
    badgeText: 'Dictation & Phonics',
    description: 'Listen to spoken pronunciation (with slow replay option) and write what you hear.',
    colorScheme: 'sky',
  },
  {
    mode: 'missing-letter',
    title: '3. Missing Letter',
    icon: '🧩',
    badgeText: 'Phonics & Sounds',
    description: 'Complete words like "b _ g" or "d _ c k" by tapping the missing letter.',
    colorScheme: 'emerald',
  },
  {
    mode: 'unscramble',
    title: '4. Unscramble',
    icon: '🔤',
    badgeText: 'Letter Sequencing',
    description: 'Arrange mixed-up letter tiles in order to spell the target word correctly.',
    colorScheme: 'purple',
  },
  {
    mode: 'choose-word',
    title: '5. Choose the Correct Word',
    icon: '🎯',
    badgeText: 'Visual Recognition',
    description: 'Select the exact correct spelling among plausible distractor options.',
    colorScheme: 'amber',
  },
  {
    mode: 'spelling-mistake',
    title: '6. Find the Spelling Mistake',
    icon: '🔍',
    badgeText: 'Proofreading',
    description: 'Spot the incorrectly spelled word among words, tap it, and discover how to fix it.',
    colorScheme: 'rose',
  },
  {
    mode: 'memory-match',
    title: '7. Picture–Word Memory',
    icon: '🃏',
    badgeText: 'Memory & Association',
    description: 'Flip cards to pair pictures with their matching written words.',
    colorScheme: 'indigo',
  },
  {
    mode: 'complete-sentence',
    title: '8. Complete the Sentence',
    icon: '📝',
    badgeText: 'Context & Reading',
    description: 'Read friendly story sentences and pick the missing word that fits the context.',
    colorScheme: 'sky',
  },
  {
    mode: 'word-builder',
    title: '9. Phonics Word Builder',
    icon: '🧱',
    badgeText: 'Bonus Phonics',
    description: 'Build words block by block from beginning sound, vowel sound, to ending sound.',
    colorScheme: 'emerald',
  },
  {
    mode: 'odd-one-out',
    title: '10. Odd-One-Out',
    icon: '💡',
    badgeText: 'Category & Logic',
    description: 'Find which word does not belong to the category or phonics pattern.',
    colorScheme: 'purple',
  },
  {
    mode: 'sentence-scramble',
    title: '11. Sentence Builder',
    icon: '✍️',
    badgeText: 'Picture Sentence',
    description: 'Arrange words into full, meaningful English sentences matching pictures.',
    colorScheme: 'sky',
  },
  {
    mode: 'word-sprint',
    title: '12. Word Sprint Race',
    icon: '⚡',
    badgeText: 'Gentle Speed Challenge',
    description: 'A cheerful 45-second quick-fire spelling challenge with bonus stars.',
    colorScheme: 'amber',
  },
];

/** Sentence games start in Grade 3, as in class where writing grows from words to sentences. */
const SENTENCE_GAMES: GameMode[] = ['complete-sentence', 'sentence-scramble'];

export const GameSelectScreen: React.FC<GameSelectScreenProps> = ({
  onStartGame,
  currentLevel,
  onBack,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel>(currentLevel);
  const [selectedCategory, setSelectedCategory] = useState<WordCategory | 'all'>('all');

  const earlyGrade = wordPoolService.isEarlyGrade();
  const games = earlyGrade
    ? GAME_DEFINITIONS.filter((game) => !SENTENCE_GAMES.includes(game.mode))
    : GAME_DEFINITIONS;

  const handleLaunch = (mode: GameMode) => {
    soundService.playTap();
    onStartGame(mode, selectedLevel, selectedCategory === 'all' ? undefined : selectedCategory);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200/60">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-800 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
            Choose an Activity
          </h1>
          <p className="text-slate-500 text-sm">
            8 core game types + bonus phonics builder. Pick a mode and start practicing!
          </p>
        </div>

        {/* Level Selector Pills */}
        <div className="flex items-center gap-1 bg-amber-100/70 p-1.5 rounded-2xl border border-amber-200 self-start sm:self-auto">
          {([1, 2, 3, 4] as LearningLevel[]).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                soundService.playTap();
                setSelectedLevel(lvl);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-amber-950 hover:bg-amber-200/60'
              }`}
            >
              Level {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Filter by Topic:
        </label>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => {
              soundService.playTap();
              setSelectedCategory('all');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            All Topics (100+ Words)
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                soundService.playTap();
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-50'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {earlyGrade && (
        <p className="text-sm text-slate-600 bg-sky-50 border border-sky-200 rounded-2xl px-4 py-3">
          Your teacher set Grade {wordPoolService.getGrade()}: build words with sound tiles. Sentence games open in Grade 3.
        </p>
      )}

      {/* 8+ Game Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {games.map((game, index) => {
          return (
            <div
              key={game.mode}
              onClick={() => handleLaunch(game.mode)}
              className="p-6 rounded-3xl bg-white border-2 border-slate-200 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer btn-tactile flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                    {game.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {game.badgeText}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-amber-800 transition-colors">
                  {/* Number by position, so hiding sentence games leaves no gaps */}
                  {`${index + 1}. ${game.title.replace(/^\d+\.\s*/, '')}`}
                </h3>

                <p className="text-sm text-slate-600 mt-2 leading-relaxed font-medium">
                  {game.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  Adaptive 5-Word Round
                </span>

                <div className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold group-hover:bg-amber-700 transition-colors flex items-center gap-1">
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Play</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
