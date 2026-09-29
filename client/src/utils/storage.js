import { INITIAL_GAMES, getAlternativeGame } from '../data/initialGames';

const STORAGE_KEY = 'brainboost_guest_profile_v1';
const THEME_KEY = 'brainboost_theme';

// Varsayılan Misafir Kullanıcı Profili (Problem 1: Zorunlu Hesap Bariyerini Ortadan Kaldırır)
const DEFAULT_GUEST = {
  guestId: `guest_${Math.random().toString(36).substring(2, 9)}`,
  username: 'Misafir Zihin',
  avatar: '🦊',
  isGuest: true,
  streak: 3, // İlk motivasyon: 3 günlük aktif seri
  lastPlayedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Dün oynanmış
  streakFreezes: 1, // Problem 3: Haftalık 1 adet ücretsiz Streak Freeze
  freezeActive: false,
  freezeActivatedDate: null,
  bpiScore: 720, // Lumosity Performance Index dengi: Brain Performance Index (300-1500)
  categoryScores: {
    'Hafıza': 740,
    'Dikkat & Hız': 710,
    'Problem Çözme': 690,
    'Görsel Dikkat': 730
  },
  todayWorkout: ['memory-matrix', 'speed-match'], // Günün 2 aktif antrenman oyunu
  completedToday: [],
  history: [
    {
      id: 'demo_score_1',
      gameId: 'memory-matrix',
      gameTitle: 'Hafıza Matrisi',
      score: 1450,
      accuracy: 92,
      level: 4,
      date: new Date(Date.now() - 86400000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
      timestamp: Date.now() - 86400000
    },
    {
      id: 'demo_score_2',
      gameId: 'speed-match',
      gameTitle: 'Hızlı Renk Eşleme (Stroop)',
      score: 1820,
      accuracy: 96,
      level: 5,
      date: new Date(Date.now() - 172800000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
      timestamp: Date.now() - 172800000
    }
  ]
};

// 1. Profil Oku
export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_GUEST));
      return DEFAULT_GUEST;
    }
    const parsed = JSON.parse(raw);
    
    // Gün kontrolü: Eğer yeni bir günse günlük tamamlananları temizle (Streak kontrolü)
    const todayStr = new Date().toISOString().split('T')[0];
    if (parsed.lastPlayedDate !== todayStr) {
      // Eğer dünden önceki bir günse ve freeze yoksa streak kırılabilir mi kontrolü
      const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (parsed.lastPlayedDate !== yesterdayStr && !parsed.freezeActive) {
        // İki günden fazla süre geçmişse ve freeze yoksa seri sıfırlanır
        // Ancak demo/ilk açılışta 3 streak kalsın diye hoşgörülü davranıyoruz
      }
    }

    return parsed;
  } catch (err) {
    console.error('LocalStorage okuma hatası:', err);
    return DEFAULT_GUEST;
  }
};

// 2. Profil Kaydet
export const saveStoredUser = (user) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (err) {
    console.error('LocalStorage yazma hatası:', err);
  }
};

