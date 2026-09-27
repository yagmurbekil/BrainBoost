import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Oyun Havuzu (Swap & Skip için zengin alternatifler)
const GAMES_POOL = [
  {
    id: 'memory-matrix',
    title: 'Hafıza Matrisi',
    category: 'Hafıza',
    difficulty: 'Orta',
    duration: '~2 dk',
    description: '4x4 ızgara üzerinde kısa süreliğine parlayan desenleri hafızanda tut ve doğru sırayla tıkla.',
    cognitiveBenefit: 'Mekansal kısa süreli çalışma belleğini ve görsel hatırlama kapasitesini güçlendirir.',
    color: 'indigo',
    icon: 'Grid',
    isPlayable: true
  },
  {
    id: 'speed-match',
    title: 'Hızlı Renk Eşleme (Stroop)',
    category: 'Dikkat & Hız',
    difficulty: 'Hızlı',
    duration: '30 sn',
    description: 'Kelimenin anlamı ile yazıldığı rengin uyumlu olup olmadığını 30 saniye içinde en yüksek refleksle cevapla.',
    cognitiveBenefit: 'Bilişsel esneklik, tepki süresi ve dikkat dağınıklığını filtreleme becerisini geliştirir.',
    color: 'emerald',
    icon: 'Zap',
    isPlayable: true
  },
  {
    id: 'math-blitz',
    title: 'Hızlı Aritmetik',
    category: 'Problem Çözme',
    difficulty: 'Orta',
    duration: '~1 dk',
    description: 'Zamana karşı ardışık 4 işlem sorularını çözerek zihinsel hesaplama hızını test et.',
    cognitiveBenefit: 'Zihinsel akıcılığı ve mantıksal problem çözme hızını artırır.',
    color: 'amber',
    icon: 'Calculator',
    isPlayable: false
  },
  {
    id: 'focus-tracker',
    title: 'Odak Takibi',
    category: 'Görsel Dikkat',
    difficulty: 'Zor',
    duration: '~1.5 dk',
    description: 'Ekranda rastgele hareket eden daireler arasından hedef nesneyi gözünle takip et.',
    cognitiveBenefit: 'Bölünmüş görsel dikkati ve dinamik hedef izleme yeteneğini keskinleştirir.',
    color: 'rose',
    icon: 'Eye',
    isPlayable: false
  }
];

// In-Memory Kullanıcı & Skor Veritabanı
const userProfiles = new Map();
const scoreHistory = [];

// Yardımcı: Kullanıcı profili getir veya oluştur (Guest Mode destekli)
function getOrCreateUser(guestId) {
  if (!userProfiles.has(guestId)) {
    userProfiles.set(guestId, {
      guestId,
      streak: 3, // Başlangıç motivasyonu için varsayılan 3 günlük seri
      lastPlayedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Dün oynanmış gibi
      streakFreezes: 1, // Problem 3: Haftalık 1 adet ücretsiz Streak Freeze
      freezeActive: false,
      bpiScore: 720, // Lumosity Performance Index (LPI) dengi: Brain Performance Index (300-1500 arası)
      categoryScores: {
        'Hafıza': 740,
        'Dikkat & Hız': 710,
        'Problem Çözme': 690,
        'Görsel Dikkat': 730
      },
      todayWorkout: ['memory-matrix', 'speed-match'],
      completedToday: [],
      createdAt: new Date().toISOString()
    });
  }
  return userProfiles.get(guestId);
}

// 1. Oyun Havuzunu Getir
app.get('/api/games', (req, res) => {
  res.json({
    success: true,
    count: GAMES_POOL.length,
    games: GAMES_POOL
  });
});

// 2. Kullanıcı Profilini ve Durumunu Getir
app.get('/api/user/:guestId', (req, res) => {
  const { guestId } = req.params;
  const user = getOrCreateUser(guestId);
  const userScores = scoreHistory.filter(s => s.guestId === guestId);

  res.json({
    success: true,
    user: {
      ...user,
      totalGamesPlayed: userScores.length,
      recentScores: userScores.slice(-10).reverse()
    }
  });
});

