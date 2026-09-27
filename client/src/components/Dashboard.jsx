import React, { useState } from 'react';
import { 
  Play, 
  RefreshCw, 
  Award, 
  Brain, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  Flame,
  Grid,
  Calculator,
  Eye,
  Info
} from 'lucide-react';
import { INITIAL_GAMES, getGameById } from '../data/initialGames';

// İkon Eşleyici
const GameIcon = ({ name, className }) => {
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

  // Günlük tamamlanma durumu
  const todayWorkoutGames = (user.todayWorkout || ['memory-matrix', 'speed-match']).map(id => getGameById(id));
  const completedCount = (user.completedToday || []).filter(id => 
    (user.todayWorkout || []).includes(id)
  ).length;

  const handleSwapClick = (slotIndex) => {
    setSwappingSlot(slotIndex);
    setTimeout(() => {
      onSwapWorkout(slotIndex);
      setSwappingSlot(null);
    }, 250);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 4 KRONİK PROBLEM ÇÖZÜMÜ BİLGİLENDİRME BANTI */}
      <div className="rounded-2xl p-4 bg-gradient-to-r from-brand-500/10 via-purple-500/10 to-sky-500/10 border border-brand-500/20 backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-brand-500 text-white shadow-md shadow-brand-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Lumosity Şikayetlerine Son Veren 4 Çözüm
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kayıtsız Misafir Modu • Swap & Skip • Haftalık Streak Freeze • Gece Modu
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
              ✓ 1. Misafir Modu (Kayıtsız)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-500/20">
              ✓ 2. Swap (Oyun Değiştirme)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold border border-sky-500/20">
              ✓ 3. Streak Freeze Kalkanı
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">
              ✓ 4. Göz Yormayan Tema
            </span>
          </div>
        </div>
      </div>

      {/* TOAST MESAJI (Swap veya Kalkan aktivasyonu bildirimi) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xl text-sm font-medium flex items-center gap-2 animate-bounce-subtle">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HERO & KARŞILAMA ALANI */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-2xl border border-indigo-800/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold backdrop-blur-sm">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{user.streak} Günlük Aktif Seri</span>
              {user.freezeActive && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-cyan-500/30 text-cyan-200 text-[10px]">
                  Kalkan Korumasında
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Günün Beyin Antrenmanı
            </h1>
            <p className="text-indigo-200 text-sm max-w-xl">
              Nöroplastisiteyi desteklemek için hazırlanmış günlük 2 egzersiz. İstemediğiniz oyunları tek tıkla değiştirebilirsiniz.
            </p>
          </div>

          {/* Günlük Hedef Tamamlanma Rozeti */}
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <div className="text-right">
              <span className="text-xs text-indigo-300 block font-medium">Günlük Tamamlanma</span>
              <span className="text-2xl font-black">{completedCount} / 2 Tamamlandı</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className={`w-7 h-7 text-white ${completedCount >= 2 ? 'animate-bounce-subtle' : 'opacity-80'}`} />
            </div>
          </div>
        </div>

        {/* Arka Plan Dekorasyonu */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* GÜNÜN ANTRENMAN OYUNLARI KARTLARI (SWAP DESTEKLİ) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>Seçili Günlük Egzersizler</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-semibold">
                Özelleştirilebilir
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sevmediğiniz veya o an odaklanmak istemediğiniz oyunu "Değiştir (Swap)" ile anında yenileyin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {todayWorkoutGames.map((game, slotIndex) => {
            const isCompleted = (user.completedToday || []).includes(game.id);

            return (
              <div 
                key={`${game.id}-${slotIndex}`}
                className={`relative rounded-3xl p-6 glass-card border border-slate-200 dark:border-slate-800 shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  game.borderHover
                } ${isCompleted ? 'ring-2 ring-emerald-500/40' : ''}`}
              >
                {/* Kart Üst Başlık & Swap Butonu */}
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
                        game.themeColor === 'indigo' ? 'bg-indigo-600 shadow-indigo-600/30' :
                        game.themeColor === 'emerald' ? 'bg-emerald-600 shadow-emerald-600/30' :
                        game.themeColor === 'amber' ? 'bg-amber-600 shadow-amber-600/30' :
                        'bg-rose-600 shadow-rose-600/30'
                      }`}>
                        <GameIcon name={game.iconName} className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${game.tagColor}`}>
                            {game.category}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            {game.duration}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">
                          {game.title}
                        </h3>
                      </div>
                    </div>

                    {/* Problem 2 Çözümü: Swap Butonu */}
                    <button
                      onClick={() => handleSwapClick(slotIndex)}
                      title="Bu oyunu havuzdaki farklı bir egzersizle değiştir"
                      className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-800 dark:hover:bg-brand-950/60 dark:hover:text-brand-300 border border-slate-200 dark:border-slate-700 transition-all active:scale-95"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-180 ${
                        swappingSlot === slotIndex ? 'animate-spin' : ''
                      }`} />
                      <span>Değiştir (Swap)</span>
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {game.description}
                  </p>

                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800/80 mb-6 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                    <Info className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                    <span><strong>Bilişsel Fayda:</strong> {game.cognitiveBenefit}</span>
                  </div>
                </div>

                {/* Kart Alt Aksiyonları */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        Bugün Tamamlandı
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">
                        Zorluk: <strong className="text-slate-600 dark:text-slate-200">{game.difficulty}</strong>
                      </span>
                    )}
                  </div>

                  {game.isPlayable ? (
                    <button
                      onClick={() => onStartGame(game.id)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95 ${
                        isCompleted
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                          : `${game.accentColor} shadow-brand-500/20`
                      }`}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isCompleted ? 'Tekrar Oyna' : 'Başla'}</span>
                    </button>
                  ) : (
                    <span className="text-xs px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">
                      Swap ile Diğer Oyunu Seç
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* LPI / BPI (BEYİN PERFORMANS İNDEKSİ) & İSTATİSTİKLER */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sol 1/3: Genel BPI Skoru */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Lumosity LPI Dengi
              </span>
              <div className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                <Brain className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              Beyin Skoru (BPI)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Doğruluk, refleks hızı ve mekansal hafıza algoritmalarıyla hesaplanan genel bilişsel endeks.
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-5xl font-black tracking-tight text-slate-800 dark:text-white">
                {user.bpiScore}
              </span>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Üst %12 Dilim
              </span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Hedef Seviye</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">1000 BPI</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 rounded-full"
                style={{ width: `${Math.min(100, (user.bpiScore / 1200) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Orta 2/3: 4 Bilişsel Kategori Dağılımı */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Bilişsel Yetenek Dağılımı
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Farklı zihinsel kas gruplarınızın gelişim grafiği.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              Normal Aralık: 300 - 1500
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(user.categoryScores || {}).map(([catName, scoreValue]) => {
              const percentage = Math.min(100, Math.max(10, Math.round((scoreValue / 1200) * 100)));
              
              let barColor = 'from-indigo-500 to-brand-500';
              if (catName === 'Dikkat & Hız') barColor = 'from-emerald-500 to-teal-500';
              if (catName === 'Problem Çözme') barColor = 'from-amber-500 to-yellow-500';
              if (catName === 'Görsel Dikkat') barColor = 'from-rose-500 to-pink-500';

              return (
                <div key={catName} className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="text-slate-700 dark:text-slate-300">{catName}</span>
                    <span className="text-slate-900 dark:text-white font-extrabold">{scoreValue}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700/60 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* SON SKORLAR VE AKTİVİTE GEÇMİŞİ */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Son Egzersiz Geçmişi
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            {user.history?.length || 0} Egzersiz Kayıtlı
          </span>
        </div>

        {user.history && user.history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3">Oyun Adı</th>
                  <th className="pb-3">Tarih</th>
                  <th className="pb-3 text-center">Doğruluk</th>
                  <th className="pb-3 text-right">Kazanılan Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {user.history.slice(0, 5).map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {entry.gameTitle}
                    </td>
                    <td className="py-3 text-xs text-slate-500 dark:text-slate-400">
                      {entry.date}
                    </td>
                    <td className="py-3 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        %{entry.accuracy}
                      </span>
                    </td>
                    <td className="py-3 text-right font-extrabold text-brand-600 dark:text-brand-400">
                      +{entry.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-400 text-center py-6">
            Henüz tamamlanmış egzersiz kaydınız bulunmuyor. Yukarıdan ilk oyununuza başlayın!
          </p>
        )}
      </section>

    </div>
  );
}