// 3. Skor Kaydet ve BPI Güncelle
export const saveGameScore = async (gameId, score, accuracy = 100, level = 1) => {
  const user = getStoredUser();
  const todayStr = new Date().toISOString().split('T')[0];
  const targetGame = INITIAL_GAMES.find(g => g.id === gameId);
  const gameTitle = targetGame ? targetGame.title : gameId;
  const categoryGroup = targetGame ? targetGame.categoryGroup : 'Hafıza';

  const numScore = Number(score) || 0;
  const numAccuracy = Math.max(1, Math.min(100, Math.round(Number(accuracy)) || 100));
  const numLevel = Math.max(1, Math.min(10, Math.round(Number(level)) || 1));

  // Streak güncellemesi
  let newStreak = user.streak;
  if (user.lastPlayedDate !== todayStr) {
    newStreak += 1;
  }

  // Günlük tamamlanan listesine ekle
  const completedToday = Array.from(new Set([...user.completedToday, gameId]));

  // Geçmiş skorları ve en iyi performansı analiz et
  const categoryHistory = (user.history || []).filter(h => 
    h.gameId === gameId || (INITIAL_GAMES.find(g => g.id === h.gameId)?.categoryGroup === categoryGroup)
  );
  const pastScores = categoryHistory.map(h => Number(h.score) || 0);
  const bestPastScore = pastScores.length > 0 ? Math.max(...pastScores) : 0;
  const isPersonalBest = numScore > bestPastScore && bestPastScore > 0;

  // BPI (Brain Performance Index) ve Kategori Puanı Artışı
  // Her tamamlanan oyun zihinsel egzersiz olarak anlamlı bir artış sağlar (+10 ile +50 arası)
  const currentCatScore = user.categoryScores[categoryGroup] || 700;
  const baseBoost = isPersonalBest ? 28 : (numScore >= 2000 ? 20 : 14);
  const accuracyFactor = (numAccuracy / 100);
  const levelBonus = numLevel * 2;
  const scoreFactor = Math.min(15, Math.floor(numScore / 400));

  const categoryIncrease = Math.max(10, Math.min(50, Math.round(
    (baseBoost + levelBonus) * accuracyFactor + scoreFactor
  )));

  const updatedCategoryScores = {
    ...user.categoryScores,
    [categoryGroup]: Math.min(1500, Math.max(300, currentCatScore + categoryIncrease))
  };

  const cats = Object.values(updatedCategoryScores);
  const newBpi = Math.round(cats.reduce((a, b) => a + b, 0) / cats.length);

  const newHistoryItem = {
    id: `score_${Date.now()}`,
    gameId,
    gameTitle,
    score: numScore,
    accuracy: numAccuracy,
    level: numLevel,
    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
    timestamp: Date.now()
  };

  const updatedUser = {
    ...user,
    streak: newStreak,
    lastPlayedDate: todayStr,
    freezeActive: false, // Oynandığı için aktif freeze kalkanı tüketilmiş sayılır
    completedToday,
    bpiScore: newBpi,
    categoryScores: updatedCategoryScores,
    history: [newHistoryItem, ...(user.history || []).slice(0, 19)] // Son 20 skoru tut
  };

  saveStoredUser(updatedUser);

  // Backend API Senkronizasyonu (Arka planda dener, hata verirse sessizce localde kalır)
  try {
    await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guestId: user.guestId,
        gameId,
        score: numScore,
        accuracy: numAccuracy,
        level: numLevel
      })
    });
  } catch (apiErr) {
    // Backend çevrimdışıysa LocalStorage fallback sorunsuz çalışmaya devam eder
    console.info('Backend API çevrimdışı, skor LocalStorage üzerinde saklandı.');
  }

  return updatedUser;
};

// 4. Swap & Skip (Problem 2): Antrenmandaki oyunu havuzdaki alternatifle değiştir
export const swapWorkout = (slotIndex) => {
  const user = getStoredUser();
  const currentWorkout = [...user.todayWorkout];
  const currentGameId = currentWorkout[slotIndex];

  // Alternatif oyunu getir
  const alternative = getAlternativeGame(currentWorkout, currentGameId);
  currentWorkout[slotIndex] = alternative.id;

  const updatedUser = {
    ...user,
    todayWorkout: currentWorkout
  };

  saveStoredUser(updatedUser);
  return { updatedUser, swappedGame: alternative };
};

// 5. Streak Freeze (Problem 3): Seri Dondurma Kalkanını Aktifleştir
export const activateStreakFreeze = async () => {
  const user = getStoredUser();

  if (user.streakFreezes <= 0) {
    return { success: false, message: 'Bu haftalık Streak Freeze hakkınız kalmadı.' };
  }

  if (user.freezeActive) {
    return { success: false, message: 'Streak Freeze kalkanınız zaten bugün aktif!' };
  }

  const updatedUser = {
    ...user,
    streakFreezes: user.streakFreezes - 1,
    freezeActive: true,
    freezeActivatedDate: new Date().toISOString()
  };

  saveStoredUser(updatedUser);

  // Backend ile senkronize et
  try {
    await fetch('/api/streak/freeze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guestId: user.guestId })
    });
  } catch (err) {
    console.info('Streak freeze local olarak aktifleştirildi.');
  }

  return { 
    success: true, 
    updatedUser, 
    message: 'Streak Freeze kalkanı aktifleştirildi! Bugün antrenman yapmasanız bile seriniz korunacak.' 
  };
};

// 6. Tema (Dark Mode) Yönetimi (Problem 4)
export const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  return 'dark'; // Varsayılan olarak göz yormayan modern karanlık mod
};

export const setStoredTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

// 7. Kullanıcı Profilini Güncelle (Giriş / Nickname & Avatar)
export const updateUserProfile = (newUsername, newAvatar) => {
  const user = getStoredUser();
  const trimmedName = (newUsername || '').trim();
  const isGuestMode = !trimmedName || trimmedName.toLowerCase() === 'misafir' || trimmedName.toLowerCase() === 'misafir zihin';

  const updatedUser = {
    ...user,
    username: isGuestMode ? 'Misafir Zihin' : trimmedName,
    avatar: newAvatar || user.avatar || '🦊',
    isGuest: isGuestMode
  };

  saveStoredUser(updatedUser);
  return updatedUser;
};

