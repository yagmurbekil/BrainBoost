import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Scale, 
  Check, 
  X, 
  Flame, 
  Sparkles,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Terazi sorusu oluşturucu
const generateBalanceQuestion = () => {
  const operations = ['+', '-', '×'];
  
  // Sol kefe oluştur
  const leftType = Math.random() > 0.4 ? 'expression' : 'number';
  let leftVal = 0;
  let leftExpr = '';

  if (leftType === 'expression') {
    const op = operations[Math.floor(Math.random() * operations.length)];
    if (op === '+') {
      const a = Math.floor(Math.random() * 20) + 5;
      const b = Math.floor(Math.random() * 20) + 5;
      leftVal = a + b;
      leftExpr = `${a} + ${b}`;
    } else if (op === '-') {
      const a = Math.floor(Math.random() * 30) + 15;
      const b = Math.floor(Math.random() * 14) + 2;
      leftVal = a - b;
      leftExpr = `${a} - ${b}`;
    } else {
      const a = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 7) + 2;
      leftVal = a * b;
      leftExpr = `${a} × ${b}`;
    }
  } else {
    leftVal = Math.floor(Math.random() * 45) + 10;
    leftExpr = `${leftVal}`;
  }

  // Sağ kefe oluştur (%30 ihtimalle eşitlik hedeflenir)
  const isTargetEqual = Math.random() < 0.3;
  let rightVal = 0;
  let rightExpr = '';

  if (isTargetEqual) {
    rightVal = leftVal;
    // Eğer sol sayı ise sağı işlem yap veya tersi
    if (Math.random() > 0.5 && leftVal > 10) {
      const diff = Math.floor(Math.random() * 8) + 2;
      rightExpr = `${leftVal - diff} + ${diff}`;
    } else {
      rightExpr = `${rightVal}`;
    }
  } else {
    // Sol veya sağ ağır
    const delta = (Math.floor(Math.random() * 8) + 1) * (Math.random() > 0.5 ? 1 : -1);
    rightVal = Math.max(1, leftVal + delta);
    if (Math.random() > 0.5 && rightVal > 8) {
      const diff = Math.floor(Math.random() * 6) + 2;
      rightExpr = `${rightVal - diff} + ${diff}`;
    } else {
      rightExpr = `${rightVal}`;
    }
  }

  // Doğru cevap: 'left' (Sol Ağır >), 'equal' (Eşit =), 'right' (Sağ Ağır <)
  let correctRelation = 'equal';
  if (leftVal > rightVal) correctRelation = 'left';
  if (leftVal < rightVal) correctRelation = 'right';

  return {
    leftVal,
    leftExpr,
    rightVal,
    rightExpr,
    correctRelation
  };
};

