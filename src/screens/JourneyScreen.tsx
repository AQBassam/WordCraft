import React, { useState } from 'react';
import { UserProgress, LearningLevel, WordCategory, GameMode } from '../types';
import { VOCABULARY_LIST, LEVEL_DESCRIPTIONS, CATEGORIES } from '../data/vocabulary';
import { Award, CheckCircle2, Lock, Sparkles, Volume2, Play, Search } from 'lucide-react';
import { soundService } from '../services/soundService';
import { speechService } from '../services/speechService';

interface JourneyScreenProps {
  progress: UserProgress;
  onSelectLevel: (level: LearningLevel) => void;
  onStartPractice: (gameMode: GameMode, level: LearningLevel) => void;
}

export const JourneyScreen: React.FC<JourneyScreenProps> = ({
  progress,
  onSelectLevel,
  onStartPractice,
}) => {
  const [activeTab, setActiveTab] = useState<'map' | 'badges' | 'wordbank'>('map');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<WordCategory | 'all'>('all');

  const masteredWordIds = Object.keys(progress.wordsMastered).filter(
    (id) => progress.wordsMastered[id]?.mastered
  );

  const handleSpeak = (word: string) => {
    soundService.playTap();
    speechService.speakWord(word);
  };

  const filteredWords = VOCABULARY_LIST.filter((w) => {
    const matchesSearch = w.word.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'all' || w.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      {/* Journey Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200/60">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
            My Learning Journey
          </h1>
          <p className="text-slate-500 text-sm">
            Track your milestones, unlocked badges, and English vocabulary bank.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 p-1 bg-amber-100/70 rounded-2xl border border-amber-200 self-start sm:self-auto">
          <button
            onClick={() => {
              soundService.playTap();
              setActiveTab('map');
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'map'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-amber-950 hover:bg-amber-200/60'
            }`}
          >
            Level Quest
          </button>
          <button
            onClick={() => {
              soundService.playTap();
              setActiveTab('badges');
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'badges'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-amber-950 hover:bg-amber-200/60'
            }`}
          >
            Badges ({progress.badges.filter((b) => b.unlockedAt).length}/{progress.badges.length})
          </button>
          <button
            onClick={() => {
              soundService.playTap();
              setActiveTab('wordbank');
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'wordbank'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-amber-950 hover:bg-amber-200/60'
            }`}
          >
            Word Bank ({masteredWordIds.length})
          </button>
        </div>
      </div>

      {/* TAB 1: Level Quest Map */}
      {activeTab === 'map' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-tr from-amber-100 via-amber-50 to-emerald-50 border border-amber-200 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 font-heading mb-1">
              Your 4-Level Adventure Trail
            </h2>
            <p className="text-slate-600 text-sm">
              Each level introduces richer vocabulary and deeper literacy concepts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {([1, 2, 3, 4] as LearningLevel[]).map((lvl) => {
                const desc = LEVEL_DESCRIPTIONS[lvl];
                const isCurrent = progress.currentLevel === lvl;
                const isPassed = progress.currentLevel > lvl;

                return (
                  <div
                    key={lvl}
                    className={`p-5 rounded-3xl border-2 flex flex-col justify-between transition-all ${
                      isCurrent
                        ? 'bg-white border-amber-500 shadow-md ring-2 ring-amber-300'
                        : isPassed
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-white/80 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {desc.grade}
                        </span>
                        {isPassed ? (
                          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Completed
                          </span>
                        ) : isCurrent ? (
                          <span className="text-xs font-bold text-amber-600">
                            Current Level
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">Next Up</span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 font-heading mt-1">
                        Level {lvl}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {desc.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => {
                          soundService.playTap();
                          onSelectLevel(lvl);
                          onStartPractice('picture-word', lvl);
                        }}
                        className="w-full py-2 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 btn-tactile btn-tactile-amber flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Practice Level {lvl}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Badges Showcase */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {progress.badges.map((badge) => {
            const isUnlocked = !!badge.unlockedAt;

            return (
              <div
                key={badge.id}
                className={`p-5 rounded-3xl border-2 flex flex-col items-center text-center transition-all ${
                  isUnlocked
                    ? 'bg-white border-amber-300 shadow-sm'
                    : 'bg-slate-50/60 border-slate-200 opacity-60'
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 ${
                    isUnlocked
                      ? 'bg-gradient-to-tr from-amber-200 to-amber-100 border border-amber-300 shadow-xs'
                      : 'bg-slate-200 text-slate-400 border border-slate-300'
                  }`}
                >
                  {isUnlocked ? badge.icon : <Lock className="w-6 h-6 text-slate-400" />}
                </div>

                <h3 className="font-bold text-slate-900 text-base font-heading">
                  {badge.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {badge.description}
                </p>

                <div className="mt-3 text-[11px] font-semibold">
                  {isUnlocked ? (
                    <span className="text-emerald-600">✓ Unlocked!</span>
                  ) : (
                    <span className="text-slate-400">Keep practicing</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: Word Bank */}
      {activeTab === 'wordbank' && (
        <div className="space-y-4">
          {/* Search & Topic Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search words in bank (e.g. cat, apple, house)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-300 focus:border-amber-500 focus:outline-hidden text-sm bg-white"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as WordCategory | 'all')}
              className="px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-semibold bg-white text-slate-700"
            >
              <option value="all">All Topics ({VOCABULARY_LIST.length} words)</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Word Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredWords.map((word) => {
              const isMastered = masteredWordIds.includes(word.id);
              const prog = progress.wordsMastered[word.id];

              return (
                <div
                  key={word.id}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between transition-colors ${
                    isMastered
                      ? 'bg-white border-emerald-300 shadow-xs'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="text-2xl shrink-0">{word.iconEmoji}</span>
                    <div className="truncate">
                      <div className="font-bold text-slate-900 text-sm capitalize truncate">
                        {word.word}
                      </div>
                      <div className="text-[11px] text-slate-400 capitalize truncate">
                        Lvl {word.difficulty} · {word.category}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleSpeak(word.word)}
                      className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-amber-700"
                      title="Pronounce"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    {isMastered ? (
                      <span title="Mastered">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      </span>
                    ) : prog?.attempts ? (
                      <span className="text-[11px] font-bold text-amber-500">
                        {prog.correct}/{prog.attempts}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
