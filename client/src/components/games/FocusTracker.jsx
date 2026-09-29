import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Eye, 
  Check, 
  X, 
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FocusTracker({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'highlight' | 'moving' | 'guessing' | 'round-result' | 'gameover'
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const [spheres, setSpheres] = useState([]);
  const [targetId, setTargetId] = useState(null);
  const [selectedSphereId, setSelectedSphereId] = useState(null);

  const scoreRef = useRef(0);
  const correctRoundsRef = useRef(0);
  const totalRoundsRef = useRef(0);
  const moveTimerRef = useRef(null);

  // Kürelerin başlangıç pozisyonlarını oluştur (TÜMÜ AYNI RENK VE ŞEKİLDE)
  const initRound = useCallback((roundNum) => {
    // 5 adet küre
    const initialPositions = [
      { x: 18, y: 22 },
      { x: 74, y: 25 },
      { x: 46, y: 50 },
      { x: 22, y: 76 },
      { x: 76, y: 78 }
    ];

    // Tüm küreler başlangıçta BİREBİR AYNI görünüm ve renktedir
    const generatedSpheres = initialPositions.map((pos, idx) => ({
      id: idx,
      x: pos.x,
      y: pos.y
    }));

    // Rastgele hedef seç
    const chosenTargetId = Math.floor(Math.random() * generatedSpheres.length);

    setSpheres(generatedSpheres);
    setTargetId(chosenTargetId);
    setSelectedSphereId(null);
    setPhase('highlight');

    // 2 saniye boyunca sadece hedef küre parlar, ardından hareket başlar
    setTimeout(() => {
      setPhase('moving');
      startSphereMovement(generatedSpheres);
    }, 2000);
  }, []);

  // 3 saniye boyunca küreleri pürüzsüz hareket ettir
  const startSphereMovement = (currentSpheres) => {
    let step = 0;
    const totalSteps = 6; // 6 ara durakla 3 saniye hareket
    const stepDuration = 500; // Her adım 500ms

    moveTimerRef.current = setInterval(() => {
      step += 1;
      
      setSpheres(prev => prev.map(s => {
        // Rastgele yeni koordinat (arenanın içinde kalacak sınırlar: x: 12-82, y: 14-82)
        const newX = Math.floor(Math.random() * 70) + 12;
        const newY = Math.floor(Math.random() * 68) + 14;
        return {
          ...s,
          x: newX,
          y: newY
        };
      }));

      if (step >= totalSteps) {
        clearInterval(moveTimerRef.current);
        // Hareket durdu, tahmin aşamasına geç
        setTimeout(() => {
          setPhase('guessing');
        }, stepDuration);
      }
    }, stepDuration);
  };

  const handleStartGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setCombo(0);
    setRound(1);
    correctRoundsRef.current = 0;
    totalRoundsRef.current = 0;
    initRound(1);
  };

  const endGame = useCallback(() => {
    setPhase('gameover');
    const finalScore = scoreRef.current;
    const totalRounds = totalRoundsRef.current || 5;
    const accuracy = Math.round((correctRoundsRef.current / totalRounds) * 100);
    const dynamicLevel = Math.min(10, Math.max(1, correctRoundsRef.current * 2));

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

  // Küreye tıklama (Tahmin)
  const handleSphereClick = (clickedId) => {
    if (phase !== 'guessing') return;

    totalRoundsRef.current += 1;
    setSelectedSphereId(clickedId);
    setPhase('round-result');

    const isCorrect = clickedId === targetId;

    if (isCorrect) {
      correctRoundsRef.current += 1;
      const newCombo = combo + 1;
      setCombo(newCombo);

      const roundPoints = 400 + (round * 100) + (newCombo * 100);
      scoreRef.current += roundPoints;
      setScore(scoreRef.current);
    } else {
      setCombo(0);
    }

    // Sonraki tur veya oyun bitişi
    setTimeout(() => {
      if (round < 5) {
        const nextRound = round + 1;
        setRound(nextRound);
        initRound(nextRound);
      } else {
        endGame();
      }
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (moveTimerRef.current) clearInterval(moveTimerRef.current);
    };
  }, []);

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
            <Target className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span className="text-slate-800 dark:text-white">
              Tur {phase === 'gameover' ? '5/5' : `${round}/5`}
            </span>
          </div>

          <div className="puzzle-block puzzle-block-yellow flex items-center gap-1 px-3 py-0.5 rounded-xl text-amber-950 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 fill-amber-950" />
            <span>x{combo} Seri</span>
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
            <Eye className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
            Dinamik Odak Takibi
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            Hedef küre 2 saniye boyunca parlayacak. Ardından tüm küreler hızla hareket edecek. Gözünü hedeften ayırma ve durduğunda doğru küreyi seç!
          </p>

          <div className="p-4 rounded-2xl puzzle-cube-slot max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>1. Adım: Hedef küre parlar (2 sn)</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>2. Adım: Küreler hareket eder (3 sn)</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>3. Adım: Hedefi tıkla ve puanı kap!</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>ODAK TESTİNİ BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN FAZI (ARENA) */}
      {(phase === 'highlight' || phase === 'moving' || phase === 'guessing' || phase === 'round-result') && (
        <div className="flex flex-col items-center">
          
          {/* Durum Göstergesi */}
          <div className="mb-3 text-center">
            {phase === 'highlight' && (
              <span className="px-4 py-1.5 rounded-full puzzle-block puzzle-block-yellow text-amber-950 text-xs font-black animate-pulse flex items-center gap-1.5 shadow-sm">
                <Target className="w-4 h-4" />
                HEDEF PARLIYOR: GÖZÜNÜ AYIRMA! (2 sn)
              </span>
            )}
            {phase === 'moving' && (
              <span className="px-4 py-1.5 rounded-full puzzle-block puzzle-block-blue text-white text-xs font-black flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-4 h-4 animate-spin" />
                HAREKET EDİYOR... ODAKLAN!
              </span>
            )}
            {phase === 'guessing' && (
              <span className="px-4 py-1.5 rounded-full puzzle-block puzzle-block-green text-white text-xs font-black animate-bounce flex items-center gap-1.5 shadow-sm">
                <Eye className="w-4 h-4" />
                DURDU! HEDEF KÜRE HANGİSİYDİ? TIKLA!
              </span>
            )}
            {phase === 'round-result' && (
              <span className={`px-4 py-1.5 rounded-full puzzle-block text-white text-xs font-black flex items-center gap-1.5 shadow-sm ${
                selectedSphereId === targetId ? 'puzzle-block-green' : 'puzzle-block-red'
              }`}>
                {selectedSphereId === targetId ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>MÜKEMMEL DİKKAT! DOĞRU KÜRE!</span>
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4 stroke-[3]" />
                    <span>KAÇIRDIN! GERÇEK HEDEF GÖSTERİLİYOR</span>
                  </>
                )}
              </span>
            )}
          </div>

          {/* Dinamik Hareket Arenası */}
          <div className="w-full h-80 sm:h-96 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl relative overflow-hidden select-none">
            
            {/* Arka plan ızgara deseni */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8B5CF6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            {/* Küreler (TÜMÜ HAREKET VE TAHMİNDE BİREBİR AYNI GÖRÜNÜMDEDİR) */}
            {spheres.map((s) => {
              const isTarget = s.id === targetId;
              const isSelected = s.id === selectedSphereId;
              const isClickable = phase === 'guessing';

              // Sadece başlangıç 2 saniyesinde hedef parlar
              const isGlowingTarget = phase === 'highlight' && isTarget;

              let sphereColor = 'puzzle-block-blue text-white'; // Taban görünüm: Hepsi aynı mavi blok
              let sphereRing = '';
              let sphereScale = '';

              if (isGlowingTarget) {
                // Sadece ilk 2 saniyede hedef parlar
                sphereColor = 'puzzle-block-yellow text-amber-950';
                sphereRing = 'ring-4 ring-yellow-400 animate-pulse';
                sphereScale = 'scale-110 z-20 shadow-xl';
              } else if (phase === 'round-result') {
                if (isSelected && isTarget) {
                  sphereColor = 'puzzle-block-green text-white';
                  sphereRing = 'ring-4 ring-emerald-400';
                  sphereScale = 'scale-110 z-20';
                } else if (isSelected && !isTarget) {
                  sphereColor = 'puzzle-block-red text-white';
                  sphereRing = 'ring-4 ring-rose-400';
                  sphereScale = 'scale-105 z-20 animate-shake';
                } else if (isTarget) {
                  sphereColor = 'puzzle-block-yellow text-amber-950';
                  sphereRing = 'ring-4 ring-yellow-400';
                  sphereScale = 'scale-110 z-20';
                } else {
                  sphereScale = 'opacity-60';
                }
              }

              return (
                <div
                  key={s.id}
                  onClick={() => isClickable && handleSphereClick(s.id)}
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    transform: 'translate(-50%, -50%)',
                    transition: phase === 'moving' ? 'all 0.5s ease-in-out' : 'all 0.2s ease-out'
                  }}
                  className={`absolute w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center font-black cursor-pointer puzzle-block ${sphereColor} ${sphereRing} ${sphereScale} shadow-lg ${
                    isClickable ? 'hover:scale-115 active:scale-95' : ''
                  }`}
                >
                  {/* Sadece başlangıç 2 saniyesinde parlayan hedef ikonu */}
                  {isGlowingTarget && (
                    <Target className="w-7 h-7 text-amber-950 drop-shadow-md animate-spin" style={{ animationDuration: '6s' }} />
                  )}

                  {/* Sonuç rozetleri */}
                  {phase === 'round-result' && isSelected && (
                    <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-white shadow-md z-30">
                      {isTarget ? (
                        <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-white">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-rose-500 flex items-center justify-center border-2 border-white">
                          <X className="w-4 h-4 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  )}

                  {/* İfşa edilen gerçek hedef simgesi */}
                  {phase === 'round-result' && !isSelected && isTarget && (
                    <Target className="w-6 h-6 text-amber-950" />
                  )}

                  {/* Hareket ve tahmin sırasında TÜM KÜRELERDE BİREBİR AYNI NÖTR NOKTA */}
                  {!isGlowingTarget && (phase === 'moving' || phase === 'guessing' || (phase === 'highlight' && !isTarget)) && (
                    <span className="w-3.5 h-3.5 rounded-full bg-white/40 shadow-xs" />
                  )}
                </div>
              );
            })}

          </div>

          <p className="text-xs font-bold text-slate-500 dark:text-indigo-300 mt-4 text-center">
            {phase === 'guessing' 
              ? 'Tıkla ve doğru hedefi bul!' 
              : 'Gözünle hedefi takip etmeye devam et.'}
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
            5 Tur Tamamlandı! Keskin Odak!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Dinamik görsel odak takibi sonuçların başarıyla işlendi. 👁️
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğru Tur</span>
              <span className="text-lg font-black text-amber-500">{correctRoundsRef.current} / 5</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {Math.round((correctRoundsRef.current / (totalRoundsRef.current || 5)) * 100)}%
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