export default function ScaleBalancer({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const [question, setQuestion] = useState(null);
  const [selectedRelation, setSelectedRelation] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

  const scoreRef = useRef(0);
  const totalQuestionsRef = useRef(0);
  const correctAnswersRef = useRef(0);
  const timerRef = useRef(null);

  const loadNextQuestion = useCallback(() => {
    const q = generateBalanceQuestion();
    setQuestion(q);
    setSelectedRelation(null);
    setFeedback(null);
  }, []);

  const endGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('gameover');

    const finalScore = scoreRef.current;
    const total = totalQuestionsRef.current || 1;
    const accuracy = Math.round((correctAnswersRef.current / total) * 100);
    const dynamicLevel = Math.min(10, Math.max(1, Math.floor(correctAnswersRef.current / 4) + 1));

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Fallback
    }

    onFinish(finalScore, accuracy, dynamicLevel);
  }, [onFinish]);

  const handleStartGame = () => {
    scoreRef.current = 0;
    totalQuestionsRef.current = 0;
    correctAnswersRef.current = 0;
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setPhase('playing');
    loadNextQuestion();

    if (timerRef.current) clearInterval(timerRef.current);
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
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleAnswer = (userChoice) => {
    if (phase !== 'playing' || feedback) return;

    totalQuestionsRef.current += 1;
    setSelectedRelation(userChoice);

    const isCorrect = userChoice === question.correctRelation;

    if (isCorrect) {
      correctAnswersRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);
      const gained = 150 + (newCombo * 30);
      scoreRef.current += gained;
      setScore(scoreRef.current);
      setFeedback('correct');

      setTimeout(() => {
        loadNextQuestion();
      }, 350);
    } else {
      setCombo(0);
      setFeedback('wrong');

      setTimeout(() => {
        loadNextQuestion();
      }, 500);
    }
  };

  // Terazi eğimi hesabı: Sol ağırsa sola yatar (-8 deg), sağ ağırsa sağa yatar (+8 deg), eşitse 0
  const getScaleTilt = () => {
    if (!question) return 0;
    if (feedback === 'correct' || feedback === 'wrong') {
      if (question.correctRelation === 'left') return -7;
      if (question.correctRelation === 'right') return 7;
      return 0;
    }
    return 0;
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in select-none">
      
      {/* Üst Bar */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-white/60 dark:border-purple-900/60">
        <button
          onClick={onBack}
          className="puzzle-btn puzzle-btn-swap text-xs py-2 px-3.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Maceraya Dön</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="puzzle-cube-slot flex items-center gap-1.5 px-3 py-1 text-xs font-black">
            <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span className={`${timeLeft <= 5 ? 'text-rose-500 animate-ping font-black' : 'text-slate-800 dark:text-white'}`}>
              {phase === 'gameover' ? '0' : timeLeft} sn
            </span>
          </div>

          <div className="puzzle-block puzzle-block-yellow flex items-center gap-1 px-3 py-0.5 rounded-xl text-amber-950 text-xs font-black">
            <Flame className="w-3.5 h-3.5 fill-amber-950" />
            <span>x{combo}</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">PUAN</span>
            <span className="text-base font-black text-pink-600 dark:text-pink-400">{score}</span>
          </div>
        </div>
      </div>

      {/* 1. BAŞLANGIÇ EKRANI */}
      {phase === 'intro' && (
        <div className="text-center py-10 px-6 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl">
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-yellow text-amber-950 flex items-center justify-center mb-4 shadow-md">
            <Scale className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-2">
            Hızlı Terazi
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            İki kefedeki değerleri zihninden tart! Sol mu ağır, sağ mı ağır yoksa eşit mi? 30 saniye boyunca en hızlı refleksi ver.
          </p>

          <div className="p-4 rounded-2xl puzzle-cube-slot max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>Sol Ağır ( {'>'} ) • Eşit ( = ) • Sağ Ağır ( {'<'} )</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Doğru tartım: +150 puan + seri çarpanı</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>30 saniye süre</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>TERAZİYİ BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI */}
      {phase === 'playing' && question && (
        <div className="flex flex-col items-center">
          
          {/* Terazi Sahnesi */}
          <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-4 border-white dark:border-[#1F2347] shadow-xl rounded-3xl p-6 sm:p-8 max-w-lg w-full mb-6">
            
            <div className="text-[11px] font-black uppercase tracking-wider text-center text-purple-600 dark:text-indigo-300 mb-6">
              Hangi Kefe Daha Ağır?
            </div>

            {/* Terazi Çizimi & Kefeler */}
            <div className="relative py-4">
              
              {/* Terazi Destek Direği (Pivot) */}
              <div className="w-4 h-24 bg-slate-300 dark:bg-purple-900 mx-auto rounded-full shadow-inner relative z-0">
                {/* Pivot Tepesi */}
                <div className="w-6 h-6 rounded-full bg-amber-400 border-2 border-white absolute -top-3 left-1/2 -translate-x-1/2 shadow-md z-10" />
              </div>

              {/* Terazi Kolu (Dinamik Eğimli Bar) */}
              <div 
                style={{ transform: `rotate(${getScaleTilt()}deg)` }}
                className="absolute top-2 left-6 right-6 h-3 bg-slate-700 dark:bg-purple-300 rounded-full transition-transform duration-300 flex items-center justify-between px-2 shadow-md z-10"
              >
                {/* Sol Kefe İpi */}
                <div className="w-0.5 h-12 bg-slate-400 dark:bg-purple-400 absolute left-4 top-3" />
                {/* Sağ Kefe İpi */}
                <div className="w-0.5 h-12 bg-slate-400 dark:bg-purple-400 absolute right-4 top-3" />
              </div>

              {/* İki Kefe Kutuları */}
              <div className="grid grid-cols-2 gap-8 pt-6 relative z-20">
                
                {/* SOL KEFE */}
                <div className={`p-5 rounded-3xl puzzle-block flex flex-col items-center justify-center text-center transition-all ${
                  feedback === 'correct' && question.correctRelation === 'left'
                    ? 'puzzle-block-green scale-105 ring-4 ring-emerald-400'
                    : 'puzzle-block-blue'
                } text-white shadow-lg`}>
                  <span className="text-[10px] font-black uppercase text-sky-200 mb-1">SOL KEFE</span>
                  <span className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-md">
                    {question.leftExpr}
                  </span>
                </div>

                {/* SAĞ KEFE */}
                <div className={`p-5 rounded-3xl puzzle-block flex flex-col items-center justify-center text-center transition-all ${
                  feedback === 'correct' && question.correctRelation === 'right'
                    ? 'puzzle-block-green scale-105 ring-4 ring-emerald-400'
                    : 'puzzle-block-purple'
                } text-white shadow-lg`}>
                  <span className="text-[10px] font-black uppercase text-purple-200 mb-1">SAĞ KEFE</span>
                  <span className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-md">
                    {question.rightExpr}
                  </span>
                </div>

              </div>
            </div>

            {/* Geri Bildirim İkonu */}
            <div className="h-6 flex items-center justify-center my-3">
              {feedback === 'correct' && (
                <span className="text-emerald-500 font-black text-xs flex items-center gap-1 animate-bounce">
                  <Check className="w-4 h-4 stroke-[3]" /> DOĞRU! +150
                </span>
              )}
              {feedback === 'wrong' && (
                <span className="text-rose-500 font-black text-xs flex items-center gap-1 animate-shake">
                  <X className="w-4 h-4 stroke-[3]" /> YANLIŞ!
                </span>
              )}
            </div>

            {/* 3 Karar Butonu: [ Sol Ağır ( > ) ] - [ Eşit ( = ) ] - [ Sağ Ağır ( < ) ] */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <button
                onClick={() => handleAnswer('left')}
                className="puzzle-btn puzzle-btn-blue py-3.5 sm:py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-md"
              >
                <span className="font-['Silkscreen',sans-serif] text-xl font-bold">{'>'}</span>
                <span className="text-[10px] font-black uppercase">Sol Ağır</span>
              </button>

              <button
                onClick={() => handleAnswer('equal')}
                className="puzzle-btn puzzle-btn-yellow py-3.5 sm:py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-md"
              >
                <span className="font-['Silkscreen',sans-serif] text-xl font-bold text-amber-950">{'='}</span>
                <span className="text-[10px] font-black uppercase text-amber-950">Eşit</span>
              </button>

              <button
                onClick={() => handleAnswer('right')}
                className="puzzle-btn puzzle-btn-red py-3.5 sm:py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-md"
              >
                <span className="font-['Silkscreen',sans-serif] text-xl font-bold">{'<'}</span>
                <span className="text-[10px] font-black uppercase">Sağ Ağır</span>
              </button>
            </div>

          </div>

        </div>
      )}

      {/* 3. OYUN SONU */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl">
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-yellow text-amber-950 flex items-center justify-center mb-3 shadow-md">
            <Trophy className="w-8 h-8 fill-amber-950" />
          </div>

          <h3 className="font-['Silkscreen',sans-serif] text-2xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-1">
            Zaman Doldu! Denge Kuruldu!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Hızlı sayısal kıyaslama ve mantıksal terazi reflekslerin kaydedildi. ⚖️
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğru</span>
              <span className="text-lg font-black text-amber-500">{correctAnswersRef.current} Soru</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {totalQuestionsRef.current > 0 ? Math.round((correctAnswersRef.current / totalQuestionsRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleStartGame}
              className="puzzle-btn puzzle-btn-green text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tekrar Oyna</span>
            </button>
            <button
              onClick={onBack}
              className="puzzle-btn puzzle-btn-swap text-xs px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Maceraya Dön
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
