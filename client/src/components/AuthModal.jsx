import React, { useState, useEffect } from 'react';
import { X, Sparkles, User, Check, ShieldAlert } from 'lucide-react';

const AVATAR_OPTIONS = [
  { id: 'fox', emoji: '🦊', label: 'Kurnaz Tilki' },
  { id: 'owl', emoji: '🦉', label: 'Bilge Baykuş' },
  { id: 'lightning', emoji: '⚡', label: 'Hızlı Şimşek' },
  { id: 'robot', emoji: '🤖', label: 'Mantık Robotu' },
  { id: 'crown', emoji: '👑', label: 'Zihin Şampiyonu' },
  { id: 'rocket', emoji: '🚀', label: 'Roket Zihin' },
  { id: 'lion', emoji: '🦁', label: 'Cesur Aslan' },
  { id: 'gem', emoji: '💎', label: 'Kristal Beyin' }
];

export default function AuthModal({ isOpen, onClose, user, onSaveProfile }) {
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🦊');

  useEffect(() => {
    if (user) {
      setUsername(user.isGuest || user.username === 'Misafir Zihin' ? '' : user.username);
      setSelectedAvatar(user.avatar || '🦊');
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e?.preventDefault();
    const finalName = username.trim() || 'Misafir Zihin';
    onSaveProfile(finalName, selectedAvatar);
    onClose();
  };

  const handleContinueAsGuest = () => {
    onSaveProfile('Misafir Zihin', '🦊');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Arka plan karartması */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Kutusu */}
      <div className="relative w-full max-w-md puzzle-slot bg-white/95 dark:bg-[#12142B] border-2 border-white dark:border-[#1F2347] shadow-2xl rounded-3xl p-6 sm:p-7 z-10 animate-fade-slide">
        
        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          aria-label="Kapat"
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-purple-950/60 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Başlık Alanı */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl puzzle-block puzzle-block-purple text-white flex items-center justify-center mb-3 shadow-md">
            <span className="text-2xl">{selectedAvatar}</span>
          </div>
          <h2 className="font-['Silkscreen',sans-serif] text-xl font-bold tracking-wider text-[#1E1B4B] dark:text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
            Oyuncu Profili
          </h2>
          <p className="text-xs font-bold text-slate-500 dark:text-indigo-200 mt-1">
            Rumuzunu belirle, avatarını seç ve liderlik tablosuna adını yazdır!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Avatar Seçimi */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-purple-900 dark:text-indigo-200 mb-2.5">
              Avatarını Seç
            </label>
            <div className="grid grid-cols-4 gap-2.5">
              {AVATAR_OPTIONS.map((av) => {
                const isSelected = selectedAvatar === av.emoji;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatar(av.emoji)}
                    title={av.label}
                    className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSelected 
                        ? 'puzzle-block puzzle-block-yellow scale-105 shadow-md ring-2 ring-yellow-400' 
                        : 'puzzle-cube-slot hover:scale-102 hover:border-purple-300 dark:hover:border-purple-600'
                    }`}
                  >
                    <span className="text-2xl mb-0.5">{av.emoji}</span>
                    <span className="text-[10px] font-bold text-slate-700 dark:text-indigo-200 truncate w-full text-center">
                      {av.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rumuz / Nickname Girişi */}
          <div>
            <label 
              htmlFor="auth-nickname-input"
              className="block text-xs font-black uppercase tracking-wider text-purple-900 dark:text-indigo-200 mb-1.5"
            >
              Oyuncu Rumuzun (Nickname)
            </label>
            <div className="relative">
              <input
                id="auth-nickname-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={18}
                placeholder="Örn: PixelKnight, Nova..."
                className="w-full px-4 py-3 rounded-2xl puzzle-cube-slot font-bold text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <User className="w-4 h-4 text-slate-400 absolute right-4 top-3.5" />
            </div>
            <p className="text-[10px] font-bold text-slate-400 dark:text-indigo-300 mt-1">
              {username.length}/18 karakter
            </p>
          </div>

          {/* Butonlar */}
          <div className="space-y-2 pt-2">
            <button
              type="submit"
              className="w-full puzzle-btn puzzle-btn-green py-3 rounded-2xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>KAYDET & GİRİŞ YAP</span>
            </button>

            <button
              type="button"
              onClick={handleContinueAsGuest}
              className="w-full py-2.5 rounded-2xl text-xs font-black text-slate-500 dark:text-indigo-300 hover:text-purple-700 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-colors cursor-pointer"
            >
              Misafir Olarak Devam Et
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
