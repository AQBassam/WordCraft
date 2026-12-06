import React, { useState, useEffect } from 'react';
import { ScreenType, GameMode, LearningLevel, WordCategory, UserProgress, AppSettings, WordItem } from './types';
import { progressService } from './services/progressService';
import { settingsService } from './services/settingsService';
import { soundService } from './services/soundService';

import { Header } from './components/Header';
import { HomeScreen } from './screens/HomeScreen';
import { GameSelectScreen } from './screens/GameSelectScreen';
import { GameScreen } from './screens/GameScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { JourneyScreen } from './screens/JourneyScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TeacherDashboard } from './screens/TeacherDashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [activeGameMode, setActiveGameMode] = useState<GameMode>('picture-word');
  const [activeLevel, setActiveLevel] = useState<LearningLevel>(1);
  const [activeCategory, setActiveCategory] = useState<WordCategory | undefined>(undefined);

  const [progress, setProgress] = useState<UserProgress>(progressService.getProgress());
  const [settings, setSettings] = useState<AppSettings>(settingsService.getSettings());

  const [roundResults, setRoundResults] = useState<{
    gameMode: GameMode;
    level: LearningLevel;
    total: number;
    correct: number;
    stars: number;
    wordsPracticed: WordItem[];
  } | null>(null);

  // Sync state
  const refreshProgress = () => {
    setProgress(progressService.getProgress());
  };

  const handleStartGame = (mode: GameMode, level: LearningLevel, categoryFilter?: WordCategory) => {
    setActiveGameMode(mode);
    setActiveLevel(level);
    setActiveCategory(categoryFilter);
    setCurrentScreen('game-play');
  };

  const handleFinishRound = (results: {
    gameMode: GameMode;
    level: LearningLevel;
    total: number;
    correct: number;
    stars: number;
    wordsPracticed: WordItem[];
  }) => {
    setRoundResults(results);
    refreshProgress();
    setCurrentScreen('results');
  };

  const handleToggleSound = () => {
    const updated = settingsService.saveSettings({ soundEffects: !settings.soundEffects });
    setSettings(updated);
  };

  const masteredCount = Object.values(progress.wordsMastered).filter((w) => w.mastered).length;

  return (
    <div
      className={`min-h-screen flex flex-col bg-amber-50/40 text-slate-800 ${
        settings.dyslexiaFont ? 'dyslexia-font' : ''
      } ${settings.highContrast ? 'high-contrast' : ''}`}
    >
      {/* Universal Top Bar */}
      <Header
        currentScreen={currentScreen}
        onNavigate={(screen) => {
          refreshProgress();
          setCurrentScreen(screen);
        }}
        totalStars={progress.totalStars}
        soundEnabled={settings.soundEffects}
        onToggleSound={handleToggleSound}
      />

      {/* Main View Router */}
      <main className="flex-1 w-full pb-12">
        {currentScreen === 'home' && (
          <HomeScreen
            onNavigate={(screen) => {
              refreshProgress();
              setCurrentScreen(screen);
            }}
            onStartGame={handleStartGame}
            currentLevel={progress.currentLevel}
            onSelectLevel={(lvl) => {
              progressService.setLevel(lvl);
              refreshProgress();
            }}
            totalStars={progress.totalStars}
            streakDays={progress.streakDays}
            masteredWordsCount={masteredCount}
          />
        )}

        {currentScreen === 'game-select' && (
          <GameSelectScreen
            onStartGame={handleStartGame}
            currentLevel={progress.currentLevel}
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'game-play' && (
          <GameScreen
            gameMode={activeGameMode}
            level={activeLevel}
            categoryFilter={activeCategory}
            settings={settings}
            onExitGame={() => {
              refreshProgress();
              setCurrentScreen('game-select');
            }}
            onFinishRound={handleFinishRound}
          />
        )}

        {currentScreen === 'results' && roundResults && (
          <ResultsScreen
            results={roundResults}
            onPlayAgain={() => {
              handleStartGame(roundResults.gameMode, roundResults.level, activeCategory);
            }}
            onSelectAnotherGame={() => setCurrentScreen('game-select')}
            onGoToJourney={() => setCurrentScreen('journey')}
          />
        )}

        {currentScreen === 'journey' && (
          <JourneyScreen
            progress={progress}
            onSelectLevel={(lvl) => {
              progressService.setLevel(lvl);
              refreshProgress();
            }}
            onStartPractice={(mode, lvl) => handleStartGame(mode, lvl)}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsScreen
            settings={settings}
            onUpdateSettings={(newSettings) => setSettings(newSettings)}
            onBack={() => setCurrentScreen('home')}
            onResetProgress={() => refreshProgress()}
          />
        )}

        {currentScreen === 'teacher-dashboard' && (
          <TeacherDashboard
            progress={progress}
            settings={settings}
            onUpdateSettings={(newSettings) => setSettings(newSettings)}
            onBack={() => setCurrentScreen('home')}
          />
        )}
      </main>

      {/* Quiet, clean educational footer */}
      <footer className="border-t border-amber-200/60 bg-white/70 py-4 px-6 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>WordCraft Junior · Early Literacy & Spelling for Primary Children</span>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Grades 1–4</span>
            <span aria-hidden="true">·</span>
            <span>Web Speech Phonics</span>
            <span aria-hidden="true">·</span>
            <span>Private Local Storage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
