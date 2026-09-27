# 🧠 BrainBoost - Zihinsel Egzersiz & Beyin Jimnastiği Platformu

Lumosity ve benzeri popüler beyin jimnastiği uygulamalarının kullanıcı geri bildirimlerinde (App Store / Play Store şikayetleri) tespit edilen **4 kronik problemi** çözen, modern ve tam donanımlı web uygulaması.

---

## 🚀 Çözülen 4 Kronik Problem ve Mimari Çözümler

| # | Kronik Lumosity Problemi | BrainBoost Yenilikçi Çözümü |
|---|--------------------------|-----------------------------|
| **1** | **Zorunlu Hesap/Email Bariyeri** | **Guest Mode (Misafir Modu):** Kullanıcı doğrudan antrenmana başlar. Veriler `LocalStorage` ve hafif Node.js backend ile otomatik senkronize edilir. |
| **2** | **İstenmeyen Oyunları Oynamaya Zorlanma** | **Swap & Skip:** Günün antrenmanındaki herhangi bir oyun tek tıkla alternatif havuzdaki farklı bir egzersizle anında değiştirilebilir. |
| **3** | **Streak (Seri) Kaybı Stresi** | **Streak Freeze (Dondurma Kalkanı):** Duolingo benzeri, haftada 1 adet ücretsiz acil durum kalkanı sunar. Yoğun günlerde seriyi korur. |
| **4** | **Göz Yoran Arayüz / Gece Kullanımı** | **Göz Dostu Dark Mode:** Nöro-ergonomik koyu lacivert/arduvaz tonlarında kusursuz aydınlık/karanlık mod geçişi. |

---

## 🛠️ Teknoloji Yığını (Tech Stack)

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React (ikonlar), Canvas-Confetti (kutlama efektleri)
- **Backend:** Node.js, Express, Cors
- **Veri Saklama:** Backend in-memory REST API + Frontend LocalStorage Fallback

---

## 📂 Dosya Mimarisi

```
brain-boost-app/
├── server/
│   ├── package.json
│   └── index.js             # Express API: /api/games, /api/scores, /api/streak/freeze
└── client/
    ├── package.json
    ├── vite.config.js       # React & API Proxy ayarları
    ├── tailwind.config.js   # Class-based Dark Mode ve renk paleti
    ├── postcss.config.js
    ├── index.html           # Anti-FOUC scripti ve tipografi
    └── src/
        ├── App.jsx          # Ana layout, tema yönetimi, tablar ve oyun modalı
        ├── main.jsx         # React DOM kök girişi
        ├── index.css        # Tailwind direktifleri & cam (glassmorphism) stilleri
        ├── data/
        │   └── initialGames.js # Bilişsel oyun tanımları ve Swap algoritması
        ├── components/
        │   ├── Navbar.jsx   # Streak, Freeze sayacı, Dark Mode toggle, Misafir durumu
        │   ├── Dashboard.jsx# Günlük antrenman, Swap butonu, BPI skor karnesi
        │   ├── StreakModal.jsx # Streak Freeze aktifleştirme modalı
        │   └── games/
        │       ├── MemoryMatrix.jsx # 1. Oyun: Izgara tabanlı mekansal hafıza oyunu
        │       └── SpeedMatch.jsx   # 2. Oyun: Stroop renk-refleks oyunu (30 sn)
        └── utils/
            └── storage.js   # LocalStorage yardımcıları (Guest verilerini yönetir)
```

---

## ⚡ Hızlı Başlangıç & Çalıştırma Talimatları

### 1. Backend'i Başlatma
```bash
cd server
npm install
npm run dev
# Sunucu http://localhost:5000 adresinde çalışacaktır.
```

### 2. Frontend'i Başlatma (Yeni bir terminalde)
```bash
cd client
npm install
npm run dev
# Uygulama http://localhost:5173 adresinde açılacaktır.
```
