import React, { useEffect } from 'react';
import { Check, Palette, Settings, Sparkles, X } from 'lucide-react';
import { ThemeId, UserSettings } from '../types/music';
import { THEMES } from '../data/themes';

export interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdate: (patch: Partial<UserSettings>) => void;
  unlockedThemes?: ThemeId[];
  equippedThemeId?: ThemeId;
  onSelectTheme?: (themeId: ThemeId) => void;
  onOpenRewards?: () => void;
}

interface SettingToggleItem {
  key:
    | 'showNoteNames'
    | 'showFingerNumbers'
    | 'colorizeNotes'
    | 'octaveLenient'
    | 'kassiaIceFire'
    | 'metronomeEnabled'
    | 'enableGuidePianoOnTouch'
    | 'enableFeedbackSounds';
  emoji: string;
  title: string;
  desc: string;
  defaultValue?: boolean;
}

const SETTING_TOGGLES: SettingToggleItem[] = [
  {
    key: 'showNoteNames',
    emoji: '🎵',
    title: 'Mostrar nombres (Do, Re, Mi)',
    desc: 'Muestra el nombre en cada nota y tecla del piano'
  },
  {
    key: 'showFingerNumbers',
    emoji: '🖐️',
    title: 'Mostrar números de dedo (1–5)',
    desc: 'Ayuda a colocar bien las manitos en el teclado'
  },
  {
    key: 'colorizeNotes',
    emoji: '🌈',
    title: 'Colores arcoíris por nota',
    desc: 'Cada nota tiene un color alegre fácil de recordar'
  },
  {
    key: 'octaveLenient',
    emoji: '🎯',
    title: 'Modo flexible de octava',
    desc: 'Acepta la nota correcta aunque la toques una octava más arriba o abajo'
  },
  {
    key: 'kassiaIceFire',
    emoji: '❄️',
    title: 'Transición Fuego Gris Hielo (Kassia)',
    desc: 'Llamas suaves gris hielo al bajar las teclas y caer las notas',
    defaultValue: true
  },
  {
    key: 'metronomeEnabled',
    emoji: '🥁',
    title: 'Metrónomo en Modo Ritmo',
    desc: 'Marca el pulso suave para mantener el tiempo'
  },
  {
    key: 'enableGuidePianoOnTouch',
    emoji: '🎹',
    title: 'Sonido al tocar teclas en pantalla',
    desc: 'Suena un piano cálido al practicar en el iPad'
  },
  {
    key: 'enableFeedbackSounds',
    emoji: '✨',
    title: 'Sonidos festivos y de Lulú',
    desc: 'Controla fanfarrias de estrellas, recompensas y maullidos o ronroneos de Lulú'
  }
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  settings,
  onUpdate,
  unlockedThemes,
  equippedThemeId,
  onSelectTheme,
  onOpenRewards
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const showThemeSection = Boolean(onSelectTheme || unlockedThemes || onOpenRewards);
  const effectiveUnlocked: ThemeId[] =
    unlockedThemes && unlockedThemes.length > 0 ? unlockedThemes : ['noche-estrellas'];
  const activeThemeId: ThemeId = equippedThemeId ?? effectiveUnlocked[0] ?? 'noche-estrellas';
  const availableThemes = THEMES.filter((t) => effectiveUnlocked.includes(t.id));
  const lockedThemesCount = Math.max(0, THEMES.length - availableThemes.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#241344]/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg surface-card border-2 rounded-[2rem] overflow-hidden max-h-[92vh] flex flex-col animate-pop-bounce"
      >
        {/* Pastel Theme-Aware Header */}
        <div
          className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--surface-border)]"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-primary-soft) 0%, var(--accent-secondary-soft) 100%)'
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-tactile-lila shrink-0"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
              }}
            >
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="settings-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-tight"
              >
                Ajustes de Aprendizaje
              </h2>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                Personalizá cómo practicás en el piano 🐾
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[var(--surface)] hover:bg-[var(--surface-muted)] border border-[var(--surface-border)] text-[var(--text-secondary)] flex items-center justify-center transition-colors"
            aria-label="Cerrar ajustes"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Student Name */}
          <div>
            <label
              htmlFor="student-name-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
            >
              Nombre de la pianista
            </label>
            <input
              id="student-name-input"
              type="text"
              value={settings.studentName}
              onChange={(e) => onUpdate({ studentName: e.target.value })}
              placeholder="Olivia"
              className="w-full px-4 py-3 rounded-2xl bg-[var(--input-bg)] border-2 border-[var(--input-border)] text-[var(--text-primary)] font-bold text-base focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
          </div>

          {/* Quick Theme Switcher (shown when optional theme props are provided) */}
          {showThemeSection && (
            <div className="p-4 rounded-2xl bg-[var(--surface-muted)] border border-[var(--surface-border)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                    Tema visual
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[var(--text-muted)]">
                  {availableThemes.length}/{THEMES.length} desbloqueados
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {availableThemes.map((theme) => {
                  const isActive = theme.id === activeThemeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      disabled={!onSelectTheme}
                      onClick={() => onSelectTheme?.(theme.id)}
                      aria-pressed={isActive}
                      className={`group flex items-center gap-2 px-3 py-2 rounded-2xl border-2 text-left transition-all active:scale-95 ${
                        isActive
                          ? 'bg-[var(--surface)] border-[var(--accent-primary)] shadow-tactile-lila'
                          : 'bg-[var(--surface)]/80 border-[var(--surface-border)] hover:border-[var(--accent-primary)]/60'
                      }`}
                    >
                      <span className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                        {theme.previewColors.map((hex, idx) => (
                          <span
                            key={idx}
                            className="w-4 h-4 rounded-full border border-white/80 shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">
                        {theme.emoji} {theme.name}
                      </span>
                      {isActive && (
                        <span className="w-4 h-4 rounded-full bg-[var(--accent-solid)] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {onOpenRewards && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRewards();
                  }}
                  className="btn-tactile w-full px-4 py-2.5 rounded-2xl bg-[var(--pill-bg)] hover:brightness-95 border border-[var(--pill-border)] border-b-[var(--accent-primary)]/40 text-[var(--pill-text)] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>
                    {lockedThemesCount > 0
                      ? `Desbloquear ${lockedThemesCount} ${lockedThemesCount === 1 ? 'tema más' : 'temas más'} en el Refugio 🐾`
                      : 'Ir al Refugio de Gatitos y Temas 🐾'}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Accessible Pill Switches */}
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
              Ayudas y sonidos
            </div>

            {/* Piano de Oli 49-key layout switch */}
            <button
              type="button"
              role="switch"
              aria-checked={settings.keyboardLayoutMode !== 'auto'}
              onClick={() =>
                onUpdate({
                  keyboardLayoutMode: settings.keyboardLayoutMode === 'auto' ? 'oli-49' : 'auto'
                })
              }
              className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                settings.keyboardLayoutMode !== 'auto'
                  ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                  : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="text-lg leading-none mt-0.5 shrink-0" aria-hidden="true">
                  🎹
                </span>
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                    Teclado de Oli (49 teclas · Do2 a Do6)
                  </div>
                  <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5 leading-snug">
                    Muestra las mismas 4 octavas exactas de su piano real en todas las canciones
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                  settings.keyboardLayoutMode !== 'auto'
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                    : 'bg-[var(--surface)] border-[var(--surface-border)]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                    settings.keyboardLayoutMode !== 'auto' ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            {SETTING_TOGGLES.map((item) => {
              const checked = settings[item.key] ?? item.defaultValue ?? false;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => onUpdate({ [item.key]: !checked })}
                  className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                    checked
                      ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                      : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="text-lg leading-none mt-0.5 shrink-0" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5 leading-snug">
                        {item.desc}
                      </div>
                    </div>
                  </div>

                  {/* Pill Switch Track */}
                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                      checked
                        ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                        : 'bg-[var(--surface)] border-[var(--surface-border)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                        checked ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-[var(--surface-muted)] border-t border-[var(--surface-border)] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile px-7 py-3 rounded-2xl text-white font-display font-bold text-base shadow-tactile-lila border-[var(--piano-frame-dark)]"
            style={{
              background:
                'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
            }}
          >
            Guardar cambios 💜
          </button>
        </div>
      </div>
    </div>
  );
};
