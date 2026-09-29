import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Calculator, 
  Check, 
  X, 
  Flame,
  Sparkles,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Rastgele 4 işlem sorusu ve 4 şık üreteci
const generateMathQuestion = (difficultyLevel = 1) => {
  const operations = ['+', '-', '×', '÷'];
  const op = operations[Math.floor(Math.random() * operations.length)];
  
  let num1, num2, answer;

  if (op === '+') {
    num1 = Math.floor(Math.random() * 40) + 10;
    num2 = Math.floor(Math.random() * 35) + 5;
    answer = num1 + num2;
  } else if (op === '-') {
    num1 = Math.floor(Math.random() * 50) + 20;
    num2 = Math.floor(Math.random() * (num1 - 5)) + 5;
    answer = num1 - num2;
  } else if (op === '×') {
    num1 = Math.floor(Math.random() * 10) + 3;
    num2 = Math.floor(Math.random() * 9) + 2;
    answer = num1 * num2;
  } else {
    // Bölme (Tam bölünebilir)
    const divisor = Math.floor(Math.random() * 8) + 2;
    const quotient = Math.floor(Math.random() * 9) + 2;
    num1 = divisor * quotient;
    num2 = divisor;
    answer = quotient;
  }

  // 3 Yanıltıcı (Distractor) Şık Üret
  const distractors = new Set();
  const variations = [-10, 10, -2, 2, -1, 1, -5, 5, 3, -3];

  while (distractors.size < 3) {
    const delta = variations[Math.floor(Math.random() * variations.length)];
    const candidate = answer + delta;
    if (candidate > 0 && candidate !== answer) {
      distractors.add(candidate);
    } else {
      distractors.add(Math.max(1, answer + Math.floor(Math.random() * 8) + 1));
    }
  }

  const options = Array.from(distractors);
  options.push(answer);
  // Şıkları karıştır
  options.sort(() => Math.random() - 0.5);

  return {
    expression: `${num1} ${op} ${num2}`,
    answer,
    options
  };
};

