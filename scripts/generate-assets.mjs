/**
 * Builds the FlashlineTV brand files and illustrations.
 *
 *   npm run assets
 *
 * Mark: a bold "M" drawn as one signal line (crimson → champagne gold) on a
 * warm-black tile with a film-perforation edge. Outputs:
 *   public/brand/flashlinetv-mark.svg, public/brand/flashlinetv-logo.svg,
 *   src/app/icon.svg, src/app/apple-icon.png, src/app/favicon.ico,
 *   public/brand/flashlinetv-icon-{192,512}.png, public/og/flashlinetv-share.png,
 *   public/images/sections/*.webp, public/images/blog/*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = {
  ink: '#060b18', panel: '#0c1530', panel2: '#132046', line: '#25376b',
  red: '#ffb81c', redDeep: '#8a4b00', gold: '#34d8ff', goldDeep: '#1aa9cc',
  text: '#eef4ff', muted: '#98aad0', cream: '#fff6d6',
};
const FONT = 'Segoe UI, Arial, sans-serif';

/* ---------- Mark (64×64) ---------- */
const markInner = (id = 'mm') => `
  <defs>
    <linearGradient id="${id}g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff8a00"/><stop offset="1" stop-color="#ffe066"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="${C.panel}"/>
  <rect x="1" y="1" width="62" height="62" rx="17" fill="none" stroke="${C.line}" stroke-width="2"/>
  <path d="M37 7 17 36h13l-4 21 21-31H34z" fill="url(#${id}g)"/>
  <path d="M8 50h12M44 14h12" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="266" height="64" viewBox="0 0 266 64">
  <g>${markInner('lg')}</g>
  <text x="76" y="42" font-family="${FONT}" font-size="29" font-weight="800" fill="${C.text}" letter-spacing="0.5">Flashline</text>
  <rect x="206" y="17" width="48" height="30" rx="8" fill="${C.gold}"/>
  <text x="230" y="40" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="800" fill="${C.ink}">TV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

/* ---------- Shared backdrop: warm black, spotlight glows, film strips ---------- */
const stage = (w, h, { spotX = 0.78, spotY = 0.1 } = {}) => `
  <defs>
    <radialGradient id="sp" cx="${spotX}" cy="${spotY}" r="0.8"><stop offset="0" stop-color="${C.gold}" stop-opacity="0.26"/><stop offset="0.5" stop-color="${C.red}" stop-opacity="0.12"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <radialGradient id="sp2" cx="0.05" cy="1" r="0.7"><stop offset="0" stop-color="${C.red}" stop-opacity="0.3"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <linearGradient id="gr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.red}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
    <linearGradient id="grv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.red}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect width="${w}" height="${h}" fill="url(#sp)"/>
  <rect width="${w}" height="${h}" fill="url(#sp2)"/>`;

/** Horizontal film strip with perforations. */
const strip = (y, w, h = 70, opacity = 0.5) => {
  const holes = Array.from({ length: Math.ceil(w / 40) }, (_, i) => `<rect x="${i * 40 + 10}" y="${y + 8}" width="20" height="10" rx="2" fill="${C.ink}"/><rect x="${i * 40 + 10}" y="${y + h - 18}" width="20" height="10" rx="2" fill="${C.ink}"/>`).join('');
  return `<g opacity="${opacity}"><rect x="0" y="${y}" width="${w}" height="${h}" fill="${C.panel2}"/>${holes}</g>`;
};

const screen = (x, y, w, h, inner = '', stroke = 'url(#gr)') => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="8" fill="${C.panel}" stroke="${stroke}" stroke-width="4"/>
    <rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="4" fill="${C.ink}"/>
    ${inner}
  </g>`;

const play = (cx, cy, r = 30) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.red}"/><path d="M${cx - r * 0.3} ${cy - r * 0.42}l${r * 0.75} ${r * 0.42}-${r * 0.75} ${r * 0.42}z" fill="${C.cream}"/>`;

const tiles = (x, y, cols, rows, tw, th, gap = 12) =>
  Array.from({ length: cols * rows }, (_, i) => {
    const cx = x + (i % cols) * (tw + gap);
    const cy = y + Math.floor(i / cols) * (th + gap);
    const hot = i % 5 === 0;
    return `<rect x="${cx}" y="${cy}" width="${tw}" height="${th}" rx="4" fill="${hot ? C.redDeep : C.panel2}"/>${hot ? '' : `<rect x="${cx + 8}" y="${cy + th - 16}" width="${tw * 0.6}" height="6" rx="3" fill="${C.line}"/>`}`;
  }).join('');

