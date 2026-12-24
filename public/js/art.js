// Ilustrasi SVG yang disusun dari data cerita.
//   art: { set, time, cast: [{ as, x, pose, mood, ... }], alt }   → latar + tokoh
//   art: { image: '/gambar/adegan.webp', alt }                    → gambar biasa
// Penampilan tokoh berasal dari `characters` di berkas cerita, sehingga selalu konsisten.

const INK = '#1b2f4b';
const GOLD = '#d9a93f';
let serial = 0;

const TIMES = {
  pagi: { sky: ['#8fc3cc', '#fbeecb'], sun: '#fff6d8', far: '#a9bfae', sea: ['#a5d0c9', '#4f929a'], wall: ['#f0dcae', '#ddbd84'], beam: '#fffbe0', beamO: 0.5, land: ['#a9b56a', '#7d9152'], tint: 0 },
  sore: { sky: ['#f2b65c', '#fdebbd'], sun: '#fff3c4', far: '#c9a77e', sea: ['#e9cf94', '#5f9893'], wall: ['#eac384', '#cf9c5a'], beam: '#fff1b0', beamO: 0.55, land: ['#c2a85a', '#8f8a4a'], tint: 0 },
  senja: { sky: ['#54648f', '#f3a765'], sun: '#ffd58a', far: '#7f7391', sea: ['#e0a070', '#3c5f7c'], wall: ['#d79c68', '#a86c4a'], beam: '#ffc987', beamO: 0.4, land: ['#8a7a58', '#5a6048'], tint: 0.1 },
  malam: { sky: ['#101d36', '#39547c'], sun: '#f4ecd0', far: '#2c4060', sea: ['#4a6a8c', '#1c3352'], wall: ['#b98e62', '#8d6547'], beam: '#b9cdea', beamO: 0.16, land: ['#3c4f55', '#263a45'], tint: 0.34 },
};

