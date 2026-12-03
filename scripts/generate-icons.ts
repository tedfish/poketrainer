import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import {
  MONOGRAM_PT_GLYPHS,
  POKE_FONT_GLYPHS,
  STACKED_POKE_ROW,
  STACKED_TRAINER_ROW,
  WORDMARK_GLYPHS,
  glyphTransform,
  type GlyphPlacement,
} from '../src/components/pokeFontGlyphs.ts';

function renderLayeredText(
  glyphs: GlyphPlacement[],
  outerStroke: number,
  innerStroke: number,
  shadowDx: number,
  shadowDy: number,
  goldId: string,
  blueId: string,
): string {
  const pass1a = glyphs
    .map(
      (p) =>
        `<path d="${POKE_FONT_GLYPHS[p.glyph]}" transform="${glyphTransform(p)}" fill="#0D1F4F" stroke="#0D1F4F" stroke-width="${outerStroke + 5}" stroke-linejoin="round" stroke-linecap="round" />`,
    )
    .join('\n      ');
  const pass1b = glyphs
    .map(
      (p) =>
        `<path d="${POKE_FONT_GLYPHS[p.glyph]}" transform="${glyphTransform(p)}" fill="#142E6E" stroke="#142E6E" stroke-width="${outerStroke + 3}" stroke-linejoin="round" stroke-linecap="round" />`,
    )
    .join('\n      ');
  const pass2 = glyphs
    .map(
      (p) =>
        `<path d="${POKE_FONT_GLYPHS[p.glyph]}" transform="${glyphTransform(p)}" fill="url(#${blueId})" stroke="url(#${blueId})" stroke-width="${outerStroke}" stroke-linejoin="round" stroke-linecap="round" />`,
    )
    .join('\n      ');
  const pass3 = glyphs
    .map((p) => {
      const d = POKE_FONT_GLYPHS[p.glyph];
      const tr = glyphTransform(p);
      return `<g transform="${tr}">
        <path d="${d}" transform="translate(-2.2 3.2)" fill="#143273" stroke="#143273" stroke-width="${innerStroke + 1}" stroke-linejoin="round" stroke-linecap="round" />
        <path d="${d}" fill="#2052A8" stroke="#2052A8" stroke-width="${innerStroke}" stroke-linejoin="round" stroke-linecap="round" />
        <path d="${d}" fill="url(#${goldId})" fill-rule="evenodd" />
      </g>`;
    })
    .join('\n      ');

  return `<g>
    <g transform="translate(${shadowDx} ${shadowDy})">
      ${pass1a}
    </g>
    <g transform="translate(${shadowDx * 0.5} ${shadowDy * 0.5})">
      ${pass1b}
    </g>
    <g>
      ${pass2}
    </g>
    <g>
      ${pass3}
    </g>
  </g>`;
}