const label = (x, y, text, size = 26, fill = C.text, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${stage(1200, 630)}
  ${strip(560, 1200, 70, 0.55)}
  <g transform="translate(80 70) scale(1.5)">${markInner('og')}</g>
  ${label(190, 130, 'Flashline', 60, C.text, 800)}
  <rect x="436" y="82" width="92" height="58" rx="12" fill="${C.gold}"/>
  ${label(482, 126, 'TV', 40, C.ink, 800, 'middle')}
  ${label(80, 270, 'Live TV, sport and box sets', 56, C.text, 800)}
  <text x="80" y="340" font-family="${FONT}" font-size="56" font-weight="800" fill="url(#gr)">at lightning pace, up to 4K.</text>
  ${label(80, 420, '50,000+ live channels · 200,000+ films &amp; series · EPG guide', 27, C.muted, 400)}
  ${label(80, 460, 'USA · Canada · Europe · 24/7 WhatsApp help', 27, C.muted, 400)}
  <rect x="80" y="488" width="250" height="52" rx="6" fill="${C.red}"/>
  ${label(205, 522, 'Plans from $35', 24, C.cream, 700, 'middle')}
  ${screen(820, 190, 320, 210, `${tiles(26, 26, 4, 3, 58, 42, 10)}`)}
</svg>`;

/* ---------- Illustrations (1200×800) ---------- */
const illustrations = {
  // Home plan builder: one login, three screens
  'sections/fl-three-screens': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800, { spotX: 0.5, spotY: 0 })}
    ${strip(700, 1200, 70, 0.45)}
    ${screen(110, 150, 640, 400, `${tiles(30, 30, 6, 4, 86, 70, 12)}`)}
    <rect x="390" y="550" width="80" height="34" fill="${C.panel2}"/><rect x="320" y="584" width="220" height="14" rx="7" fill="${C.panel2}"/>
    ${screen(700, 330, 330, 230, `${play(165, 105, 36)}<rect x="30" y="180" width="180" height="10" rx="5" fill="${C.line}"/>`)}
    ${screen(990, 420, 140, 250, `<rect x="24" y="30" width="92" height="60" rx="4" fill="${C.redDeep}"/><rect x="24" y="104" width="92" height="12" rx="6" fill="${C.line}"/><rect x="24" y="126" width="60" height="12" rx="6" fill="${C.line}"/>`, C.gold)}
    <rect x="80" y="70" width="290" height="50" rx="6" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>
    ${label(100, 104, '1 login · 3 screens', 26, C.gold, 700)}
  </svg>`,
  // About + channels: a world of channels for three home regions
  'sections/fl-world-reel': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800, { spotX: 0.5, spotY: 0.45 })}
    <g transform="translate(600 390)">
      <circle r="270" fill="${C.panel}" stroke="url(#gr)" stroke-width="5"/>
      <ellipse rx="270" ry="96" fill="none" stroke="${C.line}" stroke-width="3"/>
      <ellipse rx="110" ry="270" fill="none" stroke="${C.line}" stroke-width="3"/>
      <ellipse rx="210" ry="270" fill="none" stroke="${C.line}" stroke-width="3"/>
      <path d="M-270 0H270M0 -270V270" stroke="${C.line}" stroke-width="3"/>
      <circle cx="-150" cy="-90" r="15" fill="${C.red}"/><circle cx="-110" cy="-150" r="15" fill="${C.red}"/><circle cx="70" cy="-120" r="15" fill="${C.gold}"/>
      <path d="M-150 -90 C -60 -230 20 -200 70 -120" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="10 10"/>
      <path d="M-110 -150 C -40 -260 40 -240 70 -120" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="10 10"/>
    </g>
    ${label(130, 140, 'USA', 34, C.text, 800)}${label(130, 190, 'CANADA', 34, C.text, 800)}${label(940, 140, 'EUROPE', 34, C.text, 800)}
    ${label(600, 760, 'Channels from every region, three home markets', 28, C.muted, 600, 'middle')}
  </svg>`,
  // Features: device line-up
  'sections/fl-device-lineup': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800, { spotX: 0.3, spotY: 0.05 })}
    ${strip(40, 1200, 60, 0.4)}
    ${screen(90, 210, 560, 350, `${tiles(26, 26, 5, 3, 90, 80, 12)}`)}
    <rect x="330" y="560" width="80" height="30" fill="${C.panel2}"/><rect x="270" y="590" width="200" height="14" rx="7" fill="${C.panel2}"/>
    ${screen(690, 300, 300, 200, `${play(150, 88, 30)}`)}
    <rect x="660" y="500" width="360" height="20" rx="6" fill="${C.panel2}"/>
    ${screen(1040, 330, 110, 200, `<rect x="20" y="26" width="70" height="46" rx="4" fill="${C.redDeep}"/><rect x="20" y="84" width="70" height="10" rx="5" fill="${C.line}"/>`, C.gold)}
    <rect x="200" y="660" width="170" height="40" rx="8" fill="${C.panel2}" stroke="${C.gold}" stroke-width="3"/><rect x="380" y="672" width="70" height="16" rx="8" fill="${C.redDeep}"/>
    <rect x="520" y="650" width="150" height="60" rx="8" fill="${C.panel2}" stroke="${C.line}" stroke-width="3"/>
    ${label(1120, 760, 'TV · stick · box · phone · laptop', 24, C.muted, 600, 'end')}
  </svg>`,
  /* ---- Blog covers ---- */
  'blog/fl-cover-plan-picker': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${strip(700, 1200, 70, 0.4)}
    ${[['3', '$35', 0], ['6', '$49.99', 1], ['12', '$69.99', 2]].map(([m, p, i]) => `
      <g transform="translate(${140 + i * 320} ${200 + (2 - i) * 30})">
        <rect width="280" height="${380 - (2 - i) * 30}" rx="10" fill="${C.panel}" stroke="${i === 2 ? 'url(#gr)' : C.line}" stroke-width="${i === 2 ? 5 : 3}"/>
        ${label(140, 90, `${m} months`, 34, C.text, 800, 'middle')}
        ${label(140, 170, p, 52, i === 2 ? C.gold : C.text, 800, 'middle')}
        <rect x="40" y="210" width="200" height="12" rx="6" fill="${C.line}"/><rect x="40" y="236" width="150" height="12" rx="6" fill="${C.line}"/>
      </g>`).join('')}
    <rect x="770" y="160" width="170" height="44" rx="6" fill="${C.gold}"/>${label(855, 190, 'Recommended', 22, C.ink, 800, 'middle')}
  </svg>`,
  'blog/fl-cover-smooth-stream': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800, { spotX: 0.5, spotY: 0.2 })}
    ${screen(200, 130, 800, 480, `<g transform="translate(400 228)"><circle r="90" fill="none" stroke="${C.line}" stroke-width="16"/><path d="M0 -90 A90 90 0 0 1 90 0" fill="none" stroke="url(#gr)" stroke-width="16" stroke-linecap="round"/></g><rect x="40" y="410" width="696" height="10" rx="5" fill="${C.line}"/><rect x="40" y="410" width="470" height="10" rx="5" fill="${C.red}"/>`)}
    ${[0, 1, 2, 3].map((i) => `<rect x="${430 + i * 90}" y="${700 - i * 30}" width="60" height="${40 + i * 30}" rx="6" fill="${i === 3 ? C.gold : C.redDeep}"/>`).join('')}
  </svg>`,
  'blog/fl-cover-tv-guide': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${screen(120, 120, 960, 560, `
      ${Array.from({ length: 7 }, (_, r) => `<rect x="30" y="${40 + r * 68}" width="150" height="54" rx="4" fill="${C.panel2}"/>${[0, 1, 2].map((c) => { const w = [230, 280, 170, 310, 200, 250, 220][(r + c) % 7]; const x = 196 + [0, 250, 540][c]; return `<rect x="${x}" y="${40 + r * 68}" width="${Math.min(w, 710 - x)}" height="54" rx="4" fill="${r === 2 && c === 1 ? C.red : C.panel2}"/>`; }).join('')}`).join('')}
      <rect x="520" y="26" width="4" height="490" fill="${C.gold}"/>`)}
  </svg>`,
  'blog/fl-cover-login-types': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${['Xtream Codes', 'M3U URL', 'MAG portal'].map((t, i) => `
      <g transform="translate(110 ${170 + i * 170})">
        <rect width="380" height="120" rx="10" fill="${C.panel}" stroke="${i === 0 ? C.gold : C.line}" stroke-width="3"/>
        ${label(40, 72, t, 34, C.text, 800)}
      </g>
      <path d="M500 ${230 + i * 170} C 640 ${230 + i * 170} 640 400 760 400" fill="none" stroke="url(#gr)" stroke-width="5"/>`).join('')}
    ${screen(760, 250, 340, 300, `${play(170, 138, 44)}`)}
  </svg>`,
  /* ---- Blog figures (factual diagrams) ---- */
  'blog/fl-fig-plan-cost': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${label(80, 100, 'Monthly cost of each plan, 1 screen', 38, C.text, 800)}
    ${label(80, 145, 'Plan price ÷ months', 24, C.muted, 400)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([t, v], i) => `
      ${label(80, 270 + i * 160, t, 30, C.text, 700)}
      <rect x="80" y="${290 + i * 160}" width="${v * 62}" height="56" rx="6" fill="${i === 2 ? 'url(#gr)' : C.redDeep}"/>
      ${label(100 + v * 62, 330 + i * 160, `$${v.toFixed(2)} / month`, 30, i === 2 ? C.gold : C.text, 800)}`).join('')}
  </svg>`,
  'blog/fl-fig-bandwidth': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${label(80, 100, 'Typical download speed per screen', 38, C.text, 800)}
    ${label(80, 145, 'Rough guide; real needs vary with the stream and the app', 24, C.muted, 400)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '~5–8 Mbps'], ['Full HD', 12, '~10–15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([t, v, s], i) => `
      <rect x="${140 + i * 260}" y="${700 - v * 18}" width="170" height="${v * 18}" rx="6" fill="${i === 3 ? 'url(#grv)' : C.redDeep}"/>
      ${label(225 + i * 260, 690 - v * 18, s, 26, i === 3 ? C.gold : C.text, 800, 'middle')}
      ${label(225 + i * 260, 745, t, 28, C.muted, 700, 'middle')}`).join('')}
  </svg>`,
  'blog/fl-fig-login-path': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${label(80, 100, 'From login details to picture', 38, C.text, 800)}
    ${[['Your login', 'Xtream / M3U / MAG'], ['Player app', 'reads channels + EPG'], ['Your screen', 'live TV and VOD']].map(([t, s], i) => `
      <g transform="translate(${80 + i * 380} 300)">
        <rect width="300" height="220" rx="10" fill="${C.panel}" stroke="${i === 1 ? 'url(#gr)' : C.line}" stroke-width="4"/>
        ${label(150, 100, t, 34, C.text, 800, 'middle')}
        ${label(150, 150, s, 23, C.muted, 400, 'middle')}
      </g>
      ${i < 2 ? `<path d="M${390 + i * 380} 410h56" stroke="${C.gold}" stroke-width="6"/><path d="M${446 + i * 380} 396l18 14-18 14z" fill="${C.gold}"/>` : ''}`).join('')}
  </svg>`,
  'blog/fl-fig-guide-match': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${stage(1200, 800)}
    ${label(80, 100, 'How guide data finds its channel', 38, C.text, 800)}
    ${[['Broadcaster schedules', 80], ['Guide file (XMLTV)', 460], ['Matched by channel ID', 840]].map(([t, x], i) => `
      <g transform="translate(${x} 260)">
        <rect width="290" height="300" rx="10" fill="${C.panel}" stroke="${i === 2 ? 'url(#gr)' : C.line}" stroke-width="4"/>
        ${label(145, 60, t, 23, C.text, 800, 'middle')}
        ${[0, 1, 2, 3].map((r) => `<rect x="30" y="${100 + r * 44}" width="${[230, 180, 210, 150][r]}" height="26" rx="5" fill="${i === 2 && r === 1 ? C.red : C.panel2}"/>`).join('')}
      </g>
      ${i < 2 ? `<path d="M${x + 300} 410h60" stroke="${C.gold}" stroke-width="6"/><path d="M${x + 360} 396l18 14-18 14z" fill="${C.gold}"/>` : ''}`).join('')}
  </svg>`,
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'sections'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });

await writeFile(out('public', 'brand', 'flashlinetv-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'flashlinetv-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());

const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'flashlinetv-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'flashlinetv-icon-512.png'));
const ico = pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) }))));
await writeFile(out('src', 'app', 'favicon.ico'), ico);
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'flashlinetv-share.png'));

for (const [name, svg] of Object.entries(illustrations)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 92 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written:', Object.keys(illustrations).length, 'illustrations + brand files');
