import React, { useState } from 'react';
import { AppSettings, UserProgress, WordItem } from '../types';
import { VOCABULARY_LIST, LEVEL_DESCRIPTIONS } from '../data/vocabulary';
import { PhonicsStagePicker } from '../components/PhonicsStagePicker';
import {
  GraduationCap,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Printer,
  Copy,
  ArrowLeft,
  Calendar,
  Layers,
  BookOpen,
  Volume2,
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { soundService } from '../services/soundService';

interface TeacherDashboardProps {
  progress: UserProgress;
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  onBack: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  progress,
  settings,
  onUpdateSettings,
  onBack,
}) => {
  const [copySuccess, setCopySuccess] = useState(false);

  // Compute analytics
  const totalMastered = Object.values(progress.wordsMastered).filter((w) => w.mastered).length;
  const totalAttempts = Object.values(progress.wordsMastered).reduce((sum, w) => sum + w.attempts, 0);
  const totalCorrect = Object.values(progress.wordsMastered).reduce((sum, w) => sum + w.correct, 0);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;

  // Weak words lookup
  const weakWordsData = progress.weakWords
    .map((id) => {
      const item = VOCABULARY_LIST.find((v) => v.id === id);
      const prog = progress.wordsMastered[id];
      return { item, prog };
    })
    .filter((w): w is { item: WordItem; prog: any } => !!w.item);

  // Mastered words lookup
  const masteredWordsData = Object.keys(progress.wordsMastered)
    .filter((id) => progress.wordsMastered[id]?.mastered)
    .map((id) => VOCABULARY_LIST.find((v) => v.id === id))
    .filter((w): w is WordItem => !!w);

  // Copy practice words to clipboard
  const handleCopyPracticeList = () => {
    soundService.playTap();
    const wordsToCopy = weakWordsData.length > 0 ? weakWordsData.map((w) => w.item.word) : masteredWordsData.slice(0, 10).map((w) => w.word);
    const text = `WordCraft Junior Spelling Practice List:\n${wordsToCopy.map((w, i) => `${i + 1}. ${w}`).join('\n')}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handlePrint = () => {
    soundService.playTap();
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200/60">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-800 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Game</span>
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
              Parent & Teacher Dashboard
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900">
              Educator View
            </span>
          </div>
          <p className="text-slate-500 text-sm">
            Insights on vocabulary accuracy, mastery rate, weak skills, and offline practice sheets.
          </p>
        </div>

        {/* Printable Practice Sheet Actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleCopyPracticeList}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copySuccess ? 'Copied!' : 'Copy Practice List'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Teacher control: which sounds the class has been taught */}
      <PhonicsStagePicker settings={settings} onUpdateSettings={onUpdateSettings} />

      {/* KPI Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Overall Accuracy
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black font-heading text-slate-900 tabular-nums">
              {overallAccuracy}%
            </span>
            <span className="text-xs text-emerald-600 font-bold">
              {totalCorrect}/{totalAttempts} attempts
            </span>
          </div>
          <div className="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${overallAccuracy}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Mastered Words
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black font-heading text-emerald-700 tabular-nums">
              {totalMastered}
            </span>
            <span className="text-xs text-slate-400">of {VOCABULARY_LIST.length} total words</span>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            {Math.round((totalMastered / VOCABULARY_LIST.length) * 100)}% bank completion
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Current Stage
          </span>
          <div className="mt-2">
            <span className="text-2xl font-black font-heading text-amber-700">
              Level {progress.currentLevel}
            </span>
            <div className="text-xs text-slate-500 mt-0.5">
              {LEVEL_DESCRIPTIONS[progress.currentLevel].grade}
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-500 font-mono">
            {progress.history.length} practice sessions completed
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Review Attention
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black font-heading text-amber-600 tabular-nums">
              {weakWordsData.length}
            </span>
            <span className="text-xs text-slate-500">words to reinforce</span>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            Automatically prioritized in games
          </div>
        </div>
      </div>

      {/* Pedagogical Skill Recommendation Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-indigo-50/80 border border-indigo-200 text-indigo-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-700" />
            <span className="text-sm font-bold uppercase tracking-wider text-indigo-900">
              Teacher Recommendation
            </span>
          </div>
          <p className="text-sm font-medium text-indigo-900/90 max-w-2xl leading-relaxed">
            {weakWordsData.length > 0
              ? `The child is currently working through ${weakWordsData.length} target words (${weakWordsData.slice(0, 3).map((w) => `"${w.item.word}"`).join(', ')}). We recommend playing "Unscramble" or "Missing Letter" to reinforce phoneme-grapheme correspondences.`
              : `The child shows strong accuracy across Level ${progress.currentLevel} words! Consider encouraging them to try Level ${Math.min(4, progress.currentLevel + 1)} or the "Complete the Sentence" activity for sentence-level syntax practice.`}
          </p>
        </div>
      </div>

      {/* Two Column Layout: Frequently Missed Words & Game Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Words Needing Practice */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Words Needing Practice ({weakWordsData.length})</span>
            </h2>
          </div>

          {weakWordsData.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              ✨ Fantastic! No weak words recorded right now. All attempted words are in good standing!
            </div>
          ) : (
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {weakWordsData.map(({ item, prog }) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.iconEmoji}</span>
                    <div>
                      <span className="font-bold text-slate-900 capitalize block">
                        {item.word}
                      </span>
                      <span className="text-xs text-slate-500">
                        Topic: {item.category} · Lvl {item.difficulty}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-semibold text-rose-600 block">
                      {prog?.lastMistake ? `Typed: "${prog.lastMistake}"` : 'Missed'}
                    </span>
                    <button
                      onClick={() => speechService.speakWord(item.word)}
                      className="text-xs font-semibold text-amber-800 hover:underline flex items-center gap-1 justify-end mt-0.5"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Hear</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Activity Performance Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-600" />
            <span>Activity Breakdown</span>
          </h2>

          <div className="space-y-3">
            {Object.entries(progress.activityStats).map(([mode, stats]) => {
              const friendlyTitles: Record<string, string> = {
                'picture-word': 'Picture → Word',
                'listen-write': 'Listen → Write',
                'missing-letter': 'Missing Letter',
                unscramble: 'Unscramble',
                'choose-word': 'Choose the Word',
                'spelling-mistake': 'Spelling Mistake',
                'memory-match': 'Picture-Word Memory',
                'complete-sentence': 'Complete Sentence',
                'word-builder': 'Word Builder',
              };

              return (
                <div key={mode} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-sm text-slate-800 block">
                      {friendlyTitles[mode] || mode}
                    </span>
                    <span className="text-xs text-slate-400">
                      Rounds: {stats.completed} · Stars: {stats.starsEarned}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-bold text-slate-800 font-mono">
                      {stats.accuracy ? `${stats.accuracy}%` : '—'}
                    </span>
                    <span className="text-[11px] text-slate-400 block">Accuracy</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Printable Word Practice Sheet Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600" />
              <span>Offline Printable Word Practice Sheet</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Printable list of 12 vocabulary words for classroom flashcards or pencil-and-paper writing practice.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 p-4 rounded-2xl bg-amber-50/40 border border-amber-200">
          {(weakWordsData.length >= 8
            ? weakWordsData.map((w) => w.item)
            : VOCABULARY_LIST.filter((w) => w.difficulty === progress.currentLevel).slice(0, 12)
          ).map((word, idx) => (
            <div
              key={word.id}
              className="p-3 rounded-xl bg-white border border-amber-200 flex items-center gap-2"
            >
              <span className="w-5 text-xs text-slate-400 font-mono">{idx + 1}.</span>
              <span className="text-xl">{word.iconEmoji}</span>
              <span className="font-bold text-slate-800 font-mono uppercase text-sm">
                {word.word}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
