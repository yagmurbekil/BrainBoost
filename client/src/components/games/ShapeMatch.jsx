import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Shapes, 
  Check, 
  X, 
  Flame, 
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

const PALETTE = [
  'bg-sky-400',       // 0: Mavi
  'bg-emerald-400',   // 1: Yeşil
  'bg-yellow-400',    // 2: Sarı
  'bg-rose-500',      // 3: Kırmızı
  'bg-purple-500'     // 4: Mor
];

// 3x3 desen üreteci ve 4 şık (1 doğru, 3 yanıltıcı)
const generatePatternQuestion = () => {
  // 3x3 için 9 hücrelik renk dizisi
  const targetPattern = Array.from({ length: 9 }).map(() => 
    Math.floor(Math.random() * PALETTE.length)
  );

  // 3 Yanıltıcı Üret
  const distractors = [];

  for (let i = 0; i < 3; i++) {
    const fake = [...targetPattern];
    // 1 veya 2 hücreyi değiştir
    const changeIdx1 = Math.floor(Math.random() * 9);
    fake[changeIdx1] = (fake[changeIdx1] + 1 + Math.floor(Math.random() * (PALETTE.length - 1))) % PALETTE.length;

    if (Math.random() > 0.5) {
      const changeIdx2 = (changeIdx1 + 3) % 9;
      fake[changeIdx2] = (fake[changeIdx2] + 2) % PALETTE.length;
    }

    distractors.push(fake);
  }

  // 4 seçeneği hazırla ve karıştır
  const options = [
    { id: 'correct', pattern: targetPattern, isMatch: true },
    { id: 'fake_1', pattern: distractors[0], isMatch: false },
    { id: 'fake_2', pattern: distractors[1], isMatch: false },
    { id: 'fake_3', pattern: distractors[2], isMatch: false }
  ];

  options.sort(() => Math.random() - 0.5);

  return {
    target: targetPattern,
    options
  };
};

export default function ShapeMatch({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

  const scoreRef = useRef(0);
  const totalRoundsRef = useRef(0);
  const correctRoundsRef = useRef(0);
  const timerRef = useRef(null);

  const loadNextQuestion = useCallback(() => {
    const q = generatePatternQuestion();
    setCurrentQuestion(q);
    setSelectedId(null);
    setFeedback(null);
  }, []);

  const endGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('gameover');

    const finalScore = scoreRef.current;
    const total = totalRoundsRef.current || 1;
    const accuracy = Math.round((correctRoundsRef.current / total) * 100);
    const dynamicLevel = Math.min(10, Math.max(1, Math.floor(correctRoundsRef.current / 3) + 1));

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
    totalRoundsRef.current = 0;
    correctRoundsRef.current = 0;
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

  const handleOptionClick = (option) => {
    if (phase !== 'playing' || feedback) return;

    totalRoundsRef.current += 1;
    setSelectedId(option.id);

    if (option.isMatch) {
      correctRoundsRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);
      const gained = 180 + (newCombo * 30);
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
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-blue text-white flex items-center justify-center mb-4 shadow-md">
            <Shapes className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-2">
            Görsel Desen Eşleme
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            Üstteki hedef 3x3 renk desenini incele. Alttaki 4 seçenek arasından birebir aynı olan deseni en hızlı şekilde bul!
          </p>

          <div className="p-4 rounded-2xl puzzle-cube-slot max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>Sadece 1 seçenek hedefle birebir aynıdır</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Doğru eşleme: +180 puan + seri çarpanı</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>30 saniye süre</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>EŞLEŞTİRMEYİ BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI */}
      {phase === 'playing' && currentQuestion && (
        <div className="flex flex-col items-center">
          
          {/* HEDEF DESEN KUTUSU (ÜST) */}
          <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-4 border-white dark:border-[#1F2347] shadow-xl rounded-3xl p-5 sm:p-6 max-w-sm w-full mb-6 flex flex-col items-center">
            
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-600 dark:text-indigo-300 mb-3 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-[#FF2A85]" />
              HEDEF DESEN (Bunu Bul)
            </span>

            {/* 3x3 Hedef Matris */}
            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#0B0D1D] border-2 border-slate-300 dark:border-purple-800 shadow-inner">
              {currentQuestion.target.map((colorIdx, idx) => (
                <div
                  key={idx}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl ${PALETTE[colorIdx]} shadow-md border-2 border-white/60 transition-transform`}
                />
              ))}
            </div>

            {/* Geri Bildirim Bildirimi */}
            <div className="h-5 flex items-center justify-center mt-2.5">
              {feedback === 'correct' && (
                <span className="text-emerald-500 font-black text-xs flex items-center gap-1 animate-bounce">
                  <Check className="w-4 h-4 stroke-[3]" /> DOĞRU EŞLEME! +180
                </span>
              )}
              {feedback === 'wrong' && (
                <span className="text-rose-500 font-black text-xs flex items-center gap-1 animate-shake">
                  <X className="w-4 h-4 stroke-[3]" /> FARKLI DESEN!
                </span>
              )}
            </div>
          </div>

          {/* 4 SEÇENEK KARTI (ALT) */}
          <div className="w-full max-w-md">
            <span className="text-[10px] font-bold text-center block text-slate-500 dark:text-indigo-300 uppercase tracking-wider mb-2.5">
              Hangisi Birebir Aynı? Seç ve Tıkla:
            </span>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {currentQuestion.options.map((opt, optIndex) => {
                const isSelected = selectedId === opt.id;
                const letterBadge = ['A', 'B', 'C', 'D'][optIndex];

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionClick(opt)}
                    className={`p-3.5 sm:p-4 rounded-3xl puzzle-slot border-3 flex flex-col items-center justify-center transition-all cursor-pointer active:scale-95 ${
                      isSelected && opt.isMatch
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 ring-4 ring-emerald-400'
                        : isSelected && !opt.isMatch
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 animate-shake'
                        : 'border-white dark:border-[#1F2347] hover:scale-103 hover:border-purple-300 dark:hover:border-purple-600 shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="w-5 h-5 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-200 font-['Silkscreen',sans-serif] text-xs font-bold flex items-center justify-center border border-purple-200">
                        {letterBadge}
                      </span>
                      {isSelected && opt.isMatch && (
                        <Check className="w-4 h-4 text-emerald-500 stroke-[3]" />
                      )}
                    </div>

                    {/* 3x3 Minik Matris */}
                    <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-[#0B0D1D] border border-slate-200 dark:border-purple-900/50">
                      {opt.pattern.map((colorIdx, idx) => (
                        <div
                          key={idx}
                          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg ${PALETTE[colorIdx]} shadow-xs border border-white/50`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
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
            Gözlem Testi Tamamlandı!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Görsel desen eşleme ve algı hızın başarıyla kaydedildi. 👁️
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğru</span>
              <span className="text-lg font-black text-amber-500">{correctRoundsRef.current} Eşleme</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {totalRoundsRef.current > 0 ? Math.round((correctRoundsRef.current / totalRoundsRef.current) * 100) : 100}%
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
