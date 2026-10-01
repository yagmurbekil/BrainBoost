import React, { useState } from 'react';
import { 
  Play, 
  RotateCw, 
  RotateCcw,
  Check, 
  Clock, 
  Flame, 
  Grid, 
  Zap, 
  Calculator, 
  Eye, 
  Brain, 
  Snowflake, 
  Star, 
  Trophy, 
  Sparkles, 
  Gamepad2, 
  Crown, 
  Heart,
  Target,
  Layers,
  Type,
  Scale,
  Shapes
} from 'lucide-react';
import { INITIAL_GAMES, getGameById } from '../data/initialGames';

const GameIcon = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'Grid': return <Grid className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Eye': return <Eye className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'Type': return <Type className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'Shapes': return <Shapes className={className} />;
    default: return <Brain className={className} />;
  }
};

export default function Dashboard({ 
  user, 
  onStartGame, 
  onSwapWorkout, 
  onOpenStreakModal,
  toastMessage 
}) {
  const [swappingSlot, setSwappingSlot] = useState(null);

  const workoutGames = (user.todayWorkout || ['memory-matrix', 'speed-match']).map(id => getGameById(id));
  const primaryGame = workoutGames[0] || INITIAL_GAMES[0];
  const secondaryGame = workoutGames[1] || INITIAL_GAMES[1];

  const primaryCompleted = (user.completedToday || []).includes(primaryGame.id);
  const secondaryCompleted = (user.completedToday || []).includes(secondaryGame.id);
  const completedCount = (user.completedToday || []).filter(id => 
    (user.todayWorkout || []).includes(id)
  ).length;

  const handleSwapClick = (slotIndex) => {
    setSwappingSlot(slotIndex);
    setTimeout(() => {
      onSwapWorkout(slotIndex);
      setSwappingSlot(null);
    }, 200);
  };

  const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const currentDayIndex = (new Date().getDay() + 6) % 7;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 animate-fade-in">
      
      {/* Toast Bildirimi */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl puzzle-block puzzle-block-purple text-white shadow-2xl text-sm font-extrabold flex items-center gap-2 animate-fade-slide">
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. GÜNÜN BEYİN MACERASI HEADER (AÇIK & KOYU UYUMLU PUZZLE YUVASI) */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <span className="puzzle-block puzzle-block-yellow px-3 py-1 rounded-xl text-amber-950 font-black text-xs uppercase tracking-wider shadow-sm">
              Günlük Bulmaca Görevi
            </span>
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((s) => (
                <div key={s} className="puzzle-cube-sm puzzle-block-yellow w-5 h-5 rounded-md">
                  <Star className="w-3 h-3 fill-amber-950 text-amber-950" />
                </div>
              ))}
            </div>
          </div>
          <h1 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
            Günün Beyin Macerasi
          </h1>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200">
            Zihnini canlandır, 2 oyunu bitir ve prizmatik yıldızları topla!
          </p>
        </div>

        {/* Sağ: 3D Blok Izgarası Maskotu & Yıldızlı Görev Göstergesi */}
        <div className="flex items-center gap-3 z-10">
          {/* 9'lu 3D Puzzle Blok Izgarası Maskotu / Rozeti */}
          <div title="BrainBoost 3D Puzzle Matrisi" className="hidden sm:grid grid-cols-3 gap-1.5 p-2 rounded-2xl bg-black/15 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0 select-none">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => {
              const isYellow = t === 0 || t === 4 || t === 8;
              const isRed = t === 2 || t === 6;
              const isGreen = t === 1 || t === 7;
              return (
                <div 
                  key={t}
                  className={`w-4 h-4 sm:w-5 sm:h-5 rounded-md puzzle-block transition-transform hover:scale-115 ${
                    isYellow 
                      ? 'puzzle-block-yellow' 
                      : isRed 
                      ? 'puzzle-block-red' 
                      : isGreen 
                      ? 'puzzle-block-green' 
                      : 'puzzle-block-blue'
                  }`}
                />
              );
            })}
          </div>

          {/* Yıldızlı Görev Göstergesi */}
          <div className="flex items-center gap-3 p-3 puzzle-cube-slot">
            <div className="text-right">
              <span className="text-[11px] font-black text-purple-600 dark:text-indigo-300 block uppercase tracking-wider">
                Günün Hedefi
              </span>
              <span className="text-lg font-black text-slate-900 dark:text-white">
                {completedCount} / 2 Tamamlandı
              </span>
            </div>
            <div className="puzzle-block puzzle-block-yellow w-12 h-12 rounded-2xl flex items-center justify-center text-amber-950 shadow-md">
              <Star className={`w-7 h-7 ${completedCount >= 2 ? 'fill-amber-950 animate-spin' : 'fill-amber-950/80'}`} style={{ animationDuration: '4s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* 2. ASİMETRİK OYUN ALANI (3D PRİZMATİK BLOK YUVALARI) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* SOL: BÜYÜK ANA OYUN KARTI (Hafıza Matrisi - SABİT ODAK OYUNU) */}
        <div className="lg:col-span-7 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-200">
          <div>
            {/* Üst Satır - Günün Ana Odak Oyunu Sabittir (Oyunu Değiştir kaldırıldı) */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="puzzle-block puzzle-block-purple text-white px-3 py-1 rounded-xl font-extrabold text-xs flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  Günün Ana Oyunu
                </span>
                <span className="puzzle-cube-slot px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-sky-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-sky-400" />
                  {primaryGame.duration}
                </span>
              </div>
            </div>

            {/* Canlı 3D Prizmatik Mozaik Blok Kartı ve Dinamik Önizleme */}
            <div className="w-full rounded-2xl puzzle-block puzzle-block-blue p-5 text-white shadow-lg mb-6 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-lg bg-black/25 backdrop-blur-xs text-sky-100 border border-white/20">
                      {primaryGame.category}
                    </span>
                    <span className="puzzle-cube-sm puzzle-block-yellow px-2 py-0.5 text-[11px] font-black text-amber-950 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-950" />
                      Seviye 1-7
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow-md text-white">
                    {primaryGame.title}
                  </h3>
                  <p className="text-xs font-bold text-sky-100 mt-1 max-w-xs drop-shadow-xs">
                    {primaryGame.shortDesc}
                  </p>
                </div>

                {/* Dinamik Oyun Önizleme Simgesi */}
                {primaryGame.id === 'memory-matrix' && (
                  <div title="4x4 Mekansal Hafıza Izgarası" className="grid grid-cols-4 gap-1 p-2 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((idx) => {
                      const isLit = [2, 5, 8, 11, 14].includes(idx);
                      return (
                        <div
                          key={idx}
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-md transition-all ${
                            isLit
                              ? 'puzzle-block puzzle-block-yellow shadow-xs'
                              : 'bg-white/20 dark:bg-white/10 border border-white/20'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}

                {primaryGame.id === 'speed-match' && (
                  <div title="Canlı Stroop Renk & Kelime Kontrastı" className="p-2.5 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0 flex flex-col items-center justify-center gap-1.5 min-w-[72px]">
                    <div className="px-2 py-0.5 rounded-lg puzzle-block puzzle-block-green text-white font-black text-xs tracking-wider shadow-xs">
                      MAVİ
                    </div>
                    <div className="px-2 py-0.5 rounded-lg puzzle-block puzzle-block-red text-white font-black text-[11px] tracking-wider shadow-xs">
                      SARI
                    </div>
                  </div>
                )}

                {primaryGame.id === 'math-blitz' && (
                  <div title="3D Aritmetik 4 İşlem Rozeti" className="grid grid-cols-2 gap-1.5 p-2 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg puzzle-block puzzle-block-yellow text-amber-950 font-black text-xs flex items-center justify-center shadow-xs">+</div>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg puzzle-block puzzle-block-red text-white font-black text-xs flex items-center justify-center shadow-xs">−</div>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg puzzle-block puzzle-block-green text-white font-black text-xs flex items-center justify-center shadow-xs">×</div>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg puzzle-block puzzle-block-blue text-white font-black text-xs flex items-center justify-center shadow-xs">÷</div>
                  </div>
                )}

                {primaryGame.id === 'focus-tracker' && (
                  <div title="Dinamik Çoklu Hedef Takip Radarı" className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0 flex items-center justify-center relative overflow-hidden">
                    <div className="w-10 h-10 rounded-full border border-dashed border-cyan-300 animate-spin absolute" style={{ animationDuration: '6s' }} />
                    <div className="w-6 h-6 rounded-full puzzle-block puzzle-block-yellow flex items-center justify-center shadow-xs z-10">
                      <Target className="w-3.5 h-3.5 text-amber-950" />
                    </div>
                  </div>
                )}

                {primaryGame.id === 'simon-pattern' && (
                  <div title="2x2 Sıralı Blok Önizleme" className="grid grid-cols-2 gap-1.5 p-2 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0">
                    <div className="w-5 h-5 rounded-md puzzle-block puzzle-block-blue" />
                    <div className="w-5 h-5 rounded-md puzzle-block puzzle-block-green" />
                    <div className="w-5 h-5 rounded-md puzzle-block puzzle-block-yellow" />
                    <div className="w-5 h-5 rounded-md puzzle-block puzzle-block-red" />
                  </div>
                )}

                {primaryGame.id === 'word-scramble' && (
                  <div title="Kelime Çözücü Harf Karosu" className="p-2 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0 flex items-center gap-1">
                    <span className="w-5 h-5 rounded-md puzzle-block puzzle-block-blue text-white font-['Silkscreen',sans-serif] text-[10px] font-bold flex items-center justify-center">B</span>
                    <span className="w-5 h-5 rounded-md puzzle-block puzzle-block-yellow text-amber-950 font-['Silkscreen',sans-serif] text-[10px] font-bold flex items-center justify-center">E</span>
                    <span className="w-5 h-5 rounded-md puzzle-block puzzle-block-green text-white font-['Silkscreen',sans-serif] text-[10px] font-bold flex items-center justify-center">Y</span>
                  </div>
                )}

                {primaryGame.id === 'scale-balancer' && (
                  <div title="Hızlı Terazi Denge Rozeti" className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0 flex items-center justify-center">
                    <Scale className="w-7 h-7 text-yellow-300 drop-shadow-md" />
                  </div>
                )}

                {primaryGame.id === 'shape-match' && (
                  <div title="3x3 Görsel Desen Rozeti" className="grid grid-cols-3 gap-0.5 p-1.5 rounded-2xl bg-black/30 dark:bg-[#0B0D1D]/75 border-2 border-white/20 dark:border-[#1C203E] shadow-inner shrink-0">
                    <div className="w-3.5 h-3.5 rounded-xs bg-sky-400" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-emerald-400" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-yellow-400" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-rose-500" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-purple-500" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-sky-400" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-yellow-400" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-rose-500" />
                    <div className="w-3.5 h-3.5 rounded-xs bg-emerald-400" />
                  </div>
                )}

                {!['memory-matrix', 'speed-match', 'math-blitz', 'focus-tracker', 'simon-pattern', 'word-scramble', 'scale-balancer', 'shape-match'].includes(primaryGame.id) && (
                  <div className="w-12 h-12 rounded-2xl puzzle-block puzzle-block-yellow flex items-center justify-center text-amber-950 shadow-md shrink-0">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                )}
              </div>
            </div>

            {/* Açıklama */}
            <p className="text-sm font-semibold text-slate-600 dark:text-indigo-100 leading-relaxed mb-6">
              {primaryGame.description}
            </p>
          </div>

          {/* Alt Kısım: 3D Prizmatik "Oyna" Butonu & Sayaç */}
          <div className="pt-4 border-t border-slate-100 dark:border-[#1F2347] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="puzzle-cube-slot px-3 py-1.5 flex items-center gap-2 text-xs font-extrabold text-pink-600 dark:text-pink-300 w-fit">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              <span>3 Can • Sınırsız Eğlence</span>
            </div>

            {primaryGame.isPlayable && (
              <button
                onClick={() => onStartGame(primaryGame.id)}
                className={`puzzle-btn ${primaryCompleted ? 'puzzle-btn-green' : 'puzzle-btn-yellow'} px-7 py-3 text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2 cursor-pointer`}
              >
                {primaryCompleted ? (
                  <>
                    <Check className="w-6 h-6 stroke-[3]" />
                    <span>TEKRAR OYNA</span>
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6 fill-current stroke-[1.5]" />
                    <span>ŞİMDİ OYNA</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* SAĞ SÜTUN: 2. OYUN & HAFTALIK SERİ */}
        <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
          
          {/* ÜST: 2. Günlük Oyun (Değiştirilebilir İkinci Slot) */}
          <div className={`puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
            swappingSlot === 1 ? 'opacity-40 scale-[0.98]' : 'opacity-100'
          }`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="puzzle-block puzzle-block-green text-white font-extrabold text-xs px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-sm">
                  <Zap className="w-3.5 h-3.5 fill-yellow-300 text-yellow-300" />
                  Günün 2. Görevi
                </span>

                {/* Oyunu Değiştir (Swap) Butonu Yalnızca Burada Yer Alır */}
                <button
                  onClick={() => handleSwapClick(1)}
                  title="Yeni bir oyunla değiştir"
                  className="puzzle-btn puzzle-btn-swap text-xs py-1.5 px-3 rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className={`w-3 h-3 ${swappingSlot === 1 ? 'animate-spin' : ''}`} />
                  <span>Değiştir</span>
                </button>
              </div>

              <div className="flex items-start gap-4 my-2">
                <div className="puzzle-block puzzle-block-green w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0">
                  <GameIcon name={secondaryGame.iconName} className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white leading-tight">
                    {secondaryGame.title}
                  </h4>
                  <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mt-1 line-clamp-2">
                    {secondaryGame.shortDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1F2347] flex items-center justify-between">
              <span className="puzzle-cube-slot px-2.5 py-1 text-xs font-black text-slate-600 dark:text-indigo-300">
                Süre: {secondaryGame.duration} ⏱️
              </span>

              {secondaryGame.isPlayable && (
                <button
                  onClick={() => onStartGame(secondaryGame.id)}
                  className="puzzle-btn puzzle-btn-green text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  {secondaryCompleted ? (
                    <>
                      <RotateCcw className="w-4 h-4 stroke-[2.5]" />
                      <span>TEKRAR OYNA</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current stroke-[2]" />
                      <span>OYNA</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ALT: HAFTALIK SERİ MACERASI (Altın Yıldızlı Takvim) */}
          <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="puzzle-block puzzle-block-red w-9 h-9 rounded-xl text-white flex items-center justify-center shadow-sm">
                  <Flame className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900 dark:text-white">
                    Haftalık Seri Parkuru
                  </h4>
                  <span className="text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
                    {user.streak} Gündür Kesintisiz!
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenStreakModal}
                className="puzzle-btn puzzle-btn-swap text-[11px] py-1.5 px-3 rounded-xl font-bold cursor-pointer"
              >
                Buz Kalkanı
              </button>
            </div>

            {/* 7 Günlük Çizelge (Parlayan Renkli Prizmatik Küpler) */}
            <div className="grid grid-cols-7 gap-2 text-center pt-1">
              {dayNames.map((day, idx) => {
                const isToday = idx === currentDayIndex;
                const isPast = idx < currentDayIndex;
                const isDone = isPast || (isToday && completedCount >= 1);

                return (
                  <div key={day} className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 uppercase">{day}</span>
                    <div 
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all ${
                        isDone
                          ? 'puzzle-block puzzle-block-yellow text-amber-950 scale-105 shadow-md'
                          : isToday
                          ? 'puzzle-block puzzle-block-blue text-white animate-pulse'
                          : 'puzzle-cube-slot text-slate-400 dark:text-indigo-400/50'
                      }`}
                    >
                      {isDone ? <Star className="w-4 h-4 fill-amber-950 text-amber-950" /> : idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Kalkan Bilgilendirmesi */}
            <div className="pt-2 border-t border-slate-100 dark:border-[#1F2347] flex items-center justify-between text-xs font-bold text-slate-600 dark:text-indigo-200">
              <span className="flex items-center gap-1.5">
                <Snowflake className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                {user.freezeActive 
                  ? 'Buz Kalkanı Aktif! (Serin Korunuyor)' 
                  : `${user.streakFreezes} Adet Dondurucu Hazır`}
              </span>

              {!user.freezeActive && user.streakFreezes > 0 && (
                <button
                  onClick={onOpenStreakModal}
                  className="text-pink-600 dark:text-pink-400 hover:underline font-black cursor-pointer"
                >
                  Kullan
                </button>
              )}
            </div>
          </div>

        </div>

      </section>

      {/* 3. BEYİN SKORU (BPI) KUPA KARTI (3D BLOK YUVALARI) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sol: Kupa ve Skor */}
        <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Crown className="w-4 h-4 fill-amber-500 text-amber-500" />
                Zihin Gücü Seviyesi
              </span>
              <div className="puzzle-block puzzle-block-yellow w-10 h-10 rounded-xl text-amber-950 flex items-center justify-center shadow-md">
                <Trophy className="w-5 h-5 fill-amber-950" />
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tight drop-shadow-sm">
                {user.bpiScore}
              </span>
              <span className="text-xs font-black text-slate-500 dark:text-indigo-300">/ 1500 BPI</span>
            </div>

            <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mt-2">
              Usta Bulmaca Çözücü Rozeti Açık! 🌟
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1F2347]">
            <div className="w-full bg-slate-100 dark:bg-[#0B0D1D] h-4 rounded-xl overflow-hidden border border-slate-200 dark:border-[#1C203E] p-0.5 shadow-inner">
              <div 
                className="h-full puzzle-block puzzle-block-yellow rounded-lg transition-all duration-500"
                style={{ width: `${Math.min(100, (user.bpiScore / 1200) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sağ 2 Kart: 4 Renkli Yetenek Sandıkları */}
        <div className="md:col-span-2 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              Bilişsel Beceri Sandıkları
            </h3>
            <span className="text-xs font-extrabold text-slate-500 dark:text-indigo-300">Kategori Puanları</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(user.categoryScores || {}).map(([catName, scoreVal], idx) => {
              const pct = Math.min(100, Math.max(15, Math.round((scoreVal / 1200) * 100)));
              
              const blockTypes = [
                { block: 'puzzle-block-purple', text: 'text-purple-600 dark:text-purple-300' },
                { block: 'puzzle-block-red', text: 'text-rose-600 dark:text-rose-300' },
                { block: 'puzzle-block-yellow', text: 'text-amber-600 dark:text-amber-300' },
                { block: 'puzzle-block-green', text: 'text-emerald-600 dark:text-emerald-300' }
              ];
              const currentType = blockTypes[idx % blockTypes.length];

              return (
                <div key={catName} className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-[#0B0D1D] border border-slate-200 dark:border-[#1F2347] shadow-xs dark:shadow-inner">
                  <div className="flex items-center justify-between text-xs font-black text-slate-900 dark:text-white mb-2">
                    <span className="flex items-center gap-2">
                      <span className={`w-3.5 h-3.5 rounded-md puzzle-block ${currentType.block} inline-block`} />
                      {catName}
                    </span>
                    <span className={`font-extrabold ${currentType.text}`}>{scoreVal}</span>
                  </div>
                  <div className="w-full bg-slate-200/80 dark:bg-[#12142B] h-3 rounded-lg overflow-hidden border border-slate-200 dark:border-[#1C203E] p-0.5 shadow-inner">
                    <div 
                      className={`h-full rounded-md puzzle-block ${currentType.block} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SON KAZANILAN SKORLAR (PUZZLE SLOT TABLOSU) */}
      {user.history && user.history.length > 0 && (
        <section className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg text-slate-900 dark:text-white rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500 dark:text-amber-400" />
              Son Oyun Skorların
            </h3>
            <span className="text-xs font-bold text-slate-500 dark:text-indigo-300">
              {user.history.length} Tamamlanan Oyun
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1F2347] text-[11px] font-black text-slate-500 dark:text-indigo-300 uppercase tracking-wider">
                  <th className="pb-2.5">Oyun</th>
                  <th className="pb-2.5">Tarih</th>
                  <th className="pb-2.5 text-center">Doğruluk</th>
                  <th className="pb-2.5 text-right">Kazanılan Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1F2347]">
                {user.history.slice(0, 4).map((entry) => (
                  <tr key={entry.id} className="text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-[#1A1E3D] transition-colors">
                    <td className="py-3 font-extrabold flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-md puzzle-block puzzle-block-red inline-block" />
                      {entry.gameTitle}
                    </td>
                    <td className="py-3 text-slate-500 dark:text-indigo-300">
                      {entry.date}
                    </td>
                    <td className="py-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-lg puzzle-block puzzle-block-green text-emerald-950 font-black text-[11px]">
                        %{entry.accuracy}
                      </span>
                    </td>
                    <td className="py-3 text-right font-black text-purple-700 dark:text-amber-400 text-sm">
                      +{entry.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

    </div>
  );
}
