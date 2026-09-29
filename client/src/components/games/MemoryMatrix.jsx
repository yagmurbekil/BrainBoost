import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Heart, 
  Check, 
  Grid,
  Star,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MemoryMatrix({ onFinish, onBack }) {
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState('intro'); // 'intro' | 'memorizing' | 'recalling' | 'round-success' | 'gameover'
  
  const gridSize = level <= 2 ? 3 : 4;
  const totalTiles = gridSize * gridSize;
  const targetTilesCount = Math.min(3 + Math.floor((level - 1) * 0.8), 7);

  const [targetIndices, setTargetIndices] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [wrongIndices, setWrongIndices] = useState([]);

  const totalClicksRef = useRef(0);
  const correctClicksRef = useRef(0);
  const scoreRef = useRef(0);

  const startNewRound = (nextLevel = level) => {
    const indices = [];
    const size = nextLevel <= 2 ? 9 : 16;
    const count = Math.min(3 + Math.floor((nextLevel - 1) * 0.8), 7);

    while (indices.length < count) {
      const rand = Math.floor(Math.random() * size);
      if (!indices.includes(rand)) {
        indices.push(rand);
      }
    }

    setTargetIndices(indices);
    setSelectedIndices([]);
    setWrongIndices([]);
    setPhase('memorizing');

    setTimeout(() => {
      setPhase('recalling');
    }, 1800);
  };

  const handleStartGame = () => {
    setLevel(1);
    setLives(3);
    scoreRef.current = 0;
    setScore(0);
    totalClicksRef.current = 0;
    correctClicksRef.current = 0;
    startNewRound(1);
  };

  const handleTileClick = (index) => {
    if (phase !== 'recalling') return;
    if (selectedIndices.includes(index) || wrongIndices.includes(index)) return;

    totalClicksRef.current += 1;

    if (targetIndices.includes(index)) {
      correctClicksRef.current += 1;
      const newSelected = [...selectedIndices, index];
      setSelectedIndices(newSelected);
      const earned = 100 * level;
      scoreRef.current += earned;
      setScore(scoreRef.current);

      if (newSelected.length === targetIndices.length) {
        setPhase('round-success');
        setTimeout(() => {
          const nextLvl = level + 1;
          setLevel(nextLvl);
          startNewRound(nextLvl);
        }, 800);
      }
    } else {
      const newWrong = [...wrongIndices, index];
      setWrongIndices(newWrong);
      const remainingLives = lives - 1;
      setLives(remainingLives);

      if (remainingLives <= 0) {
        handleGameOver();
      }
    }
  };

  const handleGameOver = () => {
    setPhase('gameover');
    const finalScore = scoreRef.current;
    const accuracy = totalClicksRef.current > 0 
      ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) 
      : 100;

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Fallback
    }

    onFinish(finalScore, accuracy, level);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Üst Bar */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-white/60 dark:border-purple-900/60">
        <button
          onClick={onBack}
          className="btn-swap-3d text-xs py-2 px-3 rounded-xl flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Maceraya Dön</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-[10px] font-black text-purple-400 block uppercase">SEVİYE</span>
            <span className="text-base font-black text-purple-900 dark:text-white">Lvl {level}</span>
          </div>

          {/* Canlar */}
          <div className="flex items-center gap-1 bg-white/70 dark:bg-purple-950/50 px-2.5 py-1.5 rounded-2xl border-2 border-white shadow-xs">
            {[1, 2, 3].map((heart) => (
              <Heart
                key={heart}
                className={`w-5 h-5 transition-transform ${
                  heart <= lives 
                    ? 'text-pink-500 fill-pink-500 animate-pulse' 
                    : 'text-purple-200 dark:text-purple-900'
                }`}
              />
            ))}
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
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-blue-400 to-indigo-500 text-white flex items-center justify-center mb-4 shadow-md border-2 border-white">
            <Grid className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-purple-950 dark:text-white mb-2">
            Hafıza Matrisi
          </h2>
          <p className="text-sm font-bold text-purple-800/80 dark:text-purple-300 max-w-sm mx-auto mb-6 leading-relaxed">
            Izgarada parlayan <strong className="text-amber-500">sarı kutuların</strong> yerini aklında tut! Işıklar söndüğünde doğru kutulara tıkla ve yıldızları topla!
          </p>

          <button
            onClick={handleStartGame}
            className="btn-play-primary px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-yellow-200" />
            <span>HEMEN BAŞLA</span>
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI */}
      {(phase === 'memorizing' || phase === 'recalling' || phase === 'round-success') && (
        <div className="flex flex-col items-center">
          
          <div className="mb-5 text-center">
            {phase === 'memorizing' && (
              <span className="px-4 py-1.5 rounded-full bg-amber-400 text-purple-950 font-black text-xs border-2 border-white shadow-md animate-bounce inline-block">
                Kutuları aklında tut! ({targetTilesCount} kutu)
              </span>
            )}
            {phase === 'recalling' && (
              <span className="px-4 py-1.5 rounded-full bg-white text-purple-800 font-black text-xs border-2 border-purple-200 shadow-md inline-block">
                Hafızandaki kutuları işaretle: {selectedIndices.length}/{targetTilesCount}
              </span>
            )}
            {phase === 'round-success' && (
              <span className="px-4 py-1.5 rounded-full bg-emerald-500 text-white font-black text-xs border-2 border-white shadow-md inline-block animate-pulse">
                🌟 Harika! Sonraki Seviye...
              </span>
            )}
          </div>

          {/* Mozaik Izgara */}
          <div 
            className={`grid gap-3 p-5 rounded-3xl juicy-card transition-all ${
              gridSize === 3 ? 'grid-cols-3 w-72 sm:w-80 h-72 sm:h-80' : 'grid-cols-4 w-80 sm:w-96 h-80 sm:h-96'
            }`}
          >
            {Array.from({ length: totalTiles }).map((_, index) => {
              const isTarget = targetIndices.includes(index);
              const isMemorizing = phase === 'memorizing';
              const isSelected = selectedIndices.includes(index);
              const isWrong = wrongIndices.includes(index);

              let tileStyle = 'bg-purple-50 dark:bg-purple-950/60 border-2 border-purple-200/80 dark:border-purple-800/80 hover:border-pink-300 shadow-inner';

              if (isMemorizing && isTarget) {
                tileStyle = 'bg-gradient-to-tr from-amber-400 to-yellow-300 border-2 border-white text-amber-950 shadow-md scale-98';
              } else if (isSelected) {
                tileStyle = 'bg-gradient-to-tr from-emerald-400 to-teal-400 border-2 border-white text-white shadow-md scale-98';
              } else if (isWrong) {
                tileStyle = 'bg-gradient-to-tr from-pink-500 to-rose-600 border-2 border-white text-white animate-shake';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleTileClick(index)}
                  disabled={phase !== 'recalling' || isSelected || isWrong}
                  className={`rounded-2xl transition-all duration-150 flex items-center justify-center font-black text-lg cursor-pointer ${tileStyle} active:scale-90`}
                >
                  {isSelected && <Check className="w-7 h-7 stroke-[3] text-white" />}
                  {isWrong && <span className="text-xl font-black text-white">✕</span>}
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* 3. GAMEOVER / ÖZET */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 juicy-card">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-400 text-white flex items-center justify-center mb-3 shadow-md border-2 border-white">
            <Trophy className="w-8 h-8 fill-white" />
          </div>

          <h3 className="text-2xl font-black text-purple-950 dark:text-white mb-1">
            Harika Egzersiz!
          </h3>
          <p className="text-xs font-bold text-purple-700/70 dark:text-purple-300 mb-6">
            Puanların başarıyla kumbarana eklendi! 🌟
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600">{score}</span>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Seviye</span>
              <span className="text-lg font-black text-amber-500">Lvl {level}</span>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-purple-950/60 border-2 border-purple-100 shadow-xs">
              <span className="text-[10px] font-black text-purple-400 block uppercase">Doğruluk</span>
              <span className="text-lg font-black text-emerald-500">
                {totalClicksRef.current > 0 ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleStartGame}
              className="btn-play-primary text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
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
