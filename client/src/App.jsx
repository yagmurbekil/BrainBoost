import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StreakModal from './components/StreakModal';
import AuthModal from './components/AuthModal';
import Leaderboard from './components/Leaderboard';
import MemoryMatrix from './components/games/MemoryMatrix';
import SpeedMatch from './components/games/SpeedMatch';
import MathBlitz from './components/games/MathBlitz';
import FocusTracker from './components/games/FocusTracker';
import SimonPattern from './components/games/SimonPattern';
import WordScramble from './components/games/WordScramble';
import ScaleBalancer from './components/games/ScaleBalancer';
import ShapeMatch from './components/games/ShapeMatch';
import { INITIAL_GAMES } from './data/initialGames';
import { 
  getStoredUser, 
  saveGameScore, 
  swapWorkout, 
  activateStreakFreeze, 
  getInitialTheme, 
  setStoredTheme,
  updateUserProfile 
} from './utils/storage';
import { Play, Trophy, Sparkles, Gamepad2 } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [user, setUser] = useState(getStoredUser);
  const [currentTab, setCurrentTab] = useState('dashboard'); // 'dashboard' | 'games' | 'stats'
  const [activeGame, setActiveGame] = useState(null); // null | 'memory-matrix' | 'speed-match'
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  useEffect(() => {
    setStoredTheme(theme);
    // Tailwind dark mod sınıfını HTML kök etiketine yansıt
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  const handleStartGame = (gameId) => {
    setActiveGame(gameId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGameFinish = async (score, accuracy, level) => {
    if (!activeGame) return;
    const updatedUser = await saveGameScore(activeGame, score, accuracy, level);
    setUser(updatedUser);
    triggerToast(`Tebrikler! +${score} Puan kazandınız! 🌟`);
  };

  const handleSwapWorkout = (slotIndex) => {
    const { updatedUser } = swapWorkout(slotIndex);
    setUser(updatedUser);
  };

  const handleActivateFreeze = async () => {
    const result = await activateStreakFreeze();
    if (result.success) {
      setUser(result.updatedUser);
      triggerToast('Buz Kalkanı hazır! Serin güvende. ❄️');
    }
    return result;
  };

  const handleSaveProfile = (username, avatar) => {
    const updated = updateUserProfile(username, avatar);
    setUser(updated);
    if (updated.isGuest) {
      triggerToast('Misafir modunda devam ediliyor! 🌟');
    } else {
      triggerToast(`Profil güncellendi: Hoş geldin, ${updated.username}! 🌟`);
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative flex flex-col font-sans transition-colors duration-500 overflow-x-hidden selection:bg-pink-300 selection:text-purple-900"
      style={{ backgroundImage: "url('/pattern-bg.jpg')" }}
    >
      
      {/* 
        ÇİFT KATMANLI AKILLI FİLTRE (OVERLAY):
        - Açık Modda: %35 şeffaf beyaz/lila süt örtüsü -> Dalgalı desen tatlıca görünür, gözü yormaz.
        - Koyu Modda: %82 şeffaf gece moru/lacivert örtü -> Desen gece parıltısına dönüşür, beyaz patlamaları yok eder.
      */}
      <div className="fixed inset-0 pointer-events-none bg-white/35 dark:bg-[#0B091A]/85 backdrop-blur-[1px] transition-colors duration-500 z-0" />

      {/* AMBIENT AURORA GLOWS (Gece parıltı küreleri) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/25 rounded-full blur-[100px] animate-pulse-subtle" />
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-pink-400/20 dark:bg-indigo-600/25 rounded-full blur-[110px]" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-blue-400/15 dark:bg-cyan-600/15 rounded-full blur-[90px]" />
      </div>

      {/* NAVBAR */}
      <div className="relative z-10">
        <Navbar 
          user={user}
          theme={theme}
          toggleTheme={toggleTheme}
          openStreakModal={() => setIsStreakModalOpen(true)}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          onNavigateHome={() => setActiveGame(null)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />
      </div>

      {/* ANA İÇERİK ALANI */}
      <main className="flex-1 pb-16 relative z-10">
        
        {/* 1. OYUN EKRANLARI */}
        {activeGame === 'memory-matrix' && (
          <MemoryMatrix 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'speed-match' && (
          <SpeedMatch 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'math-blitz' && (
          <MathBlitz 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'focus-tracker' && (
          <FocusTracker 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'simon-pattern' && (
          <SimonPattern 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'word-scramble' && (
          <WordScramble 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'scale-balancer' && (
          <ScaleBalancer 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {activeGame === 'shape-match' && (
          <ShapeMatch 
            onFinish={(score, acc, lvl) => handleGameFinish(score, acc, lvl)}
            onBack={() => setActiveGame(null)}
          />
        )}

        {/* 2. GÜNLÜK MACERA (DASHBOARD) */}
        {!activeGame && currentTab === 'dashboard' && (
          <Dashboard 
            user={user}
            onStartGame={handleStartGame}
            onSwapWorkout={handleSwapWorkout}
            onOpenStreakModal={() => setIsStreakModalOpen(true)}
            toastMessage={toastMessage}
          />
        )}

        {/* 3. OYUN ODASI (TÜM OYUNLAR) */}
        {!activeGame && currentTab === 'games' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-in">
            <div className="p-6 rounded-3xl bg-white/90 dark:bg-[#1E1B4B]/90 border-2 border-white dark:border-purple-500/30 shadow-lg backdrop-blur-md flex items-center justify-between transition-colors">
              <div>
                <h2 className="font-['Silkscreen',sans-serif] text-xl sm:text-2xl font-bold tracking-wider text-[#1E1B4B] dark:text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
                  BrainBoost Oyun Odası
                </h2>
                <p className="text-xs sm:text-sm font-bold text-purple-900/80 dark:text-purple-200 mt-1">
                  İstediğin oyunu seç, dilediğin kadar pratik yap ve rekor kır!
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-white flex items-center justify-center shadow-md border-2 border-white">
                <Gamepad2 className="w-6 h-6 stroke-[2.5]" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {INITIAL_GAMES.map((game) => (
                <div 
                  key={game.id}
                  className="p-5 rounded-3xl bg-white/95 dark:bg-[#1E1B4B]/90 border-2 border-white dark:border-purple-500/30 shadow-md hover:shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-all duration-200"
                >
                  <div>
                    <span className="text-[11px] font-black px-2.5 py-1 rounded-xl bg-purple-100 dark:bg-purple-900/70 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-purple-600/60 inline-block">
                      {game.category}
                    </span>
                    <h3 className="text-lg font-black text-purple-950 dark:text-white mt-3">
                      {game.title}
                    </h3>
                    <p className="text-xs font-bold text-purple-800/80 dark:text-indigo-200 mt-1.5 leading-relaxed">
                      {game.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t-2 border-purple-100 dark:border-purple-800/60 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-purple-600 dark:text-purple-300">{game.duration}</span>
                    {game.isPlayable ? (
                      <button
                        onClick={() => handleStartGame(game.id)}
                        className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl border-b-4 border-rose-700 active:border-b-0 active:translate-y-1 transition-all shadow-md flex items-center gap-1 cursor-pointer hover:brightness-105"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>OYNA</span>
                      </button>
                    ) : (
                      <span className="text-amber-500 dark:text-amber-400 font-black">YAKINDA</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. ŞAMPİYONLUK KUPASI & LİDERLİK TABLOSU */}
        {!activeGame && currentTab === 'stats' && (
          <Leaderboard 
            user={user}
            onOpenProfile={() => setIsAuthModalOpen(true)}
          />
        )}

      </main>

      {/* STREAK FREEZE MODAL */}
      <StreakModal 
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        user={user}
        onActivateFreeze={handleActivateFreeze}
      />

      {/* AUTH & PROFİL MODALI */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onSaveProfile={handleSaveProfile}
      />

      {/* FOOTER */}
      <footer className="border-t-2 border-white/60 dark:border-purple-800/40 py-6 text-center text-xs font-black text-purple-700/90 dark:text-indigo-300 relative z-10 bg-white/20 dark:bg-black/20 backdrop-blur-sm">
        <p>BrainBoost © 2026 — Eğlenceli Beyin Jimnastiği</p>
      </footer>

    </div>
  );
}