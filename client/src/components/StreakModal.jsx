import React, { useState } from 'react';
import { 
  Snowflake, 
  Flame, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  AlertCircle, 
  Calendar,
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
      // Confetti efekti patlat
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#0284c7', '#60a5fa', '#93c5fd']
      });
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-md bg-white dark:bg-darkbg-850 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 overflow-hidden">
        
        {/* Dekoratif Arka Plan Işıltısı */}
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-sky-500/10 dark:bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-brand-500/10 dark:bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* İkon & Başlık */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 mb-4">
            <Snowflake className="w-9 h-9" />
          </div>

          <h3 className="text-2xl font-bold tracking-tight">
            Streak Freeze Kalkanı
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
            Yoğun günlerde serinizi kaybetme stresine son!
          </p>
        </div>

        {/* İstatistik Kutusu */}
        <div className="mt-6 grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-800 border border-slate-100 dark:border-slate-700/60">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-amber-500 font-bold text-lg">
              <Flame className="w-5 h-5 fill-amber-500" />
              <span>{user.streak} Gün</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">Aktif Seriniz</span>
          </div>

          <div className="text-center border-l border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1.5 text-sky-500 font-bold text-lg">
              <ShieldCheck className="w-5 h-5" />
              <span>{user.freezeActive ? 'Aktif' : `${user.streakFreezes} Adet`}</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">Mevcut Kalkan</span>
          </div>
        </div>

        {/* Başarı Mesajı veya Bilgilendirme */}
        {successMessage ? (
          <div className="mt-5 p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Tebrikler! Kalkan Hazır.</span>
              <span>Bugün oyun oynamaya vaktiniz olmasa dahi seriniz sıfırlanmayacak.</span>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">1</span>
              <span>Haftada 1 adet ücretsiz Streak Freeze kalkanı hakkınız olur.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">2</span>
              <span>Aktifleştirdiğiniz gün egzersiz yapamazsanız seriniz bozulmadan bir sonraki güne taşınır.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 font-bold text-[11px]">3</span>
              <span>Egzersiz yaptığınızda ise kalkan korunur, gününüz normal sayılır.</span>
            </div>
          </div>
        )}

        {/* Aksiyon Butonları */}
        <div className="mt-6 flex flex-col gap-2">
          {!user.freezeActive && !successMessage && (
            <button
              onClick={handleActivate}
              disabled={loading || user.streakFreezes <= 0}
              className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                user.streakFreezes > 0
                  ? 'bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white shadow-lg shadow-sky-500/25 active:scale-[0.99]'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Snowflake className="w-4 h-4" />
              {loading ? 'Aktifleştiriliyor...' : user.streakFreezes > 0 ? 'Bugün İçin Kalkanı Aktifleştir' : 'Haftalık Kalkan Hakkı Kalmadı'}
            </button>
          )}

          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl font-medium text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          >
            {successMessage || user.freezeActive ? 'Kapat' : 'Daha Sonra'}
          </button>
        </div>

      </div>
    </div>
  );
}