function buildSquareIconSvg(variant: 'stacked' | 'monogram', rounded: boolean): string {
  const rx = rounded ? 112 : 0;
  const textLayer =
    variant === 'stacked'
      ? `<g transform="rotate(-4 256 256)">
      ${renderLayeredText(STACKED_TRAINER_ROW, 22, 6.5, -6, 10, 'ptGold', 'ptBlue')}
      ${renderLayeredText(STACKED_POKE_ROW, 22, 6.5, -7, 11, 'ptGold', 'ptBlue')}
    </g>`
      : renderLayeredText(MONOGRAM_PT_GLYPHS, 16, 5.5, -8, 13, 'ptGold', 'ptBlue');

  const rim = rounded
    ? `<rect x="6" y="6" width="500" height="500" rx="106" ry="106" fill="none" stroke="url(#ptRim)" stroke-width="8" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <radialGradient id="ptBg" cx="50%" cy="32%" r="72%">
      <stop offset="0%" stop-color="#1D448E" />
      <stop offset="55%" stop-color="#0E214A" />
      <stop offset="100%" stop-color="#071024" />
    </radialGradient>
    <linearGradient id="ptRed" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0.14" />
    </linearGradient>
    <linearGradient id="ptGold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF366" />
      <stop offset="38%" stop-color="#FFCB05" />
      <stop offset="100%" stop-color="#EE9B00" />
    </linearGradient>
    <linearGradient id="ptBlue" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3474D4" />
      <stop offset="55%" stop-color="#2457B0" />
      <stop offset="100%" stop-color="#173A80" />
    </linearGradient>
    <linearGradient id="ptRim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.55" />
      <stop offset="50%" stop-color="#FFCB05" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.5" />
    </linearGradient>
    <clipPath id="ptClip">
      <rect x="0" y="0" width="512" height="512" rx="${rx}" ry="${rx}" />
    </clipPath>
  </defs>
  <g clip-path="url(#ptClip)">
    <rect x="0" y="0" width="512" height="512" fill="url(#ptBg)" />
    <g transform="rotate(-14 256 256)">
      <path d="M 56 244 A 200 200 0 0 1 456 244 Z" fill="url(#ptRed)" />
      <path d="M 56 268 A 200 200 0 0 0 456 268 Z" fill="#93C5FD" fill-opacity="0.1" />
      <circle cx="256" cy="256" r="200" fill="none" stroke="#60A5FA" stroke-opacity="0.22" stroke-width="10" />
      <line x1="56" y1="256" x2="196" y2="256" stroke="#08132B" stroke-opacity="0.65" stroke-width="22" />
      <line x1="316" y1="256" x2="456" y2="256" stroke="#08132B" stroke-opacity="0.65" stroke-width="22" />
      <circle cx="256" cy="256" r="56" fill="#0C1C3D" fill-opacity="0.7" stroke="#60A5FA" stroke-opacity="0.28" stroke-width="12" />
      <circle cx="256" cy="256" r="26" fill="#E0F2FE" fill-opacity="0.2" />
    </g>
    <g fill="#FFF3A1" fill-opacity="0.82">
      <path d="M 432 70 L 437 84 L 451 89 L 437 94 L 432 108 L 427 94 L 413 89 L 427 84 Z" />
      <path d="M 80 410 L 83.5 420 L 93.5 423.5 L 83.5 427 L 80 437 L 76.5 427 L 66.5 423.5 L 76.5 420 Z" fill-opacity="0.65" />
    </g>
    ${textLayer}
    ${rim}
  </g>
</svg>
`;
}

function buildWordmarkSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 146" width="680" height="146">
  <defs>
    <linearGradient id="wmGold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF366" />
      <stop offset="38%" stop-color="#FFCB05" />
      <stop offset="100%" stop-color="#EE9B00" />
    </linearGradient>
    <linearGradient id="wmBlue" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3575D6" />
      <stop offset="55%" stop-color="#2457B0" />
      <stop offset="100%" stop-color="#16397D" />
    </linearGradient>
  </defs>
  ${renderLayeredText(WORDMARK_GLYPHS, 21, 6, -5, 9, 'wmGold', 'wmBlue')}
</svg>
`;
}

const publicDir = resolve(import.meta.dirname, '..', 'public');

const stackedRoundedSvg = buildSquareIconSvg('stacked', true);
const stackedBleedSvg = buildSquareIconSvg('stacked', false);
const monogramRoundedSvg = buildSquareIconSvg('monogram', true);
const wordmarkSvg = buildWordmarkSvg();

writeFileSync(resolve(publicDir, 'poketrainer-icon.svg'), stackedRoundedSvg);
writeFileSync(resolve(publicDir, 'favicon.svg'), monogramRoundedSvg);
writeFileSync(resolve(publicDir, 'poketrainer-wordmark.svg'), wordmarkSvg);

await sharp(Buffer.from(stackedBleedSvg))
  .resize(512, 512)
  .png()
  .toFile(resolve(publicDir, 'icon-512.png'));

await sharp(Buffer.from(stackedBleedSvg))
  .resize(192, 192)
  .png()
  .toFile(resolve(publicDir, 'icon-192.png'));

await sharp(Buffer.from(stackedBleedSvg))
  .resize(180, 180)
  .png()
  .toFile(resolve(publicDir, 'apple-touch-icon.png'));

await sharp(Buffer.from(monogramRoundedSvg))
  .resize(32, 32)
  .png()
  .toFile(resolve(publicDir, 'favicon-32x32.png'));

console.log('Generated SVG and PNG icons in public/');
