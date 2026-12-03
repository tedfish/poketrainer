import { useId } from 'react';
import {
  MONOGRAM_PT_GLYPHS,
  POKE_FONT_GLYPHS,
  STACKED_POKE_ROW,
  STACKED_TRAINER_ROW,
  WORDMARK_GLYPHS,
  glyphTransform,
  type GlyphPlacement,
} from './pokeFontGlyphs';

interface LayeredTextProps {
  glyphs: GlyphPlacement[];
  outerStroke: number;
  innerStroke: number;
  shadowDx: number;
  shadowDy: number;
  goldGradId: string;
  blueGradId: string;
}

function LayeredPokeText({
  glyphs,
  outerStroke,
  innerStroke,
  shadowDx,
  shadowDy,
  goldGradId,
  blueGradId,
}: LayeredTextProps) {
  return (
    <g>
      {/* Pass 1: Deep 3D navy extrusion shifted down-left */}
      <g transform={`translate(${shadowDx} ${shadowDy})`}>
        {glyphs.map((p, idx) => (
          <path
            key={`s2-${idx}`}
            d={POKE_FONT_GLYPHS[p.glyph]}
            transform={glyphTransform(p)}
            fill="#0D1F4F"
            stroke="#0D1F4F"
            strokeWidth={outerStroke + 5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </g>
      <g transform={`translate(${shadowDx * 0.5} ${shadowDy * 0.5})`}>
        {glyphs.map((p, idx) => (
          <path
            key={`s1-${idx}`}
            d={POKE_FONT_GLYPHS[p.glyph]}
            transform={glyphTransform(p)}
            fill="#142E6E"
            stroke="#142E6E"
            strokeWidth={outerStroke + 3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Pass 2: Unified thick royal-blue outer silhouette */}
      <g>
        {glyphs.map((p, idx) => (
          <path
            key={`o-${idx}`}
            d={POKE_FONT_GLYPHS[p.glyph]}
            transform={glyphTransform(p)}
            fill={`url(#${blueGradId})`}
            stroke={`url(#${blueGradId})`}
            strokeWidth={outerStroke}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Pass 3: Individual letters with inner 3D shadow bevel, crisp royal-blue separation & gold gradient fill */}
      <g>
        {glyphs.map((p, idx) => {
          const d = POKE_FONT_GLYPHS[p.glyph];
          const tr = glyphTransform(p);
          return (
            <g key={`f-${idx}`} transform={tr}>
              <path
                d={d}
                transform="translate(-2.2 3.2)"
                fill="#143273"
                stroke="#143273"
                strokeWidth={innerStroke + 1}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d={d}
                fill="#2052A8"
                stroke="#2052A8"
                strokeWidth={innerStroke}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path d={d} fill={`url(#${goldGradId})`} fillRule="evenodd" />
            </g>
          );
        })}
      </g>
    </g>
  );
}

export interface PokeTrainerIconProps {
  variant?: 'stacked' | 'monogram';
  rounded?: boolean;
  className?: string;
  size?: number;
  title?: string;
}

export function PokeTrainerIcon({
  variant = 'stacked',
  rounded = true,
  className,
  size,
  title,
}: PokeTrainerIconProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `pt-bg-${uid}`;
  const ballRedId = `pt-red-${uid}`;
  const goldId = `pt-gold-${uid}`;
  const blueId = `pt-blue-${uid}`;
  const clipId = `pt-clip-${uid}`;
  const rimId = `pt-rim-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#1D448E" />
          <stop offset="55%" stopColor="#0E214A" />
          <stop offset="100%" stopColor="#071024" />
        </radialGradient>
        <linearGradient id={ballRedId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF366" />
          <stop offset="38%" stopColor="#FFCB05" />
          <stop offset="100%" stopColor="#EE9B00" />
        </linearGradient>
        <linearGradient id={blueId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3474D4" />
          <stop offset="55%" stopColor="#2457B0" />
          <stop offset="100%" stopColor="#173A80" />
        </linearGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFCB05" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.5" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect
            x="0"
            y="0"
            width="512"
            height="512"
            rx={rounded ? 112 : 0}
            ry={rounded ? 112 : 0}
          />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Stadium navy backdrop */}
        <rect x="0" y="0" width="512" height="512" fill={`url(#${bgId})`} />

        {/* Subtle stylized Poké-ball emblem in the background */}
        <g transform="rotate(-14 256 256)">
          <path
            d="M 56 244 A 200 200 0 0 1 456 244 Z"
            fill={`url(#${ballRedId})`}
          />
          <path
            d="M 56 268 A 200 200 0 0 0 456 268 Z"
            fill="#93C5FD"
            fillOpacity="0.1"
          />
          <circle
            cx="256"
            cy="256"
            r="200"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.22"
            strokeWidth="10"
          />
          <line
            x1="56"
            y1="256"
            x2="196"
            y2="256"
            stroke="#08132B"
            strokeOpacity="0.65"
            strokeWidth="22"
          />
          <line
            x1="316"
            y1="256"
            x2="456"
            y2="256"
            stroke="#08132B"
            strokeOpacity="0.65"
            strokeWidth="22"
          />
          <circle
            cx="256"
            cy="256"
            r="56"
            fill="#0C1C3D"
            fillOpacity="0.7"
            stroke="#60A5FA"
            strokeOpacity="0.28"
            strokeWidth="12"
          />
          <circle
            cx="256"
            cy="256"
            r="26"
            fill="#E0F2FE"
            fillOpacity="0.2"
          />
        </g>

        {/* Subtle TCG foil sparkle accents */}
        <g fill="#FFF3A1" fillOpacity="0.82">
          <path d="M 432 70 L 437 84 L 451 89 L 437 94 L 432 108 L 427 94 L 413 89 L 427 84 Z" />
          <path
            d="M 80 410 L 83.5 420 L 93.5 423.5 L 83.5 427 L 80 437 L 76.5 427 L 66.5 423.5 L 76.5 420 Z"
            fillOpacity="0.65"
          />
        </g>

        {/* Pokémon-font lettering */}
        {variant === 'stacked' ? (
          <g transform="rotate(-4 256 256)">
            {/* Trainer row behind slightly so Poke overlaps crisply on top */}
            <LayeredPokeText
              glyphs={STACKED_TRAINER_ROW}
              outerStroke={22}
              innerStroke={6.5}
              shadowDx={-6}
              shadowDy={10}
              goldGradId={goldId}
              blueGradId={blueId}
            />
            <LayeredPokeText
              glyphs={STACKED_POKE_ROW}
              outerStroke={22}
              innerStroke={6.5}
              shadowDx={-7}
              shadowDy={11}
              goldGradId={goldId}
              blueGradId={blueId}
            />
          </g>
        ) : (
          <LayeredPokeText
            glyphs={MONOGRAM_PT_GLYPHS}
            outerStroke={16}
            innerStroke={5.5}
            shadowDx={-8}
            shadowDy={13}
            goldGradId={goldId}
            blueGradId={blueId}
          />
        )}

        {/* Crisp inner badge rim */}
        {rounded && (
          <rect
            x="6"
            y="6"
            width="500"
            height="500"
            rx="106"
            ry="106"
            fill="none"
            stroke={`url(#${rimId})`}
            strokeWidth="8"
          />
        )}
      </g>
    </svg>
  );
}

export interface PokeTrainerWordmarkProps {
  className?: string;
}

export function PokeTrainerWordmark({ className }: PokeTrainerWordmarkProps) {
  const uid = useId().replace(/:/g, '');
  const goldId = `pt-wm-gold-${uid}`;
  const blueId = `pt-wm-blue-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 680 146"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF366" />
          <stop offset="38%" stopColor="#FFCB05" />
          <stop offset="100%" stopColor="#EE9B00" />
        </linearGradient>
        <linearGradient id={blueId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3575D6" />
          <stop offset="55%" stopColor="#2457B0" />
          <stop offset="100%" stopColor="#16397D" />
        </linearGradient>
      </defs>

      <LayeredPokeText
        glyphs={WORDMARK_GLYPHS}
        outerStroke={21}
        innerStroke={6}
        shadowDx={-5}
        shadowDy={9}
        goldGradId={goldId}
        blueGradId={blueId}
      />
    </svg>
  );
}