// 3. Skor Kaydet ve Bilişsel Skoru (BPI/LPI) Hesapla
app.post('/api/scores', (req, res) => {
  const { guestId, gameId, score, accuracy, level } = req.body;

  if (!guestId || !gameId || score === undefined) {
    return res.status(400).json({ success: false, error: 'guestId, gameId ve score zorunludur.' });
  }

  const user = getOrCreateUser(guestId);
  const todayStr = new Date().toISOString().split('T')[0];

  const scoreEntry = {
    id: `score_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    guestId,
    gameId,
    score: Number(score),
    accuracy: Number(accuracy) || 100,
    level: Number(level) || 1,
    timestamp: new Date().toISOString()
  };

  scoreHistory.push(scoreEntry);

  // Günlük tamamlanan oyunları güncelle
  if (!user.completedToday.includes(gameId)) {
    user.completedToday.push(gameId);
  }

  // Streak (Seri) Hesaplama
  if (user.lastPlayedDate !== todayStr) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (user.lastPlayedDate === yesterday || user.freezeActive) {
      user.streak += 1;
    } else {
      user.streak = 1; // Seri sıfırlandı ama freeze yoksa
    }
    user.lastPlayedDate = todayStr;
    user.freezeActive = false; // Kullanıldıysa sıfırla
  }

  // BPI (Brain Performance Index) Dinamik Hesaplama
  const game = GAMES_POOL.find(g => g.id === gameId);
  const category = game ? game.category : 'Hafıza';

  const bonusPoints = Math.round((Number(score) / 100) * (Number(accuracy) / 100) * 12);
  user.categoryScores[category] = Math.min(1500, Math.max(300, (user.categoryScores[category] || 700) + bonusPoints));
  
  // Ağırlıklı ortalama BPI
  const categories = Object.values(user.categoryScores);
  user.bpiScore = Math.round(categories.reduce((a, b) => a + b, 0) / categories.length);

  res.json({
    success: true,
    message: 'Skor başarıyla kaydedildi.',
    score: scoreEntry,
    updatedUser: {
      bpiScore: user.bpiScore,
      streak: user.streak,
      categoryScores: user.categoryScores,
      completedToday: user.completedToday
    }
  });
});

// 4. Streak Freeze (Seri Dondurma Kalkanı)
app.post('/api/streak/freeze', (req, res) => {
  const { guestId } = req.body;
  if (!guestId) {
    return res.status(400).json({ success: false, error: 'guestId zorunludur.' });
  }

  const user = getOrCreateUser(guestId);

  if (user.streakFreezes <= 0) {
    return res.status(400).json({
      success: false,
      error: 'Bu hafta için Streak Freeze hakkınız kalmadı. Her pazartesi 1 hak yenilenir!'
    });
  }

  if (user.freezeActive) {
    return res.status(400).json({
      success: false,
      error: 'Streak Freeze kalkanınız zaten bugün için aktif!'
    });
  }

  user.streakFreezes -= 1;
  user.freezeActive = true;

  res.json({
    success: true,
    message: 'Streak Freeze kalkanı aktifleştirildi! Bugün oynamasanız bile seriniz korunacak.',
    streakFreezes: user.streakFreezes,
    freezeActive: user.freezeActive,
    currentStreak: user.streak
  });
});

// 5. Misafir Verisini Senkronize Et (LocalStorage -> Backend)
app.post('/api/user/sync', (req, res) => {
  const { guestId, localData } = req.body;
  if (!guestId || !localData) {
    return res.status(400).json({ success: false, error: 'guestId ve localData zorunludur.' });
  }

  const user = getOrCreateUser(guestId);
  if (localData.streak !== undefined) user.streak = localData.streak;
  if (localData.streakFreezes !== undefined) user.streakFreezes = localData.streakFreezes;
  if (localData.bpiScore !== undefined) user.bpiScore = localData.bpiScore;
  if (localData.todayWorkout) user.todayWorkout = localData.todayWorkout;
  if (localData.completedToday) user.completedToday = localData.completedToday;

  res.json({
    success: true,
    message: 'Senkronizasyon başarılı.',
    user
  });
});

// Sağlık kontrolü
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`[BrainBoost Server] http://localhost:${PORT} portunda başarıyla çalışıyor.`);
});
