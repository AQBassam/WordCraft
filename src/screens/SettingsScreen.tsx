import React, { useState } from 'react';
import { AppSettings } from '../types';
import { settingsService } from '../services/settingsService';
import { progressService } from '../services/progressService';
import { soundService } from '../services/soundService';
import { speechService } from '../services/speechService';
import { Volume2, VolumeX, Eye, Sparkles, RotateCcw, Check, ArrowLeft } from 'lucide-react';

interface SettingsScreenProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onBack: () => void;
  onResetProgress: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onBack,
  onResetProgress,
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [testSpeechStatus, setTestSpeechStatus] = useState(false);

  const handleToggle = (key: keyof AppSettings) => {
    soundService.playTap();
    const updated = settingsService.saveSettings({ [key]: !settings[key] });
    onUpdateSettings(updated);
  };

  const handleChangeRate = (rate: number) => {
    soundService.playTap();
    const updated = settingsService.saveSettings({ speechRate: rate });
    onUpdateSettings(updated);
    speechService.speakSentence(`Speed set to ${rate === 0.75 ? 'slow' : rate === 1.0 ? 'normal' : 'fast'}`);
  };

  const handleTestVoice = () => {
    soundService.playTap();
    setTestSpeechStatus(true);
    speechService.speakSentence('Hello there! Ready to practice spelling words?').then(() => {
      setTestSpeechStatus(false);
    });
  };

  const handleConfirmReset = () => {
    progressService.resetAllProgress();
    onResetProgress();
    setShowResetConfirm(false);
    soundService.playGentleTryAgain();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-amber-200/60">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-800 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
            App Settings & Accessibility
          </h1>
          <p className="text-slate-500 text-sm">
            Customize audio, speech pronunciation, fonts, and child keyboard options.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Audio Section */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-amber-600" />
            <span>Audio & Voice Speech</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">Sound Effects</span>
                <span className="text-xs text-slate-500">Chimes, button clicks, and celebrations</span>
              </div>
              <button
                onClick={() => handleToggle('soundEffects')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.soundEffects ? 'bg-amber-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.soundEffects ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">Spoken Pronunciation</span>
                <span className="text-xs text-slate-500">Reads English words and sentences aloud</span>
              </div>
              <button
                onClick={() => handleToggle('voiceSpeech')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.voiceSpeech ? 'bg-amber-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.voiceSpeech ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Speech Rate */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-amber-950">Speech Reading Speed:</span>
              <button
                onClick={handleTestVoice}
                className="text-xs font-bold text-amber-800 hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{testSpeechStatus ? 'Speaking...' : 'Test Speech Voice'}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Slow (0.75x)', rate: 0.75 },
                { label: 'Normal (0.9x)', rate: 0.9 },
                { label: 'Lively (1.1x)', rate: 1.1 },
              ].map((item) => (
                <button
                  key={item.rate}
                  onClick={() => handleChangeRate(item.rate)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    settings.speechRate === item.rate
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accessibility & Typography Section */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
            <Eye className="w-5 h-5 text-sky-600" />
            <span>Accessibility & Reading Comfort</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">Dyslexia-Friendly Spacing</span>
                <span className="text-xs text-slate-500">Expands letter and word spacing for readability</span>
              </div>
              <button
                onClick={() => handleToggle('dyslexiaFont')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.dyslexiaFont ? 'bg-sky-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.dyslexiaFont ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">High Contrast Mode</span>
                <span className="text-xs text-slate-500">Increases border and text contrast</span>
              </div>
              <button
                onClick={() => handleToggle('highContrast')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.highContrast ? 'bg-sky-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.highContrast ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">Capital Letters Default (ABC)</span>
                <span className="text-xs text-slate-500">Show uppercase letters in letter blocks and keyboard</span>
              </div>
              <button
                onClick={() => handleToggle('uppercaseKeyboard')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.uppercaseKeyboard ? 'bg-amber-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.uppercaseKeyboard ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">On-Screen Touch Keyboard</span>
                <span className="text-xs text-slate-500">Big on-screen keys for tablet and mobile</span>
              </div>
              <button
                onClick={() => handleToggle('showOnScreenKeyboard')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.showOnScreenKeyboard ? 'bg-amber-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.showOnScreenKeyboard ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-sm text-slate-800 block">Arabic Meaning Clues (مساعد المعنى)</span>
                <span className="text-xs text-slate-500">Shows the Arabic meaning of the word after each answer</span>
              </div>
              <button
                onClick={() => handleToggle('showArabicTranslation')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.showArabicTranslation ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.showArabicTranslation ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Data Reset Section */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            Reset Learning Data
          </h2>
          <p className="text-xs text-slate-500">
            Clear all collected stars, completed activities, and word mastery to start fresh.
          </p>

          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="px-4 py-2 rounded-xl text-rose-700 bg-rose-50 border border-rose-200 font-bold text-xs hover:bg-rose-100 transition-colors"
            >
              Reset All Progress
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 space-y-3">
              <span className="text-sm font-bold text-rose-950 block">
                Are you sure you want to reset all stars and badges?
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleConfirmReset}
                  className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700"
                >
                  Yes, Reset Progress
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
