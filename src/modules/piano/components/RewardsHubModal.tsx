import React, { useMemo, useState } from 'react';
import { Award, Check, Heart, Lock, Palette, Shirt, Sparkles, Star, X } from 'lucide-react';
import { pianoSynth } from '../audio/pianoSynth';
import { ALL_LESSONS } from '../data/curriculum';
import {
  ACCESSORIES_CATALOG,
  ACCESSORY_MAP,
  CATS_CATALOG,
  CAT_MAP,
  ECONOMY,
  KEY_EFFECTS_CATALOG,
  THEMES
} from '../data/rewardsCatalog';
import {
  computeBadges,
  ensureRewards,
  equipRewardItem,
  getTotalStars,
  toggleAccessory,
  unlockRewardItem
} from '../data/storage';
import { applyThemeToDocument } from '../data/themes';
import {
  AccessoryId,
  AccessorySlot,
  CatId,
  CatMood,
  KeyEffectId,
  ThemeId,
  UserProfile
} from '../types/music';
import { CatMascot } from './CatMascot';
import { KeySparkles } from './KeySparkles';

export interface RewardsHubModalProps {
  profile: UserProfile;
  onUpdateProfile: (next: UserProfile) => void;
  onClose: () => void;
  initialTab?: 'cats' | 'wardrobe' | 'magic' | 'badges';
}

type HubTab = 'cats' | 'wardrobe' | 'magic' | 'badges';

const SLOT_ORDER: { slot: AccessorySlot; title: string; emoji: string }[] = [
  { slot: 'head', title: 'Cabeza', emoji: '🎀' },
  { slot: 'face', title: 'Carita', emoji: '🌟' },
  { slot: 'neck', title: 'Cuello', emoji: '🔔' },
  { slot: 'back', title: 'Espalda', emoji: '🧚' }
];

