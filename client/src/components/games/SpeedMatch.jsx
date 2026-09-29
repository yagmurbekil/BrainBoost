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
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

const COLOR_OPTIONS = [
  { name: 'KIRMIZI', hex: '#EF4444' },
  { name: 'MAVİ', hex: '#3B82F6' },
  { name: 'YEŞİL', hex: '#10B981' },
  { name: 'SARI', hex: '#F59E0B' },
  { name: 'MOR', hex: '#8B5CF6' },
  { name: 'PEMBE', hex: '#EC4899' }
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
  const scoreRef = useRef(0);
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

  const endGame = useCallback(() => {
    setPhase('gameover');
    const finalScore = scoreRef.current;
    const accuracy = totalAnswersRef.current > 0
      ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100)
      : 100;
    const dynamicLevel = Math.min(10, Math.max(1, Math.floor(correctAnswersRef.current / 3) + 1));

    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Confetti fallback
    }

    onFinish(finalScore, accuracy, dynamicLevel);
  }, [onFinish]);

  const handleStartGame = () => {
    scoreRef.current = 0;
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
  }, [phase, endGame]);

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
      scoreRef.current += points;
      setScore(scoreRef.current);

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

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Üst Çubuk */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-white/60 dark:border-purple-900/60">
        <button
          onClick={onBack}
          className="btn-swap-3d text-xs py-2 px-3 rounded-xl flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Maceraya Dön</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="pill-badge flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-purple-900 text-xs font-black">
            <Clock className={`w-3.5 h-3.5 ${timeLeft <= 5 && phase === 'playing' ? 'text-pink-500 animate-pulse' : 'text-purple-500'}`} />
            <span className={timeLeft <= 5 && phase === 'playing' ? 'text-pink-600 font-extrabold text-sm' : 'text-purple-900 dark:text-white'}>
              {phase === 'gameover' ? 'Toplam Süre: 30 sn' : `${timeLeft} sn`}
            </span>
          </div>

          <div className="pill-badge flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-black">
            <Flame className="w-3.5 h-3.5 fill-white" />
            <span>x{combo}</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-black text-purple-400 block uppercase">PUAN</span>
            <span className="text-base font-black text-pink-600">{score}</span>
          </div>
        </div>
      </div>

      {/* 1. BAŞLANGIÇ EKRANI */}
      {phase === 'intro' && (
        <div className="text-center py-10 px-6 juicy-card">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-400 to-teal-500 text-white flex items-center justify-center mb-4 shadow-md border-2 border-white">
            <Zap className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-purple-950 dark:text-white mb-2">
            Hızlı Renk Eşleme
          </h2>
          <p className="text-sm font-bold text-purple-800/80 dark:text-purple-300 max-w-sm mx-auto mb-6 leading-relaxed">
            Yazının <strong>anlamı</strong> ile yazıldığı <strong>renk</strong> aynı mı? 30 saniye boyunca hızlıca karar ver ve puanları katla!
          </p>

          <div className="p-4 rounded-2xl bg-white/80 dark:bg-purple-950/60 border-2 border-purple-100 max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-purple-700">"KIRMIZI" kırmızı yazılıysa:</span>
              <span className="font-black text-emerald-600">EVET (Eşleşir)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-700">"MAVİ" yeşil yazılıysa:</span>
              <span className="font-black text-pink-600">HAYIR (Farklı)</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="btn-play-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>MEYDAN OKUMAYI BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN FAZI */}
      {phase === 'playing' && currentPrompt && (
        <div className="flex flex-col items-center">
          
          {/* Zaman Çubuğu */}
          <div className="w-full bg-white/80 dark:bg-purple-950/80 h-3 rounded-full mb-6 overflow-hidden border-2 border-white shadow-inner">
            <div 
              className={`h-full transition-all duration-1000 ${
                timeLeft <= 5 ? 'bg-pink-500' : 'bg-gradient-to-r from-emerald-400 to-teal-500'
              }`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>

          {/* Renk Kartı */}
          <div 
            className={`w-full max-w-sm h-60 juicy-card flex flex-col items-center justify-center transition-all ${
              feedbackEffect === 'correct' 
                ? 'border-emerald-400 bg-emerald-50/60 scale-102 shadow-lg shadow-emerald-400/20' 
                : feedbackEffect === 'wrong'
                ? 'border-pink-500 bg-pink-50/60 animate-shake shadow-lg shadow-pink-400/20' 
                : ''
            }`}
          >
            <span className="text-xs font-black text-purple-400 uppercase tracking-widest mb-3">
              YAZI İLE RENK AYNI MI?
            </span>
            
            <span 
              className="text-5xl sm:text-6xl font-black tracking-wider select-none drop-shadow-sm"
              style={{ color: currentPrompt.color }}
            >
              {currentPrompt.word}
            </span>

            {combo >= 3 && (
              <span className="mt-4 px-3 py-1 rounded-full bg-amber-400 text-purple-950 font-black text-xs border border-white shadow-sm animate-bounce">
                🔥 {combo}X KOMBO SERİSİ!
              </span>
            )}
          </div>

          {/* 3D EVET / HAYIR Butonları */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm mt-6">
            <button
              onClick={() => handleAnswer(true)}
              className="btn-play-green py-4 px-6 rounded-2xl text-lg font-black flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-6 h-6 stroke-[3]" />
              <span>EVET</span>
              <span className="text-xs opacity-80 font-bold hidden sm:inline">(←)</span>
            </button>

            <button
              onClick={() => handleAnswer(false)}
              className="btn-play-primary py-4 px-6 rounded-2xl text-lg font-black flex items-center justify-center gap-2 cursor-pointer"
            >
              <X className="w-6 h-6 stroke-[3]" />
              <span>HAYIR</span>
              <span className="text-xs opacity-80 font-bold hidden sm:inline">(→)</span>
            </button>
          </div>

        </div>
      )}

      {/* 3. GAMEOVER */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 juicy-card">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-400 text-white flex items-center justify-center mb-3 shadow-md border-2 border-white">
            <Trophy className="w-8 h-8 fill-white" />
          </div>

          <h3 className="text-2xl font-black text-purple-950 dark:text-white mb-1">
            Zaman Doldu! Harika Refleks!
          </h3>
          <p className="text-xs font-bold text-purple-700/70 dark:text-purple-300 mb-6">
            Hızlı renk eşleme puanların hesabına aktarıldı. 🏆
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600">{score}</span>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Maks Seri</span>
              <span className="text-lg font-black text-amber-500">x{maxCombo}</span>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-500">
                {totalAnswersRef.current > 0 ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleStartGame}
              className="btn-play-green text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tekrar Oyna</span>
            </button>
            <button
              onClick={onBack}
              className="btn-swap-3d text-xs px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Maceraya Dön
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
