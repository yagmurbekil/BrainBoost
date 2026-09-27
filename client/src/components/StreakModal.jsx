import React, { useState } from 'react';
import { 
  Snowflake, 
  Flame, 
  ShieldCheck, 
  Check, 
  X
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
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#14171d] rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-[#222630] text-slate-800 dark:text-slate-100">
        
        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          aria-label="Kapat"
          className="interactive-button absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1d222b]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Başlık */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/60 dark:border-sky-900/40 text-sky-600 dark:text-sky-400 flex items-center justify-center">
            <Snowflake className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Seri Koruma Kalkanı
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Streak Freeze
            </p>
          </div>
        </div>

        {/* Durum Özeti */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#232833] text-center my-4">
          <div>
            <div className="flex items-center justify-center gap-1 text-amber-500 font-bold text-sm">
              <Flame className="w-4 h-4 fill-amber-500" />
              <span>{user.streak} Gün</span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Mevcut Seri</span>
          </div>

          <div className="border-l border-slate-200 dark:border-[#232833]">
            <div className="flex items-center justify-center gap-1 text-slate-700 dark:text-slate-200 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>{user.freezeActive ? 'Aktif' : `${user.streakFreezes} Hak`}</span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Kalkan Hakkı</span>
          </div>
        </div>

        {/* Bilgilendirme / Başarı */}
        {successMessage ? (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2 mb-4">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Kalkan aktifleştirildi. Bugün oynamasanız da seriniz korunur.</span>
          </div>
        ) : (
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-5">
            <p>• Haftalık 1 adet ücretsiz koruma kalkanınız bulunur.</p>
            <p>• Aktifleştirdiğiniz gün egzersiz yapamazsanız seriniz bozulmaz.</p>
            <p>• Egzersiz yaptığınızda ise hakkınız korunmaya devam eder.</p>
          </div>
        )}

        {/* Aksiyon Butonları */}
        <div className="flex flex-col gap-2">
          {!user.freezeActive && !successMessage && (
            <button
              onClick={handleActivate}
              disabled={loading || user.streakFreezes <= 0}
              className={`interactive-button w-full py-2.5 px-4 text-xs font-semibold ${
                user.streakFreezes > 0
                  ? 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100'
                  : 'bg-slate-100 text-slate-400 dark:bg-[#1a1e26] dark:text-slate-600 cursor-not-allowed'
              }`}
            >
              {loading ? 'İşleniyor...' : user.streakFreezes > 0 ? 'Bugün İçin Kalkanı Aktifleştir' : 'Haftalık Hak Kalmadı'}
            </button>
          )}

          <button
            onClick={onClose}
            className="interactive-button w-full py-2 px-4 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          >
            {successMessage || user.freezeActive ? 'Tamam' : 'Vazgeç'}
          </button>
        </div>

      </div>
    </div>
  );
}