export const RewardsHubModal: React.FC<RewardsHubModalProps> = ({
  profile,
  onUpdateProfile,
  onClose,
  initialTab = 'cats'
}) => {
  const [activeTab, setActiveTab] = useState<HubTab>(initialTab);
  const [petMood, setPetMood] = useState<CatMood>('idle');
  const [petCount, setPetCount] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sparkleTriggers, setSparkleTriggers] = useState<Record<string, number>>({});

  const rewards = useMemo(() => ensureRewards(profile), [profile]);
  const badges = useMemo(() => computeBadges(profile), [profile]);
  const totalStars = useMemo(() => getTotalStars(profile), [profile]);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const enableSounds = profile.settings.enableFeedbackSounds;
  const studentName = profile.settings.studentName || 'Oli';
  const equippedCat = CAT_MAP[rewards.equippedCatId] ?? CAT_MAP.lulu;

  const nivel1Lessons = useMemo(
    () => ALL_LESSONS.filter((l) => l.courseId === 'nivel-1'),
    []
  );
  const nivel1DoneCount = nivel1Lessons.filter(
    (l) => (profile.progress[l.id]?.stars ?? 0) > 0
  ).length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handlePetCat = () => {
    pianoSynth.unlock();
    const nextCount = petCount + 1;
    setPetCount(nextCount);
    const kind = nextCount % 2 === 0 ? 'purr' : 'meow';
    pianoSynth.playCatPurrOrMeow(kind, enableSounds);
    setPetMood(nextCount % 3 === 0 ? 'celebrating' : 'happy');
    showToast(
      kind === 'purr'
        ? `${equippedCat.name} ronronea súper feliz por tu caricia 💜`
        : `¡Miau! ${equippedCat.name} te quiere mucho, ${studentName} 🐾`
    );
    window.setTimeout(() => setPetMood('idle'), 1400);
  };

  const handleBuyOrEquipCat = (catId: CatId) => {
    pianoSynth.unlock();
    const def = CAT_MAP[catId];
    const isUnlocked = rewards.unlockedCats.includes(catId);

    if (isUnlocked) {
      const next = equipRewardItem(profile, 'cat', catId);
      onUpdateProfile(next);
      pianoSynth.playCatPurrOrMeow('meow', enableSounds);
      setPetMood('happy');
      showToast(`¡${def.name} ahora te acompaña a tocar! 🐾`);
      window.setTimeout(() => setPetMood('idle'), 1200);
      return;
    }

    const res = unlockRewardItem(profile, 'cat', catId);
    if (!res.ok) return;
    onUpdateProfile(res.nextProfile);
    pianoSynth.playUnlockSparkle(enableSounds);
    window.setTimeout(() => pianoSynth.playCatPurrOrMeow('meow', enableSounds), 360);
    setPetMood('celebrating');
    const badgeNote =
      res.newlyUnlockedBadges.length > 0
        ? ` · ¡+15🐟 Medalla ${res.newlyUnlockedBadges[0].title}!`
        : '';
    showToast(`🎉 ¡Adoptaste a ${def.name}!${badgeNote}`);
    window.setTimeout(() => setPetMood('idle'), 1800);
  };

  const handleBuyOrToggleAccessory = (accId: AccessoryId) => {
    pianoSynth.unlock();
    const def = ACCESSORY_MAP[accId];
    const isUnlocked = rewards.unlockedAccessories.includes(accId);

    if (isUnlocked) {
      const wasEquipped = rewards.equippedAccessories.includes(accId);
      const next = toggleAccessory(profile, accId);
      onUpdateProfile(next);
      if (!wasEquipped) {
        pianoSynth.playCoinChime(enableSounds);
        setPetMood('happy');
        showToast(`✨ ¡Qué lindo le queda ${def.name} a ${equippedCat.name}!`);
        window.setTimeout(() => setPetMood('idle'), 1100);
      }
      return;
    }

    const res = unlockRewardItem(profile, 'accessory', accId);
    if (!res.ok) return;
    onUpdateProfile(res.nextProfile);
    pianoSynth.playUnlockSparkle(enableSounds);
    setPetMood('celebrating');
    showToast(`🎁 ¡Estrenaste ${def.name} en ${equippedCat.name}!`);
    window.setTimeout(() => setPetMood('idle'), 1600);
  };

  const handleBuyOrEquipEffect = (effectId: KeyEffectId) => {
    pianoSynth.unlock();
    const isUnlocked = rewards.unlockedEffects.includes(effectId);

    setSparkleTriggers((prev) => ({ ...prev, [effectId]: (prev[effectId] ?? 0) + 1 }));

    if (isUnlocked) {
      const next = equipRewardItem(profile, 'effect', effectId);
      onUpdateProfile(next);
      pianoSynth.playSuccessSparkle(5, enableSounds);
      showToast('✨ ¡Efecto de teclas activado!');
      return;
    }

    const res = unlockRewardItem(profile, 'effect', effectId);
    if (!res.ok) return;
    onUpdateProfile(res.nextProfile);
    pianoSynth.playUnlockSparkle(enableSounds);
    showToast('✨ ¡Nuevo efecto mágico desbloqueado y equipado!');
  };

  const handlePreviewEffect = (effectId: KeyEffectId) => {
    pianoSynth.unlock();
    setSparkleTriggers((prev) => ({ ...prev, [effectId]: (prev[effectId] ?? 0) + 1 }));
    pianoSynth.playSuccessSparkle(5, enableSounds);
  };

  const handleBuyOrEquipTheme = (themeId: ThemeId) => {
    pianoSynth.unlock();
    const theme = THEMES.find((t) => t.id === themeId);
    if (!theme) return;
    const isUnlocked = rewards.unlockedThemes.includes(themeId);

    if (isUnlocked) {
      const next = equipRewardItem(profile, 'theme', themeId);
      applyThemeToDocument(themeId);
      onUpdateProfile(next);
      pianoSynth.playCoinChime(enableSounds);
      showToast(`🎨 ¡Tema "${theme.name}" activado!`);
      return;
    }

    const res = unlockRewardItem(profile, 'theme', themeId);
    if (!res.ok) return;
    applyThemeToDocument(themeId);
    onUpdateProfile(res.nextProfile);
    pianoSynth.playUnlockSparkle(enableSounds);
    showToast(`🎨 ¡Desbloqueaste el tema "${theme.name}"!`);
  };

  const dailyPct = rewards.dailyGoal.claimed
    ? 100
    : Math.min(
        95,
        Math.max(
          Math.round((rewards.dailyGoal.lessonsCompleted / ECONOMY.DAILY_GOAL_LESSONS_TARGET) * 100),
          Math.round((rewards.dailyGoal.notesHit / ECONOMY.DAILY_GOAL_NOTES_TARGET) * 100)
        )
      );

  const tabs: { id: HubTab; label: string; icon: React.ReactNode; count: string }[] = [
    {
      id: 'cats',
      label: 'Refugio',
      icon: <Heart className="w-4 h-4" />,
      count: `${rewards.unlockedCats.length}/${CATS_CATALOG.length}`
    },
    {
      id: 'wardrobe',
      label: 'Vestidor',
      icon: <Shirt className="w-4 h-4" />,
      count: `${rewards.unlockedAccessories.length}/${ACCESSORIES_CATALOG.length}`
    },
    {
      id: 'magic',
      label: 'Magia Piano',
      icon: <Palette className="w-4 h-4" />,
      count: `${rewards.unlockedEffects.length + rewards.unlockedThemes.length}/${
        KEY_EFFECTS_CATALOG.length + THEMES.length
      }`
    },
    {
      id: 'badges',
      label: 'Medallas',
      icon: <Award className="w-4 h-4" />,
      count: `${unlockedBadgesCount}/${badges.length}`
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
      style={{ backgroundColor: 'rgba(26, 12, 46, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`El Refugio de Gatitos de ${studentName}`}
    >
      <div
        className="surface-card w-full max-w-4xl rounded-3xl border-2 shadow-2xl overflow-hidden max-h-[93vh] flex flex-col animate-pop-bounce"
        style={{
          borderColor: 'var(--surface-border)',
          color: 'var(--text-primary)'
        }}
      >
        {/* Header Banner */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              🐾
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-2xl font-bold leading-tight truncate">
                El Refugio de Gatitos de {studentName}
              </h2>
              <p className="text-xs sm:text-sm text-purple-100 font-semibold">
                Adoptá gatitos, vestilos y desbloqueá magia para tu piano
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Pescaditos Balance Pill */}
            <div className="px-3.5 py-1.5 rounded-2xl bg-white/20 border border-white/35 font-display font-bold text-base sm:text-lg flex items-center gap-1.5 shadow-sm">
              <span>🐟</span>
              <span>{rewards.coins}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-black/20 hover:bg-black/30 text-white transition-colors"
              aria-label="Cerrar Refugio"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Companion Stage + Soft Daily Goal Strip */}
        <div
          className="px-4 sm:px-6 py-3 border-b flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--surface-muted)',
            borderColor: 'var(--surface-border)'
          }}
        >
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div
              className="w-20 h-20 rounded-2xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <CatMascot
                catId={rewards.equippedCatId}
                accessories={rewards.equippedAccessories}
                mood={petMood}
                size="md"
                interactive
                onPet={handlePetCat}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="font-display font-bold text-base sm:text-lg"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {equippedCat.name}
                </span>
                <span
                  className="text-[11px] font-extrabold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }}
                >
                  Tocame para acariciar 💜
                </span>
              </div>
              <p className="text-xs font-semibold mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {toastMessage ?? equippedCat.bio}
              </p>

              {rewards.equippedAccessories.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {rewards.equippedAccessories.map((accId) => {
                    const acc = ACCESSORY_MAP[accId];
                    if (!acc) return null;
                    return (
                      <button
                        key={accId}
                        type="button"
                        onClick={() => handleBuyOrToggleAccessory(accId)}
                        className="text-[11px] font-bold px-2 py-0.5 rounded-full border hover:opacity-80 transition-opacity"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-secondary)'
                        }}
                        title="Tocá para sacar"
                      >
                        {acc.emoji} {acc.name} ×
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Soft Daily Goal Box */}
          <div
            className="w-full sm:w-64 rounded-2xl p-3 border shrink-0"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span style={{ color: 'var(--text-primary)' }}>
                {rewards.dailyGoal.claimed ? '✅ Misión de hoy lista' : '🌟 Misión del Día'}
              </span>
              <span className="font-display" style={{ color: 'var(--accent-gold)' }}>
                +{ECONOMY.DAILY_GOAL_BONUS} 🐟
              </span>
            </div>
            <div
              className="w-full h-2.5 rounded-full overflow-hidden mt-1.5"
              style={{ backgroundColor: 'var(--surface-muted)' }}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 transition-all duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
            <div
              className="text-[11px] font-semibold mt-1 flex items-center justify-between"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>
                {rewards.dailyGoal.claimed
                  ? '¡Genial, ya ganaste tu cofre!'
                  : `1 canción o ${rewards.dailyGoal.notesHit}/${ECONOMY.DAILY_GOAL_NOTES_TARGET} notas`}
              </span>
              <span>🔥 {rewards.dailyGoal.totalCompletedDays}d</span>
            </div>
          </div>
        </div>

        {/* 4 Navigation Tabs */}
        <div
          className="px-4 sm:px-6 pt-3 pb-2 border-b grid grid-cols-2 sm:grid-cols-4 gap-2"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--surface-border)'
          }}
        >
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`btn-tactile px-3 py-2.5 rounded-2xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 border ${
                  active ? 'text-white shadow-md' : ''
                }`}
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent-solid)',
                        borderColor: 'var(--piano-frame-dark)'
                      }
                    : {
                        backgroundColor: 'var(--surface-muted)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-secondary)'
                      }
                }
              >
                {t.icon}
                <span>{t.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'opacity-75'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* TAB 1: CATS SHELTER */}
          {activeTab === 'cats' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CATS_CATALOG.map((cat) => {
                const unlocked = rewards.unlockedCats.includes(cat.id);
                const equipped = rewards.equippedCatId === cat.id;
                const canAfford = !cat.milestoneOnly && rewards.coins >= cat.price;

                return (
                  <div
                    key={cat.id}
                    className="rounded-3xl p-4 border-2 flex flex-col justify-between gap-3 transition-transform"
                    style={{
                      backgroundColor: equipped ? 'var(--accent-primary-soft)' : 'var(--surface)',
                      borderColor: equipped ? 'var(--accent-primary)' : 'var(--surface-border)'
                    }}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`relative rounded-2xl p-2 ${
                          !unlocked ? 'opacity-80' : ''
                        }`}
                      >
                        <CatMascot
                          catId={cat.id}
                          mood={equipped ? 'happy' : 'idle'}
                          accessories={equipped ? rewards.equippedAccessories : []}
                          size="md"
                        />
                        {!unlocked && (
                          <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center shadow">
                            {cat.milestoneOnly ? '👑' : <Lock className="w-3.5 h-3.5" />}
                          </span>
                        )}
                      </div>

                      <h3
                        className="font-display font-bold text-lg mt-1"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {cat.name}
                      </h3>
                      <div
                        className="text-xs font-extrabold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {cat.tagline}
                      </div>
                      <p
                        className="text-xs font-semibold mt-1 leading-snug"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {cat.bio}
                      </p>
                    </div>

                    {equipped ? (
                      <div
                        className="w-full py-2.5 rounded-2xl font-display font-bold text-sm text-center flex items-center justify-center gap-1.5 text-white"
                        style={{ backgroundColor: 'var(--accent-solid)' }}
                      >
                        <Check className="w-4 h-4" />
                        <span>Acompañando 💜</span>
                      </div>
                    ) : unlocked ? (
                      <button
                        type="button"
                        onClick={() => handleBuyOrEquipCat(cat.id)}
                        className="btn-tactile w-full py-2.5 rounded-2xl font-display font-bold text-sm border"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--pill-border)',
                          color: 'var(--text-primary)'
                        }}
                      >
                        Elegir compañera
                      </button>
                    ) : cat.milestoneOnly ? (
                      <div
                        className="w-full p-2.5 rounded-2xl border text-center space-y-1.5"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)'
                        }}
                      >
                        <div
                          className="text-[11px] font-extrabold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          👑 {cat.milestoneLabel}
                        </div>
                        <div
                          className="text-[11px] font-bold flex items-center justify-center gap-2"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span>
                            Nivel 1: {nivel1DoneCount}/{nivel1Lessons.length}
                          </span>
                          <span>·</span>
                          <span>
                            ⭐ {totalStars.earned}/{ECONOMY.PRINCESS_STARS_MILESTONE}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyOrEquipCat(cat.id)}
                        className={`btn-tactile w-full py-2.5 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-1.5 border ${
                          canAfford
                            ? 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white border-purple-800 shadow-md'
                            : 'opacity-65 cursor-not-allowed'
                        }`}
                        style={
                          canAfford
                            ? undefined
                            : {
                                backgroundColor: 'var(--surface-muted)',
                                borderColor: 'var(--surface-border)',
                                color: 'var(--text-muted)'
                              }
                        }
                      >
                        <span>
                          {canAfford
                            ? `🐟 Adoptar · ${cat.price}`
                            : `Faltan ${cat.price - rewards.coins} 🐟`}
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: WARDROBE */}
          {activeTab === 'wardrobe' && (
            <div className="space-y-5">
              <div
                className="rounded-2xl px-4 py-2.5 border text-xs sm:text-sm font-bold flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  Podés combinar 1 accesorio de cada zona (cabeza, carita, cuello y espalda) en{' '}
                  {equippedCat.name}.
                </span>
              </div>

              {SLOT_ORDER.map(({ slot, title, emoji }) => {
                const items = ACCESSORIES_CATALOG.filter((a) => a.slot === slot);
                return (
                  <div key={slot} className="space-y-2.5">
                    <h3
                      className="font-display font-bold text-sm sm:text-base flex items-center gap-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <span>{emoji}</span>
                      <span>{title}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {items.map((acc) => {
                        const unlocked = rewards.unlockedAccessories.includes(acc.id);
                        const equipped = rewards.equippedAccessories.includes(acc.id);
                        const canAfford = rewards.coins >= acc.price;

                        return (
                          <div
                            key={acc.id}
                            className="rounded-2xl p-3.5 border-2 flex flex-col justify-between gap-2.5"
                            style={{
                              backgroundColor: equipped
                                ? 'var(--accent-primary-soft)'
                                : 'var(--surface)',
                              borderColor: equipped
                                ? 'var(--accent-primary)'
                                : 'var(--surface-border)'
                            }}
                          >
                            <div className="text-center">
                              <div className="text-3xl mb-1">{acc.emoji}</div>
                              <div
                                className="font-display font-bold text-sm"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {acc.name}
                              </div>
                              <p
                                className="text-[11px] font-semibold mt-0.5 leading-snug"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {acc.description}
                              </p>
                            </div>

                            {equipped ? (
                              <button
                                type="button"
                                onClick={() => handleBuyOrToggleAccessory(acc.id)}
                                className="btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs text-white"
                                style={{
                                  backgroundColor: 'var(--accent-solid)',
                                  borderColor: 'var(--piano-frame-dark)'
                                }}
                              >
                                ✨ Puesto (Quitar)
                              </button>
                            ) : unlocked ? (
                              <button
                                type="button"
                                onClick={() => handleBuyOrToggleAccessory(acc.id)}
                                className="btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border"
                                style={{
                                  backgroundColor: 'var(--surface-muted)',
                                  borderColor: 'var(--pill-border)',
                                  color: 'var(--text-primary)'
                                }}
                              >
                                Ponérselo
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={!canAfford}
                                onClick={() => handleBuyOrToggleAccessory(acc.id)}
                                className={`btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border ${
                                  canAfford
                                    ? 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white border-purple-800'
                                    : 'opacity-65 cursor-not-allowed'
                                }`}
                                style={
                                  canAfford
                                    ? undefined
                                    : {
                                        backgroundColor: 'var(--surface-muted)',
                                        borderColor: 'var(--surface-border)',
                                        color: 'var(--text-muted)'
                                      }
                                }
                              >
                                {canAfford
                                  ? `🐟 ${acc.price}`
                                  : `Faltan ${acc.price - rewards.coins} 🐟`}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: PIANO MAGIC (KEY EFFECTS + THEMES) */}
          {activeTab === 'magic' && (
            <div className="space-y-6">
              {/* Key Effects */}
              <div className="space-y-3">
                <h3
                  className="font-display font-bold text-base sm:text-lg flex items-center gap-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>✨</span>
                  <span>Efectos mágicos al acertar notas</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {KEY_EFFECTS_CATALOG.map((eff) => {
                    const unlocked = rewards.unlockedEffects.includes(eff.id);
                    const equipped = rewards.equippedEffectId === eff.id;
                    const canAfford = rewards.coins >= eff.price;

                    return (
                      <div
                        key={eff.id}
                        className="rounded-2xl p-4 border-2 flex flex-col justify-between gap-3"
                        style={{
                          backgroundColor: equipped
                            ? 'var(--accent-primary-soft)'
                            : 'var(--surface)',
                          borderColor: equipped
                            ? 'var(--accent-primary)'
                            : 'var(--surface-border)'
                        }}
                      >
                        <div>
                          {/* Interactive Preview Key */}
                          <div className="relative h-14 flex items-end justify-center mb-2">
                            <KeySparkles
                              effectId={eff.id}
                              triggerKey={sparkleTriggers[eff.id] ?? 0}
                            />
                            <button
                              type="button"
                              onClick={() => handlePreviewEffect(eff.id)}
                              className="btn-tactile px-4 py-1.5 rounded-xl text-xs font-extrabold border flex items-center gap-1.5"
                              style={{
                                backgroundColor: 'var(--surface-muted)',
                                borderColor: 'var(--pill-border)',
                                color: 'var(--text-primary)'
                              }}
                            >
                              <span>{eff.emoji}</span>
                              <span>Probar efecto</span>
                            </button>
                          </div>

                          <div
                            className="font-display font-bold text-base text-center"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {eff.name}
                          </div>
                          <p
                            className="text-xs font-semibold text-center mt-0.5"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {eff.description}
                          </p>
                        </div>

                        {equipped ? (
                          <div
                            className="w-full py-2 rounded-xl font-display font-bold text-xs text-center text-white"
                            style={{ backgroundColor: 'var(--accent-solid)' }}
                          >
                            ✓ Equipado
                          </div>
                        ) : unlocked ? (
                          <button
                            type="button"
                            onClick={() => handleBuyOrEquipEffect(eff.id)}
                            className="btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border"
                            style={{
                              backgroundColor: 'var(--surface-muted)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--text-primary)'
                            }}
                          >
                            Activar efecto
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => handleBuyOrEquipEffect(eff.id)}
                            className={`btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border ${
                              canAfford
                                ? 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white border-purple-800'
                                : 'opacity-65 cursor-not-allowed'
                            }`}
                            style={
                              canAfford
                                ? undefined
                                : {
                                    backgroundColor: 'var(--surface-muted)',
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-muted)'
                                  }
                            }
                          >
                            {canAfford
                              ? `🐟 Desbloquear · ${eff.price}`
                              : `Faltan ${eff.price - rewards.coins} 🐟`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Unlockable Themes */}
              <div className="space-y-3">
                <h3
                  className="font-display font-bold text-base sm:text-lg flex items-center gap-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>🎨</span>
                  <span>Temas de color para toda la app</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {THEMES.map((theme) => {
                    const unlocked = rewards.unlockedThemes.includes(theme.id);
                    const equipped = rewards.equippedThemeId === theme.id;
                    const canAfford = rewards.coins >= theme.price;

                    return (
                      <div
                        key={theme.id}
                        className="rounded-2xl p-4 border-2 flex flex-col justify-between gap-3"
                        style={{
                          backgroundColor: equipped
                            ? 'var(--accent-primary-soft)'
                            : 'var(--surface)',
                          borderColor: equipped
                            ? 'var(--accent-primary)'
                            : 'var(--surface-border)'
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1.5">
                              {theme.previewColors.map((hex, i) => (
                                <span
                                  key={i}
                                  className="w-6 h-6 rounded-full border-2 border-white/80 shadow-sm"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                            {theme.isDark && (
                              <span
                                className="text-[10px] font-black px-2 py-0.5 rounded-full border"
                                style={{
                                  backgroundColor: 'var(--surface-muted)',
                                  borderColor: 'var(--surface-border)',
                                  color: 'var(--text-secondary)'
                                }}
                              >
                                🌙 Nocturno
                              </span>
                            )}
                          </div>

                          <div
                            className="font-display font-bold text-base"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {theme.emoji} {theme.name}
                          </div>
                          <p
                            className="text-xs font-semibold mt-0.5"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {theme.description}
                          </p>
                        </div>

                        {equipped ? (
                          <div
                            className="w-full py-2 rounded-xl font-display font-bold text-xs text-center text-white"
                            style={{ backgroundColor: 'var(--accent-solid)' }}
                          >
                            ✓ Tema activo
                          </div>
                        ) : unlocked ? (
                          <button
                            type="button"
                            onClick={() => handleBuyOrEquipTheme(theme.id)}
                            className="btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border"
                            style={{
                              backgroundColor: 'var(--surface-muted)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--text-primary)'
                            }}
                          >
                            Usar este tema
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => handleBuyOrEquipTheme(theme.id)}
                            className={`btn-tactile w-full py-2 rounded-xl font-display font-bold text-xs border ${
                              canAfford
                                ? 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white border-purple-800'
                                : 'opacity-65 cursor-not-allowed'
                            }`}
                            style={
                              canAfford
                                ? undefined
                                : {
                                    backgroundColor: 'var(--surface-muted)',
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-muted)'
                                  }
                            }
                          >
                            {canAfford
                              ? `🐟 Desbloquear · ${theme.price}`
                              : `Faltan ${theme.price - rewards.coins} 🐟`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BADGES ALBUM */}
          {activeTab === 'badges' && (
            <div className="space-y-4">
              {/* Summary Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="surface-muted rounded-2xl p-3 border text-center">
                  <div
                    className="text-[11px] font-extrabold uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Estrellas
                  </div>
                  <div
                    className="font-display text-xl font-bold mt-0.5 flex items-center justify-center gap-1"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {totalStars.earned}/{totalStars.max}
                  </div>
                </div>
                <div className="surface-muted rounded-2xl p-3 border text-center">
                  <div
                    className="text-[11px] font-extrabold uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Medallas
                  </div>
                  <div
                    className="font-display text-xl font-bold mt-0.5"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    🏅 {unlockedBadgesCount}/{badges.length}
                  </div>
                </div>
                <div className="surface-muted rounded-2xl p-3 border text-center">
                  <div
                    className="text-[11px] font-extrabold uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Racha diaria
                  </div>
                  <div
                    className="font-display text-xl font-bold mt-0.5"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    🔥 {profile.streakDays}d
                  </div>
                </div>
                <div className="surface-muted rounded-2xl p-3 border text-center">
                  <div
                    className="text-[11px] font-extrabold uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Minutos
                  </div>
                  <div
                    className="font-display text-xl font-bold mt-0.5"
                    style={{ color: 'var(--accent-mint)' }}
                  >
                    ⏱️ {Math.max(0, Math.round(profile.totalPracticeSeconds / 60))}m
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`rounded-2xl p-3.5 border-2 text-center flex flex-col justify-between gap-1.5 transition-all ${
                      b.unlocked ? '' : 'opacity-70'
                    }`}
                    style={{
                      backgroundColor: b.unlocked
                        ? 'var(--accent-primary-soft)'
                        : 'var(--surface-muted)',
                      borderColor: b.unlocked
                        ? 'var(--accent-primary)'
                        : 'var(--surface-border)'
                    }}
                  >
                    <div>
                      <div className={`text-3xl mb-1 ${b.unlocked ? '' : 'grayscale opacity-70'}`}>
                        {b.emoji}
                      </div>
                      <div
                        className="font-display font-bold text-sm leading-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {b.title}
                      </div>
                      <p
                        className="text-[11px] font-semibold mt-1 leading-snug"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {b.description}
                      </p>
                    </div>

                    <div className="pt-1">
                      {b.unlocked ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-[var(--accent-mint)] text-[10px] font-black">
                          ✓ ¡Ganada!
                        </span>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--surface-border)',
                            color: 'var(--text-muted)'
                          }}
                        >
                          +{ECONOMY.BADGE_UNLOCK_BONUS} 🐟 al ganar
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RewardsHubModal;
