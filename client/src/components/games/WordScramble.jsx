import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  Clock, 
  Type, 
  Check, 
  Sparkles,
  Delete,
  Flame,
  SkipForward
} from 'lucide-react';
import confetti from 'canvas-confetti';

const WORD_BANK = [
  'BEYİN',
  'HAFIZA',
  'MANTIK',
  'DİKKAT',
  'ODAK',
  'SÜREÇ',
  'ZEKA',
  'BİLİŞ',
  'NÖRON',
  'REFLEKS',
  'KAVRAM',
  'BULMACA',
  'SEZGİ',
  'ÇÖZÜM',
  'AKIL',
  'BİLGİ',
  'ZİHİN'
];

// Kelimeyi karıştırıcı (aynı sıra olmamasına dikkat eder)
const scrambleWord = (word) => {
  const letters = word.split('').map((char, index) => ({ id: `${char}_${index}_${Math.random()}`, char }));
  let scrambled = [...letters];
  let attempts = 0;
  
  while (attempts < 10) {
    scrambled.sort(() => Math.random() - 0.5);
    const joined = scrambled.map(l => l.char).join('');
    if (joined !== word) break;
    attempts++;
  }

  return {
    target: word,
    availableLetters: scrambled,
    placedLetters: []
  };
};

export default function WordScramble({ onFinish, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const [targetWord, setTargetWord] = useState('');
  const [availableLetters, setAvailableLetters] = useState([]);
  const [placedLetters, setPlacedLetters] = useState([]);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

  const scoreRef = useRef(0);
  const wordsSolvedRef = useRef(0);
  const wordsTotalRef = useRef(0);
  const timerRef = useRef(null);

  const loadNextWord = useCallback(() => {
    const nextWord = WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
    const scrambled = scrambleWord(nextWord);

    setTargetWord(scrambled.target);
    setAvailableLetters(scrambled.availableLetters);
    setPlacedLetters([]);
    setFeedback(null);
  }, []);

  const endGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('gameover');

    const finalScore = scoreRef.current;
    const totalWords = wordsTotalRef.current || 1;
    const accuracy = Math.round((wordsSolvedRef.current / totalWords) * 100);
    const dynamicLevel = Math.min(10, Math.max(1, Math.floor(wordsSolvedRef.current / 2) + 1));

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
    wordsSolvedRef.current = 0;
    wordsTotalRef.current = 0;
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setPhase('playing');
    loadNextWord();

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

  // Harfe tıklama (Aşağıdan yukarıya yerleştirme)
  const handleSelectLetter = (letterObj) => {
    if (phase !== 'playing' || feedback) return;

    const nextAvailable = availableLetters.filter(l => l.id !== letterObj.id);
    const nextPlaced = [...placedLetters, letterObj];

    setAvailableLetters(nextAvailable);
    setPlacedLetters(nextPlaced);

    // Tüm harfler yerleştirildi mi kontrol et
    if (nextPlaced.length === targetWord.length) {
      wordsTotalRef.current += 1;
      const constructedWord = nextPlaced.map(l => l.char).join('');

      if (constructedWord === targetWord) {
        // Doğru kelime!
        wordsSolvedRef.current += 1;
        const newCombo = combo + 1;
        setCombo(newCombo);
        const gainedPoints = 200 + (newCombo * 30);
        scoreRef.current += gainedPoints;
        setScore(scoreRef.current);
        setFeedback('correct');

        setTimeout(() => {
          loadNextWord();
        }, 500);
      } else {
        // Yanlış sıra
        setCombo(0);
        setFeedback('wrong');

        setTimeout(() => {
          // Yanlışsa harfleri geri çöz
          setAvailableLetters(scrambleWord(targetWord).availableLetters);
          setPlacedLetters([]);
          setFeedback(null);
        }, 600);
      }
    }
  };

  // Yerleştirilen harfe tıklama (Geri alma)
  const handleRemoveLetter = (letterObj) => {
    if (phase !== 'playing' || feedback) return;

    setPlacedLetters(prev => prev.filter(l => l.id !== letterObj.id));
    setAvailableLetters(prev => [...prev, letterObj]);
  };

  // Tüm harfleri sıfırla
  const handleClear = () => {
    if (phase !== 'playing' || feedback) return;
    setAvailableLetters([...availableLetters, ...placedLetters]);
    setPlacedLetters([]);
  };

  // Kelimeyi atla (Pas)
  const handleSkip = () => {
    if (phase !== 'playing' || feedback) return;
    wordsTotalRef.current += 1;
    setCombo(0);
    loadNextWord();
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
          <div className="w-16 h-16 mx-auto rounded-2xl puzzle-block puzzle-block-green text-white flex items-center justify-center mb-4 shadow-md">
            <Type className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h2 className="font-['Silkscreen',sans-serif] text-2xl sm:text-3xl font-bold tracking-wider text-[#1E1B4B] dark:text-white mb-2">
            Kelime Çözücü
          </h2>
          <p className="text-sm font-bold text-slate-600 dark:text-indigo-200 max-w-sm mx-auto mb-6 leading-relaxed">
            30 saniye içinde karışık verilen harfleri doğru sırayla dizerek gizli beyin ve bilim kelimelerini çöz!
          </p>

          <div className="p-4 rounded-2xl puzzle-cube-slot max-w-xs mx-auto mb-6 text-xs font-bold space-y-2 text-left">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>30 saniye toplam süre</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Doğru kelime başına +200 puan</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>Harflere tıklayarak yerleştir ve geri al</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="puzzle-btn puzzle-btn-green px-10 py-3.5 rounded-2xl text-base font-black flex items-center gap-2 mx-auto cursor-pointer"
          >
            <Sparkles className="w-5 h-5 fill-current" />
            <span>KELİME YARIŞINI BAŞLAT</span>
          </button>
        </div>
      )}

      {/* 2. OYUN ALANI */}
      {phase === 'playing' && (
        <div className="flex flex-col items-center">
          
          {/* Kelime Yuvası (Yerleştirilen Harfler) */}
          <div className="puzzle-slot bg-white/95 dark:bg-[#12142B] border-4 border-white dark:border-[#1F2347] shadow-xl rounded-3xl p-6 sm:p-8 max-w-lg w-full mb-6 text-center">
            
            <div className="text-[11px] font-black uppercase tracking-wider text-purple-600 dark:text-indigo-300 mb-4">
              Harfleri Doğru Sırayla Diz ({targetWord.length} Harf)
            </div>

            {/* Yerleştirilen Harf Kutuları */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 min-h-[64px] mb-6 flex-wrap">
              {Array.from({ length: targetWord.length }).map((_, idx) => {
                const placed = placedLetters[idx];

                return (
                  <div
                    key={idx}
                    onClick={() => placed && handleRemoveLetter(placed)}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-['Silkscreen',sans-serif] text-xl font-bold transition-all ${
                      placed
                        ? feedback === 'correct'
                          ? 'puzzle-block puzzle-block-green text-white scale-105'
                          : feedback === 'wrong'
                          ? 'puzzle-block puzzle-block-red text-white animate-shake'
                          : 'puzzle-block puzzle-block-yellow text-amber-950 cursor-pointer hover:scale-105 active:scale-95'
                        : 'puzzle-cube-slot border-2 border-dashed border-purple-300 dark:border-purple-700 text-transparent'
                    }`}
                  >
                    {placed ? placed.char : ''}
                  </div>
                );
              })}
            </div>

            {/* Karışık Seçenek Harfleri */}
            <div className="pt-4 border-t-2 border-purple-100 dark:border-purple-900/60">
              <span className="text-[10px] font-bold text-slate-400 dark:text-indigo-300 block mb-3 uppercase tracking-wider">
                Kullanılabilir Harfler (Tıkla ve Ekle)
              </span>

              <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap min-h-[56px]">
                {availableLetters.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectLetter(item)}
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl puzzle-block puzzle-block-blue text-white font-['Silkscreen',sans-serif] text-lg font-bold flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 shadow-md"
                  >
                    {item.char}
                  </button>
                ))}
              </div>
            </div>

            {/* Kontrol Butonları (Temizle & Pas) */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={handleClear}
                disabled={placedLetters.length === 0}
                className="puzzle-btn puzzle-btn-swap text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Delete className="w-3.5 h-3.5" />
                <span>Temizle</span>
              </button>
              <button
                onClick={handleSkip}
                className="puzzle-btn puzzle-btn-swap text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer text-slate-500 hover:text-slate-800"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Kelimeyi Pas Geç</span>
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
            Süre Doldu! Kelime Avı Bitti!
          </h3>
          <p className="text-xs font-bold text-slate-600 dark:text-indigo-200 mb-6">
            Sözel zeka ve hızlı harf kombinasyonu skorun işlendi. 🔤
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Puan</span>
              <span className="text-lg font-black text-pink-600 dark:text-pink-400">{score}</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Çözülen</span>
              <span className="text-lg font-black text-amber-500">{wordsSolvedRef.current} Kelime</span>
            </div>
            <div className="p-3 rounded-2xl puzzle-cube-slot">
              <span className="text-[10px] font-black text-slate-500 dark:text-indigo-300 block uppercase">Başarı</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                {wordsTotalRef.current > 0 ? Math.round((wordsSolvedRef.current / wordsTotalRef.current) * 100) : 100}%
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
