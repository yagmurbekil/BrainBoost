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
import { Brain, Play, Clock, Sparkles, Award, Shield } from 'lucide-react';

export default function App() {
  // Tema Durumu (Problem 4 Çözümü)
  const [theme, setTheme] = useState(getInitialTheme);
  
  // Misafir Kullanıcı Profili (Problem 1 Çözümü)
  const [user, setUser] = useState(getStoredUser);
  
  // Navigasyon ve Ekran Yönetimi
  const [currentTab, setCurrentTab] = useState('dashboard'); // 'dashboard' | 'games' | 'stats'
  const [activeGame, setActiveGame] = useState(null); // null | 'memory-matrix' | 'speed-match'
  
  // Streak Freeze Modal (Problem 3 Çözümü)
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  
  // Bildirim (Toast) Mesajı
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  // Temayı Başlat ve Değiştir
  useEffect(() => {
    setStoredTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  // Oyuna Başla
  const handleStartGame = (gameId) => {
    setActiveGame(gameId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Oyunu Bitir ve Puanı Kaydet
  const handleGameFinish = async (score, accuracy, level) => {
    if (!activeGame) return;
    const updatedUser = await saveGameScore(activeGame, score, accuracy, level);
    setUser(updatedUser);
    triggerToast(`Tebrikler! +${score} Puan kazandınız.`);
  };

  // Swap & Skip (Problem 2 Çözümü)
  const handleSwapWorkout = (slotIndex) => {
    const { updatedUser, swappedGame } = swapWorkout(slotIndex);
    setUser(updatedUser);
    triggerToast(`Egzersiz değiştirildi: Yeni oyun "${swappedGame.title}"`);
  };

  // Streak Freeze Aktifleştir (Problem 3 Çözümü)
  const handleActivateFreeze = async () => {
    const result = await activateStreakFreeze();
    if (result.success) {
      setUser(result.updatedUser);
      triggerToast('Streak Freeze kalkanı aktifleştirildi!');
    }
    return result;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkbg-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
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

      {/* Ana İçerik Alanı */}
      <main className="flex-1 pb-16">
        
        {/* 1. AKTİF OYUN EKRANLARI */}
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

        {/* 2. DASHBOARD / GÜNLÜK ANTRENMAN */}
        {!activeGame && currentTab === 'dashboard' && (
          <Dashboard 
            user={user}
            onStartGame={handleStartGame}
            onSwapWorkout={handleSwapWorkout}
            onOpenStreakModal={() => setIsStreakModalOpen(true)}
            toastMessage={toastMessage}
          />
        )}

        {/* 3. TÜM OYUNLAR HAVUZU */}
        {!activeGame && currentTab === 'games' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                Tüm Bilişsel Egzersiz Havuzu
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Swap algoritmasında yer alan tüm egzersizleri keşfedin ve doğrudan pratik yapın.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {INITIAL_GAMES.map((game) => (
                <div 
                  key={game.id}
                  className="rounded-3xl p-6 glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-xl transition-all"
                >
                  <div>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${game.tagColor}`}>
                      {game.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-3">
                      {game.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                      {game.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">{game.duration}</span>
                    {game.isPlayable ? (
                      <button
                        onClick={() => handleStartGame(game.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md ${game.accentColor}`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Oyna</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-amber-500 font-semibold">Yakında</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BPI & İSTATİSTİK DETAYLARI */}
        {!activeGame && currentTab === 'stats' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="text-center max-w-lg mx-auto mb-8">
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                Bilişsel Performans Karnesi (BPI)
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Düzenli egzersiz zihinsel hız ve hafızayı geliştirir. Misafir modundaki tüm verileriniz güvendedir.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Genel Skor</span>
                <span className="text-4xl font-black text-brand-600 dark:text-brand-400 mt-1 block">{user.bpiScore}</span>
                <span className="text-xs text-emerald-500 font-semibold mt-2 inline-block">Üstün Seviye</span>
              </div>
              <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Aktif Seri</span>
                <span className="text-4xl font-black text-amber-500 mt-1 block">{user.streak} Gün</span>
                <span className="text-xs text-slate-400 mt-2 inline-block">Kalkan Korumalı</span>
              </div>
              <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">Toplam Egzersiz</span>
                <span className="text-4xl font-black text-indigo-500 mt-1 block">{user.history?.length || 0}</span>
                <span className="text-xs text-slate-400 mt-2 inline-block">Tamamlandı</span>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-base mb-4 text-slate-800 dark:text-white">
                Nasıl Hesaplanır?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Brain Performance Index (BPI), Lumosity'nin LPI algoritmasından ilham alarak geliştirilmiştir. Skorunuz her oyunda ulaştığınız seviye, tepki süresi ve hata yapmama yüzdeniz harmanlanarak 300 ile 1500 arasında normalize edilir.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* STREAK FREEZE MODALI */}
      <StreakModal 
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        user={user}
        onActivateFreeze={handleActivateFreeze}
      />

      {/* Alt Bilgi / Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-400">
        <p>BrainBoost © 2026 — Modern Bilişsel Egzersiz & Nöro-Antrenman Platformu</p>
        <p className="mt-1">Tasarım & Mimari: Misafir Modu • Swap & Skip • Streak Freeze • Koyu Mod</p>
      </footer>

    </div>
  );
}
