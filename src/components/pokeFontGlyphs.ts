export type GlyphKey = 'P' | 'o' | 'k' | 'e' | 'T' | 'r' | 'a' | 'i' | 'n';

export interface GlyphPlacement {
  glyph: GlyphKey;
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}

/**
 * Hand-crafted chunky comic/anime display glyphs on a 100-unit vertical grid
 * (cap top ~4, x-height ~24, baseline ~86) with flared strokes and tight
 * geometric-organic counters inspired by classic monster-trainer logo lettering.
 */
export const POKE_FONT_GLYPHS: Record<GlyphKey, string> = {
  // Heroic flared capital P with chiseled comic bowl and tight angled counter
  P:
    'M 8 5 L 55 2 C 74 2 84 14 82 32 C 80 51 67 61 46 61 L 34 60 L 31 89 L 4 89 L 9 32 Z ' +
    'M 34 21 L 33 42 L 47 42 C 54 42 57 38 57 31 C 57 24 53 21 46 21 Z',

  // Slightly faceted plump cartoon o with tight vertical-slit counter
  o:
    'M 32 22 C 52 21 64 34 63 55 C 62 76 50 88 31 88 C 11 88 1 75 2 55 C 3 34 13 23 32 22 Z ' +
    'M 32 42 C 27 42 25 47 25 55 C 25 63 27 68 32 68 C 37 68 39 63 39 55 C 39 47 37 42 32 42 Z',

  // Dramatic flared tall k with sharp comic wedge arms
  k:
    'M 5 4 L 31 6 L 29 44 L 49 21 L 72 28 L 45 53 L 72 84 L 46 89 L 29 63 L 28 89 L 4 88 Z',

  // Iconic bold cartoon e with chiseled mouth and small punchy upper wedge
  e:
    'M 61 55 C 62 33 50 22 31 22 C 11 22 1 35 1 55 C 1 76 13 88 34 88 C 46 88 55 85 62 80 L 56 64 C 50 68 43 70 34 70 C 26 70 22 67 21 61 L 60 59 Z ' +
    'M 22 46 C 23 39 26 36 32 36 C 38 36 41 39 41 46 Z',

  // Sweeping heroic capital T with flared wingtips and tapered trunk
  T:
    'M 0 8 C 24 1 56 1 80 8 L 74 30 L 51 27 L 49 89 L 25 89 L 27 27 L 4 30 Z',

  // Snappy cartoon r with bold hooked wave-crest shoulder
  r:
    'M 5 24 L 27 25 L 27 36 C 33 25 42 21 54 24 L 50 47 C 40 44 31 47 28 56 L 27 88 L 4 88 Z',

  // Chunky faceted double-story comic a with overarching visor and plump belly
  a:
    'M 8 38 C 16 25 28 21 41 21 C 56 21 64 31 64 47 L 65 88 L 41 88 L 40 80 C 34 86 26 89 17 89 C 6 89 0 80 0 68 C 0 54 10 47 28 47 L 41 47 L 41 44 C 41 38 37 36 29 36 C 22 36 17 39 13 44 Z ' +
    'M 29 60 C 23 60 20 63 20 67 C 20 71 23 73 29 73 C 35 73 40 70 40 65 L 40 60 Z',

  // Punchy cartoon i with bold tilted diamond-oval dot and flared stem
  i:
    'M 18 2 L 32 13 L 18 26 L 3 15 Z ' +
    'M 6 30 L 29 29 L 30 88 L 4 88 Z',

  // Bold cartoon n with slight top-left ear and sturdy splayed legs
  n:
    'M 4 24 L 27 23 L 27 33 C 33 24 41 21 49 22 C 60 23 65 32 65 46 L 66 88 L 42 88 L 42 50 C 42 44 39 42 35 42 C 30 42 27 45 27 51 L 27 88 L 4 88 Z',
};

/**
 * Stacked "Poke" / "Trainer" layout inside a 512x512 square icon canvas.
 * Tightly interlocking rows, vertically balanced, with lively cartoon tilt.
 */
export const STACKED_POKE_ROW: GlyphPlacement[] = [
  { glyph: 'P', x: 60, y: 112, rotate: -9, scale: 1.54 },
  { glyph: 'o', x: 166, y: 120, rotate: 5, scale: 1.44 },
  { glyph: 'k', x: 244, y: 105, rotate: -6, scale: 1.48 },
  { glyph: 'e', x: 332, y: 118, rotate: 7, scale: 1.44 },
];

export const STACKED_TRAINER_ROW: GlyphPlacement[] = [
  { glyph: 'T', x: 48, y: 268, rotate: -7, scale: 1.12 },
  { glyph: 'r', x: 122, y: 277, rotate: 4, scale: 1.06 },
  { glyph: 'a', x: 167, y: 272, rotate: -5, scale: 1.06 },
  { glyph: 'i', x: 228, y: 267, rotate: 4, scale: 1.06 },
  { glyph: 'n', x: 256, y: 270, rotate: -4, scale: 1.06 },
  { glyph: 'e', x: 319, y: 274, rotate: 5, scale: 1.06 },
  { glyph: 'r', x: 380, y: 269, rotate: -6, scale: 1.08 },
];

/**
 * Compact "PT" monogram layout inside a 512x512 square icon canvas
 * (used for small 16px-44px favicon and emblem sizes for crisp legibility).
 */
export const MONOGRAM_PT_GLYPHS: GlyphPlacement[] = [
  { glyph: 'P', x: 82, y: 112, rotate: -8, scale: 2.86 },
  { glyph: 'T', x: 242, y: 140, rotate: 7, scale: 2.74 },
];

/**
 * Horizontal "PokeTrainer" wordmark inside a 680x146 viewBox
 * with tight interlocking kerning and subtle lively arch.
 */
export const WORDMARK_GLYPHS: GlyphPlacement[] = [
  { glyph: 'P', x: 24, y: 28, rotate: -8, scale: 1.1 },
  { glyph: 'o', x: 101, y: 31, rotate: 5, scale: 1.02 },
  { glyph: 'k', x: 156, y: 22, rotate: -5, scale: 1.04 },
  { glyph: 'e', x: 217, y: 26, rotate: 6, scale: 1.02 },
  { glyph: 'T', x: 274, y: 18, rotate: -6, scale: 1.12 },
  { glyph: 'r', x: 347, y: 27, rotate: 4, scale: 1.02 },
  { glyph: 'a', x: 391, y: 24, rotate: -4, scale: 1.02 },
  { glyph: 'i', x: 449, y: 22, rotate: 4, scale: 1.02 },
  { glyph: 'n', x: 477, y: 25, rotate: -4, scale: 1.02 },
  { glyph: 'e', x: 537, y: 30, rotate: 5, scale: 1.02 },
  { glyph: 'r', x: 594, y: 28, rotate: -6, scale: 1.04 },
];

export function glyphTransform(p: GlyphPlacement): string {
  const s = p.scale ?? 1;
  const r = p.rotate ?? 0;
  return `translate(${p.x} ${p.y}) rotate(${r} ${35 * s} ${45 * s}) scale(${s})`;
}
