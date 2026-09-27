import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Zap, 
  Check, 
  X, 
  Flame 
} from 'lucide-react';
import confetti from 'canvas-confetti';

const COLOR_OPTIONS = [
  { name: 'KIRMIZI', hex: '#ef4444' },
  { name: 'MAVİ', hex: '#3b82f6' },
  { name: 'YEŞİL', hex: '#10b981' },
  { name: 'SARI', hex: '#eab308' },
  { name: 'MOR', hex: '#a855f7' },
  { name: 'TURUNCU', hex: '#f97316' }
];

export default function SpeedMatch({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [feedbackEffect, setFeedbackEffect] = useState(null); // 'correct' | 'wrong'

  const totalAnswersRef = useRef(0);
  const correctAnswersRef = useRef(0);
  const timerRef = useRef(null);

  const generateNewPrompt = useCallback(() => {
    const isMatch = Math.random() < 0.5;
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
      isMatch: wordItem.name === colorItem.name
    });
  }, []);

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

  const handleAnswer = useCallback((userAnswerIsMatch) => {
    if (phase !== 'playing' || !currentPrompt) return;

    totalAnswersRef.current += 1;
    const isCorrect = userAnswerIsMatch === currentPrompt.isMatch;

    if (isCorrect) {
      correctAnswersRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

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
    }, 180);

    generateNewPrompt();
  }, [phase, currentPrompt, combo, maxCombo, generateNewPrompt]);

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

  const endGame = () => {
    setPhase('gameover');
    const accuracy = totalAnswersRef.current > 0
      ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100)
      : 100;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    onFinish(score, accuracy, Math.max(1, Math.floor(score / 500)));
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Üst Çubuk */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200/80 dark:border-[#222630]">
        <button
          onClick={onBack}
          className="interactive-button flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Antrenmana Dön</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <Clock className={`w-3.5 h-3.5 ${timeLeft <= 5 ? 'text-rose-500' : 'text-slate-400'}`} />
            <span className={timeLeft <= 5 ? 'text-rose-500 font-bold' : 'text-slate-700 dark:text-slate-300'}>
              {timeLeft} sn
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
            <Flame className="w-3.5 h-3.5 fill-amber-500" />
            <span>x{combo}</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-medium text-slate-400 block uppercase">Puan</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">{score}</span>
          </div>
        </div>
      </div>

      {/* 1. BAŞLANGIÇ EKRANI */}
      {phase === 'intro' && (
        <div className="text-center py-10 px-6 card-surface">
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 dark:bg-[#1a1e26] border border-slate-200/80 dark:border-[#272c38] flex items-center justify-center mb-4">
            <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Hızlı Renk Eşleme
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto mb-6 leading-relaxed">
            Ekranda beliren kelimenin <strong>anlamı</strong> ile yazıldığı <strong>renk</strong> aynı mı? 30 saniye boyunca hızlı ve doğru karar verin.
          </p>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171b22] border border-slate-100 dark:border-[#222733] max-w-xs mx-auto mb-6 text-xs space-y-1.5 text-left text-slate-600 dark:text-slate-400">
            <div className="flex justify-between">
              <span>"KIRMIZI" kırmızı yazılıysa:</span>
              <span className="font-semibold text-emerald-600">EVET</span>
            </div>
            <div className="flex justify-between">
              <span>"MAVİ" yeşil yazılıysa:</span>
              <span className="font-semibold text-rose-600">HAYIR</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="interactive-button px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-sm font-semibold"
          >
            Başla
          </button>
        </div>
      )}

      {/* 2. OYUN FAZI */}
      {phase === 'playing' && currentPrompt && (
        <div className="flex flex-col items-center">
          
          {/* İlerleme Çubuğu */}
          <div className="w-full bg-slate-100 dark:bg-[#1c202a] h-1.5 rounded-full mb-6 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                timeLeft <= 5 ? 'bg-rose-500' : 'bg-slate-800 dark:bg-slate-300'
              }`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>

          {/* Soru Kartı */}
          <div 
            className={`w-full max-w-sm h-56 card-surface flex flex-col items-center justify-center transition-all ${
              feedbackEffect === 'correct' 
                ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20' 
                : feedbackEffect === 'wrong'
                ? 'border-rose-500 bg-rose-50/20 dark:bg-rose-950/20 animate-shake'
                : ''
            }`}
          >
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2">
              Anlam & Renk Eşleşiyor mu?
            </span>
            
            <span 
              className="text-4xl sm:text-5xl font-extrabold tracking-tight select-none"
              style={{ color: currentPrompt.color }}
            >
              {currentPrompt.word}
            </span>

            {combo >= 3 && (
              <span className="mt-3 text-xs font-bold text-amber-500">
                Seri: x{combo}
              </span>
            )}
          </div>

          {/* Aksiyon Butonları */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-6">
            <button
              onClick={() => handleAnswer(true)}
              className="interactive-button py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base flex items-center justify-center gap-1.5"
            >
              <Check className="w-5 h-5 stroke-[2.5]" />
              <span>EVET</span>
              <span className="text-xs opacity-75 font-normal ml-1 hidden sm:inline">(←)</span>
            </button>

            <button
              onClick={() => handleAnswer(false)}
              className="interactive-button py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-base flex items-center justify-center gap-1.5"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
              <span>HAYIR</span>
              <span className="text-xs opacity-75 font-normal ml-1 hidden sm:inline">(→)</span>
            </button>
          </div>

        </div>
      )}

      {/* 3. GAMEOVER */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 card-surface">
          <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-3">
            <Trophy className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Süre Doldu
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
            Refleks testi tamamlandı ve skor kaydedildi.
          </p>

          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto mb-6">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Puan</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">{score}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Maks. Seri</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">x{maxCombo}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Doğruluk</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {totalAnswersRef.current > 0 ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              onClick={handleStartGame}
              className="interactive-button px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tekrar Oyna</span>
            </button>
            <button
              onClick={onBack}
              className="interactive-button px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-[#1b1f28] dark:hover:bg-[#242935] dark:text-slate-200 text-xs font-semibold"
            >
              Panele Dön
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
