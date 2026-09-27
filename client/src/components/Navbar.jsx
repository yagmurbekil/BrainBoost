import React from 'react';
import { 
  Flame, 
  Shield, 
  Sun, 
  Moon, 
  User, 
  Brain, 
  Sparkles, 
  HelpCircle,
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
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-darkbg-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Sol: Logo & Marka */}
        <div 
          onClick={onNavigateHome}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
            <Brain className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 dark:from-brand-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">
                BrainBoost
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 border border-brand-200 dark:border-brand-800 uppercase tracking-wider">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 -mt-0.5 font-medium hidden sm:block">
              Akıllı Bilişsel Egzersiz
            </p>
          </div>
        </div>

        {/* Orta: Sekme Navigasyonu */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60 text-sm font-medium">
          <button
            onClick={() => { setCurrentTab('dashboard'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${
              currentTab === 'dashboard'
                ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Günlük Antrenman
          </button>
          <button
            onClick={() => { setCurrentTab('games'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${
              currentTab === 'games'
                ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Oyun Havuzu
          </button>
          <button
            onClick={() => { setCurrentTab('stats'); onNavigateHome(); }}
            className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${
              currentTab === 'stats'
                ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            BPI İstatistikleri
          </button>
        </nav>

        {/* Sağ: Streak, Freeze, Guest & Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* 1. Streak (Seri) Göstergesi */}
          <div 
            title="Günlük Antrenman Serisi"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold text-xs sm:text-sm select-none"
          >
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-bounce-subtle" />
            <span>{user.streak} Gün</span>
          </div>

          {/* 2. Streak Freeze Kalkanı (Problem 3 Çözümü) */}
          <button
            onClick={openStreakModal}
            title="Streak Freeze (Seri Dondurma Kalkanı)"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-medium text-xs sm:text-sm transition-all duration-200 ${
              user.freezeActive
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-600 dark:text-cyan-300 shadow-sm shadow-cyan-500/20'
                : user.streakFreezes > 0
                ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900/50'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
            }`}
          >
            <Snowflake className={`w-4 h-4 ${user.freezeActive ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">
              {user.freezeActive ? 'Kalkan Aktif' : `${user.streakFreezes} Dondurucu`}
            </span>
          </button>

          {/* 3. Misafir Modu Rozeti (Problem 1 Çözümü) */}
          <div 
            title="Misafir Modundasınız. Kayıt gerekmez, verileriniz tarayıcınızda ve yerel olarak korunur."
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 text-xs text-slate-600 dark:text-slate-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-medium">Misafir Modu</span>
          </div>

          {/* 4. Dark Mode / Light Mode Butonu (Problem 4 Çözümü) */}
          <button
            onClick={toggleTheme}
            aria-label="Karanlık/Aydınlık Mod Değiştir"
            title={theme === 'dark' ? 'Göz yormayan Aydınlık Moda Geç' : 'Gece Kullanımı için Karanlık Moda Geç'}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-90" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600 transition-transform duration-300 rotate-0 hover:-rotate-12" />
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
