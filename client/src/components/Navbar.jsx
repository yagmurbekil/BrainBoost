import React from 'react';
import { 
  Flame, 
  Shield, 
  Sun, 
  Moon, 
  Brain, 
  Snowflake
} from 'lucide-react';

export default function Navbar({ 
  user, 
  theme, 
  toggleTheme, 
  openStreakModal, 
  currentTab, 
  setCurrentTab,
  onNavigateHome 
}) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0c0e12]/95 border-b border-slate-200/80 dark:border-[#222630] backdrop-blur-md transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        
        {/* Sol: Logo */}
        <div 
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950 flex items-center justify-center transition-transform group-active:scale-95">
            <Brain className="w-4 h-4" />
          </div>
          <span className="font-semibold text-base tracking-tight text-slate-900 dark:text-white">
            BrainBoost
          </span>
        </div>

        {/* Orta: Minimal Tab Navigasyonu */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-400">
          <button
            onClick={() => { setCurrentTab('dashboard'); onNavigateHome(); }}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentTab === 'dashboard'
                ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-[#1a1e26] font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#14171d]'
            }`}
          >
            Antrenman
          </button>
          <button
            onClick={() => { setCurrentTab('games'); onNavigateHome(); }}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentTab === 'games'
                ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-[#1a1e26] font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#14171d]'
            }`}
          >
            Oyun Havuzu
          </button>
          <button
            onClick={() => { setCurrentTab('stats'); onNavigateHome(); }}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentTab === 'stats'
                ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-[#1a1e26] font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#14171d]'
            }`}
          >
            İstatistik
          </button>
        </nav>

        {/* Sağ: Streak, Freeze, Misafir Rozeti & Tema */}
        <div className="flex items-center gap-2">
          
          {/* Streak Sayacı */}
          <div 
            title={`${user.streak} günlük aktif seri`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20"
          >
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{user.streak} Gün</span>
          </div>

          {/* Streak Freeze Kalkanı */}
          <button
            onClick={openStreakModal}
            title="Streak Freeze kalkanını yönet"
            className={`interactive-button flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
              user.freezeActive
                ? 'bg-sky-500/15 border-sky-500/30 text-sky-600 dark:text-sky-300'
                : user.streakFreezes > 0
                ? 'bg-slate-100 dark:bg-[#181c24] border-slate-200 dark:border-[#272c38] text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-[#202530]'
                : 'bg-transparent border-transparent text-slate-400'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-sky-500" />
            <span className="hidden sm:inline">
              {user.freezeActive ? 'Kalkan Aktif' : `${user.streakFreezes} Hak`}
            </span>
          </button>

          {/* Misafir Modu Rozeti (Sade ve sessiz) */}
          <div 
            title="Misafir Modu: Verileriniz yerel olarak korunmaktadır."
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#161920] border border-slate-200/80 dark:border-[#222630]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Misafir</span>
          </div>

          {/* Tema Butonu */}
          <button
            onClick={toggleTheme}
            aria-label="Temayı değiştir"
            className="interactive-button p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1a1e26]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-slate-300 hover:text-white" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 hover:text-black" />
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
