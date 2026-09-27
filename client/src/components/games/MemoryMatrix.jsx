import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Heart, 
  Check, 
  Grid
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
      setScore(prev => prev + 100 * level);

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
    const accuracy = totalClicksRef.current > 0 
      ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) 
      : 100;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    onFinish(score, accuracy, level);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Üst Bar */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200/80 dark:border-[#222630]">
        <button
          onClick={onBack}
          className="interactive-button flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Antrenmana Dön</span>
        </button>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <span className="text-[10px] font-medium text-slate-400 block uppercase">Seviye</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">{level}</span>
          </div>

          {/* Canlar */}
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((heart) => (
              <Heart
                key={heart}
                className={`w-4 h-4 transition-transform ${
                  heart <= lives 
                    ? 'text-rose-500 fill-rose-500' 
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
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
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 dark:bg-[#1a1e26] border border-slate-200/80 dark:border-[#272c38] text-slate-800 dark:text-slate-200 flex items-center justify-center mb-4">
            <Grid className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Hafıza Matrisi
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto mb-6 leading-relaxed">
            Izgarada kısa süreliğine sarı renkle yanan karelerin yerini aklınızda tutun. Işıklar söndükten sonra o karelere tıklayın.
          </p>

          <button
            onClick={handleStartGame}
            className="interactive-button px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-sm font-semibold"
          >
            Başla
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI */}
      {(phase === 'memorizing' || phase === 'recalling' || phase === 'round-success') && (
        <div className="flex flex-col items-center">
          
          <div className="mb-5 text-center">
            {phase === 'memorizing' && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Karelerin yerini ezberleyin ({targetTilesCount} kare)
              </span>
            )}
            {phase === 'recalling' && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-[#1c202a] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#292f3d]">
                Kareleri işaretleyin: {selectedIndices.length}/{targetTilesCount}
              </span>
            )}
            {phase === 'round-success' && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Doğru! Sonraki seviye...
              </span>
            )}
          </div>

          {/* Izgara */}
          <div 
            className={`grid gap-2.5 p-4 rounded-2xl card-surface transition-all ${
              gridSize === 3 ? 'grid-cols-3 w-64 sm:w-72 h-64 sm:h-72' : 'grid-cols-4 w-72 sm:w-80 h-72 sm:h-80'
            }`}
          >
            {Array.from({ length: totalTiles }).map((_, index) => {
              const isTarget = targetIndices.includes(index);
              const isMemorizing = phase === 'memorizing';
              const isSelected = selectedIndices.includes(index);
              const isWrong = wrongIndices.includes(index);

              let tileStyle = 'bg-slate-100 dark:bg-[#181c24] border-slate-200/80 dark:border-[#262c37] hover:border-slate-400 dark:hover:border-slate-600';

              if (isMemorizing && isTarget) {
                tileStyle = 'bg-amber-400 border-amber-500 shadow-sm';
              } else if (isSelected) {
                tileStyle = 'bg-emerald-500 border-emerald-600 text-white';
              } else if (isWrong) {
                tileStyle = 'bg-rose-500 border-rose-600 text-white animate-shake';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleTileClick(index)}
                  disabled={phase !== 'recalling' || isSelected || isWrong}
                  className={`rounded-xl border transition-colors flex items-center justify-center font-bold ${tileStyle} active:scale-95`}
                >
                  {isSelected && <Check className="w-5 h-5 stroke-[2.5]" />}
                  {isWrong && <span className="text-sm">✕</span>}
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* 3. OYUN BİTİŞ EKRANI */}
      {phase === 'gameover' && (
        <div className="text-center py-8 px-6 card-surface">
          <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-3">
            <Trophy className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Egzersiz Tamamlandı
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
            Puanınız profilinize işlendi.
          </p>

          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto mb-6">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Puan</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">{score}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Seviye</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">{level}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181c24] border border-slate-100 dark:border-[#222733]">
              <span className="text-[10px] text-slate-400 block">Doğruluk</span>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {totalClicksRef.current > 0 ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) : 100}%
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
