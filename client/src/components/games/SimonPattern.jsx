import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Layers, 
  Check, 
  X, 
  Sparkles,
  Heart,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const BLOCKS = [
  { id: 0, name: 'Mavi', color: 'puzzle-block-blue', activeColor: 'bg-sky-300 ring-8 ring-sky-300 scale-105', soundFreq: 261 },
  { id: 1, name: 'Yeşil', color: 'puzzle-block-green', activeColor: 'bg-emerald-300 ring-8 ring-emerald-300 scale-105', soundFreq: 329 },
  { id: 2, name: 'Sarı', color: 'puzzle-block-yellow', activeColor: 'bg-yellow-200 ring-8 ring-yellow-200 scale-105', soundFreq: 392 },
  { id: 3, name: 'Kırmızı', color: 'puzzle-block-red', activeColor: 'bg-rose-300 ring-8 ring-rose-300 scale-105', soundFreq: 523 }
];

export default function SimonPattern({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'showing' | 'player-turn' | 'gameover'
  const [level, setLevel] = useState(1);
  const [sequence, setSequence] = useState([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activeBlock, setActiveBlock] = useState(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const scoreRef = useRef(0);
  const levelRef = useRef(1);
  const totalRoundsRef = useRef(0);
  const correctRoundsRef = useRef(0);
  const timeoutIdsRef = useRef([]);

  const clearTimeouts = () => {
    timeoutIdsRef.current.forEach(clearTimeout);
    timeoutIdsRef.current = [];
  };

  useEffect(() => {
    return () => clearTimeouts();
  }, []);

  // Yeni seviye dizisini oluştur ve göster
  const playSequence = useCallback((currentSeq) => {
    setPhase('showing');
    setPlayerIndex(0);
    setStatusMessage('Diziyi Dikkatle İzle...');

    clearTimeouts();

    // Dizi elemanlarını sırayla aydınlat
    currentSeq.forEach((blockId, index) => {
      const showTimer = setTimeout(() => {
        setActiveBlock(blockId);
      }, (index + 1) * 750);

      const hideTimer = setTimeout(() => {
        setActiveBlock(null);
      }, (index + 1) * 750 + 450);

      timeoutIdsRef.current.push(showTimer, hideTimer);
    });

    // Gösterim bitince oyuncu sırası
    const finishTimer = setTimeout(() => {
      setPhase('player-turn');
      setStatusMessage('Şimdi Sıra Sende! Aynı sırayla tıkla.');
    }, (currentSeq.length + 1) * 750);

    timeoutIdsRef.current.push(finishTimer);
  }, []);

  const startLevel = useCallback((lvl, prevSeq = []) => {
    // Seviye 1: 3 blok, sonraki seviyeler +1 blok
    let newSeq;
    if (prevSeq.length === 0) {
      newSeq = [
        Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 4)
      ];
    } else {
      newSeq = [...prevSeq, Math.floor(Math.random() * 4)];
    }

    setSequence(newSeq);
    setLevel(lvl);
    levelRef.current = lvl;

    const timer = setTimeout(() => {
      playSequence(newSeq);
    }, 600);
    timeoutIdsRef.current.push(timer);
  }, [playSequence]);

  const handleStartGame = () => {
    clearTimeouts();
    scoreRef.current = 0;
    levelRef.current = 1;
    totalRoundsRef.current = 0;
    correctRoundsRef.current = 0;
    setScore(0);
    setLives(3);
    setLevel(1);
    startLevel(1, []);
  };

  const endGame = useCallback(() => {
    clearTimeouts();
    setPhase('gameover');
    const finalScore = scoreRef.current;
    const accuracy = totalRoundsRef.current > 0
      ? Math.round((correctRoundsRef.current / totalRoundsRef.current) * 100)
      : 100;
    const finalLevel = levelRef.current;

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Fallback
    }

    onFinish(finalScore, accuracy, finalLevel);
  }, [onFinish]);

  const handleBlockClick = (blockId) => {
    if (phase !== 'player-turn') return;

    // Tıklanan bloğu parlat
    setActiveBlock(blockId);
    setTimeout(() => setActiveBlock(null), 250);

    const expectedBlockId = sequence[playerIndex];

    if (blockId === expectedBlockId) {
      // Doğru adım
      const nextIndex = playerIndex + 1;

      if (nextIndex === sequence.length) {
        // Dizi başarıyla tamamlandı!
        totalRoundsRef.current += 1;
        correctRoundsRef.current += 1;
        const levelBonus = sequence.length * 150;
        scoreRef.current += levelBonus;
        setScore(scoreRef.current);
        setStatusMessage('Tebrikler! Seviye Geçildi! 🌟');
        setPhase('showing');

        const nextLvl = level + 1;
        const timer = setTimeout(() => {
          startLevel(nextLvl, sequence);
        }, 1000);
        timeoutIdsRef.current.push(timer);
      } else {
        setPlayerIndex(nextIndex);
      }
    } else {
      // Yanlış adım!
      totalRoundsRef.current += 1;
      const nextLives = lives - 1;
      setLives(nextLives);
      setStatusMessage('Hatalı Sıra! ❌');

      if (nextLives <= 0) {
        const timer = setTimeout(() => {
          endGame();
        }, 900);
        timeoutIdsRef.current.push(timer);
      } else {
        // Can kaldı, diziyi tekrar göster
        setPhase('showing');
        const timer = setTimeout(() => {
          playSequence(sequence);
        }, 1200);
        timeoutIdsRef.current.push(timer);
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in select-none">
      
      {/* Üst Kontrol Çubuğu */}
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
            <Layers className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span className="text-slate-800 dark:text-white">
              Seviye {level}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 rounded-xl border border-rose-200 dark:border-rose-800">
            {[1, 2, 3].map((heart) => (
              <Heart
                key={heart}
                className={`w-3.5 h-3.5 ${
                  heart <= lives
                    ? 'fill-rose-500 text-rose-500'
                    : 'fill-slate-300 text-slate-300 dark:fill-slate-700 dark:text-slate-700'
                }`}
              />
            ))}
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
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-purple text-white flex items-center justify-center mb-4 shadow-md">
            <Layers className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-2">
            Sıralı Blok Hafızası
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            Sistemin yaktığı renkli blokları aklında tut! Sıra sana geldiğinde aynı sırayla tıkla ve seviyeleri aş.
          </p>

          <div className="p-4 rounded-2xl puzzle-cube-slot max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>1. Seviye 3 blok ile başlar (+1 blok her seviye)</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Doğru sıra: Seviye × 150 Puan</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span>Toplam 3 hata hakkın var</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Sparkles className="w-5 h-5 fill-current" />
            <span>HAFIZA TESTİNİ BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI (2x2 PRİZMATİK BLOKLAR) */}
      {(phase === 'showing' || phase === 'player-turn') && (
        <div className="flex flex-col items-center">
          
          {/* Durum Mesajı */}
          <div className="mb-4 text-center">
            <span className={`px-4 py-1.5 rounded-full text-xs font-black shadow-sm flex items-center gap-2 ${
              phase === 'showing'
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 animate-pulse'
                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 border border-emerald-300'
            }`}>
              <Sparkles className="w-4 h-4" />
              <span>{statusMessage}</span>
            </span>
          </div>

          {/* 2x2 Renk Konsolu */}
          <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-4 border-white dark:border-[#1F2347] shadow-2xl rounded-3xl p-6 sm:p-8 max-w-sm w-full">
            <div className="grid grid-cols-2 gap-4 aspect-square">
              {BLOCKS.map((block) => {
                const isActive = activeBlock === block.id;
                const isClickable = phase === 'player-turn';

                return (
                  <button
                    key={block.id}
                    disabled={!isClickable}
                    onClick={() => handleBlockClick(block.id)}
                    className={`rounded-3xl puzzle-block ${block.color} flex flex-col items-center justify-center transition-all duration-150 relative select-none ${
                      isActive ? block.activeColor : ''
                    } ${
                      isClickable
                        ? 'cursor-pointer hover:scale-103 active:scale-95'
                        : 'cursor-default opacity-90'
                    }`}
                  >
                    <span className="font-['Silkscreen',sans-serif] text-white text-base sm:text-lg font-bold drop-shadow-md">
                      {block.name}
                    </span>
                    {isActive && (
                      <span className="absolute inset-0 bg-white/30 rounded-2xl animate-ping pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* İlerleme Çubuğu */}
            <div className="mt-6 flex items-center justify-center gap-1.5">
              {sequence.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2.5 rounded-full transition-all ${
                    idx < playerIndex
                      ? 'w-6 bg-emerald-500'
                      : idx === playerIndex && phase === 'player-turn'
                      ? 'w-6 bg-amber-400 animate-pulse'
                      : 'w-2.5 bg-slate-200 dark:bg-purple-950'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. OYUN SONU (GAMEOVER) */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-lg rounded-3xl">
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-yellow text-amber-950 flex items-center justify-center mb-3 shadow-md">
            <Trophy className="w-8 h-8 fill-amber-950" />
          </div>

          <h3 className="font-['Silkscreen',sans-serif] text-2xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-1">
            Hafıza Testi Tamamlandı!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Sıralı blok dizisi hafıza performansın kaydedildi. 🧠
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Seviye</span>
              <span className="text-lg font-black text-amber-500">{level}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Dizi Boyu</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {sequence.length} Blok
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
