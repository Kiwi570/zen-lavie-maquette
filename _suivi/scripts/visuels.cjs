/* Visuels dessinés en code : texture d'ombres de feuillage (définitive) et images provisoires aux noms exacts du plan Grok. */
const sharp = require('../../_biblio/node_modules/sharp');
const fs = require('fs');
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(42);
function feuille(x, y, l, a) {
  const w = l * 0.42;
  return `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 C ${w} ${-l * 0.25}, ${w} ${-l * 0.75}, 0 ${-l} C ${-w} ${-l * 0.75}, ${-w} ${-l * 0.25}, 0 0 Z"/>`;
}
function grappe(cx, cy, n, taille) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ang = rnd() * 360, d = rnd() * taille * 1.4;
    const x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d * 0.7;
    s += feuille(x, y, taille * (0.55 + rnd() * 0.6), rnd() * 360);
    if (rnd() > 0.6) s += `<path d="M${x} ${y} Q ${x + 30} ${y + 40} ${x + 70 * (rnd() - .5)} ${y + 120}" stroke="#000" stroke-width="5" fill="none"/>`;
  }
  return s;
}
async function feuillage() {
  const W = 1800, H = 1100;
  let g = '';
  for (let i = 0; i < 26; i++) g += grappe(rnd() * W, rnd() * H, 9 + Math.floor(rnd() * 8), 70 + rnd() * 70);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><filter id="f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter></defs><g fill="#000" filter="url(#f)">${g}</g></svg>`;
  await sharp(Buffer.from(svg)).resize({ width: 1400 }).webp({ quality: 70, alphaQuality: 60 }).toFile('assets/images/feuillage.webp');
}
const PLACE = {
  'ouverture-accueil': [1168, 784, ['#e9e1d3', '#c9cfb6', '#7f8f6d']], 'ouverture-accueil-mobile': [784, 1392, ['#e9e1d3', '#c9cfb6', '#7f8f6d']],
  'soins-ouverture': [784, 980, ['#efe2cf', '#d9a874', '#8e5a2b']], 'rose-des-vents': [784, 980, ['#efe4d6', '#d8b59a', '#9b6a4f']],
  'carte-massages': [784, 980, ['#f1e7d6', '#ddc29c', '#a97c4a']], 'carte-energetique': [784, 980, ['#eee9df', '#cfd3c4', '#7d8b7a']],
  'carte-pieds': [784, 980, ['#f1ece3', '#cfd8cc', '#839883']], 'pieds-bandeau': [1680, 720, ['#f0ebe2', '#d3d8c8', '#8a9a7c']],
  'epilation': [1168, 876, ['#f3ead6', '#e6c77f', '#b88a2e']], 'cabanon-lac': [1600, 900, ['#e8ecea', '#a9bcc0', '#5d7a6a']],
  'appel-feuillage': [1600, 900, ['#2c4a33', '#4f7a3f', '#c9d98a']], 'contact-rive': [784, 980, ['#efe0c4', '#c6a56a', '#5f6e4f']],
  '404': [1600, 900, ['#ece6d8', '#c2c9ae', '#6f7d5e']],
};
async function provisoires() {
  fs.mkdirSync('recu/grok', { recursive: true });
  for (const [nom, [w, h, [a, b, c]]] of Object.entries(PLACE)) {
    const f = `recu/grok/${nom}.jpg`;
    if (fs.existsSync(f) && !fs.readFileSync(f).includes('PROVISOIRE')) { /* vraie image reçue */ }
    let ombres = '';
    for (let i = 0; i < 6; i++) ombres += grappe(rnd() * w, rnd() * h * 0.6, 8, Math.min(w, h) * 0.08);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>
<radialGradient id="l" cx=".72" cy=".3" r=".6"><stop offset="0" stop-color="#fff8e6" stop-opacity=".75"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/></radialGradient><filter id="f"><feGaussianBlur stdDeviation="${Math.round(w / 90)}"/></filter></defs>
<rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#l)"/><g fill="#1f2a22" opacity=".16" filter="url(#f)">${ombres}</g>
<ellipse cx="${w * .62}" cy="${h * .78}" rx="${w * .3}" ry="${h * .07}" fill="#fff" opacity=".35" filter="url(#f)"/></svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).withMetadata({ exif: { IFD0: { ImageDescription: 'PROVISOIRE' } } }).toFile(f);
  }
}
(async () => { await feuillage(); if (process.argv.includes('--provisoires')) await provisoires(); console.log('ok'); })();
