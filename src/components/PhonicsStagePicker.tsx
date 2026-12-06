import React from 'react';
import { BookOpenCheck } from 'lucide-react';
import type { AppSettings } from '../types';
import { PHONICS_STAGES } from '../data/phonics';
import { wordPoolService } from '../services/wordPoolService';
import { settingsService } from '../services/settingsService';
import { soundService } from '../services/soundService';

interface PhonicsStagePickerProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
}

const OFF = '';

/** Groups of stages for the select box: "Grade 1 · Semester 1", ... */
const STAGE_GROUPS = PHONICS_STAGES.reduce<{ label: string; stages: typeof PHONICS_STAGES }[]>((groups, stage) => {
  const label = `Grade ${stage.grade} · Semester ${stage.semester}`;
  const last = groups[groups.length - 1];
  if (last && last.label === label) last.stages.push(stage);
  else groups.push({ label, stages: [stage] });
  return groups;
}, []);

/**
 * Lets the teacher say which sounds the class has been taught. Games then only give
 * words made of those sounds. "Off" keeps the old behaviour (words by level).
 */
export const PhonicsStagePicker: React.FC<PhonicsStagePickerProps> = ({ settings, onUpdateSettings }) => {
  const current = settings.phonicsStage ?? OFF;
  const openCount = current ? wordPoolService.openWords(current).length : null;
  const newestCount = current
    ? wordPoolService.openWords(current).filter((w) => w.stage === current).length
    : 0;

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    soundService.playTap();
    const value = event.target.value;
    onUpdateSettings(settingsService.saveSettings({ phonicsStage: value === OFF ? undefined : value }));
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white border border-emerald-200 shadow-xs space-y-3">
      <div className="flex items-center gap-2">
        <BookOpenCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-900">
          Sounds taught so far
        </h2>
      </div>

      <label htmlFor="phonics-stage" className="block text-sm text-slate-600 leading-relaxed max-w-2xl">
        Choose the last group of sounds your class has learned. Games will only give words made of
        these sounds, with the newest sounds most often.
      </label>

      <select
        id="phonics-stage"
        value={current}
        onChange={handleChange}
        className="w-full sm:w-auto max-w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
      >
        <option value={OFF}>Off: choose words by level (as before)</option>
        {STAGE_GROUPS.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.stages.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label} ({stage.example})
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      <p className="text-xs text-slate-500" aria-live="polite">
        {openCount === null
          ? 'Off: the level buttons on the home screen decide the words.'
          : openCount === 0
            ? 'No words are ready for this stage yet, so games use words by level for now.'
            : `${openCount} words are open for practice` +
              (newestCount > 0 ? `, ${newestCount} of them with the newest sounds.` : '.') +
              ' The level buttons are not used while this is on.'}
      </p>
    </div>
  );
};
