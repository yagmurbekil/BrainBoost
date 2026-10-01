export const INITIAL_GAMES = [
  {
    id: 'memory-matrix',
    title: 'Hafıza Matrisi',
    category: 'Mekansal Hafıza',
    categoryGroup: 'Hafıza',
    difficulty: 'Orta',
    duration: '~2 dk',
    shortDesc: 'Izgarada yanan desenleri ezberle ve tıkla.',
    description: '4x4 ızgara üzerinde birkaç saniye boyunca aydınlatılan karelerin konumunu hatırla ve kaybolduktan sonra doğru kutuları işaretle. Hata yapmadan seviyeleri tırman.',
    cognitiveBenefit: 'Çalışma belleği (working memory) ve görsel-mekansal algılama kapasitesini geliştirir.',
    themeColor: 'indigo',
    bgGradient: 'from-indigo-500/20 via-indigo-500/5 to-transparent',
    borderHover: 'hover:border-indigo-500/50',
    accentColor: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    tagColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    iconName: 'Grid',
    isPlayable: true,
  },
  {
    id: 'speed-match',
    title: 'Hızlı Renk Eşleme (Stroop)',
    category: 'Bilişsel Esneklik',
    categoryGroup: 'Dikkat & Hız',
    difficulty: 'Hızlı',
    duration: '30 sn',
    shortDesc: 'Kelimenin rengi ile yazılı anlamı uyumlu mu?',
    description: 'Bilişsel psikolojinin ünlü Stroop Testi! Ekranda görünen kelimenin anlamı (ör. "KIRMIZI") ile kelimenin yazıldığı renk eşleşiyor mu? 30 saniye içinde en hızlı refleksi ver.',
    cognitiveBenefit: 'Tepki kontrolü, dürtüsel karar bastırma ve bölünmüş dikkat yeteneğini optimize eder.',
    themeColor: 'emerald',
    bgGradient: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
    borderHover: 'hover:border-emerald-500/50',
    accentColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    tagColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    iconName: 'Zap',
    isPlayable: true,
  },
  {
    id: 'math-blitz',
    title: 'Aritmetik Seri (Math Blitz)',
    category: 'Problem Çözme',
    categoryGroup: 'Problem Çözme',
    difficulty: 'Orta',
    duration: '30 sn',
    shortDesc: 'Zamana karşı ardışık 4 işlem serisi.',
    description: 'Ekrana gelen dinamik matematik eşitliklerini zihinden çözüp en doğru sonucu zaman bitmeden bul.',
    cognitiveBenefit: 'Sayısal akıcılık, zihinsel işlem hızı ve mantıksal kavrayış derinliğini pekiştirir.',
    themeColor: 'amber',
    bgGradient: 'from-amber-500/20 via-amber-500/5 to-transparent',
    borderHover: 'hover:border-amber-500/50',
    accentColor: 'bg-amber-600 hover:bg-amber-700 text-white',
    tagColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    iconName: 'Calculator',
    isPlayable: true
  },
  {
    id: 'focus-tracker',
    title: 'Dinamik Odak Takibi',
    category: 'Görsel Dikkat',
    categoryGroup: 'Görsel Dikkat',
    difficulty: 'Zor',
    duration: '~45 sn',
    shortDesc: 'Hareket eden bloklar arasından hedefi izle.',
    description: 'Göz hizanızda serbestçe süzülen birden çok nesne arasından belirlenen hedefleri gözünü ayırmadan takip et.',
    cognitiveBenefit: 'Dinamik görsel dikkat alanı ve çoklu nesne takibi (MOT) refleksini güçlendirir.',
    themeColor: 'rose',
    bgGradient: 'from-rose-500/20 via-rose-500/5 to-transparent',
    borderHover: 'hover:border-rose-500/50',
    accentColor: 'bg-rose-600 hover:bg-rose-700 text-white',
    tagColor: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    iconName: 'Eye',
    isPlayable: true
  },
  {
    id: 'simon-pattern',
    title: 'Sıralı Blok Hafızası',
    category: 'Sıralı Hafıza',
    categoryGroup: 'Hafıza',
    difficulty: 'Orta',
    duration: '~1.5 dk',
    shortDesc: 'Yanan renkli blokların sırasını ezberle ve tekrarla.',
    description: 'Renkli blokların ardışık yanma sırasını aklında tut ve hata yapmadan aynı sırayla tıkla. Her seviyede dizi bir adım daha uzar.',
    cognitiveBenefit: 'Kısa süreli görsel-işitsel sıralı bellek ve dikkat yoğunluğunu artırır.',
    themeColor: 'sky',
    bgGradient: 'from-sky-500/20 via-sky-500/5 to-transparent',
    borderHover: 'hover:border-sky-500/50',
    accentColor: 'bg-sky-600 hover:bg-sky-700 text-white',
    tagColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    iconName: 'Layers',
    isPlayable: true
  },
  {
    id: 'word-scramble',
    title: 'Kelime Çözücü',
    category: 'Sözel Mantık',
    categoryGroup: 'Problem Çözme',
    difficulty: 'Hızlı',
    duration: '30 sn',
    shortDesc: 'Karışık harflerden anlamlı zeka kelimeleri üret.',
    description: '30 saniye boyunca ekrana gelen karışık harfleri doğru sırayla dizerek beyin ve bilişsel bilim kelimelerini çöz.',
    cognitiveBenefit: 'Sözel akıcılık, harf kombinasyonu ve anlamsal çağrışım hızını keskinleştirir.',
    themeColor: 'emerald',
    bgGradient: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
    borderHover: 'hover:border-emerald-500/50',
    accentColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    tagColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    iconName: 'Type',
    isPlayable: true
  },
  {
    id: 'scale-balancer',
    title: 'Hızlı Terazi',
    category: 'Mantıksal Kıyaslama',
    categoryGroup: 'Dikkat & Hız',
    difficulty: 'Hızlı',
    duration: '30 sn',
    shortDesc: 'Kefelerdeki işlemleri zihninden tart ve ağır olanı seç.',
    description: 'İki kefedeki matematiksel işlemleri zihninden hesaplayıp sol kefe mi ağır, sağ kefe mi ağır yoksa dengede mi karar ver.',
    cognitiveBenefit: 'Kantitatif muhakeme, ikili karşılaştırma refleksi ve hızlı karar alma yeteneğini geliştirir.',
    themeColor: 'amber',
    bgGradient: 'from-amber-500/20 via-amber-500/5 to-transparent',
    borderHover: 'hover:border-amber-500/50',
    accentColor: 'bg-amber-600 hover:bg-amber-700 text-white',
    tagColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    iconName: 'Scale',
    isPlayable: true
  },
  {
    id: 'shape-match',
    title: 'Görsel Desen Eşleme',
    category: 'Görsel Algı',
    categoryGroup: 'Görsel Dikkat',
    difficulty: 'Orta',
    duration: '30 sn',
    shortDesc: 'Hedef 3x3 desenin birebir kopyasını seçeneklerden bul.',
    description: 'Yukarıdaki hedef 3x3 renk desenini incele ve altındaki 4 seçenek arasından birebir aynı olanı yanılmadan tıkla.',
    cognitiveBenefit: 'Desen tanıma, ayrıntı odaklı görsel filtreleme ve uzamsal ayrıştırmayı pekiştirir.',
    themeColor: 'purple',
    bgGradient: 'from-purple-500/20 via-purple-500/5 to-transparent',
    borderHover: 'hover:border-purple-500/50',
    accentColor: 'bg-purple-600 hover:bg-purple-700 text-white',
    tagColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    iconName: 'Shapes',
    isPlayable: true
  }
];

// Belirtilen ID'ye sahip oyunu bul
export const getGameById = (id) => {
  return INITIAL_GAMES.find(g => g.id === id) || INITIAL_GAMES[0];
};

// Swap & Skip Mekanizması: Mevcut antrenmandaki oyunları hariç tutarak yeni bir alternatif seç
export const getAlternativeGame = (currentWorkoutIds, currentGameId) => {
  // İlk önce oynanabilir olanları önceliklendir (ör. diğer oynanabilir oyun varsa),
  // yoksa havuzdaki tüm oyunlar arasından mevcut antrenmanda olmayanı seç
  const candidates = INITIAL_GAMES.filter(g => 
    g.id !== currentGameId && !currentWorkoutIds.includes(g.id)
  );

  if (candidates.length > 0) {
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
  }

  // Havuz kısıtlıysa sadece mevcut oyun dışındakilerden seç
  const fallback = INITIAL_GAMES.filter(g => g.id !== currentGameId);
  return fallback[Math.floor(Math.random() * fallback.length)] || INITIAL_GAMES[0];
};
