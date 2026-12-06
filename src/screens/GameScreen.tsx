import React, { useState, useEffect } from 'react';
import { GameMode, LearningLevel, WordItem, WordCategory, AppSettings } from '../types';
import { progressService } from '../services/progressService';
import { wordPoolService } from '../services/wordPoolService';
import { soundService } from '../services/soundService';
import { ArrowLeft, Sparkles, SkipForward, Keyboard } from 'lucide-react';
import confetti from 'canvas-confetti';

// Game Activities
import { PictureWordGame } from '../components/games/PictureWordGame';
import { ListenWriteGame } from '../components/games/ListenWriteGame';
import { MissingLetterGame } from '../components/games/MissingLetterGame';
import { UnscrambleGame } from '../components/games/UnscrambleGame';
import { ChooseWordGame } from '../components/games/ChooseWordGame';
import { SpellingMistakeGame } from '../components/games/SpellingMistakeGame';
import { MemoryMatchGame } from '../components/games/MemoryMatchGame';
import { CompleteSentenceGame } from '../components/games/CompleteSentenceGame';
import { WordBuilderGame } from '../components/games/WordBuilderGame';
import { OddOneOutGame } from '../components/games/OddOneOutGame';
import { SentenceScrambleGame } from '../components/games/SentenceScrambleGame';
import { WordSprintGame } from '../components/games/WordSprintGame';

interface GameScreenProps {
  gameMode: GameMode;
  level: LearningLevel;
  categoryFilter?: WordCategory;
  settings: AppSettings;
  onExitGame: () => void;
  onFinishRound: (results: {
    gameMode: GameMode;
    level: LearningLevel;
    total: number;
    correct: number;
    stars: number;
    wordsPracticed: WordItem[];
  }) => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  gameMode,
  level,
  categoryFilter,
  settings,
  onExitGame,
  onFinishRound,
}) => {
  const [words, setWords] = useState<WordItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [starsRound, setStarsRound] = useState(0);
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(settings.showOnScreenKeyboard);

  // Grades 1-2 (from the teacher's stage) build words from sound tiles instead of typing
  const useSoundTiles = wordPoolService.isEarlyGrade();

  const ROUND_LENGTH = gameMode === 'memory-match' ? 1 : 5; // Memory match plays full 8-card grid

  useEffect(() => {
    // Load 5 adaptive words for this game mode and level
    const selected = progressService.getAdaptiveWords(gameMode, level, ROUND_LENGTH, categoryFilter);
    setWords(selected);
    setCurrentIndex(0);
    setCorrectCount(0);
    setStarsRound(0);
    setHasAnsweredCurrent(false);
  }, [gameMode, level, categoryFilter]);

  if (words.length === 0) {
    return (
      <div className="max-w-md mx-auto p-12 text-center text-slate-500">
        Loading fun words...
      </div>
    );
  }

  const currentWord = words[currentIndex] || words[0];

  const handleCorrectAnswer = () => {
    if (hasAnsweredCurrent) return;
    setHasAnsweredCurrent(true);

    const newCorrect = correctCount + 1;
    const newStars = starsRound + 3; // 3 stars per mastered word
    setCorrectCount(newCorrect);
    setStarsRound(newStars);

    // Record word attempt in progress tracking
    progressService.recordWordAttempt(currentWord.id, true);

    // Subtle gentle star confetti burst
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#F59E0B', '#10B981', '#38BDF8'],
    });
  };

  const handleWordMistake = (mistake: string) => {
    // Record word attempt with mistake for teacher diagnosis
    progressService.recordWordAttempt(currentWord.id, false, mistake);
  };

  const handleNextWord = () => {
    soundService.playTap();
    if (currentIndex + 1 >= words.length) {
      // Round completed!
      progressService.recordGameCompletion(gameMode, level, words.length, correctCount + (hasAnsweredCurrent ? 0 : 0), starsRound);
      onFinishRound({
        gameMode,
        level,
        total: words.length,
        correct: correctCount,
        stars: starsRound,
        wordsPracticed: words,
      });
    } else {
      setCurrentIndex((prev) => prev + 1);
      setHasAnsweredCurrent(false);
    }
  };

  const handleSkip = () => {
    soundService.playTap();
    handleNextWord();
  };

  const handleExit = () => {
    soundService.playTap();
    onExitGame();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6 space-y-4">
      {/* Activity HUD Bar */}
      <div className="flex items-center justify-between gap-3 bg-white/90 p-3 sm:p-4 rounded-2xl border border-amber-200 shadow-xs">
        <button
          onClick={handleExit}
          className="flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit</span>
        </button>

        {/* Progress Step Dots */}
        <div className="flex items-center gap-2">
          {words.map((_, idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-8 bg-amber-500'
                  : idx < currentIndex
                  ? 'w-2.5 bg-emerald-500'
                  : 'w-2.5 bg-slate-200'
              }`}
            />
          ))}
          <span className="text-xs font-bold text-slate-500 font-mono ml-1">
            {currentIndex + 1}/{words.length}
          </span>
        </div>

        {/* Right Tools (Keyboard toggle & Round Stars) */}
        <div className="flex items-center gap-2">
          {!useSoundTiles && (
          <button
            onClick={() => {
              soundService.playTap();
              setShowKeyboard(!showKeyboard);
            }}
            className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
              showKeyboard
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
            title="Toggle On-screen Touch Keyboard"
          >
            <Keyboard className="w-4 h-4" />
          </button>
          )}

          <div className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs sm:text-sm">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span className="tabular-nums font-heading">+{starsRound}</span>
          </div>

          <button
            onClick={handleSkip}
            className="hidden sm:flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 font-semibold px-2 py-1 transition-colors cursor-pointer"
            title="Skip to next word"
          >
            <span>Skip</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Render Current Game Activity */}
      <div className="w-full">
        {gameMode === 'picture-word' && (
          <PictureWordGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            showKeyboard={showKeyboard}
            uppercaseKeyboard={settings.uppercaseKeyboard}
            useSoundTiles={useSoundTiles}
          />
        )}

        {gameMode === 'listen-write' && (
          <ListenWriteGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            showKeyboard={showKeyboard}
            uppercaseKeyboard={settings.uppercaseKeyboard}
            useSoundTiles={useSoundTiles}
          />
        )}

        {gameMode === 'missing-letter' && (
          <MissingLetterGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'unscramble' && (
          <UnscrambleGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'choose-word' && (
          <ChooseWordGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'spelling-mistake' && (
          <SpellingMistakeGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'memory-match' && (
          <MemoryMatchGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'complete-sentence' && (
          <CompleteSentenceGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'word-builder' && (
          <WordBuilderGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'odd-one-out' && (
          <OddOneOutGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'sentence-scramble' && (
          <SentenceScrambleGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onWordMistake={handleWordMistake}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}

        {gameMode === 'word-sprint' && (
          <WordSprintGame
            currentWord={currentWord}
            onCorrectAnswer={handleCorrectAnswer}
            onNextWord={handleNextWord}
            uppercaseKeyboard={settings.uppercaseKeyboard}
          />
        )}
      </div>
    </div>
  );
};
