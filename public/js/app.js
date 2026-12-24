// Navigasi, transisi, dan pengaman ketukan cepat.
// Posisi pembaca disimpan di history.state.trail (daftar adegan yang sudah dibuka), sehingga
// tombol Kembali peramban dan muat ulang halaman tetap bekerja. Tautan langsung selalu mulai dari awal.
import catalog from '../stories/catalog.js';
import { homeView, storyView, missingView, cover } from './render.js';

const app = document.getElementById('app');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const NAV_MAX = 340; // batas sorotan pilihan + transisi, dalam ms
const REPEAT_MS = 350; // ketukan ganda di titik yang sama dalam jangka ini diabaikan

let current = null; // { type, story, trail }
let pending = 0; // timer pilihan yang sedang disorot
let lastTap = { t: -Infinity, x: 0, y: 0 };

history.scrollRestoration = 'manual';

/* ---------- Rute ---------- */

function validTrail(story, trail) {
  if (!Array.isArray(trail) || trail[0] !== story.start) return false;
  return trail.every((id, i) => {
    if (!Object.hasOwn(story.scenes, id)) return false;
    if (!i) return true;
    const prev = story.scenes[trail[i - 1]];
    return prev.next === id || !!prev.choices?.some((c) => c.to === id);
  });
}

function readRoute() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/index.html') return { type: 'home' };
  const story = catalog.find((s) => path === `/cerita/${s.slug}`);
  if (!story) return { type: 'missing' };
  const trail = history.state?.trail;
  return { type: 'story', story, trail: validTrail(story, trail) ? trail : [story.start] };
}

function go(url, state, fx) {
  history.pushState(state, '', url);
  show(fx);
}
const goTrail = (trail, fx) => go(`/cerita/${current.story.slug}`, { trail }, fx);

/* ---------- Tampilan dan transisi ---------- */

function show(fx = {}) {
  clearTimeout(pending);
  pending = 0;
  const first = !current;
  current = readRoute();
  document.querySelectorAll('.leaving, .flying').forEach((n) => n.remove());

  const old = app.firstElementChild;
  const rect = old?.getBoundingClientRect();
  app.innerHTML = current.type === 'home' ? homeView(catalog) : current.type === 'story' ? storyView(current.story, current.trail) : missingView();
  document.body.dataset.view = current.type;
  document.title = current.type === 'story' ? `${current.story.title} | Gurindam Dua Belas` : 'Gurindam Dua Belas';
  scrollTo(0, 0);
  if (first) return;
  app.querySelector('h1')?.focus({ preventScroll: true });
  if (!reduced.matches && old) leave(old, rect, fx);
}

function leave(old, rect, { kind = 'crossfade', ms = 280, coverEl, coverRect }) {
  old.classList.add('leaving');
  old.inert = true;
  old.setAttribute('aria-hidden', 'true');
  Object.assign(old.style, { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px` });
  document.body.append(old);
  const opts = { duration: ms, easing: 'ease-in-out', fill: 'forwards' };
  const sheet = old.querySelector('.sheet');

  if (kind === 'page-turn' && sheet) {
    old.style.zIndex = 4; // di bawah bilah atas
    old.querySelector('.plate').animate({ opacity: [1, 0] }, opts);
    sheet.animate([
      { transform: 'perspective(2200px) rotateY(0)', opacity: 1 },
      { transform: 'perspective(2200px) rotateY(-55deg)', opacity: 1, offset: 0.65 },
      { transform: 'perspective(2200px) rotateY(-88deg)', opacity: 0 },
    ], { ...opts, easing: 'ease-in' });
  } else old.animate({ opacity: [1, 0] }, opts);

  if (kind === 'cover') {
    coverEl.style.visibility = 'hidden';
    flyCover(coverRect, ms);
  }
  setTimeout(() => old.remove(), ms + 20);
}

// Sampul terangkat dari rak, bergerak ke tengah, lalu terbuka ke halaman cerita.
function flyCover(from, ms) {
  const book = app.querySelector('.book').getBoundingClientRect();
  const scale = Math.min(book.height, innerHeight * 0.86) / from.height;
  const wide = innerWidth > 860;
  const x = (wide ? book.left + book.width / 2 : (innerWidth - from.width * scale) / 2) - from.left;
  const y = book.top - from.top;
  const el = document.createElement('div');
  el.className = 'flying';
  el.innerHTML = cover(current.story);
  Object.assign(el.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(el);
  const at = (k, deg) => `perspective(2000px) translate(${x * k}px, ${y * k}px) scale(${1 + (scale - 1) * k}) rotateY(${deg}deg)`;
  el.animate([
    { transform: at(0, 0), opacity: 1 },
    { transform: at(0.7, -20), opacity: 1, offset: 0.45 },
    { transform: at(1, -100), opacity: 0.9, offset: 0.95 },
    { transform: at(1, -105), opacity: 0 },
  ], { duration: ms, easing: 'ease-in-out', fill: 'forwards' });
  setTimeout(() => el.remove(), ms + 20);
}

/* ---------- Tindakan ---------- */

function timing(scene) {
  const a = { transition: 'page-turn', transitionMs: 220, highlightMs: 110, ...current.story.animation, ...scene.animation };
  const highlight = reduced.matches ? 0 : Math.min(a.highlightMs, 160);
  return { kind: a.transition, highlight, ms: Math.min(a.transitionMs, NAV_MAX - highlight) };
}

const actions = {
  next(scene, fx) { goTrail([...current.trail, scene.next], fx); },
  back(_, fx) { goTrail(current.trail.slice(0, -1), { ...fx, kind: 'crossfade' }); },
  restart(_, fx) { goTrail([current.story.start], { ...fx, kind: 'crossfade' }); },
  retry(_, fx) {
    const at = current.trail.findLastIndex((id) => current.story.scenes[id].choices);
    goTrail(current.trail.slice(0, at + 1), { ...fx, kind: 'crossfade' });
  },
  choose(scene, fx, button) {
    const to = scene.choices[button.dataset.index].to;
    button.classList.add('picked');
    button.parentElement.classList.add('locked');
    const trail = [...current.trail, to];
    if (!fx.highlight) return goTrail(trail, fx);
    pending = setTimeout(() => goTrail(trail, fx), fx.highlight);
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest?.('a[href^="/"], button[data-act]');
  if (!el || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (el.closest('.leaving')) return;

  // e.detail bernilai 0 untuk papan ketik; pengaman jarak hanya untuk mouse dan sentuhan.
  const now = performance.now();
  if (e.detail && now - lastTap.t < REPEAT_MS && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) return;

  // Satu pilihan hanya memajukan cerita satu kali. Pindah halaman lewat tautan tetap boleh.
  if (pending && el.dataset.act) return;
  if (e.detail) lastTap = { t: now, x: e.clientX, y: e.clientY };

  if (el.dataset.act) {
    const scene = current.story.scenes[current.trail.at(-1)];
    actions[el.dataset.act](scene, timing(scene), el);
  } else if (el.pathname !== location.pathname) {
    const coverEl = 'open' in el.dataset && el.closest('.story-card').querySelector('.cover');
    go(el.pathname, null, coverEl ? { kind: 'cover', ms: NAV_MAX, coverEl, coverRect: coverEl.getBoundingClientRect() } : {});
  }
});

// Menahan Enter atau Spasi tidak boleh melompati halaman.
document.addEventListener('keydown', (e) => {
  if (e.repeat && (e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a, button')) e.preventDefault();
});

addEventListener('popstate', () => show());
show();
