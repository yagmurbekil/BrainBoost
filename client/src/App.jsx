import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StreakModal from './components/StreakModal';
import MemoryMatrix from './components/games/MemoryMatrix';
import SpeedMatch from './components/games/SpeedMatch';
import { INITIAL_GAMES } from './data/initialGames';
import { 
  getStoredUser, 
  saveGameScore, 
  swapWorkout, 
  activateStreakFreeze, 
  getInitialTheme, 
  setStoredTheme 
} from './utils/storage';
import { Play } from 'lucide-react';

export default function App() {
  // Tema Durumu
  const [theme, setTheme] = useState(getInitialTheme);
  
  // Misafir Kullanıcı Profili
  const [user, setUser] = useState(getStoredUser);
  
  // Navigasyon ve Ekran Yönetimi
  const [currentTab, setCurrentTab] = useState('dashboard'); // 'dashboard' | 'games' | 'stats'
  const [activeGame, setActiveGame] = useState(null); // null | 'memory-matrix' | 'speed-match'
  
  // Streak Freeze Modal
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  
  // Bildirim (Toast) Mesajı
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  useEffect(() => {
    setStoredTheme(theme);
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
    triggerToast(`Egzersiz tamamlandı: +${score} puan`);
  };

  const handleSwapWorkout = (slotIndex) => {
    const { updatedUser, swappedGame } = swapWorkout(slotIndex);
    setUser(updatedUser);
    triggerToast(`Oyun güncellendi: ${swappedGame.title}`);
  };

  const handleActivateFreeze = async () => {
    const result = await activateStreakFreeze();
    if (result.success) {
      setUser(result.updatedUser);
      triggerToast('Seri koruma kalkanı devrede.');
    }
    return result;
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-[#0c0e12] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-150">
      
      {/* Üst Menü */}
      <Navbar 
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        openStreakModal={() => setIsStreakModalOpen(true)}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onNavigateHome={() => setActiveGame(null)}
      />

      {/* Ana İçerik */}
      <main className="flex-1 pb-16">
        
        {/* 1. AKTİF OYUN EKRANI */}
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

        {/* 2. ANA PANEL / GÜNLÜK ANTRENMAN */}
        {!activeGame && currentTab === 'dashboard' && (
          <Dashboard 
            user={user}
            onStartGame={handleStartGame}
            onSwapWorkout={handleSwapWorkout}
            onOpenStreakModal={() => setIsStreakModalOpen(true)}
            toastMessage={toastMessage}
          />
        )}

        {/* 3. OYUN HAVUZU */}
        {!activeGame && currentTab === 'games' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-in">
            <div className="pb-2 border-b border-slate-200/70 dark:border-[#222630]">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Tüm Egzersizler
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Kendi hızınızda pratik yapabileceğiniz egzersiz koleksiyonu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {INITIAL_GAMES.map((game) => (
                <div 
                  key={game.id}
                  className="card-surface p-5 flex flex-col justify-between hover:border-slate-300 dark:hover:border-[#323744] transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 dark:bg-[#1c202a] dark:text-slate-400">
                      {game.category}
                    </span>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-2">
                      {game.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {game.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-[#1d212b] flex items-center justify-between text-xs">
                    <span className="text-slate-400">{game.duration}</span>
                    {game.isPlayable ? (
                      <button
                        onClick={() => handleStartGame(game.id)}
                        className="interactive-button px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                      >
                        <Play className="w-3 h-3 fill-current mr-1" />
                        <span>Oyna</span>
                      </button>
                    ) : (
                      <span className="text-slate-400">Pek yakında</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. İSTATİSTİKLER */}
        {!activeGame && currentTab === 'stats' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-in">
            <div className="pb-2 border-b border-slate-200/70 dark:border-[#222630]">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Bilişsel Performans İndeksi (BPI)
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Egzersiz geçmişinize dayalı bilişsel metrikler.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="card-surface p-5">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Genel Skor</span>
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 block">{user.bpiScore}</span>
                <span className="text-xs text-slate-500 mt-1 inline-block">1500 üzerinden</span>
              </div>
              <div className="card-surface p-5">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Aktif Seri</span>
                <span className="text-3xl font-extrabold text-amber-500 mt-1 block">{user.streak} Gün</span>
                <span className="text-xs text-slate-500 mt-1 inline-block">Kesintisiz</span>
              </div>
              <div className="card-surface p-5">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Toplam Pratik</span>
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 block">{user.history?.length || 0}</span>
                <span className="text-xs text-slate-500 mt-1 inline-block">Oyun Tamamlandı</span>
              </div>
            </div>

            <div className="card-surface p-6">
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                BPI Nasıl Hesaplanır?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Beyin Skoru (BPI), oyunlarda elde ettiğiniz hız, tepki doğruluğu ve ulaştığınız seviyelere göre dinamik olarak hesaplanır. Düzenli antrenman skorunuzun istikrarını korur.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* STREAK FREEZE MODAL */}
      <StreakModal 
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        user={user}
        onActivateFreeze={handleActivateFreeze}
      />

      {/* Alt Bilgi */}
      <footer className="border-t border-slate-200/80 dark:border-[#222630] py-6 text-center text-xs text-slate-400">
        <p>BrainBoost — Günlük bilişsel odak ve zihin egzersizleri.</p>
      </footer>

    </div>
  );
}