const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const lg = (id, [a, b]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

/* ---------- Potongan latar ---------- */

function bookRows(x, y, w, rows, h, seed = 7) {
  const rand = rng(seed);
  const cols = ['#a5452f', '#27496d', '#c98f35', '#5b7350', '#7b4a5a', '#e4cd9c', '#3f6d75', '#8c5a34'];
  let out = `<rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${rows * h + 22}" fill="#7a4a2b"/><rect x="${x}" y="${y}" width="${w}" height="${rows * h}" fill="#4a2b1c"/>`;
  for (let r = 0; r < rows; r++) {
    const base = y + (r + 1) * h - 9;
    for (let bx = x + 5; bx < x + w - 14;) {
      const bw = 11 + rand() * 15;
      const bh = h * (0.56 + rand() * 0.26);
      if (rand() < 0.08) { bx += 16; continue; }
      if (bx + bw > x + w - 3) break;
      const c = cols[Math.floor(rand() * cols.length)];
      out += `<rect x="${bx}" y="${base - bh}" width="${bw}" height="${bh}" rx="1.5" fill="${c}"/><rect x="${bx + bw - 3.5}" y="${base - bh}" width="3.5" height="${bh}" fill="${INK}" opacity=".22"/><path d="M${bx + 2} ${base - bh * 0.8}h${bw - 5}M${bx + 2} ${base - bh * 0.2}h${bw - 5}" stroke="#f2d999" stroke-width="1.6" opacity=".75"/>`;
      bx += bw + 1;
    }
    out += `<rect x="${x}" y="${base}" width="${w}" height="9" fill="#94603a"/><rect x="${x}" y="${base + 6}" width="${w}" height="5" fill="${INK}" opacity=".25"/>`;
  }
  return out;
}

const palm = (x, y, s, c, sway = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0C2-60-6-110 8-168l9 2C6-108 12-58 9 0Z" fill="${c}"/><g class="${sway}" style="transform-origin:12px -168px"><path d="M12-168c-30-30-66-24-84 4 30-14 56-10 84-4ZM12-168c-34-8-62 18-66 48 20-28 40-38 66-48ZM12-168c30-32 68-24 84 6-30-16-56-12-84-6ZM12-168c36-6 60 22 62 52-18-30-38-42-62-52ZM12-168c-6-28 8-52 34-56-14 18-22 34-34 56Z" fill="${c}"/></g></g>`;

const mosque = (x, y, s, body = '#eec45c', dome = '#5b8567', shade = 0.18) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-120 0v-66h240V0Z" fill="${body}"/><path d="M30 0v-66h90V0Z" fill="${INK}" opacity="${shade}"/>
  <path d="M-52-66c0-46 52-58 52-82 0 24 52 36 52 82Z" fill="${dome}"/><path d="M8-139c8 18 44 32 44 73H20c6-30-2-50-12-73Z" fill="${INK}" opacity="${shade}"/><path d="M0-148v-22" stroke="${GOLD}" stroke-width="4"/><circle cy="-172" r="5" fill="${GOLD}"/>
  ${[-128, 108].map((m) => `<path d="M${m} 0v-134h22V0Z" fill="${body}"/><path d="M${m + 13} 0v-134h9V0Z" fill="${INK}" opacity="${shade}"/><path d="M${m - 5}-134h32l-16-52Z" fill="${dome}"/><path d="M${m - 5}-94h32v7h-32Z" fill="${dome}"/>`).join('')}
  ${[-84, -44, 56].map((m) => `<path d="M${m} 0v-28q14-22 28 0V0Z" fill="${INK}" opacity=".45"/>`).join('')}<path d="M-16 0v-38q16-26 32 0V0Z" fill="${INK}" opacity=".6"/></g>`;

const stilt = (x, y, s, wall, roof) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-50 0v54M-18 0v60M18 0v60M50 0v54" stroke="#4b3426" stroke-width="7"/><path d="M-62 0v-52H62V0Z" fill="${wall}"/><path d="M20 0v-52h42V0Z" fill="${INK}" opacity=".18"/>
  <path d="M-84-48 -46-104H46L84-48Z" fill="${roof}"/><path d="M14-104h32l38 56H40Z" fill="${INK}" opacity=".18"/><path d="M-50-104l-8-14M50-104l8-14" stroke="${roof}" stroke-width="6"/>
  <path d="M-40-12v-26h20v26ZM26-12v-26h20v26Z" fill="#ffe09a"/><path d="M-10 0v-38H12V0Z" fill="#4b3426"/><path d="M-70 0H70" stroke="#6d4a32" stroke-width="7"/></g>`;

const windowView = (g, P, x, y, w, h, sunX) => `<g><rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" fill="#7a4a2b"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="url(#${g}s)"/><circle cx="${sunX}" cy="${h * 0.42}" r="30" fill="${P.sun}"/><path d="M0 ${h * 0.68}q${w * 0.3}-34 ${w * 0.55}-4t${w * 0.5}-8V${h}H0Z" fill="${P.far}"/><rect y="${h * 0.72}" width="${w}" height="${h}" fill="url(#${g}w)"/>
  ${palm(w * 0.2, h + 6, 0.95, P === TIMES.malam ? '#14263c' : '#566b45', 'sway')}</svg>
  <path d="M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.36}h${w}" stroke="#7a4a2b" stroke-width="9"/>
  <path d="M${x} ${y}h${w}v14${range(6, () => `q${-w / 12} 26 ${-w / 6} 0`)}Z" fill="#94603a"/><rect x="${x - 24}" y="${y + h + 10}" width="${w + 48}" height="14" fill="#94603a"/></g>`;

const lampion = (x, y) => `<g class="lamp" style="transform-origin:${x}px ${y - 90}px"><path d="M${x} ${y - 200}v160" stroke="#4b3426" stroke-width="4"/><path d="M${x - 22} ${y - 32}h44l-8-16h-28Z" fill="#7a4a2b"/><path d="M${x - 20} ${y - 32}h40l-7 46h-26Z" fill="#ffdf8f"/><path d="M${x - 7} ${y - 32}v46M${x + 7} ${y - 32}v46" stroke="#7a4a2b" stroke-width="3"/></g>`;

const paperStack = (x, y) => `<path d="M${x} ${y}l86-8 14 26-92 10Z" fill="#fbf2dc"/><path d="M${x + 14} ${y + 6}l58-5M${x + 18} ${y + 14}l60-6" stroke="${INK}" stroke-width="2.4" opacity=".45"/>`;

const closedBooks = (x, y) => `<path d="M${x} ${y}h104v18H${x}Z" fill="#a5452f"/><path d="M${x + 8} ${y - 17}h90v17h-90Z" fill="#c98f35"/><path d="M${x + 2} ${y - 32}h84v15h-84Z" fill="${INK}"/><path d="M${x + 88} ${y + 3}h16v12h-16ZM${x + 84} ${y - 14}h14v11h-14Z" fill="#fbf2dc"/>`;

const table = (y, c = '#8a5531') => `<path d="M0 ${y}h600v${720 - y}H0Z" fill="${c}"/><path d="M0 ${y}h600v14H0Z" fill="#b87b48"/><path d="M0 ${y + 48}q150-10 300 0t300-2M0 ${y + 86}q200 10 600-4" fill="none" stroke="${INK}" stroke-width="2" opacity=".18"/>`;

const carton = (x, y, w, h, c = '#c99a5f') => `<path d="M${x} ${y}h${w}v${h}H${x}Z" fill="${c}"/><path d="M${x + w * 0.68} ${y}h${w * 0.32}v${h}h${-w * 0.32}Z" fill="${INK}" opacity=".13"/><path d="M${x + w * 0.42} ${y}h${w * 0.14}v${h * 0.4}h${-w * 0.14}Z" fill="#ecd3a0"/><path d="M${x} ${y}h${w}" stroke="#7d5733" stroke-width="3"/>`;

/* ---------- Latar. Tiap latar mengembalikan lapisan belakang dan depan ---------- */

const SETS = {
  perpustakaan: (g, P) => ({
    back: `<rect width="600" height="720" fill="url(#${g}l)"/>${windowView(g, P, 44, 70, 196, 320, 128)}${bookRows(330, 54, 256, 5, 92)}
      <path class="beam" d="M50 90 240 90 600 560 600 720 250 720Z" fill="${P.beam}" opacity="${P.beamO}"/>
      ${range(12, (i) => `<circle class="dust" style="animation-delay:${-i * 0.9}s" cx="${170 + ((i * 83) % 330)}" cy="${240 + ((i * 131) % 330)}" r="${1.8 + (i % 3)}" fill="#fff8dc"/>`)}`,
    fore: `${table(612)}<path d="M20 640h140l20 40H0Z" fill="${INK}" opacity=".18"/>${closedBooks(30, 640)}<path d="M500 600h34v38q-17 10-34 0Z" fill="#27496d"/><path d="M516 604q26-60 52-84-6 50-46 86Z" fill="#fbf2dc"/>`,
  }),

  pelantar: (g, P) => ({
    back: `<rect width="600" height="420" fill="url(#${g}s)"/><circle cx="540" cy="128" r="44" fill="${P.sun}"/><path d="M30 130q34-26 66 0 40-14 58 12H8q2-14 22-12ZM330 86q26-18 50 0 34-8 46 10H312q4-12 18-10Z" fill="#fff" opacity=".4"/>
      <path d="M0 356q120-50 260-26t340-14v60H0Z" fill="${P.far}"/>${mosque(300, 350, 0.62)}
      <rect y="350" width="600" height="220" fill="url(#${g}w)"/><path class="wave" d="M40 392h90M210 380h60M380 400h120M120 440h70M300 452h110M470 470h90" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      ${stilt(76, 392, 1.02, '#b9704a', '#6b3d30')}${stilt(538, 380, 0.92, '#5f8c8a', '#7a4a2b')}`,
    fore0: `<path d="M150 500h300l220 220H-70Z" fill="#a87447"/>${range(8, (i) => { const t = (i + 1) / 9; const y = 500 + 220 * t * t; return `<path d="M${150 - 220 * t * t} ${y}h${300 + 440 * t * t}" stroke="#6d4a32" stroke-width="${2 + t * 4}"/>`; })}<path d="M150 500 0 650M450 500 600 650" stroke="#6d4a32" stroke-width="9"/>${range(4, (i) => `<path d="M${144 - i * 44} ${506 + i * 44}v-${44 + i * 12}M${456 + i * 44} ${506 + i * 44}v-${44 + i * 12}" stroke="#6d4a32" stroke-width="${7 + i * 2}"/>`)}<path d="M150 462 0 570M450 462 600 570" stroke="#8a5531" stroke-width="8"/>`,
    fore: '',
  }),

  beranda: (g, P) => ({
    back: `<rect width="600" height="720" fill="url(#${g}s)"/><path d="M0 330q90-70 200-30t220-26 180 20v240H0Z" fill="${P.far}"/><path d="M0 400q60-60 140-20 60-50 130 0 70-54 150-6 80-40 180 0v200H0Z" fill="${P.land[0]}"/>${palm(118, 470, 1.35, '#5f7446', 'sway')}${palm(520, 460, 1.1, '#6d7f4d', 'sway')}
      <path d="M0 0h600v66H0Z" fill="#7a4a2b"/><path d="M0 62h600v14${range(15, () => 'q-20 36-40 0')}Z" fill="#94603a"/>
      <path d="M0 0h40v720H0ZM560 0h40v720h-40Z" fill="#8a5531"/><path d="M28 0h12v720H28ZM588 0h12v720h-12Z" fill="${INK}" opacity=".2"/>
      <path d="M40 452h520v16H40Z" fill="#94603a"/>${range(13, (i) => `<path d="M${54 + i * 40} 468q14 26 0 48t0 52h14q-14-28 0-50t0-50Z" fill="#8a5531"/>`)}<path d="M40 566h520v154H40Z" fill="#a87447"/>${lampion(300, 190)}`,
    fore: `${table(624)}<g><path d="M66 600h54v26q-27 22-54 0Z" fill="#fbf2dc"/><path d="M120 606q22 0 16 16-6 8-20 6" fill="none" stroke="#fbf2dc" stroke-width="6"/><ellipse cx="93" cy="601" rx="27" ry="6" fill="#9b5a2c"/><path class="steam" d="M84 588q-10-14 0-26t0-26M102 588q-10-14 0-26t0-26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><ellipse cx="93" cy="644" rx="50" ry="8" fill="${INK}" opacity=".2"/></g>${closedBooks(452, 636)}`,
  }),

  toko: (g, P) => ({
    back: `<rect width="600" height="720" fill="url(#${g}l)"/><path d="M0 0h600v70H0Z" fill="#7a4a2b"/>${range(10, (i) => `<path d="M${i * 60} 62h60v40q-30 30-60 0Z" fill="${i % 2 ? '#f6ead2' : '#a5452f'}"/>`)}
      ${[190, 310, 430].map((y, r) => `<rect x="24" y="${y}" width="552" height="13" fill="#7a4a2b"/><rect x="24" y="${y + 13}" width="552" height="8" fill="${INK}" opacity=".16"/>${range(11, (i) => { const x = 36 + i * 50; const k = (i * 5 + r * 3) % 4; const c = ['#27496d', '#c98f35', '#5b7350', '#a5452f'][(i + r) % 4]; return k === 0 ? `<path d="M${x} ${y}v-46q17-14 34 0v46Z" fill="#e9f0e2" opacity=".85"/><path d="M${x} ${y}v-28h34v28Z" fill="${c}"/><rect x="${x + 4}" y="${y - 60}" width="26" height="10" fill="#7a4a2b"/>` : k === 1 ? `<rect x="${x}" y="${y - 52}" width="34" height="52" rx="3" fill="${c}"/><rect x="${x}" y="${y - 36}" width="34" height="18" fill="#f6ead2"/><rect x="${x + 25}" y="${y - 52}" width="9" height="52" fill="${INK}" opacity=".18"/>` : k === 2 ? `<rect x="${x}" y="${y - 32}" width="38" height="32" fill="#c99a5f"/><rect x="${x + 4}" y="${y - 60}" width="30" height="28" fill="${c}"/>` : `<path d="M${x + 6} ${y}v-36q0-8 5-12v-14h12v14q5 4 5 12v36Z" fill="${c}"/>`; })}`).join('')}
      <path class="beam" d="M0 100 120 100 520 720 160 720Z" fill="${P.beam}" opacity="${P.beamO * 0.7}"/>`,
    fore: `${table(606, '#94603a')}<path d="M54 616q-24-4-18-46 8-32 54-32t54 32q6 42-18 46Z" fill="#dcc193"/><path d="M100 540q44 0 44 30 6 42-18 46h-20q18-40-6-76Z" fill="${INK}" opacity=".12"/><ellipse cx="90" cy="542" rx="42" ry="12" fill="#fbf5e4"/><path d="M462 622h100l-14-20h-72ZM506 602v-22M464 580h96l-10 10h-76Z" fill="#27496d" stroke="#27496d" stroke-width="5"/><circle cx="512" cy="612" r="7" fill="${GOLD}"/>`,
  }),

  gudang: (g, P) => ({
    back: `<rect width="600" height="720" fill="#a9825a"/>${range(9, (i) => `<path d="M${i * 70} 0v560" stroke="#7d5a3c" stroke-width="4"/>`)}<rect y="540" width="600" height="180" fill="#6d5140"/>
      <path d="M210 0h180L560 620H40Z" fill="#ffe7a3" opacity=".34"/><path d="M300 0v96" stroke="${INK}" stroke-width="4"/><path d="M262 128q0-34 38-34t38 34Z" fill="${INK}"/><circle class="glow" cx="300" cy="134" r="15" fill="#fff4c2"/>
      ${carton(10, 420, 150, 130)}${carton(30, 310, 116, 110, '#b88750')}${carton(450, 400, 150, 150, '#b88750')}${carton(476, 292, 108, 108)}${carton(120, 470, 90, 80, '#d6ab70')}`,
    fore: `${carton(-10, 600, 230, 130, '#d6ab70')}${carton(420, 620, 200, 110)}`,
  }),

  kantor: (g, P) => ({
    back: `<rect width="600" height="720" fill="#dfd0a9"/><rect y="400" width="600" height="320" fill="#7d9a93"/><path d="M0 396h600v10H0Z" fill="#7a4a2b"/>${windowView(g, P, 60, 86, 190, 220, 130)}
      <rect x="330" y="90" width="220" height="150" fill="#7a4a2b"/><rect x="342" y="102" width="196" height="126" fill="#c99a5f"/><path d="M356 116h54v66h-54ZM424 112h46v52h-46ZM482 122h44v70h-44Z" fill="#fbf2dc"/><path d="M364 130h38M364 142h38M364 154h26M432 126h30M432 138h30M490 138h28M490 150h28M490 162h20" stroke="${INK}" stroke-width="3" opacity=".5"/><circle cx="440" cy="310" r="38" fill="#fbf2dc" stroke="#7a4a2b" stroke-width="8"/><path d="M440 286v24l16 10" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    fore: `${table(608)}${paperStack(60, 628)}${paperStack(420, 640)}<path d="M330 612h56v16h-56Z" fill="#a5452f"/><path d="M350 584h16v28h-16Z" fill="#7a4a2b"/>`,
  }),

  surau: (g, P) => ({
    back: `<rect width="600" height="720" fill="url(#${g}s)"/><circle cx="470" cy="150" r="44" fill="${P.sun}"/><path d="M0 390q160-70 320-30t280-20v120H0Z" fill="${P.far}"/><rect y="410" width="600" height="60" fill="url(#${g}w)"/><path d="M0 450q150-30 300-14t300-6v290H0Z" fill="${P.land[0]}"/>${mosque(300, 470, 1.55)}<path d="M276 468h48l120 252H150Z" fill="#ecd3a0"/><path d="M0 560q80-40 200 160H0ZM600 540q-90-20-150 180h150Z" fill="${P.land[1]}"/>${palm(56, 600, 1.7, '#4c5f45', 'sway')}${palm(556, 590, 1.45, '#4c5f45', 'sway')}`,
    fore: '',
  }),

  simpang: (g, P) => ({
    back: `<rect width="600" height="720" fill="url(#${g}s)"/><circle cx="300" cy="236" r="60" fill="${P.sun}"/><path d="M60 130q40-28 76 0 44-14 62 14H34q4-16 26-14ZM420 92q26-18 50 0 34-8 46 12H402q4-14 18-12Z" fill="#fff" opacity=".4"/>
      <path d="M0 320q130-70 290-30t310-34v110H0Z" fill="${P.far}"/>${mosque(118, 316, 0.34)}<rect y="326" width="600" height="44" fill="url(#${g}w)"/>
      <path d="M0 362q140-40 300-18t300-14v390H0Z" fill="${P.land[0]}"/><path d="M0 470q120-60 230 10T0 720ZM600 450q-130-50-240 30t240 240Z" fill="${P.land[1]}"/>
      <path d="M238 720C262 620 262 560 196 500 130 450 70 420 6 402l10-14C100 404 190 440 262 500c14-54 20-90 22-142h26c4 52 12 90 26 142 70-60 160-98 250-116l10 14C520 420 440 456 392 504 340 560 344 620 372 720Z" fill="#f0d9a6"/>
      <path d="M300 560c20 40 30 100 28 160h44C344 620 340 560 392 504 350 520 316 530 300 560Z" fill="#a87447" opacity=".22"/>${palm(48, 480, 1.25, '#566b45', 'sway')}${palm(566, 520, 1.5, '#4c5f45', 'sway')}
      <g><path d="M452 660V474" stroke="#6d4a32" stroke-width="13"/><path d="M452 484h78l20 16-20 16h-78ZM458 528h-86l-20 16 20 16h86Z" fill="#94603a"/><path d="M452 484h78l5 5h-83ZM458 528h-86l-5 5h91Z" fill="#c58b55"/></g>`,
    fore: '',
  }),
};

/* ---------- Tokoh ---------- */

const POSES = {
  down: { l: [-106, 110, -94, 220], r: [106, 110, 94, 220] },
  book: { l: [-116, 120, -46, 158], r: [116, 120, 46, 158], prop: 'book' },
  phone: { l: [-106, 110, -94, 220], r: [124, 110, 48, 62], prop: 'phone' },
  think: { l: [-118, 130, 56, 128], r: [104, 118, 22, -8] },
  explain: { l: [-130, 100, -120, 14], r: [106, 120, 60, 130] },
  open: { l: [-134, 96, -138, 20], r: [134, 96, 138, 20] },
  heart: { l: [-106, 110, -94, 220], r: [116, 116, -6, 74] },
  box: { l: [-118, 110, -66, 156], r: [118, 110, 66, 156], prop: 'box' },
  paper: { l: [-118, 120, -44, 128], r: [118, 120, 44, 128], prop: 'paper' },
  fold: { l: [-118, 124, 50, 118], r: [118, 128, -50, 134] },
};

const HANDPROPS = {
  book: `<path d="M-84 158Q-42 134 0 154 42 134 84 158v-58Q42 78 0 98-42 78-84 100Z" fill="#27496d"/><path d="M-78 150Q-40 128 0 148 40 128 78 150V96Q40 74 0 94-40 74-78 96Z" fill="#fbf2dc"/><path d="M0 94v54Q40 128 78 150V96Q40 74 0 94Z" fill="${INK}" opacity=".08"/><path d="M-64 104q28-12 52-2M-64 116q28-12 52-2M-64 128q28-12 52-2M12 102q26-10 52 2M12 114q26-10 52 2" stroke="${INK}" stroke-width="2.4" fill="none" opacity=".5"/>`,
  phone: `<rect x="26" y="4" width="40" height="70" rx="7" fill="${INK}" transform="rotate(-8 46 40)"/><rect x="31" y="11" width="30" height="54" rx="3" fill="#d8ecea" transform="rotate(-8 46 40)"/>`,
  box: `<path d="M-70 76h140v88H-70Z" fill="#c99a5f"/><path d="M26 76h44v88H26Z" fill="${INK}" opacity=".13"/><path d="M-12 76h24v36h-24Z" fill="#ecd3a0"/>`,
  paper: `<path d="M-46 62h92v84h-92Z" fill="#fbf2dc"/><path d="M-32 80h62M-32 94h62M-32 108h62M-32 122h38" stroke="${INK}" stroke-width="3" opacity=".5"/>`,
};

const MOUTHS = {
  calm: 'M-11-46q11 5 22 0', smile: 'M-15-49q15 17 30 0', think: 'M-9-45q9 2 18-1',
  worried: 'M-12-42q12-9 24 0', sad: 'M-13-40q13-12 26 0', talk: null,
};
const BROWS = {
  calm: 'M-27-92q11-6 20-1M7-93q9-5 20 1', smile: 'M-27-94q11-8 20-2M7-96q9-6 20 2', think: 'M-27-92q11-4 20 2M7-99q10-5 20 2',
  worried: 'M-28-89q9-9 20-8M8-97q11-1 20 8', sad: 'M-28-87q9-9 20-9M8-96q11 0 20 9', talk: 'M-27-94q11-7 20-2M7-96q9-5 20 2',
};

function figure(c, { x = 300, y = 400, s = 1.16, flip = false, pose = 'down', mood = 'calm', look = 0 }) {
  const P = POSES[pose] || POSES.down;
  const skin = c.skin || '#c98d5f';
  const top = c.top || '#27496d';
  const dark = `color-mix(in srgb, ${top} 76%, ${INK})`;
  const skinD = `color-mix(in srgb, ${skin} 80%, #7a3d28)`;
  const hair = c.hair || '#231d24';
  const arm = ([ex, ey, hx, hy], side) => {
    const d = `M${side * 78} 34Q${ex} ${ey} ${hx} ${hy}`;
    return `<path d="${d}" fill="none" stroke="${dark}" stroke-width="45" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${top}" stroke-width="38" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="20" fill="${dark}"/><ellipse cx="${hx + (0 - hx) * 0.08}" cy="${hy - (pose === 'down' ? -14 : 9)}" rx="16" ry="18" fill="${skin}"/>`;
  };
  const outfits = {
    melayu: `<path d="M-32-16Q0 6 32-16v14Q0 20-32-2Z" fill="${c.trim || GOLD}"/><path d="M-7 6h14v104H-7Z" fill="${dark}"/><circle cy="26" r="4" fill="${GOLD}"/><circle cy="54" r="4" fill="${GOLD}"/><circle cy="82" r="4" fill="${GOLD}"/>`,
    kemeja: `<path d="M-32-16 0 26 32-16 22-26H-22Z" fill="${skinD}"/><path d="M-36-18-26-28 2 24-20 40ZM36-18 26-28-2 24 20 40Z" fill="${c.trim || top}" stroke="${dark}" stroke-width="3"/><path d="M0 28v300" stroke="${dark}" stroke-width="3"/>`,
    jaket: `<path d="M-34-16Q0 14 34-16L40 340H-40Z" fill="${c.trim || '#f3e2ba'}"/><path d="M-30-16Q0 12 30-16l-5-8H-25Z" fill="${skinD}"/><path d="M-34-18-48-6-30 60-40 340M34-18 48-6 30 60 40 340" stroke="${dark}" stroke-width="7" fill="none"/>`,
    kerudung: '',
  };
  const heads = {
    rapi: `<path d="M-45-72C-54-124-22-146 8-140 44-136 52-104 45-72 42-88 38-100 30-108 8-98-20-100-32-108-40-98-43-86-45-72Z" fill="${hair}"/><path d="M-26-126q24-10 48 2" stroke="#fff" stroke-width="4" fill="none" opacity=".16" stroke-linecap="round"/>`,
    ikal: `<path d="M-46-74q-4-30 8-44h76q12 14 8 44-4-18-12-28H-34q-8 10-12 28Z" fill="${hair}"/>${[[-38, -108, 16], [-26, -126, 18], [-4, -134, 19], [18, -130, 18], [36, -114, 16], [-18, -108, 13], [6, -112, 14], [26, -106, 11]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${hair}"/>`).join('')}<path d="M-14-140q12-8 24 0" stroke="#fff" stroke-width="4" fill="none" opacity=".16" stroke-linecap="round"/>`,
    peci: `<path d="M-45-74q-3-20 2-34h86q5 14 2 34-4-14-8-20h-74q-4 6-8 20Z" fill="${hair}"/><path d="M-46-98-40-150Q0-164 40-150L46-98Q0-114-46-98Z" fill="#17202f"/><path d="M14-157q18 2 26 7l6 52q-14-5-28-7Z" fill="#000" opacity=".28"/><path d="M-36-144Q0-155 36-144" stroke="#fff" stroke-width="3" fill="none" opacity=".18"/>`,
    kerudung: '',
  };
  const hijab = c.head === 'kerudung';
  const veil = c.veil || '#7b4a5a';
  const veilD = `color-mix(in srgb, ${veil} 74%, ${INK})`;
  const face = `<g transform="translate(${look} 0)"><g class="blink" style="transform-origin:0 -76px"><ellipse cx="-17" cy="-76" rx="4" ry="5" fill="${INK}"/><ellipse cx="17" cy="-76" rx="4" ry="5" fill="${INK}"/></g>
    <path d="${BROWS[mood] || BROWS.calm}" stroke="${c.greyBrow ? '#8b8580' : hair}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M1-74q7 11-3 14" stroke="${skinD}" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="-26" cy="-60" rx="8" ry="5" fill="#c4573c" opacity=".22"/><ellipse cx="26" cy="-60" rx="8" ry="5" fill="#c4573c" opacity=".22"/>
    ${c.beard ? `<path d="M-41-70q2 58 41 62 39-4 41-62-6 18-18 14-10-8-23-4-13-4-23 4-12 4-18-14Z" fill="${c.beard}"/>` : ''}
    ${MOUTHS[mood] ? `<path d="${MOUTHS[mood]}" stroke="#8a3b2c" stroke-width="4" fill="none" stroke-linecap="round"/>` : '<ellipse cy="-44" rx="9" ry="6.5" fill="#7a2f26"/><path d="M-6-47q6-2 12 0" stroke="#fff" stroke-width="3"/>'}
    ${c.glasses ? `<g fill="#fff" fill-opacity=".2" stroke="#5a4632" stroke-width="3"><circle cx="-17" cy="-75" r="13"/><circle cx="17" cy="-75" r="13"/><path d="M-4-76q4-4 8 0M-30-77l-12-3M30-77l12-3" fill="none"/></g>` : ''}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-30-14C-70-4-92 12-96 60L-100 360H100L96 60C92 12 70-4 30-14Z" fill="${top}"/><path d="M34-14C70-4 92 12 96 60l4 300H40q22-190-6-374Z" fill="${INK}" opacity=".16"/>
    <path d="M-20-40h40v26Q0 8-20-14Z" fill="${skinD}"/>${outfits[c.outfit] ?? ''}
    ${hijab ? `<path d="M-60-60C-66-150 66-150 60-60 62-10 92 20 84 92 30 128-40 126-86 88-92 20-62-8-60-60Z" fill="${veil}"/><path d="M34-126C76-104 54-40 64-14 78 14 90 40 84 92 62 108 42 114 22 116 56 40 46-60 34-126Z" fill="${INK}" opacity=".18"/><path d="M-34-22Q-10 44-62 92M-24-14Q14 40 40 100" stroke="${veilD}" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<ellipse cx="-44" cy="-72" rx="8" ry="12" fill="${skinD}"/><ellipse cx="44" cy="-72" rx="8" ry="12" fill="${skinD}"/>`}
    <path d="M-43-84C-43-130 43-130 43-84 43-46 24-18 0-18S-43-46-43-84Z" fill="${skin}"/><path d="M20-114C36-108 43-98 43-84 43-46 24-18 0-18 28-40 32-80 20-114Z" fill="${skinD}" opacity=".5"/>
    ${face}${hijab ? `<path d="M-46-70C-50-134 50-134 46-70 40-112 24-116 0-116S-40-112-46-70Z" fill="${veilD}"/>` : heads[c.head] || heads.rapi}
    ${arm(P.l, -1)}${P.prop ? HANDPROPS[P.prop] : ''}${arm(P.r, 1)}
    ${P.prop ? `<ellipse cx="${P.l[2]}" cy="${P.l[3] - 9}" rx="14" ry="11" fill="${skin}"/>` : ''}</g>`;
}

// Sosok utuh dari belakang, untuk sampul dan adegan pemandangan.
function back(c, { x = 300, y = 640, s = 1 }) {
  const top = c.top;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="26" cy="2" rx="62" ry="9" fill="${INK}" opacity=".28"/>
    <path d="M-24-88h48l-3 88H4L0-56-4 0h-17Z" fill="#33302f"/><path d="M-32-176q32-14 64 0l5 98q-37 8-74 0Z" fill="${top}"/><path d="M10-181q14 1 22 5l5 98q-13 3-24 4Z" fill="${INK}" opacity=".2"/>
    <path d="M-30-168q-18 34-14 74M30-168q20 30 6 62" stroke="${top}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M22-124h30v38H22Z" fill="#a5452f"/><path d="M22-90h30v5H22Z" fill="#fbf2dc"/><circle cx="-44" cy="-86" r="8" fill="${c.skin}"/><circle cx="36" cy="-100" r="8" fill="${c.skin}"/>
    <path d="M-9-192h18v18H-9Z" fill="${c.skin}"/><ellipse cy="-212" rx="23" ry="26" fill="${c.hair || '#231d24'}"/><ellipse cx="-23" cy="-208" rx="4" ry="7" fill="${c.skin}"/><ellipse cx="23" cy="-208" rx="4" ry="7" fill="${c.skin}"/></g>`;
}

/* ---------- API ---------- */

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function drawArt(art, characters = {}) {
  if (!art) return '';
  if (art.image) return `<img src="${esc(art.image)}" alt="${esc(art.alt || '')}">`;
  const g = `g${++serial}`;
  const P = TIMES[art.time] || TIMES.sore;
  const set = (SETS[art.set] || SETS.simpang)(g, P);
  const cast = (art.cast || []).filter((m) => characters[m.as]).map((m) => (m.pose === 'back' ? back : figure)(characters[m.as], m)).join('');
  const tint = (o) => (o ? `<rect width="600" height="720" fill="#14274a" opacity="${o}"/>` : '');
  const indoor = ['perpustakaan', 'beranda', 'gudang', 'kantor', 'toko'].includes(art.set);
  return `<svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(art.alt || '')}"><defs>${lg(`${g}s`, P.sky)}${lg(`${g}w`, P.sea)}${lg(`${g}l`, P.wall)}<radialGradient id="${g}o"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    ${set.back}${set.fore0 || ''}${tint(P.tint * 1.25)}${art.time === 'malam' && indoor ? `<circle class="glow" cx="330" cy="400" r="360" fill="url(#${g}o)"/>` : ''}${cast}${set.fore}${tint(P.tint * 0.4)}</svg>`;
}

// Panorama Pulau Penyengat untuk beranda.
export function drawPanorama() {
  const g = `g${++serial}`;
  const P = TIMES.sore;
  return `<svg viewBox="0 0 1600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${lg(`${g}s`, P.sky)}${lg(`${g}w`, ['#f0d69b', '#3f7f85'])}</defs>
    <rect width="1600" height="640" fill="url(#${g}s)"/><circle cx="1165" cy="250" r="92" fill="#fff6d2"/><circle cx="1165" cy="250" r="150" fill="#fff6d2" opacity=".28"/>
    <path d="M1180 130q50-34 96 0 60-18 84 18h-212q4-22 32-18ZM640 96q34-24 66 0 46-12 60 14H612q4-18 28-14Z" fill="#fff" opacity=".45"/>
    <path d="M300 420q260-110 560-60t740-60v140H300Z" fill="#d8b283"/><path d="M620 430q200-80 420-44t560-40v110H620Z" fill="#a9a064"/>
    ${palm(760, 420, 0.8, '#6d7f4d', 'sway')}${palm(925, 418, 0.6, '#5f7446', 'sway')}${palm(985, 420, 0.72, '#6d7f4d', 'sway')}${mosque(1165, 420, 1.12)}
    <rect y="414" width="1600" height="230" fill="url(#${g}w)"/><path d="M1085 424h160l60 216h-290Z" fill="#fff6d2" opacity=".35"/>
    <path class="wave" d="M120 470h130M420 456h90M720 480h150M1140 462h110M1420 500h120M300 530h170M880 548h150M620 590h190M1180 580h180M60 600h140" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>
    ${stilt(1425, 452, 1.3, '#b9704a', '#6b3d30')}${stilt(1550, 470, 1.6, '#5f8c8a', '#7a4a2b')}${stilt(700, 440, 0.9, '#c98f55', '#6b3d30')}
    <g class="boat"><path d="M500 500q80 34 180 0l-18 34q-70 16-140 0Z" fill="#6b3d30"/><path d="M500 500q80 34 180 0l-4 8q-86 30-172 0Z" fill="${GOLD}"/><path d="M588 512V380" stroke="#4b3426" stroke-width="7"/><path d="M596 384q74 50 60 114-34-12-60-6ZM580 400q-46 46-48 94 26-8 48-4Z" fill="#fbf2dc"/><path d="M596 384q74 50 60 114l-16-4q0-60-44-110Z" fill="${INK}" opacity=".14"/></g></svg>`;
}

const LAMP = (broken) => `<svg viewBox="0 0 160 150" aria-hidden="true"><ellipse cx="80" cy="134" rx="58" ry="7" fill="${INK}" opacity=".16"/><path d="M50 60 62 16h36l12 44Z" fill="${broken ? '#d8b56c' : '#f0c04f'}"/><path d="M88 16h10l12 44H94Z" fill="${INK}" opacity=".16"/><path d="M76 60h8v52h-8Z" fill="#7a4a2b"/><path d="M48 130q0-20 32-20t32 20Z" fill="#a5452f"/>
  ${broken ? `<path d="M70 110l8 7-5 6 9 7" fill="none" stroke="#fbf2dc" stroke-width="4"/><path d="M110 128q18 6 26-6" fill="none" stroke="${INK}" stroke-width="5"/><path d="M136 122l10-9M136 122l12 0M136 122l8 8" stroke="#c98f35" stroke-width="2.6"/><path d="M92 32l10 12-6 8" fill="none" stroke="${INK}" stroke-width="3"/>` : `<path d="M110 128q22 8 44-4" fill="none" stroke="${INK}" stroke-width="5"/><path d="M36 26l-12-8M32 44H18M124 26l12-8M128 44h14" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`}</svg>`;

const PROPS = { lampu: () => LAMP(false), 'lampu-rusak': () => LAMP(true) };
export const drawProp = (name) => PROPS[name]?.() || '';

// Daftar nama yang sah, dipakai oleh scripts/check-stories.mjs.
export const ART_NAMES = { sets: Object.keys(SETS), times: Object.keys(TIMES), poses: [...Object.keys(POSES), 'back'], moods: Object.keys(MOUTHS), props: Object.keys(PROPS) };
