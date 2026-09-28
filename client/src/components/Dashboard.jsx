import React, { useState } from 'react';
import { 
  Play, 
  RotateCw, 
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
  Heart 
} from 'lucide-react';
import { INITIAL_GAMES, getGameById } from '../data/initialGames';

const GameIcon = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'Grid': return <Grid className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Eye': return <Eye className={className} />;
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
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-700 to-pink-600 text-white shadow-2xl text-sm font-extrabold flex items-center gap-2 border-2 border-white animate-fade-slide">
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. GÜNÜN BEYİN MACERASI HEADER (AÇIK & BÜYÜLÜ GECE UYUMLU) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white/80 dark:bg-[#1E1B4B]/80 border-2 border-white dark:border-purple-500/30 shadow-sm backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-amber-500 text-white font-black text-xs shadow-xs tracking-wider uppercase">
              Günlük Bulmaca Görevi
            </span>
            <div className="flex items-center text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#DB2777] dark:from-[#C084FC] dark:via-[#E879F9] dark:to-[#F472B6]">
            Günün Beyin Macerası
          </h1>
          <p className="text-sm font-bold text-purple-900/70 dark:text-indigo-200/90">
            Zihnini canlandır, 2 oyunu bitir ve yıldızları topla!
          </p>
        </div>

        {/* Yıldızlı Görev Göstergesi */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-[#2E1065] dark:to-[#3B0764] border-2 border-white dark:border-purple-500/40 shadow-inner">
          <div className="text-right">
            <span className="text-[11px] font-black text-purple-600 dark:text-purple-300 block uppercase">
              Günün Hedefi
            </span>
            <span className="text-lg font-black text-purple-950 dark:text-white">
              {completedCount} / 2 Tamamlandı
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 border-2 border-white flex items-center justify-center text-white shadow-md">
            <Star className={`w-7 h-7 ${completedCount >= 2 ? 'fill-white animate-spin' : 'fill-white/80'}`} style={{ animationDuration: '4s' }} />
          </div>
        </div>
      </div>

      {/* 2. ASİMETRİK OYUN ALANI */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* SOL: BÜYÜK ANA OYUN KARTI (Hafıza Matrisi) */}
        <div className={`lg:col-span-7 juicy-card p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-200 ${
          swappingSlot === 0 ? 'opacity-40 scale-[0.98]' : 'opacity-100'
        }`}>
          <div>
            {/* Üst Satır */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200 font-extrabold text-xs border border-purple-200 dark:border-purple-700/60 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  Günün Ana Oyunu
                </span>
                <span className="text-xs font-bold text-purple-500 dark:text-indigo-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {primaryGame.duration}
                </span>
              </div>

              {/* 3D Swap Butonu */}
              <button
                onClick={() => handleSwapClick(0)}
                title="Oyunu Değiştir"
                className="btn-swap-3d text-xs py-2 px-3 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCw className={`w-3.5 h-3.5 ${swappingSlot === 0 ? 'animate-spin' : ''}`} />
                <span>Oyunu Değiştir</span>
              </button>
            </div>

            {/* Canlı Mozaik Önizleme Kutusu */}
            <div className="w-full rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 dark:from-indigo-900 dark:via-purple-900 dark:to-purple-950 p-5 text-white shadow-md mb-6 relative overflow-hidden border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs">
                      {primaryGame.category}
                    </span>
                    <span className="text-xs font-bold text-yellow-300 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-300" />
                      Seviye 1-7
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow-sm">
                    {primaryGame.title}
                  </h3>
                  <p className="text-xs font-bold text-purple-100 dark:text-purple-200 mt-1 max-w-xs">
                    {primaryGame.shortDesc}
                  </p>
                </div>

                {/* 3D Mozaik Renkli Kareler */}
                <div className="grid grid-cols-3 gap-1.5 p-2 rounded-2xl bg-white/15 dark:bg-black/30 backdrop-blur-md border border-white/30 shadow-inner shrink-0">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => {
                    const isYellow = t === 0 || t === 4 || t === 8;
                    const isPink = t === 2 || t === 6;
                    return (
                      <div 
                        key={t}
                        className={`w-5 h-5 rounded-lg border-2 border-white shadow-xs transition-transform hover:scale-110 ${
                          isYellow ? 'bg-amber-300' : isPink ? 'bg-pink-400' : 'bg-white/40'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Açıklama */}
            <p className="text-sm font-semibold text-purple-900/80 dark:text-indigo-200/90 leading-relaxed mb-6">
              {primaryGame.description}
            </p>
          </div>

          {/* Alt Kısım: 3D "Oyna" Butonu */}
          <div className="pt-4 border-t-2 border-purple-100 dark:border-purple-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-purple-600 dark:text-indigo-300">
              <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
              <span>3 Can • Sınırsız Eğlence</span>
            </div>

            {primaryGame.isPlayable && (
              <button
                onClick={() => onStartGame(primaryGame.id)}
                className="btn-play-primary flex items-center justify-center gap-2 cursor-pointer"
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
          
          {/* ÜST: 2. Günlük Oyun (Hızlı Renk Eşleme) */}
          <div className={`juicy-card p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
            swappingSlot === 1 ? 'opacity-40 scale-[0.98]' : 'opacity-100'
          }`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                  Hızlı Refleks Oyunu
                </span>

                <button
                  onClick={() => handleSwapClick(1)}
                  className="btn-swap-3d text-xs py-1.5 px-2.5 rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className={`w-3 h-3 ${swappingSlot === 1 ? 'animate-spin' : ''}`} />
                  <span>Değiştir</span>
                </button>
              </div>

              <div className="flex items-start gap-4 my-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-500 border-2 border-white flex items-center justify-center text-white shadow-md shrink-0">
                  <Zap className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-purple-950 dark:text-white leading-tight">
                    {secondaryGame.title}
                  </h4>
                  <p className="text-xs font-bold text-purple-800/70 dark:text-indigo-200/85 mt-1 line-clamp-2">
                    {secondaryGame.shortDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t-2 border-purple-100 dark:border-purple-800/40 flex items-center justify-between">
              <span className="text-xs font-black text-purple-500 dark:text-indigo-300">
                Süre: {secondaryGame.duration} ⏱️
              </span>

              {secondaryGame.isPlayable && (
                <button
                  onClick={() => onStartGame(secondaryGame.id)}
                  className="btn-play-green text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  {secondaryCompleted ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>BİTTİ</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current stroke-[2]" />
                      <span>BAŞLA</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ALT: HAFTALIK SERİ MACERASI (Altın Yıldızlı Takvim) */}
          <div className="juicy-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-white flex items-center justify-center shadow-xs border border-white">
                  <Flame className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-purple-950 dark:text-white">
                    Haftalık Seri Parkuru
                  </h4>
                  <span className="text-[11px] font-extrabold text-amber-500 dark:text-amber-400">
                    {user.streak} Gündür Kesintisiz!
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenStreakModal}
                className="btn-swap-3d text-[11px] py-1 px-2.5 rounded-xl font-bold cursor-pointer"
              >
                Buz Kalkanı
              </button>
            </div>

            {/* 7 Günlük Çizelge */}
            <div className="grid grid-cols-7 gap-2 text-center pt-1">
              {dayNames.map((day, idx) => {
                const isToday = idx === currentDayIndex;
                const isPast = idx < currentDayIndex;
                const isDone = isPast || (isToday && completedCount >= 1);

                return (
                  <div key={day} className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-black text-purple-500 dark:text-indigo-300 uppercase">{day}</span>
                    <div 
                      className={`w-8 h-8 rounded-2xl flex items-center justify-center text-xs font-black transition-all border-2 ${
                        isDone
                          ? 'bg-gradient-to-tr from-amber-400 to-yellow-300 text-white border-white shadow-md scale-105'
                          : isToday
                          ? 'bg-white dark:bg-purple-900 border-purple-500 text-purple-700 dark:text-white animate-pulse'
                          : 'bg-purple-100/60 dark:bg-purple-900/40 text-purple-400 dark:text-purple-300 border-white/60 dark:border-purple-700/40'
                      }`}
                    >
                      {isDone ? <Star className="w-4 h-4 fill-white text-white" /> : idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Kalkan Bilgilendirmesi */}
            <div className="pt-2 border-t-2 border-purple-100 dark:border-purple-800/40 flex items-center justify-between text-xs font-bold text-purple-700 dark:text-indigo-200">
              <span className="flex items-center gap-1.5">
                <Snowflake className="w-4 h-4 text-cyan-500" />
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

      {/* 3. BEYİN SKORU (BPI) KUPA KARTI (AÇIK & KOYU UYUMLU) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sol: Kupa ve Skor */}
        <div className="juicy-card p-6 flex flex-col justify-between bg-gradient-to-br from-white/95 to-amber-50/70 dark:from-[#1E1B4B]/90 dark:to-[#2E1065]/70 border-amber-200 dark:border-amber-500/30">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Crown className="w-4 h-4 fill-amber-500 text-amber-500" />
                Zihin Gücü Seviyesi
              </span>
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-white flex items-center justify-center shadow-md border-2 border-white">
                <Trophy className="w-5 h-5 fill-white" />
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-purple-950 dark:text-white tracking-tight">
                {user.bpiScore}
              </span>
              <span className="text-xs font-black text-purple-500 dark:text-indigo-300">/ 1500 BPI</span>
            </div>

            <p className="text-xs font-bold text-purple-800/70 dark:text-indigo-200 mt-2">
              Usta Bulmaca Çözücü Rozeti Açık! 🌟
            </p>
          </div>

          <div className="mt-5 pt-4 border-t-2 border-amber-200/60 dark:border-purple-800/40">
            <div className="w-full bg-purple-100 dark:bg-purple-950/80 h-3 rounded-full overflow-hidden border border-white dark:border-purple-800/40">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (user.bpiScore / 1200) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sağ 2 Kart: 4 Renkli Yetenek Sandıkları */}
        <div className="md:col-span-2 juicy-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-purple-950 dark:text-white flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              Bilişsel Beceri Sandıkları
            </h3>
            <span className="text-xs font-extrabold text-purple-500 dark:text-indigo-300">Kategori Puanları</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(user.categoryScores || {}).map(([catName, scoreVal], idx) => {
              const pct = Math.min(100, Math.max(15, Math.round((scoreVal / 1200) * 100)));
              
              const colors = [
                'from-purple-500 to-indigo-600',
                'from-pink-500 to-rose-500',
                'from-amber-400 to-orange-500',
                'from-emerald-400 to-teal-500'
              ];

              return (
                <div key={catName} className="p-3.5 rounded-2xl bg-white/80 dark:bg-[#151238]/90 border-2 border-white dark:border-purple-800/50 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-black text-purple-900 dark:text-indigo-100 mb-2">
                    <span>{catName}</span>
                    <span className="font-extrabold text-pink-600 dark:text-pink-400">{scoreVal}</span>
                  </div>
                  <div className="w-full bg-purple-100 dark:bg-purple-950/80 h-2.5 rounded-full overflow-hidden border border-white dark:border-purple-900">
                    <div 
                      className={`h-full bg-gradient-to-r ${colors[idx % colors.length]} rounded-full transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SON KAZANILAN SKORLAR */}
      {user.history && user.history.length > 0 && (
        <section className="juicy-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-purple-950 dark:text-white flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Son Oyun Skorların
            </h3>
            <span className="text-xs font-bold text-purple-500 dark:text-indigo-300">
              {user.history.length} Tamamlanan Oyun
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-purple-100 dark:border-purple-800/50 text-[11px] font-black text-purple-400 dark:text-indigo-300 uppercase tracking-wider">
                  <th className="pb-2.5">Oyun</th>
                  <th className="pb-2.5">Tarih</th>
                  <th className="pb-2.5 text-center">Doğruluk</th>
                  <th className="pb-2.5 text-right">Kazanılan Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-purple-50 dark:divide-purple-900/30">
                {user.history.slice(0, 4).map((entry) => (
                  <tr key={entry.id} className="text-xs font-bold text-purple-900 dark:text-indigo-100 hover:bg-purple-50/50 dark:hover:bg-purple-950/50 transition-colors">
                    <td className="py-3 font-extrabold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-pink-500" />
                      {entry.gameTitle}
                    </td>
                    <td className="py-3 text-purple-400 dark:text-indigo-300">
                      {entry.date}
                    </td>
                    <td className="py-3 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-black text-[11px]">
                        %{entry.accuracy}
                      </span>
                    </td>
                    <td className="py-3 text-right font-black text-pink-600 dark:text-pink-400 text-sm">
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
