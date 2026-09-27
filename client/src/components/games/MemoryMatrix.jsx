import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Heart, 
  HelpCircle, 
  Sparkles, 
  CheckCircle, 
  AlertCircle,
  Brain
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MemoryMatrix({ onFinish, onBack }) {
  // Oyun Seviyesi ve Izgara Durumları
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [consecutiveWins, setConsecutiveWins] = useState(0);
  
  // Faz: 'intro' | 'memorizing' | 'recalling' | 'round-success' | 'gameover'
  const [phase, setPhase] = useState('intro');
  
  // Izgara yapılandırması
  // Seviye 1-2: 3x3, Seviye 3+: 4x4
  const gridSize = level <= 2 ? 3 : 4;
  const totalTiles = gridSize * gridSize;
  const targetTilesCount = Math.min(3 + Math.floor((level - 1) * 0.8), 7);

  // Hedef ve Seçilen Kareler
  const [targetIndices, setTargetIndices] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [wrongIndices, setWrongIndices] = useState([]);

  // Toplam tıklama ve doğruluk istatistikleri
  const totalClicksRef = useRef(0);
  const correctClicksRef = useRef(0);

  // Tur Başlatma
  const startNewRound = (nextLevel = level) => {
    // Rastgele benzersiz hedef kareler belirle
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

    // 1.8 saniye ezberleme süresi sonra hatırlama fazı
    setTimeout(() => {
      setPhase('recalling');
    }, 1800);
  };

  // Oyuna Başla
  const handleStartGame = () => {
    setLevel(1);
    setLives(3);
    setScore(0);
    setConsecutiveWins(0);
    totalClicksRef.current = 0;
    correctClicksRef.current = 0;
    startNewRound(1);
  };

  // Kare Tıklama Mantığı
  const handleTileClick = (index) => {
    if (phase !== 'recalling') return;
    if (selectedIndices.includes(index) || wrongIndices.includes(index)) return;

    totalClicksRef.current += 1;

    // Doğru Kare
    if (targetIndices.includes(index)) {
      correctClicksRef.current += 1;
      const newSelected = [...selectedIndices, index];
      setSelectedIndices(newSelected);

      // Puan Ekle
      setScore(prev => prev + 100 * level);

      // Tüm hedefler bulundu mu?
      if (newSelected.length === targetIndices.length) {
        setPhase('round-success');
        setConsecutiveWins(prev => prev + 1);

        setTimeout(() => {
          const nextLvl = level + 1;
          setLevel(nextLvl);
          startNewRound(nextLvl);
        }, 1000);
      }
    } else {
      // Yanlış Kare
      const newWrong = [...wrongIndices, index];
      setWrongIndices(newWrong);
      const remainingLives = lives - 1;
      setLives(remainingLives);

      if (remainingLives <= 0) {
        handleGameOver();
      }
    }
  };

  // Oyun Bitişi
  const handleGameOver = () => {
    setPhase('gameover');
    const accuracy = totalClicksRef.current > 0 
      ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) 
      : 100;

    // Konfeti patlat
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    onFinish(score, accuracy, level);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      
      {/* Üst Bar: Geri Dönüş ve Durum Bilgileri */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Antrenmana Dön</span>
        </button>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Seviye */}
          <div className="text-right">
            <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Seviye</span>
            <span className="text-base font-bold text-brand-600 dark:text-brand-400">{level}</span>
          </div>

          {/* Canlar */}
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((heart) => (
              <Heart
                key={heart}
                className={`w-5 h-5 transition-transform ${
                  heart <= lives 
                    ? 'text-rose-500 fill-rose-500 scale-100' 
                    : 'text-slate-300 dark:text-slate-700 scale-90'
                }`}
              />
            ))}
          </div>

          {/* Puan */}
          <div className="text-right">
            <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Puan</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-100">{score}</span>
          </div>
        </div>
      </div>

      {/* 1. BAŞLANGIÇ EKRANI (INTRO) */}
      {phase === 'intro' && (
        <div className="text-center py-12 px-6 glass-card rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
            <Brain className="w-10 h-10 animate-pulse-subtle" />
          </div>

          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">
            Hafıza Matrisi
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto text-sm leading-relaxed mb-8">
            Izgarada kısa süreliğine parlayan <strong className="text-amber-500">sarı karelerin</strong> konumlarını aklında tut. Kareler kapandıktan sonra hepsini doğru sırayla bul!
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mb-8 text-xs text-left bg-slate-50 dark:bg-darkbg-850 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>3x3 & 4x4 Izgara</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>3 Can Hakkı</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Mekansal Hafıza</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>BPI Puan Katkısı</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-brand-600 hover:from-indigo-500 hover:to-brand-500 text-white font-bold text-lg shadow-xl shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Antrenmana Başla
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI (MEMORIZE & RECALL) */}
      {(phase === 'memorizing' || phase === 'recalling' || phase === 'round-success') && (
        <div className="flex flex-col items-center">
          
          {/* Durum Mesajı */}
          <div className="mb-6 text-center">
            {phase === 'memorizing' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold text-sm border border-amber-500/20 animate-pulse">
                <Sparkles className="w-4 h-4" />
                <span>Karelerin yerini aklında tut! ({targetTilesCount} kare)</span>
              </div>
            )}
            {phase === 'recalling' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold text-sm border border-brand-500/20">
                <span>Hafızandaki karelere tıkla: {selectedIndices.length}/{targetTilesCount}</span>
              </div>
            )}
            {phase === 'round-success' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-sm border border-emerald-500/20">
                <CheckCircle className="w-4 h-4" />
                <span>Harika! Sonraki Seviye Yükleniyor...</span>
              </div>
            )}
          </div>

          {/* Dinamik Izgara Matrisi */}
          <div 
            className={`grid gap-3 p-4 sm:p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-2xl transition-all ${
              gridSize === 3 ? 'grid-cols-3 w-72 sm:w-80 h-72 sm:h-80' : 'grid-cols-4 w-80 sm:w-96 h-80 sm:h-96'
            }`}
          >
            {Array.from({ length: totalTiles }).map((_, index) => {
              const isTarget = targetIndices.includes(index);
              const isMemorizing = phase === 'memorizing';
              const isSelected = selectedIndices.includes(index);
              const isWrong = wrongIndices.includes(index);

              let tileStyle = 'bg-slate-100 dark:bg-slate-800/90 border-slate-200 dark:border-slate-700/60 hover:border-indigo-400/40';

              if (isMemorizing && isTarget) {
                tileStyle = 'bg-gradient-to-tr from-amber-400 to-yellow-300 border-amber-300 text-amber-950 shadow-lg shadow-amber-400/50 scale-95';
              } else if (isSelected) {
                tileStyle = 'bg-gradient-to-tr from-emerald-500 to-teal-400 border-emerald-400 text-white shadow-lg shadow-emerald-500/40 scale-95';
              } else if (isWrong) {
                tileStyle = 'bg-gradient-to-tr from-rose-500 to-red-600 border-rose-400 text-white animate-shake';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleTileClick(index)}
                  disabled={phase !== 'recalling' || isSelected || isWrong}
                  className={`rounded-2xl border-2 transition-all duration-200 flex items-center justify-center font-bold text-lg cursor-pointer ${tileStyle} active:scale-90`}
                >
                  {isSelected && <CheckCircle className="w-6 h-6 animate-scale-in" />}
                  {isWrong && <span className="text-xl font-bold">✕</span>}
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* 3. OYUN BİTİŞ EKRANI (GAMEOVER) */}
      {phase === 'gameover' && (
        <div className="text-center py-10 px-6 glass-card rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
            <Trophy className="w-10 h-10 animate-bounce-subtle" />
          </div>

          <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-1">
            Egzersiz Tamamlandı!
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Mekansal çalışma belleğin başarıyla test edildi ve skorun BPI profilinize eklendi.
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-8">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">Toplam Puan</span>
              <span className="text-xl font-extrabold text-brand-600 dark:text-brand-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">Ulaşılan Seviye</span>
              <span className="text-xl font-extrabold text-amber-500">{level}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-850 border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block font-medium">Doğruluk</span>
              <span className="text-xl font-extrabold text-emerald-500">
                {totalClicksRef.current > 0 ? Math.round((correctClicksRef.current / totalClicksRef.current) * 100) : 100}%
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleStartGame}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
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
