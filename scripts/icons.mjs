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

// favicon.ico (16, 32 e 48 px, PNG dentro do ICO) para navegadores e buscadores que o pedem direto
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp('logo/icon-color.svg', { density: 300 }).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
(await import('node:fs')).writeFileSync('public/favicon.ico', Buffer.concat([header, ...pngs]));
console.log('public/favicon.ico');
