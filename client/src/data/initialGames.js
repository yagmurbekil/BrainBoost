export const INITIAL_GAMES = [
  {
    id: 'memory-matrix',
    title: 'Hafıza Matrisi',
    category: 'Mekansal Hafıza',
    categoryGroup: 'Hafıza',
    difficulty: 'Orta',
    duration: '2 dk',
    shortDesc: 'Yanan karelerin konumunu aklında tut ve tıkla.',
    description: 'Kısa süreliğine yanan karelerin yerini ezberleyin ve kaybolduktan sonra doğru kutuları işaretleyin. Hata yapmadan seviyeleri tamamlayın.',
    benefitSummary: 'Görsel hafıza ve mekansal dikkat',
    iconName: 'Grid',
    isPlayable: true,
  },
  {
    id: 'speed-match',
    title: 'Hızlı Renk Eşleme',
    category: 'Bilişsel Hız',
    categoryGroup: 'Dikkat & Hız',
    difficulty: 'Hızlı',
    duration: '30 sn',
    shortDesc: 'Yazının anlamı ile yazı rengi aynı mı?',
    description: 'Ekranda beliren kelimenin anlamı ile rengi eşleşiyor mu? 30 saniye boyunca en yüksek refleksle doğru kararı verin.',
    benefitSummary: 'Tepki süresi ve odaklanma kontrolü',
    iconName: 'Zap',
    isPlayable: true,
  },
  {
    id: 'math-blitz',
    title: 'Aritmetik Akış',
    category: 'Problem Çözme',
    categoryGroup: 'Problem Çözme',
    difficulty: 'Orta',
    duration: '60 sn',
    shortDesc: 'Temel zihinsel hesaplama ve aritmetik serisi.',
    description: 'Ekrana gelen eşitlikleri zihinden hesaplayıp doğru sonucu zaman bitmeden seçin.',
    benefitSummary: 'Zihinsel işlem hızı',
    iconName: 'Calculator',
    isPlayable: false,
  },
  {
    id: 'focus-tracker',
    title: 'Odak Takibi',
    category: 'Görsel Dikkat',
    categoryGroup: 'Görsel Dikkat',
    difficulty: 'Zor',
    duration: '90 sn',
    shortDesc: 'Rastgele hareket eden nesneler arasından hedefi izle.',
    description: 'Ekranda serbestçe hareket eden nesneler arasından işaretlenen hedefleri gözünüzle takip edin.',
    benefitSummary: 'Dinamik hedef takibi',
    iconName: 'Eye',
    isPlayable: false,
  }
];

export const getGameById = (id) => {
  return INITIAL_GAMES.find(g => g.id === id) || INITIAL_GAMES[0];
};

export const getAlternativeGame = (currentWorkoutIds, currentGameId) => {
  const candidates = INITIAL_GAMES.filter(g => 
    g.id !== currentGameId && !currentWorkoutIds.includes(g.id)
  );

  if (candidates.length > 0) {
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
  }

  const fallback = INITIAL_GAMES.filter(g => g.id !== currentGameId);
  return fallback[Math.floor(Math.random() * fallback.length)] || INITIAL_GAMES[0];
};