export default function MathBlitz({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

  const scoreRef = useRef(0);
  const totalAnswersRef = useRef(0);
  const correctAnswersRef = useRef(0);
  const timerRef = useRef(null);

  const loadNewQuestion = useCallback(() => {
    const q = generateMathQuestion();
    setCurrentQuestion(q);
    setSelectedOption(null);
    setFeedback(null);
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
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(30);
    totalAnswersRef.current = 0;
    correctAnswersRef.current = 0;
    setPhase('playing');
    loadNewQuestion();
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
  }, [phase, endGame]);

  // Cevap seçimi
  const handleSelectOption = (opt) => {
    if (phase !== 'playing' || feedback || !currentQuestion) return;

    totalAnswersRef.current += 1;
    setSelectedOption(opt);

    const isCorrect = opt === currentQuestion.answer;

    if (isCorrect) {
      correctAnswersRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      const multiplier = Math.min(1 + newCombo * 0.25, 3.5);
      const points = Math.round(100 * multiplier);
      scoreRef.current += points;
      setScore(scoreRef.current);

      setFeedback('correct');
    } else {
      setCombo(0);
      setFeedback('wrong');
    }

    setTimeout(() => {
      loadNewQuestion();
    }, 350);
  };

  // Klavye tuşları (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (phase !== 'playing' || !currentQuestion || feedback) return;
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
      if (e.key in keyMap) {
        const idx = keyMap[e.key];
        if (currentQuestion.options[idx] !== undefined) {
          handleSelectOption(currentQuestion.options[idx]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, currentQuestion, feedback]);

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Üst Çubuk */}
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
            <Clock className={`w-3.5 h-3.5 ${timeLeft <= 5 && phase === 'playing' ? 'text-pink-500 animate-pulse' : 'text-purple-500'}`} />
            <span className={timeLeft <= 5 && phase === 'playing' ? 'text-pink-600 font-extrabold text-sm' : 'text-slate-800 dark:text-white'}>
              {phase === 'gameover' ? 'Toplam Süre: 30 sn' : `${timeLeft} sn`}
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
            <Calculator className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
            Aritmetik Seri (Math Blitz)
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            30 saniye içinde ekrana gelen dinamik 4 işlem sorularını zihninden çöz, 4 seçenek arasından doğruyu işaretle ve kombonu katla!
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mb-6 text-xs font-black">
            <div className="p-3 rounded-xl puzzle-cube-slot text-slate-700 dark:text-indigo-200">
              ⚡ +100 Temel Puan
            </div>
            <div className="p-3 rounded-xl puzzle-cube-slot text-amber-600 dark:text-amber-400">
              🔥 3.5x Maksimum Kombo
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-yellow px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>ARİTMETİK MEYDAN OKUMAYI BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN FAZI */}
      {phase === 'playing' && currentQuestion && (
        <div className="flex flex-col items-center">
          
          {/* Zaman Çubuğu */}
          <div className="w-full bg-slate-200 dark:bg-[#0B0D1D] h-3.5 rounded-full mb-6 overflow-hidden border-2 border-white dark:border-[#1F2347] shadow-inner p-0.5">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                timeLeft <= 5 
                  ? 'bg-rose-500 animate-pulse' 
                  : 'puzzle-block puzzle-block-green'
              }`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>

          {/* Soru Kartı (3D Prizmatik Blok) */}
          <div className="w-full max-w-md puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center mb-6 relative overflow-hidden">
            <span className="text-xs font-black text-purple-600 dark:text-indigo-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              ZİHİNDEN HESAPLA
            </span>

            <div className="my-4 py-4 px-8 rounded-2xl puzzle-block puzzle-block-blue text-white shadow-md text-center">
              <span className="text-4xl sm:text-5xl font-black tracking-wider drop-shadow-md">
                {currentQuestion.expression} = ?
              </span>
            </div>

            {combo >= 3 && (
              <span className="mt-2 px-3 py-1 rounded-full puzzle-block puzzle-block-yellow text-amber-950 font-black text-xs shadow-sm animate-bounce">
                🔥 {combo}X ARİTMETİK SERİSİ!
              </span>
            )}
          </div>

          {/* 4 Adet 3D Seçenek Butonu */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrectAnswer = option === currentQuestion.answer;

              let btnStyle = 'puzzle-btn puzzle-btn-swap text-slate-800 dark:text-white text-2xl font-black py-4 rounded-2xl';
              
              if (feedback && isSelected) {
                btnStyle = isCorrectAnswer 
                  ? 'puzzle-btn puzzle-btn-green text-white text-2xl font-black py-4 rounded-2xl scale-102' 
                  : 'puzzle-btn puzzle-block-red text-white text-2xl font-black py-4 rounded-2xl animate-shake';
              } else if (feedback && isCorrectAnswer) {
                btnStyle = 'puzzle-btn puzzle-btn-green text-white text-2xl font-black py-4 rounded-2xl';
              }

              const colors = ['border-l-sky-400', 'border-l-pink-400', 'border-l-amber-400', 'border-l-emerald-400'];

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option)}
                  disabled={feedback !== null}
                  className={`${btnStyle} cursor-pointer flex items-center justify-center gap-2 relative transition-all duration-150`}
                >
                  <span className="text-xs text-slate-400 dark:text-indigo-400 font-bold absolute left-3 top-2.5">
                    {idx + 1}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-bold text-slate-400 dark:text-indigo-300 mt-4 text-center">
            Klavye kısayolu: [1], [2], [3], [4] tuşlarıyla hızlıca cevaplayabilirsin!
          </p>

        </div>
      )}

      {/* 3. OYUN SONU (GAMEOVER) */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl">
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-yellow text-amber-950 flex items-center justify-center mb-3 shadow-md">
            <Trophy className="w-8 h-8 fill-amber-950" />
          </div>

          <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">
            Zaman Doldu! Süper Hesaplama!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Aritmetik seri puanların başarıyla kaydedildi. 🧮
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Maks Seri</span>
              <span className="text-lg font-black text-amber-500">x{maxCombo}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {totalAnswersRef.current > 0 ? Math.round((correctAnswersRef.current / totalAnswersRef.current) * 100) : 100}%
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
