import React, { useId, useState } from 'react';
import { AccessoryId, CatId, CatMood } from '../types/music';

export interface CatMascotProps {
  catId?: CatId;
  mood?: CatMood;
  accessories?: AccessoryId[];
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  interactive?: boolean;
  onPet?: () => void;
  label?: string;
}

interface CatPalette {
  body: string;
  bodyShade: string;
  belly: string;
  earOuter: string;
  earInner: string;
  tail: string;
  tailTip: string;
  stroke: string;
  cheek: string;
  nose: string;
  whisker: string;
  eye: string;
  accentMark?: string;
  accentMark2?: string;
}

const CAT_PALETTES: Record<CatId, CatPalette> = {
  // Lulú: cream-lavender fur with pastel violet ears & tail tip, rosy cheeks
  lulu: {
    body: '#fffdff',
    bodyShade: '#f3e8ff',
    belly: '#faf5ff',
    earOuter: '#c084fc',
    earInner: '#fbcfe8',
    tail: '#f3e8ff',
    tailTip: '#a855f7',
    stroke: '#4c1d73',
    cheek: '#f9a8d4',
    nose: '#f472b6',
    whisker: '#7e22ce',
    eye: '#3b1d5e',
    accentMark: '#c084fc'
  },
  // Michi: warm honey-orange tabby
  michi: {
    body: '#fed7aa',
    bodyShade: '#fdba74',
    belly: '#fff7ed',
    earOuter: '#fb923c',
    earInner: '#fecdd3',
    tail: '#fdba74',
    tailTip: '#ea580c',
    stroke: '#7c2d12',
    cheek: '#fda4af',
    nose: '#fb7185',
    whisker: '#9a3412',
    eye: '#431407',
    accentMark: '#ea580c'
  },
  // Luna: starry deep violet with crescent moon on forehead
  luna: {
    body: '#6d28d9',
    bodyShade: '#5b21b6',
    belly: '#ddd6fe',
    earOuter: '#4c1d95',
    earInner: '#f0abfc',
    tail: '#5b21b6',
    tailTip: '#fde047',
    stroke: '#2e1065',
    cheek: '#f472b6',
    nose: '#f9a8d4',
    whisker: '#e9d5ff',
    eye: '#1e0b3a',
    accentMark: '#fde047'
  },
  // Mochi: fluffy rosy white marshmallow kitty
  mochi: {
    body: '#ffffff',
    bodyShade: '#fff1f5',
    belly: '#fff7fa',
    earOuter: '#fbcfe8',
    earInner: '#f9a8d4',
    tail: '#ffffff',
    tailTip: '#fbcfe8',
    stroke: '#831843',
    cheek: '#f472b6',
    nose: '#ec4899',
    whisker: '#be185d',
    eye: '#4a1535',
    accentMark: '#fbcfe8'
  },
  // Nube: dreamy pastel sky blue
  nube: {
    body: '#e0f2fe',
    bodyShade: '#bae6fd',
    belly: '#f8fafc',
    earOuter: '#38bdf8',
    earInner: '#fbcfe8',
    tail: '#bae6fd',
    tailTip: '#0ea5e9',
    stroke: '#0c4a6e',
    cheek: '#f9a8d4',
    nose: '#fb7185',
    whisker: '#0369a1',
    eye: '#082f49',
    accentMark: '#7dd3fc'
  },
  // Chispita: playful calico (cream + peach + plum patches)
  chispita: {
    body: '#fffbeb',
    bodyShade: '#fef3c7',
    belly: '#ffffff',
    earOuter: '#fb923c',
    earInner: '#fecdd3',
    tail: '#fffbeb',
    tailTip: '#7e22ce',
    stroke: '#581c87',
    cheek: '#fda4af',
    nose: '#f472b6',
    whisker: '#6b21a8',
    eye: '#3b1d5e',
    accentMark: '#fb923c',
    accentMark2: '#7e22ce'
  },
  // Princesa Do-Re-Mi: pearlescent lavender-lilac with sparkles
  princesa: {
    body: '#f5ebff',
    bodyShade: '#e9d5ff',
    belly: '#fffdff',
    earOuter: '#d946ef',
    earInner: '#fef08a',
    tail: '#e9d5ff',
    tailTip: '#f472b6',
    stroke: '#581c87',
    cheek: '#f472b6',
    nose: '#ec4899',
    whisker: '#9333ea',
    eye: '#3b1d5e',
    accentMark: '#fbbf24'
  }
};

