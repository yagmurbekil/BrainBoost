import React from 'react';
import { 
  Flame, 
  Sun, 
  Moon, 
  Snowflake, 
  Gamepad2,
  Star
} from 'lucide-react';

export default function Navbar({ 
  user, 
  theme, 
  toggleTheme, 
  openStreakModal, 
  currentTab, 
  setCurrentTab,
  onNavigateHome,
  onOpenAuthModal
}) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-[#0F172A]/90 backdrop-blur-md border-b-2 border-white/60 dark:border-purple-800/40 shadow-sm transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-4">
        
        {/* Sol: Logo (BrainBoost Retro Pixel Başlık) */}
        <div 
          onClick={onNavigateHome}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 text-white flex items-center justify-center shadow-md shadow-pink-500/25 group-hover:scale-105 group-active:scale-95 transition-transform duration-150 border-2 border-white">
            <Gamepad2 className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-['Silkscreen',sans-serif] text-xl font-bold tracking-wider text-[#1E1B4B] dark:text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)] block leading-none">
              BrainBoost
            </span>
            <span className="text-[10px] font-extrabold text-amber-500 dark:text-amber-400 tracking-wider flex items-center gap-1 mt-0.5 uppercase">
              <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
              Beyin Bulmacaları
            </span>
          </div>
        </div>

        {/* Orta: Oyun Menüsü Butonları */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-2xl bg-white/70 dark:bg-purple-950/60 border border-purple-200/50 dark:border-purple-800/50 shadow-inner">
          <button
            onClick={() => { setCurrentTab('dashboard'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-xl font-extrabold text-xs transition-all ${
              currentTab === 'dashboard'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                : 'text-purple-900 dark:text-indigo-200 hover:text-purple-700 dark:hover:text-white'
            }`}
          >
            Maceram
          </button>
          <button
            onClick={() => { setCurrentTab('games'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-xl font-extrabold text-xs transition-all ${
              currentTab === 'games'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                : 'text-purple-900 dark:text-indigo-200 hover:text-purple-700 dark:hover:text-white'
            }`}
          >
            Oyun Odası
          </button>
          <button
            onClick={() => { setCurrentTab('stats'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-xl font-extrabold text-xs transition-all ${
              currentTab === 'stats'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                : 'text-purple-900 dark:text-indigo-200 hover:text-purple-700 dark:hover:text-white'
            }`}
          >
            Kupalar
          </button>
        </nav>

        {/* Sağ: Hap Sayaçlar (Juicy Pills) */}
        <div className="flex items-center gap-2.5">
          
          {/* 1. Ateş / Streak Sayacı */}
          <div 
            title={`${user.streak} günlük seri!`}
            className="pill-badge flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 text-white font-black text-xs shadow-md select-none hover:scale-102 transition-transform"
          >
            <Flame className="w-4 h-4 fill-white text-white drop-shadow-xs animate-bounce" />
            <span className="drop-shadow-xs">{user.streak} GÜN</span>
          </div>

          {/* 2. Streak Freeze / Buz Sayacı */}
          <button
            onClick={openStreakModal}
            title="Seri Koruma Kalkanı"
            className={`pill-badge flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-xs transition-all active:scale-95 cursor-pointer ${
              user.freezeActive
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white animate-pulse shadow-cyan-400/30'
                : user.streakFreezes > 0
                ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-sm'
                : 'bg-slate-200 dark:bg-purple-950 text-slate-400'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">
              {user.freezeActive ? 'KALKAN AKTİF' : `${user.streakFreezes} BUZ`}
            </span>
          </button>

          {/* 3. Kullanıcı / Misafir Butonu (AuthModal) */}
          <button
            onClick={onOpenAuthModal}
            title={user.isGuest ? 'Giriş Yap / Rumuz Belirle' : `Profil: ${user.username}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-100 hover:bg-purple-200/80 dark:bg-purple-950/80 dark:hover:bg-purple-900/80 text-purple-800 dark:text-purple-200 text-xs font-black border-2 border-white dark:border-purple-700/50 shadow-xs cursor-pointer transition-all active:scale-95"
          >
            <span className="text-sm">{user.avatar || '🦊'}</span>
            <span className="truncate max-w-[85px] sm:max-w-[120px]">
              {user.isGuest ? 'MİSAFİR' : user.username}
            </span>
            {user.isGuest && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
            )}
          </button>

          {/* 4. Tema Düğmesi */}
          <button
            onClick={toggleTheme}
            aria-label="Işık/Karanlık mod"
            className="p-2 rounded-2xl bg-white dark:bg-[#1E1B4B] border-2 border-purple-200/60 dark:border-purple-700/60 text-purple-600 dark:text-amber-400 hover:scale-105 active:scale-95 transition-all shadow-xs cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-purple-600" />
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
