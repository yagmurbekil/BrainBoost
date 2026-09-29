import React from 'react';
import { Trophy, Crown, Medal, Sparkles, Flame, Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

const BASE_BOTS = [
  { id: 'bot-1', name: 'ZekaKüpü', avatar: '👑', bpi: 1420, title: 'Büyük Usta', isUser: false },
  { id: 'bot-2', name: 'NeuroMaster', avatar: '🦉', bpi: 1280, title: 'Hafıza Şampiyonu', isUser: false },
  { id: 'bot-3', name: 'HızlıRefleks', avatar: '⚡', bpi: 1150, title: 'Hız Canavarı', isUser: false },
  { id: 'bot-4', name: 'FocusPro', avatar: '🎯', bpi: 940, title: 'Odak Nişancısı', isUser: false },
  { id: 'bot-5', name: 'PixelMind', avatar: '🤖', bpi: 820, title: 'Mantık Ustası', isUser: false },
  { id: 'bot-6', name: 'NovaSpark', avatar: '💎', bpi: 650, title: 'Çaylak Zihin', isUser: false },
];

export default function Leaderboard({ user, onOpenProfile }) {
  const userEntry = {
    id: user.guestId || 'active_user',
    name: user.username || 'Misafir Zihin',
    avatar: user.avatar || '🦊',
    bpi: user.bpiScore || 720,
    title: user.bpiScore >= 1200 ? 'Elit Beyin' : user.bpiScore >= 900 ? 'Keskin Zihin' : 'Yükselen Yıldız',
    isUser: true,
  };

  // Kullanıcıyı liderlik listesine ekle ve skora göre sırala
  const allPlayers = [...BASE_BOTS, userEntry].sort((a, b) => b.bpi - a.bpi);
  const userRank = allPlayers.findIndex(p => p.isUser) + 1;
  const isUserInPodium = userRank <= 3;

  const firstPlace = allPlayers[0];
  const secondPlace = allPlayers[1];
  const thirdPlace = allPlayers[2];

  // İlk 3'e girmek için gereken puan
  const pointsToPodium = !isUserInPodium && thirdPlace ? (thirdPlace.bpi - user.bpiScore + 10) : 0;

  // Başarı rozetleri listesi
  const achievements = [
    {
      id: 'streak',
      title: `${user.streak || 0} Günlük Seri`,
      desc: 'Düzenli beyin jimnastiği',
      icon: Flame,
      color: 'text-amber-500',
      unlocked: (user.streak || 0) >= 3,
    },
    {
      id: 'memory',
      title: 'Matris Mimarı',
      desc: 'Mekansal hafıza testi çözüldü',
      icon: Star,
      color: 'text-purple-500',
      unlocked: (user.history || []).some(h => h.gameId === 'memory-matrix'),
    },
    {
      id: 'speed',
      title: 'Hızlı Refleks',
      desc: 'Stroop renk testi çözüldü',
      icon: Sparkles,
      color: 'text-pink-500',
      unlocked: (user.history || []).some(h => h.gameId === 'speed-match'),
    },
    {
      id: 'shield',
      title: 'Buz Kalkanı',
      desc: 'Seri koruma kalkanı',
      icon: ShieldCheck,
      color: 'text-sky-500',
      unlocked: user.freezeActive || (user.streakFreezes || 0) > 0,
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 animate-fade-in">
      
      {/* 1. BAŞLIK ALANI */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6 flex items-center justify-between transition-colors">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="puzzle-block puzzle-block-yellow px-2.5 py-0.5 rounded-lg text-amber-950 font-black text-[11px] uppercase tracking-wider">
              BPI Ligi
            </span>
            <span className="text-xs font-bold text-slate-500 dark:text-indigo-300">
              Sezon 2026
            </span>
          </div>
          <h2 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
            Şampiyonluk Kupası
          </h2>
          <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-indigo-200 mt-1">
            Zeka puanların (BPI), canlı podyum ve kazanılan şampiyonluk rozetleri.
          </p>
        </div>
        <div className="w-14 h-14 rounded-2xl puzzle-block puzzle-block-yellow text-amber-950 flex items-center justify-center shadow-md shrink-0">
          <Trophy className="w-7 h-7 fill-amber-950" />
        </div>
      </div>

      {/* 2. İLK 3 PODYUMU (TOP 3 PODIUM) */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6 sm:p-8">
        <div className="text-center mb-6">
          <span className="text-xs font-black uppercase tracking-wider text-purple-700 dark:text-indigo-300">
            Haftalık En İyiler
          </span>
          <h3 className="font-['Silkscreen',sans-serif] text-lg font-bold tracking-wider text-[#1E1B4B] dark:text-white mt-1">
            Zirve Podyumu
          </h3>
        </div>

        {/* PODYUM SIRALAMASI: 2. (Solda) - 1. (Ortada Yüksek) - 3. (Sağda) */}
        <div className="flex items-end justify-center gap-3 sm:gap-6 pt-6 pb-2 max-w-lg mx-auto">
          
          {/* 2. SIRA (SOLDA) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Oyuncu Rozeti */}
            <div className={`flex flex-col items-center mb-2 text-center transition-transform hover:scale-105 ${secondPlace.isUser ? 'scale-105' : ''}`}>
              <div className="relative mb-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl puzzle-cube-slot flex items-center justify-center text-2xl sm:text-3xl shadow-md border-2 border-slate-300 dark:border-slate-500">
                  {secondPlace.avatar}
                </div>
                <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-200 text-slate-800 font-black text-xs flex items-center justify-center shadow border-2 border-white">
                  🥈
                </div>
              </div>
              <span className="font-black text-xs sm:text-sm text-slate-800 dark:text-white truncate max-w-[90px] sm:max-w-[110px]">
                {secondPlace.name}
              </span>
              {secondPlace.isUser && (
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-purple-600 text-white mt-0.5">
                  SEN
                </span>
              )}
              <span className="text-xs font-black text-slate-500 dark:text-indigo-300 mt-0.5">
                {secondPlace.bpi} P
              </span>
            </div>
            {/* Podyum Bloğu */}
            <div className="w-full h-32 sm:h-36 rounded-t-2xl puzzle-block flex flex-col items-center justify-between p-2.5 bg-gradient-to-t from-slate-400 to-slate-200 dark:from-slate-700 dark:to-slate-500 border-slate-300 text-slate-800 dark:text-white shadow-md">
              <span className="text-[10px] font-black uppercase tracking-wider opacity-80">2. SIRA</span>
              <span className="font-['Silkscreen',sans-serif] text-3xl sm:text-4xl font-bold">2</span>
              <span className="text-[10px] font-extrabold opacity-75">GÜMÜŞ</span>
            </div>
          </div>

          {/* 1. SIRA (ORTADA - EN YÜKSEK ALTIN) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Oyuncu Rozeti */}
            <div className={`flex flex-col items-center mb-2 text-center transition-transform hover:scale-105 ${firstPlace.isUser ? 'scale-110' : ''}`}>
              <div className="relative mb-1">
                <Crown className="w-6 h-6 text-amber-400 fill-amber-400 absolute -top-5 left-1/2 -translate-x-1/2 animate-bounce" />
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl puzzle-block puzzle-block-yellow flex items-center justify-center text-3xl sm:text-4xl shadow-xl ring-4 ring-yellow-400">
                  {firstPlace.avatar}
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-400 text-amber-950 font-black text-xs flex items-center justify-center shadow border-2 border-white">
                  🥇
                </div>
              </div>
              <span className="font-black text-xs sm:text-sm text-slate-900 dark:text-white truncate max-w-[100px] sm:max-w-[130px]">
                {firstPlace.name}
              </span>
              {firstPlace.isUser && (
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-purple-600 text-white mt-0.5">
                  SEN
                </span>
              )}
              <span className="text-xs font-black text-pink-600 dark:text-pink-400 mt-0.5">
                {firstPlace.bpi} P
              </span>
            </div>
            {/* Podyum Bloğu */}
            <div className="w-full h-44 sm:h-48 rounded-t-2xl puzzle-block puzzle-block-yellow flex flex-col items-center justify-between p-3 text-amber-950 shadow-xl">
              <span className="text-[11px] font-black uppercase tracking-wider">ŞAMPİYON</span>
              <span className="font-['Silkscreen',sans-serif] text-4xl sm:text-5xl font-bold">1</span>
              <span className="text-[11px] font-black flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                ALTIN
              </span>
            </div>
          </div>

          {/* 3. SIRA (SAĞDA) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Oyuncu Rozeti */}
            <div className={`flex flex-col items-center mb-2 text-center transition-transform hover:scale-105 ${thirdPlace.isUser ? 'scale-105' : ''}`}>
              <div className="relative mb-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl puzzle-cube-slot flex items-center justify-center text-2xl sm:text-3xl shadow-md border-2 border-amber-600/50">
                  {thirdPlace.avatar}
                </div>
                <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-amber-600 text-white font-black text-xs flex items-center justify-center shadow border-2 border-white">
                  🥉
                </div>
              </div>
              <span className="font-black text-xs sm:text-sm text-slate-800 dark:text-white truncate max-w-[90px] sm:max-w-[110px]">
                {thirdPlace.name}
              </span>
              {thirdPlace.isUser && (
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-purple-600 text-white mt-0.5">
                  SEN
                </span>
              )}
              <span className="text-xs font-black text-slate-500 dark:text-indigo-300 mt-0.5">
                {thirdPlace.bpi} P
              </span>
            </div>
            {/* Podyum Bloğu */}
            <div className="w-full h-24 sm:h-28 rounded-t-2xl puzzle-block flex flex-col items-center justify-between p-2.5 bg-gradient-to-t from-amber-700 to-amber-500 text-white border-amber-600 shadow-md">
              <span className="text-[10px] font-black uppercase tracking-wider opacity-85">3. SIRA</span>
              <span className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold">3</span>
              <span className="text-[10px] font-extrabold opacity-80">BRONZ</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. SENİN SIRAN (KULLANICININ MEVCUT SIRALAMA KARTI) */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6 transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-slate-100 dark:border-purple-950/70">
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl puzzle-block puzzle-block-purple flex items-center justify-center text-3xl shadow-md">
              {user.avatar || '🦊'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Silkscreen',sans-serif] text-lg sm:text-xl font-bold text-purple-700 dark:text-purple-300">
                  Senin Sıran: #{userRank}
                </span>
                {isUserInPodium ? (
                  <span className="px-2 py-0.5 rounded-full puzzle-block-yellow text-amber-950 text-[10px] font-black animate-pulse">
                    PODYUMDASIN! 🎉
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-[10px] font-black">
                    LİGDE AKTİF
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mt-0.5">
                {user.username || 'Misafir Zihin'} • {userEntry.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">
                SENİN BPI SKORUN
              </span>
              <span className="text-2xl sm:text-3xl font-black text-pink-600 dark:text-pink-400">
                {user.bpiScore || 720}
              </span>
            </div>
            {onOpenProfile && (
              <button
                onClick={onOpenProfile}
                className="puzzle-btn puzzle-btn-swap text-xs px-3.5 py-2 rounded-xl cursor-pointer"
              >
                Profili Düzenle
              </button>
            )}
          </div>

        </div>

        {/* Bilgilendirme / Motivasyon Çubuğu */}
        <div className="pt-4 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-indigo-200">
          <span>
            {isUserInPodium 
              ? 'Harika iş! Şampiyonluk podyumundaki yerini korumak için günlük oyunlarını kaçırma.'
              : `İlk 3 podyumuna tırmanmak için yaklaşık +${pointsToPodium} BPI puanı daha kazanmalısın.`}
          </span>
          <span className="hidden sm:inline-block text-purple-600 dark:text-purple-400 font-extrabold">
            Toplam {allPlayers.length} Oyuncu Arasında
          </span>
        </div>
      </div>

      {/* 4. KAZANILAN BAŞARI ROZETLERİ */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Medal className="w-5 h-5 text-amber-500" />
            <span>Kazanılan Başarı Rozetleri</span>
          </h3>
          <span className="text-xs font-black text-purple-600 dark:text-purple-400">
            {achievements.filter(a => a.unlocked).length} / {achievements.length} Açık
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {achievements.map((ach) => {
            const Icon = ach.icon;
            return (
              <div
                key={ach.id}
                className={`p-3 rounded-2xl transition-all ${
                  ach.unlocked
                    ? 'puzzle-cube-slot border-2 border-purple-300 dark:border-purple-600/50'
                    : 'opacity-50 grayscale bg-slate-100 dark:bg-purple-950/20 border border-dashed border-slate-300 dark:border-purple-900/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Icon className={`w-5 h-5 ${ach.unlocked ? ach.color : 'text-slate-400'}`} />
                  {ach.unlocked ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400">KİLİTLİ</span>
                  )}
                </div>
                <h4 className="font-black text-xs text-slate-900 dark:text-white truncate">
                  {ach.title}
                </h4>
                <p className="text-[10px] font-bold text-slate-500 dark:text-indigo-300 truncate mt-0.5">
                  {ach.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. TÜM LİDERLİK TABLOSU SIRALAMASI */}
      <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6">
        <h3 className="font-black text-base text-slate-900 dark:text-white mb-4">
          Genel Sıralama Listesi
        </h3>

        <div className="space-y-2">
          {allPlayers.map((player, index) => {
            const rank = index + 1;
            const isUserRow = player.isUser;

            return (
              <div
                key={player.id}
                className={`flex items-center justify-between p-3.5 rounded-2xl transition-all ${
                  isUserRow
                    ? 'puzzle-block puzzle-block-purple text-white shadow-md scale-[1.01]'
                    : 'puzzle-cube-slot hover:bg-slate-200/50 dark:hover:bg-purple-950/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Sıra Numarası */}
                  <span className={`w-7 text-center font-['Silkscreen',sans-serif] text-sm font-bold ${
                    rank === 1 ? 'text-amber-500' : rank === 2 ? 'text-slate-400' : rank === 3 ? 'text-amber-700' : isUserRow ? 'text-white' : 'text-slate-400'
                  }`}>
                    #{rank}
                  </span>

                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-xl puzzle-cube-slot flex items-center justify-center text-lg shrink-0">
                    {player.avatar}
                  </div>

                  {/* İsim & Rozet */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-black ${isUserRow ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {player.name}
                      </span>
                      {isUserRow && (
                        <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-400 text-amber-950 uppercase">
                          SEN
                        </span>
                      )}
                    </div>
                    <span className={`text-[10px] font-bold block ${isUserRow ? 'text-purple-200' : 'text-slate-500 dark:text-indigo-300'}`}>
                      {player.title}
                    </span>
                  </div>
                </div>

                {/* BPI Skoru */}
                <div className="text-right">
                  <span className={`text-sm font-black ${isUserRow ? 'text-yellow-300' : 'text-pink-600 dark:text-pink-400'}`}>
                    {player.bpi}
                  </span>
                  <span className={`text-[10px] font-bold block ${isUserRow ? 'text-purple-200' : 'text-slate-400'}`}>
                    BPI
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
