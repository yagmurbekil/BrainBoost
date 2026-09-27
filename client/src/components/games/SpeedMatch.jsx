import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Zap, 
  Check, 
  X, 
  Flame,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const COLOR_OPTIONS = [
  { name: 'KIRMIZI', hex: '#ef4444', class: 'text-red-500' },
  { name: 'MAVİ', hex: '#3b82f6', class: 'text-blue-500' },
  { name: 'YEŞİL', hex: '#10b981', class: 'text-emerald-500' },
  { name: 'SARI', hex: '#eab308', class: 'text-yellow-500' },
  { name: 'MOR', hex: '#a855f7', class: 'text-purple-500' },
  { name: 'TURUNCU', hex: '#f97316', class: 'text-orange-500' }
];

export default function SpeedMatch({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  // Ekranda görünen kelime ve metin rengi
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [feedbackEffect, setFeedbackEffect] = useState(null); // 'correct' | 'wrong'

  // İstatistikler
  const totalAnswersRef = useRef(0);
  const correctAnswersRef = useRef(0);
  const timerRef = useRef(null);

  // Yeni Stroop Çifti Oluştur
  const generateNewPrompt = useCallback(() => {
    const isMatch = Math.random() < 0.5; // %50 eşleşme ihtimali
    const wordItem = COLOR_OPTIONS[Math.floor(Math.random() * COLOR_OPTIONS.length)];

    let colorItem;
    if (isMatch) {
      colorItem = wordItem;
    } else {
      const otherColors = COLOR_OPTIONS.filter(c => c.name !== wordItem.name);
      colorItem = otherColors[Math.floor(Math.random() * otherColors.length)];
    }

    setCurrentPrompt({
      word: wordItem.name,
      color: colorItem.hex,
      colorClass: colorItem.class,
      isMatch: wordItem.name === colorItem.name
    });
  }, []);

  // Oyuna Başla
  const handleStartGame = () => {
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(30);
    totalAnswersRef.current = 0;
    correctAnswersRef.current = 0;
    setPhase('playing');
    generateNewPrompt();
  };

  // Zamanlayıcı
  useEffect(() => {
    if (phase !== 'playing') return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [phase]);

  // Cevap Verme (EVET: Eşleşiyor, HAYIR: Farklı)
  const handleAnswer = useCallback((userAnswerIsMatch) => {
    if (phase !== 'playing' || !currentPrompt) return;

    totalAnswersRef.current += 1;
    const isCorrect = userAnswerIsMatch === currentPrompt.isMatch;

    if (isCorrect) {
      correctAnswersRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      // Çarpanlı Puanlama
      const multiplier = Math.min(1 + newCombo * 0.2, 3.0);
      const points = Math.round(100 * multiplier);
      setScore(prev => prev + points);

      setFeedbackEffect('correct');
    } else {
      setCombo(0);
      setFeedbackEffect('wrong');
    }

    setTimeout(() => {
      setFeedbackEffect(null);
    }, 200);

    generateNewPrompt();
  }, [phase, currentPrompt, combo, maxCombo, generateNewPrompt]);

  // Klavye Desteği (Sol Ok: EVET, Sağ Ok: HAYIR)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (phase !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        handleAnswer(true);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        handleAnswer(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, handleAnswer]);

  // Oyun Bitişi
  const endGame = () => {
    setPhase('gameover');
    const accuracy = totalAnswersRef.current > 0
      ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100)
      : 100;

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });

    onFinish(score, accuracy, Math.max(1, Math.floor(score / 500)));
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      
      {/* Üst Çubuk */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Antrenmana Dön</span>
        </button>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Süre */}
          <div className="flex items-center gap-1.5 text-sm font-bold">
            <Clock className={`w-4 h-4 ${timeLeft <= 5 ? 'text-rose-500 animate-pulse' : 'text-slate-400'}`} />
            <span className={timeLeft <= 5 ? 'text-rose-500 text-lg' : 'text-slate-700 dark:text-slate-200'}>
              {timeLeft} sn
            </span>
          </div>

          {/* Combo */}
          <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
            <Flame className="w-4 h-4 fill-amber-500" />
            <span>x{combo}</span>
          </div>

          {/* Puan */}
          <div className="text-right">
            <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Puan</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-100">{score}</span>
          </div>
        </div>
      </div>

      {/* 1. BAŞLANGIÇ EKRANI */}
      {phase === 'intro' && (
        <div className="text-center py-10 px-6 glass-card rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
            <Zap className="w-10 h-10 animate-bounce-subtle" />
          </div>

          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">
            Hızlı Renk Eşleme (Stroop)
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto text-sm leading-relaxed mb-6">
            Ekranda yazan kelimenin <strong>anlamı</strong> ile yazıldığı <strong>renk</strong> aynı mı? 30 saniye boyunca olabildiğince hızlı ve doğru karar ver!
          </p>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-200/80 dark:border-slate-700/60 max-w-sm mx-auto mb-6 text-xs text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Örnek: "KIRMIZI" kırmızı yazılmışsa</span>
              <span className="font-bold text-emerald-500">EVET</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Örnek: "MAVİ" yeşil yazılmışsa</span>
              <span className="font-bold text-rose-500">HAYIR</span>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-2 text-slate-400 text-[11px] text-center">
              İpucu: Klavyede <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200">←</kbd> (Evet) ve <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200">→</kbd> (Hayır) tuşlarını da kullanabilirsiniz.
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-lg shadow-xl shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Refleks Testine Başla
          </button>
        </div>
      )}

      {/* 2. OYUN FAZI (30 Saniyelik Stroop) */}
      {phase === 'playing' && currentPrompt && (
        <div className="flex flex-col items-center">
          
          {/* Zaman İlerleme Çubuğu */}
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mb-8 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                timeLeft <= 5 ? 'bg-rose-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>

          {/* Soru Kartı */}
          <div 
            className={`w-full max-w-sm h-64 glass-card rounded-3xl border-2 flex flex-col items-center justify-center shadow-2xl transition-all duration-150 ${
              feedbackEffect === 'correct' 
                ? 'border-emerald-500 bg-emerald-500/10 scale-105' 
                : feedbackEffect === 'wrong'
                ? 'border-rose-500 bg-rose-500/10 animate-shake'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
              Anlam & Renk Eşleşiyor mu?
            </span>
            
            <span 
              className="text-5xl sm:text-6xl font-black tracking-wider transition-transform select-none"
              style={{ color: currentPrompt.color }}
            >
              {currentPrompt.word}
            </span>

            {combo >= 3 && (
              <span className="mt-4 px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 font-extrabold text-xs flex items-center gap-1 animate-pulse">
                <Flame className="w-3.5 h-3.5 fill-amber-500" />
                SERİ KOMBO x{combo}
              </span>
            )}
          </div>

          {/* EVET / HAYIR Aksiyon Butonları */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm mt-8">
            <button
              onClick={() => handleAnswer(true)}
              className="py-5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/25 active:scale-95 transition-all"
            >
              <Check className="w-6 h-6 stroke-[3]" />
              <span>EVET</span>
              <span className="text-xs opacity-75 font-normal ml-1 hidden sm:inline">(←)</span>
            </button>

            <button
              onClick={() => handleAnswer(false)}
              className="py-5 px-6 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-lg flex items-center justify-center gap-2 shadow-xl shadow-rose-600/25 active:scale-95 transition-all"
            >
              <X className="w-6 h-6 stroke-[3]" />
              <span>HAYIR</span>
              <span className="text-xs opacity-75 font-normal ml-1 hidden sm:inline">(→)</span>
            </button>
          </div>

        </div>
      )}

      {/* 3. GAMEOVER / ÖZET */}
      {phase === 'gameover' && (
        <div className="text-center py-10 px-6 glass-card rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
            <Trophy className="w-10 h-10 animate-bounce-subtle" />
          </div>

          <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-1">
            Zaman Doldu! Harika Refleks!
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Bilişsel esneklik ve tepki süresi egzersizi tamamlandı.
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-8">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">Toplam Puan</span>
              <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">En Yüksek Seri</span>
              <span className="text-xl font-extrabold text-amber-500">x{maxCombo}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">Doğruluk</span>
              <span className="text-xl font-extrabold text-brand-600 dark:text-brand-400">
                {totalAnswersRef.current > 0 ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleStartGame}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tekrar Oyna</span>
            </button>
            <button
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-all"
            >
              Antrenman Paneline Dön
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
