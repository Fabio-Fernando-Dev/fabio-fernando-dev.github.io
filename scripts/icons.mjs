// Gera os PNGs a partir dos SVGs em logo/:  node scripts/icons.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
// iPhone arredonda os cantos sozinho: o ícone dele vai com fundo quadrado
const square = Buffer.from(readFileSync('logo/icon-color.svg', 'utf8').replace('rx="230"', 'rx="0"'));
const out = [
  [square, 'public/apple-touch-icon.png', 180],
  ['logo/icon-color.svg', 'logo/icon-color-512.png', 512],
  ['logo/logo-color.svg', 'logo/logo-color-512.png', 512],
];
for (const [src, dst, size] of out) {
  await sharp(src, { density: 300 }).resize(size, size, { fit: 'contain', background: '#0000' }).png().toFile(dst);
  console.log(dst);
}
