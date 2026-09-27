import React, { useState } from 'react';
import { 
  Play, 
  RotateCw, 
  Check, 
  Clock, 
  ArrowRight,
  Flame,
  Grid,
  Zap,
  Calculator,
  Eye,
  Brain,
  Snowflake,
  TrendingUp,
  Target
} from 'lucide-react';
import { INITIAL_GAMES, getGameById } from '../data/initialGames';

// Temiz ve işlevsel ikon seçici
const GameIcon = ({ name, className = 'w-5 h-5' }) => {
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

  // Günlük 2 egzersiz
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

  // Haftanın günleri için sade takvim göstergesi
  const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  // Bugün haftanın kaçıncı günü (0: Pazartesi kabul edelim)
  const currentDayIndex = (new Date().getDay() + 6) % 7;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      
      {/* Toast Bildirimi */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg text-sm font-medium flex items-center gap-2 border border-slate-700/40 animate-fade-slide">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ÜST BİLGİ & KARŞILAMA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200/70 dark:border-[#222630]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Günün Egzersizleri
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Zihinsel hız ve odaklanma için seçilmiş 2 kısa pratik.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-400 block font-medium">Günlük Hedef</span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
              {completedCount} / 2 Tamamlandı
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#181c24] border border-slate-200 dark:border-[#262b36] flex items-center justify-center text-slate-700 dark:text-slate-300">
            {completedCount >= 2 ? (
              <Check className="w-5 h-5 text-emerald-500" />
            ) : (
              <Target className="w-5 h-5 text-slate-400" />
            )}
          </div>
        </div>
      </div>

      {/* ASİMETRİK GÜNLÜK ANTRENMAN ALANI */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SOL: O GÜNÜN ANA EGZERSİZİ (Büyük Odak Kartı) */}
        <div className={`lg:col-span-7 card-surface p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-200 ${
          swappingSlot === 0 ? 'opacity-40 scale-[0.99]' : 'opacity-100'
        }`}>
          <div>
            {/* Kart Üst Etiketler ve Swap Butonu */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/50 dark:border-blue-900/50">
                  Ana Egzersiz
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {primaryGame.duration}
                </span>
              </div>

              {/* Sade Swap (Değiştir) Butonu */}
              <button
                onClick={() => handleSwapClick(0)}
                title="Bu oyunu havuzdaki farklı bir egzersizle değiştir"
                className="interactive-button flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-[#1c202a] dark:hover:bg-[#252b38] border border-slate-200/70 dark:border-[#292f3d]"
              >
                <RotateCw className={`w-3 h-3 ${swappingSlot === 0 ? 'animate-spin' : ''}`} />
                <span>Değiştir</span>
              </button>
            </div>

            {/* Oyun Başlık & Açıklama */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#1a1e26] border border-slate-200/80 dark:border-[#272c38] flex items-center justify-center text-slate-800 dark:text-slate-100">
                  <GameIcon name={primaryGame.iconName} className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {primaryGame.title}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {primaryGame.category} • Zorluk: {primaryGame.difficulty}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                {primaryGame.description}
              </p>
            </div>
          </div>

          {/* Alt Kısım: Odak Notu & Oyna Butonu */}
          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-[#1d212b] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Odak: <strong className="font-medium text-slate-700 dark:text-slate-300">{primaryGame.benefitSummary}</strong>
            </span>

            {primaryGame.isPlayable ? (
              <button
                onClick={() => onStartGame(primaryGame.id)}
                className={`interactive-button px-6 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 ${
                  primaryCompleted
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-[#1c2029] dark:hover:bg-[#252b36] dark:text-slate-200 border border-slate-200 dark:border-[#292f3d]'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                }`}
              >
                {primaryCompleted ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Tekrar Oyna</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Başla</span>
                  </>
                )}
              </button>
            ) : (
              <span className="text-xs text-slate-400 font-medium">
                Değiştir ile alternatif seçin
              </span>
            )}
          </div>
        </div>

        {/* SAĞ SÜTUN: 2. KOMPAKT OYUN & HAFTALIK SERİ / AKTİVİTE */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* 1. ÜST KART: 2. Alternatif Egzersiz (Kompakt) */}
          <div className={`card-surface p-5 flex flex-col justify-between transition-all duration-200 ${
            swappingSlot === 1 ? 'opacity-40 scale-[0.99]' : 'opacity-100'
          }`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 dark:bg-[#1c202a] dark:text-slate-300">
                  2. Egzersiz
                </span>

                <button
                  onClick={() => handleSwapClick(1)}
                  title="Bu oyunu havuzdaki farklı bir egzersizle değiştir"
                  className="interactive-button flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1f232c]"
                >
                  <RotateCw className={`w-3 h-3 ${swappingSlot === 1 ? 'animate-spin' : ''}`} />
                  <span>Değiştir</span>
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#1a1e26] border border-slate-200/80 dark:border-[#272c38] flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
                  <GameIcon name={secondaryGame.iconName} className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {secondaryGame.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {secondaryGame.shortDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1d212b] flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Süre: {secondaryGame.duration}</span>

              {secondaryGame.isPlayable ? (
                <button
                  onClick={() => onStartGame(secondaryGame.id)}
                  className={`interactive-button px-4 py-1.5 text-xs font-semibold flex items-center gap-1.5 ${
                    secondaryCompleted
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-[#1c2029] dark:hover:bg-[#252b36] dark:text-slate-200'
                      : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100'
                  }`}
                >
                  {secondaryCompleted ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Tamamlandı</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Başla</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="text-xs text-slate-400 font-medium">Değiştirin</span>
              )}
            </div>
          </div>

          {/* 2. ALT KART: HAFTALIK SERİ TAKVİMİ & FREEZE KALKANI */}
          <div className="card-surface p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {user.streak} Günlük Seri
                </h4>
              </div>

              <button
                onClick={onOpenStreakModal}
                className="text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                Kalkanı Yönet
              </button>
            </div>

            {/* 7 Günlük Sade Takvim Çizelgesi */}
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {dayNames.map((day, idx) => {
                const isToday = idx === currentDayIndex;
                const isPast = idx < currentDayIndex;
                const isDone = isPast || (isToday && completedCount >= 1);

                return (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-medium text-slate-400">{day}</span>
                    <div 
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                        isDone
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                          : isToday
                          ? 'border border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                          : 'bg-slate-100 dark:bg-[#1a1e26] text-slate-400 border border-slate-200/60 dark:border-[#242934]'
                      }`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Kalkan Durumu Notu */}
            <div className="pt-2 border-t border-slate-100 dark:border-[#1d212b] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-sky-500" />
                {user.freezeActive 
                  ? 'Kalkan bugün devrede (seri güvende)' 
                  : user.streakFreezes > 0 
                  ? `${user.streakFreezes} adet koruma kalkanı hazır`
                  : 'Haftalık kalkan tükendi'}
              </span>
              {!user.freezeActive && user.streakFreezes > 0 && (
                <button
                  onClick={onOpenStreakModal}
                  className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                >
                  Aktifleştir
                </button>
              )}
            </div>
          </div>

        </div>

      </section>

      {/* BEYİN SKORU (BPI) & PERFORMANS KARNESİ */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sol Kart: Genel Skor */}
        <div className="card-surface p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Beyin Skoru (BPI)
              </span>
              <Brain className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {user.bpiScore}
              </span>
              <span className="text-xs text-slate-500 font-medium">/ 1500</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Tamamlanan egzersizlerdeki hız ve doğruluk oranınıza göre güncellenir.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1d212b]">
            <div className="w-full bg-slate-100 dark:bg-[#1a1e26] h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (user.bpiScore / 1200) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sağ 2 Kart Genişliği: 4 Bilişsel Kategori */}
        <div className="md:col-span-2 card-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Yetenek Alanları
            </h3>
            <span className="text-xs text-slate-400 font-medium">Kategori Puanları</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(user.categoryScores || {}).map(([catName, scoreVal]) => {
              const pct = Math.min(100, Math.max(15, Math.round((scoreVal / 1200) * 100)));

              return (
                <div key={catName} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#171b22] border border-slate-100 dark:border-[#222733]">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    <span>{catName}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{scoreVal}</span>
                  </div>
                  <div className="w-full bg-slate-200/80 dark:bg-[#232833] h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-800 dark:bg-slate-300 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* SON AKTİVİTELER */}
      {user.history && user.history.length > 0 && (
        <section className="card-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Son Egzersiz Geçmişi
            </h3>
            <span className="text-xs text-slate-400">
              {user.history.length} kayıt
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-[#1d212b] text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="pb-2.5 font-medium">Oyun</th>
                  <th className="pb-2.5 font-medium">Tarih</th>
                  <th className="pb-2.5 font-medium text-center">Doğruluk</th>
                  <th className="pb-2.5 font-medium text-right">Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1a1e27]">
                {user.history.slice(0, 4).map((entry) => (
                  <tr key={entry.id} className="text-xs">
                    <td className="py-2.5 font-medium text-slate-800 dark:text-slate-200">
                      {entry.gameTitle}
                    </td>
                    <td className="py-2.5 text-slate-400">
                      {entry.date}
                    </td>
                    <td className="py-2.5 text-center">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        %{entry.accuracy}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-semibold text-slate-900 dark:text-white">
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
