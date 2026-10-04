import React from 'react';
import { ScreenType } from '../types';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundService } from '../services/soundService';

interface HeaderProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  totalStars: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  totalStars,
  soundEnabled,
  onToggleSound,
}) => {
  const handleNavClick = (screen: ScreenType) => {
    soundService.playTap();
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-amber-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 group text-left cursor-pointer transition-transform active:scale-95"
          aria-label="WordCraft Junior Home"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-300 flex items-center justify-center text-xl shadow-xs text-amber-950 font-bold border border-amber-300">
            ✏️
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-amber-950 font-heading">
              WordCraft<span className="text-amber-600">.Jr</span>
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <button
            onClick={() => handleNavClick('game-select')}
            className={`cursor-pointer transition-colors py-1 hover:text-amber-700 ${
              currentScreen === 'game-select' || currentScreen === 'game-play' ? 'text-amber-600 font-bold' : ''
            }`}
          >
            Play Games
          </button>
          <button
            onClick={() => handleNavClick('journey')}
            className={`cursor-pointer transition-colors py-1 hover:text-amber-700 ${
              currentScreen === 'journey' ? 'text-amber-600 font-bold' : ''
            }`}
          >
            My Journey
          </button>
          <button
            onClick={() => handleNavClick('teacher-dashboard')}
            className={`cursor-pointer transition-colors py-1 hover:text-amber-700 ${
              currentScreen === 'teacher-dashboard' ? 'text-amber-600 font-bold' : ''
            }`}
          >
            Teacher & Parent
          </button>
          <button
            onClick={() => handleNavClick('settings')}
            className={`cursor-pointer transition-colors py-1 hover:text-amber-700 ${
              currentScreen === 'settings' ? 'text-amber-600 font-bold' : ''
            }`}
          >
            Settings
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions (Stars meter & Sound toggle) */}
        <div className="flex items-center gap-3">
          {/* Gentle Star Counter */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/90 text-amber-900 border border-amber-300 text-sm font-bold shadow-xs select-none"
            title={`${totalStars} stars collected`}
          >
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span className="tabular-nums font-heading text-base">{totalStars}</span>
          </div>

          {/* Sound Mute / Unmute Toggle */}
          <button
            onClick={() => {
              soundService.playTap();
              onToggleSound();
            }}
            className="p-2 rounded-xl text-slate-600 hover:text-amber-700 hover:bg-amber-100/60 active:scale-95 transition-colors border border-slate-200"
            aria-label={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-amber-600" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
