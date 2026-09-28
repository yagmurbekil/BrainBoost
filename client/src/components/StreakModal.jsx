import React, { useState } from 'react';
import { 
  Snowflake, 
  Flame, 
  ShieldCheck, 
  Check, 
  X,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StreakModal({ isOpen, onClose, user, onActivateFreeze }) {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleActivate = async () => {
    setLoading(true);
    const result = await onActivateFreeze();
    setLoading(false);

    if (result.success) {
      setSuccessMessage(result.message);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#1E1B4B] rounded-3xl p-6 shadow-2xl border-3 border-white dark:border-purple-500/40 text-purple-950 dark:text-white">
        
        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          aria-label="Kapat"
          className="btn-swap-3d absolute top-4 right-4 p-2 rounded-xl text-purple-400 hover:text-purple-600 dark:text-indigo-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Başlık */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-500 border-2 border-white text-white flex items-center justify-center shadow-md">
            <Snowflake className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-purple-950 dark:text-white">
              Seri Buz Kalkanı
            </h3>
            <p className="text-xs font-bold text-purple-500 dark:text-indigo-300">
              Streak Freeze Modülü
            </p>
          </div>
        </div>

        {/* Durum Özeti */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-purple-50 dark:bg-[#151238]/90 border-2 border-purple-100 dark:border-purple-800/50 text-center my-4">
          <div>
            <div className="flex items-center justify-center gap-1 text-amber-500 font-black text-sm">
              <Flame className="w-4 h-4 fill-amber-500" />
              <span>{user.streak} Gün</span>
            </div>
            <span className="text-[11px] text-purple-400 dark:text-indigo-300 font-bold">Mevcut Seri</span>
          </div>

          <div className="border-l-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center justify-center gap-1 text-purple-900 dark:text-white font-black text-sm">
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span>{user.freezeActive ? 'Aktif' : `${user.streakFreezes} Hak`}</span>
            </div>
            <span className="text-[11px] text-purple-400 dark:text-indigo-300 font-bold">Kalkan Sayısı</span>
          </div>
        </div>

        {/* Bilgilendirme / Başarı */}
        {successMessage ? (
          <div className="p-3.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border-2 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2 mb-4">
            <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 stroke-[3]" />
            <span>Kalkan devrede! Bugün bulmaca çözmesen de serin bozulmayacak. ❄️</span>
          </div>
        ) : (
          <div className="space-y-2 text-xs font-bold text-purple-800/80 dark:text-indigo-200/90 mb-5 leading-relaxed">
            <p>• Her hafta 1 adet ücretsiz dondurma hakkı yenilenir.</p>
            <p>• Aktifleştirdiğin gün egzersiz yapamazsan serin korunur.</p>
            <p>• Egzersiz yaptığında ise hakkın harcanmadan saklanır.</p>
          </div>
        )}

        {/* 3D Aksiyon Butonları */}
        <div className="flex flex-col gap-2.5">
          {!user.freezeActive && !successMessage && (
            <button
              onClick={handleActivate}
              disabled={loading || user.streakFreezes <= 0}
              className={`btn-play-primary w-full py-3 px-4 text-xs font-black rounded-xl cursor-pointer ${
                user.streakFreezes <= 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? 'İşleniyor...' : user.streakFreezes > 0 ? 'BUGÜN İÇİN KALKANI AKTİFLEŞTİR' : 'HAFTALIK KALKAN KALMADI'}
            </button>
          )}

          <button
            onClick={onClose}
            className="btn-swap-3d w-full py-2.5 px-4 text-xs rounded-xl cursor-pointer"
          >
            {successMessage || user.freezeActive ? 'Tamam, Anladım' : 'Vazgeç'}
          </button>
        </div>

      </div>
    </div>
  );
}