const SIZE_CLASSES: Record<NonNullable<CatMascotProps['size']>, string> = {
  xs: 'w-10 h-10',
  sm: 'w-14 h-14',
  md: 'w-20 h-20',
  lg: 'w-28 h-28',
  xl: 'w-36 h-36'
};

export const CatMascot: React.FC<CatMascotProps> = React.memo(({
  catId = 'lulu',
  mood = 'idle',
  accessories = [],
  size = 'md',
  className = '',
  interactive = false,
  onPet,
  label
}) => {
  const uid = useId().replace(/:/g, '');
  const [petCount, setPetCount] = useState(0);
  const [petBounce, setPetBounce] = useState(false);

  const palette = CAT_PALETTES[catId] ?? CAT_PALETTES.lulu;
  const hasAcc = (id: AccessoryId) => accessories.includes(id);

  const isCelebrating = mood === 'celebrating';
  const isStreak = mood === 'streak';
  const isHappy = mood === 'happy' || isCelebrating;
  const isListening = mood === 'listening';
  const isEncouraging = mood === 'encouraging';
  const isTeacher = mood === 'teacher';

  const handlePet = () => {
    if (!interactive) return;
    setPetCount((c) => c + 1);
    setPetBounce(true);
    window.setTimeout(() => setPetBounce(false), 380);
    onPet?.();
  };

  const wrapperMotionClass = isCelebrating
    ? 'animate-cat-jump'
    : petBounce
      ? 'scale-110 -translate-y-1'
      : 'animate-cat-float';

  const svgContent = (
    <div
      className={`relative inline-flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{ contain: interactive ? 'layout style' : 'layout style paint' }}
    >
      {/* Floating pet hearts when tapped */}
      {interactive && petCount > 0 && (
        <div
          key={petCount}
          className="pointer-events-none absolute -top-2 inset-x-0 flex justify-center z-20"
          aria-hidden="true"
        >
          <span
            className="animate-pet-heart text-sm leading-none"
            style={{ '--heart-dx': '-12px' } as React.CSSProperties}
          >
            💖
          </span>
          <span
            className="animate-pet-heart text-xs leading-none"
            style={
              {
                '--heart-dx': '10px',
                animationDelay: '70ms'
              } as React.CSSProperties
            }
          >
            ✨
          </span>
          <span
            className="animate-pet-heart text-sm leading-none"
            style={
              {
                '--heart-dx': '2px',
                animationDelay: '130ms'
              } as React.CSSProperties
            }
          >
            💜
          </span>
        </div>
      )}

      <svg
        viewBox="0 0 160 160"
        className={`w-full h-full overflow-visible transition-transform duration-200 ${wrapperMotionClass}`}
        role={interactive ? undefined : 'img'}
        aria-label={interactive ? undefined : label ?? `Gatita ${catId}`}
      >
        <defs>
          <linearGradient id={`fur-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.body} />
            <stop offset="100%" stopColor={palette.bodyShade} />
          </linearGradient>
          <linearGradient id={`wing-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5d0fe" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id={`aura-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#f472b6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Streak / Celebrating / Princesa magical aura */}
        {(isStreak || isCelebrating || catId === 'princesa') && (
          <circle
            cx="80"
            cy="84"
            r="64"
            fill={`url(#aura-${uid})`}
            className="animate-pulse-soft"
          />
        )}

        {/* BACK ACCESSORY: Fairy Wings */}
        {hasAcc('fairy-wings') && (
          <g>
            {/* Left wing */}
            <path
              d="M54 96 C22 72 10 92 26 112 C16 122 30 138 56 120 Z"
              fill={`url(#wing-${uid})`}
              stroke="#c084fc"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="98" r="3" fill="#fef08a" />
            {/* Right wing */}
            <path
              d="M106 96 C138 72 150 92 134 112 C144 122 130 138 104 120 Z"
              fill={`url(#wing-${uid})`}
              stroke="#c084fc"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="130" cy="98" r="3" fill="#fef08a" />
          </g>
        )}

        {/* Animated Tail */}
        <g className="animate-cat-tail">
          <path
            d="M112 128 C134 126 144 106 134 94 C128 87 120 93 123 102 C126 110 121 116 110 118"
            fill={palette.tail}
            stroke={palette.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="131" cy="95" r="6" fill={palette.tailTip} />
        </g>

        {/* Soft ground shadow */}
        <ellipse cx="80" cy="146" rx="34" ry="6" fill="#7e22ce" opacity="0.14" />

        {/* Plump little seated body */}
        <path
          d="M48 118 C46 96 60 88 80 88 C100 88 114 96 112 118 C111 136 100 144 80 144 C60 144 49 136 48 118 Z"
          fill={`url(#fur-${uid})`}
          stroke={palette.stroke}
          strokeWidth="3.5"
        />
        {/* Cozy belly oval */}
        <ellipse cx="80" cy="122" rx="18" ry="15" fill={palette.belly} />

        {/* Calico body spot for Chispita */}
        {catId === 'chispita' && (
          <path
            d="M94 106 C105 108 110 118 105 128 C98 124 94 116 94 106 Z"
            fill={palette.accentMark2}
            opacity="0.82"
          />
        )}

        {/* NECK ACCESSORIES */}
        {hasAcc('bell') && (
          <g>
            <path
              d="M55 98 Q80 109 105 98"
              fill="none"
              stroke="#ec4899"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="80" cy="106" r="7" fill="#fbbf24" stroke={palette.stroke} strokeWidth="2.5" />
            <line x1="76" y1="107" x2="84" y2="107" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="80" cy="109" r="1.5" fill="#92400e" />
          </g>
        )}

        {hasAcc('rainbow-scarf') && (
          <g>
            {/* Hanging scarf end */}
            <path
              d="M90 101 L98 124 L86 126 L80 104 Z"
              fill="#f472b6"
              stroke={palette.stroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <line x1="84" y1="112" x2="94" y2="110" stroke="#fde047" strokeWidth="3.5" />
            <line x1="86" y1="118" x2="96" y2="116" stroke="#34d399" strokeWidth="3.5" />
            {/* Main wrapped scarf */}
            <path
              d="M52 96 Q80 109 108 96 Q110 105 104 108 Q80 118 56 108 Q50 105 52 96 Z"
              fill="#a855f7"
              stroke={palette.stroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M58 101 Q80 111 102 101" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <path d="M62 105 Q80 114 98 105" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* Paws (raised in celebrating, one raised in encouraging, seated otherwise) */}
        {isCelebrating ? (
          <g>
            <ellipse
              cx="44"
              cy="94"
              rx="10"
              ry="12"
              transform="rotate(-30 44 94)"
              fill={palette.body}
              stroke={palette.stroke}
              strokeWidth="3.2"
            />
            <ellipse
              cx="116"
              cy="94"
              rx="10"
              ry="12"
              transform="rotate(30 116 94)"
              fill={palette.body}
              stroke={palette.stroke}
              strokeWidth="3.2"
            />
            <circle cx="43" cy="91" r="3" fill={palette.cheek} />
            <circle cx="117" cy="91" r="3" fill={palette.cheek} />
          </g>
        ) : isEncouraging ? (
          <g>
            <ellipse
              cx="46"
              cy="106"
              rx="9"
              ry="11"
              transform="rotate(-24 46 106)"
              fill={palette.body}
              stroke={palette.stroke}
              strokeWidth="3.2"
            />
            <ellipse cx="95" cy="138" rx="11" ry="8" fill={palette.body} stroke={palette.stroke} strokeWidth="3.2" />
            {/* Little heart of encouragement */}
            <path
              d="M32 90 C32 85 25 84 24 89 C23 84 16 85 16 90 C16 95 24 100 24 100 C24 100 32 95 32 90 Z"
              fill="#f472b6"
            />
          </g>
        ) : (
          <g>
            <ellipse cx="64" cy="138" rx="11" ry="8" fill={palette.body} stroke={palette.stroke} strokeWidth="3.2" />
            <ellipse cx="96" cy="138" rx="11" ry="8" fill={palette.body} stroke={palette.stroke} strokeWidth="3.2" />
            {/* Teacher note wand */}
            {isTeacher && (
              <g transform="translate(115, 92) rotate(12)">
                <line x1="0" y1="30" x2="10" y2="2" stroke="#a855f7" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="11" cy="0" r="5.5" fill="#fbbf24" stroke={palette.stroke} strokeWidth="2" />
                <path d="M15 -1 V-14 L24 -17" fill="none" stroke={palette.stroke} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            )}
          </g>
        )}

        {/* HEAD GROUP (slight playful tilt when encouraging) */}
        <g transform={isEncouraging ? 'rotate(-5 80 68)' : undefined}>
          {/* Left Ear */}
          <g className={isListening ? '' : 'animate-cat-ear'}>
            <path
              d="M44 58 L38 22 C37 16 44 13 49 17 L72 36 Z"
              fill={palette.earOuter}
              stroke={palette.stroke}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M47 52 L44 28 L63 40 Z" fill={palette.earInner} />
          </g>

          {/* Right Ear */}
          <g>
            <path
              d="M116 58 L122 22 C123 16 116 13 111 17 L88 36 Z"
              fill={catId === 'chispita' ? palette.accentMark2 : palette.earOuter}
              stroke={palette.stroke}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M113 52 L116 28 L97 40 Z" fill={palette.earInner} />
          </g>

          {/* Main Head */}
          <ellipse
            cx="80"
            cy="68"
            rx="44"
            ry="37"
            fill={`url(#fur-${uid})`}
            stroke={palette.stroke}
            strokeWidth="3.5"
          />

          {/* Species-specific forehead / cheek markings */}
          {catId === 'lulu' && (
            <path
              d="M71 34 Q74 43 76 34 Q80 46 84 34 Q86 43 89 34"
              fill="none"
              stroke={palette.accentMark}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {catId === 'michi' && (
            <g stroke={palette.accentMark} strokeWidth="3.2" strokeLinecap="round" opacity="0.85">
              <line x1="72" y1="35" x2="74" y2="45" />
              <line x1="80" y1="33" x2="80" y2="46" />
              <line x1="88" y1="35" x2="86" y2="45" />
            </g>
          )}

          {catId === 'luna' && (
            <path
              d="M84 39 A7.5 7.5 0 1 0 84 51 A5.5 5.5 0 1 1 84 39 Z"
              fill="#fde047"
            />
          )}

          {catId === 'chispita' && (
            <path
              d="M42 52 C48 40 60 35 66 44 C64 56 50 62 42 52 Z"
              fill={palette.accentMark}
              opacity="0.72"
            />
          )}

          {catId === 'princesa' && (
            <g fill="#fbbf24">
              <path d="M80 35 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" />
            </g>
          )}

          {/* Rosy Cheeks */}
          <ellipse cx="52" cy="76" rx="8.5" ry="5" fill={palette.cheek} opacity={isHappy ? 0.85 : 0.65} />
          <ellipse cx="108" cy="76" rx="8.5" ry="5" fill={palette.cheek} opacity={isHappy ? 0.85 : 0.65} />

          {/* EYES BY MOOD */}
          {isHappy ? (
            <g fill="none" stroke={palette.eye} strokeWidth="3.8" strokeLinecap="round">
              <path d="M54 67 Q61 58 68 67" />
              <path d="M92 67 Q99 58 106 67" />
            </g>
          ) : isStreak ? (
            <g>
              <circle cx="61" cy="65" r="8.5" fill={palette.eye} />
              <path d="M61 58 l1.8 4.8 4.8 1.8 -4.8 1.8 -1.8 4.8 -1.8 -4.8 -4.8 -1.8 4.8 -1.8 z" fill="#fef08a" />
              <circle cx="99" cy="65" r="8.5" fill={palette.eye} />
              <path d="M99 58 l1.8 4.8 4.8 1.8 -4.8 1.8 -1.8 4.8 -1.8 -4.8 -4.8 -1.8 4.8 -1.8 z" fill="#fef08a" />
            </g>
          ) : (
            <g className={isListening ? '' : 'animate-cat-blink'}>
              <circle cx="61" cy="65" r={isListening ? 8.5 : 7.8} fill={palette.eye} />
              <circle cx="58" cy="62" r="2.8" fill="#ffffff" />
              <circle cx="63.5" cy="67.5" r="1.4" fill="#ffffff" />

              <circle cx="99" cy="65" r={isListening ? 8.5 : 7.8} fill={palette.eye} />
              <circle cx="96" cy="62" r="2.8" fill="#ffffff" />
              <circle cx="101.5" cy="67.5" r="1.4" fill="#ffffff" />
            </g>
          )}

          {/* Nose & Mouth */}
          <polygon points="76.5,73 83.5,73 80,77.2" fill={palette.nose} />
          {isCelebrating || isStreak ? (
            <g>
              <path
                d="M72 79 Q76 83 80 78 Q84 83 88 79"
                fill="none"
                stroke={palette.stroke}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M75 81 Q80 90 85 81 Z"
                fill="#fb7185"
                stroke={palette.stroke}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          ) : (
            <path
              d="M71 79 Q75.5 85 80 79 Q84.5 85 89 79"
              fill="none"
              stroke={palette.stroke}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Whiskers */}
          <g stroke={palette.whisker} strokeWidth="2.2" strokeLinecap="round" opacity="0.72">
            <line x1="28" y1="68" x2="43" y2="70" />
            <line x1="27" y1="76" x2="42" y2="76" />
            <line x1="132" y1="68" x2="117" y2="70" />
            <line x1="133" y1="76" x2="118" y2="76" />
          </g>

          {/* FACE ACCESSORY: Teacher glasses OR Star glasses */}
          {hasAcc('star-glasses') ? (
            <g>
              <path
                d="M61 52 l3.6 7.5 8.2 1.2 -6 5.8 1.4 8.2 -7.2 -3.8 -7.2 3.8 1.4 -8.2 -6 -5.8 8.2 -1.2 z"
                fill="#f472b6"
                fillOpacity="0.45"
                stroke="#f59e0b"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M99 52 l3.6 7.5 8.2 1.2 -6 5.8 1.4 8.2 -7.2 -3.8 -7.2 3.8 1.4 -8.2 -6 -5.8 8.2 -1.2 z"
                fill="#f472b6"
                fillOpacity="0.45"
                stroke="#f59e0b"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <line x1="71" y1="64" x2="89" y2="64" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          ) : isTeacher ? (
            <g fill="#ffffff" fillOpacity="0.22" stroke="#7c3aed" strokeWidth="2.6">
              <circle cx="61" cy="65" r="12" />
              <circle cx="99" cy="65" r="12" />
              <line x1="73" y1="65" x2="87" y2="65" />
            </g>
          ) : null}

          {/* HEAD ACCESSORIES */}
          {hasAcc('bow') && (
            <g transform="translate(54, 34) rotate(-20)">
              <path
                d="M0 0 C-10 -8 -17 -1 -11 6 C-6 11 -1 5 0 0 Z"
                fill="#f472b6"
                stroke={palette.stroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M0 0 C10 -8 17 -1 11 6 C6 11 1 5 0 0 Z"
                fill="#f472b6"
                stroke={palette.stroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="0.5" r="4" fill="#fef08a" stroke={palette.stroke} strokeWidth="2" />
            </g>
          )}

          {hasAcc('flower') && (
            <g transform="translate(106, 35) rotate(14)">
              <circle cx="0" cy="-7" r="5" fill="#fbcfe8" stroke={palette.stroke} strokeWidth="1.8" />
              <circle cx="6.5" cy="-2" r="5" fill="#fbcfe8" stroke={palette.stroke} strokeWidth="1.8" />
              <circle cx="4" cy="5.5" r="5" fill="#fbcfe8" stroke={palette.stroke} strokeWidth="1.8" />
              <circle cx="-4" cy="5.5" r="5" fill="#fbcfe8" stroke={palette.stroke} strokeWidth="1.8" />
              <circle cx="-6.5" cy="-2" r="5" fill="#fbcfe8" stroke={palette.stroke} strokeWidth="1.8" />
              <circle cx="0" cy="0" r="4.5" fill="#fbbf24" />
            </g>
          )}

          {hasAcc('beret') && (
            <g transform="translate(82, 26) rotate(7)">
              <path
                d="M-24 6 C-26 -8 -8 -16 10 -14 C24 -12 30 -2 22 6 Z"
                fill="#db2777"
                stroke={palette.stroke}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <line x1="2" y1="-14" x2="4" y2="-20" stroke={palette.stroke} strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="-6" cy="-4" r="3" fill="#fef08a" />
            </g>
          )}

          {hasAcc('crown') && (
            <g transform="translate(80, 26)">
              <path
                d="M-16 6 L-19 -10 L-7 -2 L0 -14 L7 -2 L19 -10 L16 6 Z"
                fill="#fbbf24"
                stroke={palette.stroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-1" r="2.6" fill="#ec4899" />
              <circle cx="-9" cy="1" r="2" fill="#a855f7" />
              <circle cx="9" cy="1" r="2" fill="#a855f7" />
            </g>
          )}
        </g>

        {/* MOOD DECORATIONS (Floating musical notes / celebration sparkles) */}
        {isListening && (
          <g fill="#a855f7" className="animate-pulse-soft">
            <text x="122" y="42" fontSize="18" fontWeight="900">
              ♪
            </text>
            <text x="134" y="60" fontSize="14" fontWeight="900" fill="#ec4899">
              ♫
            </text>
          </g>
        )}

        {(isCelebrating || isStreak) && (
          <g>
            <path d="M24 38 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill="#fbbf24" />
            <path d="M136 42 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" fill="#f472b6" />
            <circle cx="30" cy="118" r="3.5" fill="#c084fc" />
            <circle cx="136" cy="120" r="3.5" fill="#34d399" />
          </g>
        )}
      </svg>
    </div>
  );

  if (interactive) {
    return (
      <button
        type="button"
        onClick={handlePet}
        aria-label={label ?? 'Acariciar a la gatita'}
        title="¡Tocame para acariciarme!"
        className="group inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 active:scale-95 transition-transform cursor-pointer"
      >
        {svgContent}
      </button>
    );
  }

  return svgContent;
});

export default CatMascot;
