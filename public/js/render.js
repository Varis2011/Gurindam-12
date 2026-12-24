// Mengubah data cerita menjadi HTML. Satu perender untuk semua cerita.
import { drawArt, drawProp, drawPanorama } from './art.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rich = (t) => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const para = (t) => `<p>${rich(t)}</p>`;

/* ---------- Blok isi adegan. Efek dipilih lewat `effect` di data ---------- */

const verseLines = (lines) => lines.map((l, i) => `<span class="line" style="--i:${i}">${esc(l)}</span>`).join(' ');

function verse(story, { verse: id, effect = 'lines', lineDelayMs }) {
  const lines = story.verses[id];
  const delay = lineDelayMs ?? story.animation?.lineDelayMs ?? 420;
  const caption = `<figcaption>${rich(story.verseSource)}</figcaption>`;
  if (effect === 'open-book') {
    const half = Math.ceil(lines.length / 2);
    const span = (from, to) => lines.slice(from, to).map((l, i) => `<span class="line" style="--i:${from + i}">${esc(l)}</span>`).join(' ');
    return `<figure class="verse open-book" style="--line-delay:${delay}ms"><blockquote>
      <span class="leaf"><span class="leaf-front" aria-hidden="true"></span><span class="leaf-back">${span(0, half)}</span></span>
      <span class="page">${span(half)}</span></blockquote>${caption}</figure>`;
  }
  return `<figure class="verse lines" style="--line-delay:${delay}ms"><blockquote>${verseLines(lines)}</blockquote>${caption}</figure>`;
}

const compare = (_, { left, right, effect = 'reveal' }) => `<div class="compare fx-${effect}">${[left, right].map((c) => `<figure>${drawProp(c.prop)}<figcaption><b>${esc(c.label)}</b>${rich(c.text)}</figcaption></figure>`).join('')}</div>`;

const message = (_, { from, lines, effect = 'slide-in' }) => `<div class="message fx-${effect}" role="group" aria-label="Pesan dari ${esc(from)}"><b>${esc(from)}</b>${lines.map(para).join('')}</div>`;

const BLOCKS = { verse, compare, message };
const block = (story, b) => (typeof b === 'string' ? para(b) : BLOCKS[b.type]?.(story, b) ?? '');

/* ---------- Kemajuan ---------- */

function depth(story, id, seen = []) {
  const s = story.scenes[id];
  if (!s || seen.includes(id)) return 0;
  const next = s.choices ? s.choices.map((c) => c.to) : s.next ? [s.next] : [];
  return (s.choices ? 1 : 0) + Math.max(0, ...next.map((n) => depth(story, n, [...seen, id])));
}

export function progress(story, trail) {
  const id = trail.at(-1);
  const before = trail.slice(0, -1).filter((t) => story.scenes[t].choices).length;
  return { current: before + (story.scenes[id].choices ? 1 : 0), total: before + depth(story, id) };
}

/* ---------- Halaman ---------- */

export const cover = (story) => `<div class="cover" aria-hidden="true"><div class="cover-art">${drawArt(story.cover, story.characters)}</div><div class="cover-title">${esc(story.title)}</div></div>`;

export const homeView = (catalog) => `<main class="view home">
  <header class="hero">${drawPanorama()}<div class="hero-text"><h1 tabindex="-1">Gurindam Dua Belas</h1><p>Persimpanan yang indah-indah,<br>Yaitulah ilmu yang memberi faedah.</p><small>Raja Ali Haji</small></div></header>
  <section class="shelf" aria-label="Daftar Cerita">${catalog.map((s) => `<article class="story-card">
    <a class="cover-link" href="/cerita/${s.slug}" data-open tabindex="-1" aria-hidden="true">${cover(s)}</a>
    <div class="story-info"><h2>${esc(s.title)}</h2><p>${esc(s.synopsis)}</p><a class="btn primary" href="/cerita/${s.slug}" data-open aria-label="Mulai Cerita: ${esc(s.title)}">Mulai Cerita</a></div></article>`).join('')}</section>
</main>`;

export const missingView = () => `<main class="view missing"><h1 tabindex="-1">Halaman ini tidak ditemukan</h1><p>Cerita yang kamu cari belum ada di perpustakaan.</p><a class="btn primary" href="/">Daftar Cerita</a></main>`;

export function storyView(story, trail) {
  const scene = story.scenes[trail.at(-1)];
  const { current, total } = progress(story, trail);
  const end = scene.ending;
  const body = scene.body.map((b) => block(story, b)).join('');
  const back = trail.length > 1 ? '<button class="btn quiet" data-act="back">Halaman sebelumnya</button>' : '';

  let content;
  if (end) {
    content = `<p class="kicker">Akhir Cerita</p><h1 tabindex="-1">${esc(end.title)}</h1><div class="prose">${body}</div>
      ${verse(story, { verse: end.verse, effect: end.effect || 'lines' })}
      <section class="reflection"><h2>Renungan</h2>${para(end.reflection)}</section>
      ${story.epilogue ? `<details><summary>Baca penutup cerita</summary>${story.epilogue.map(para).join('')}</details>` : ''}
      <div class="actions end-actions"><button class="btn primary" data-act="retry">Ulangi Pilihan Terakhir</button><button class="btn" data-act="restart">Mulai dari Awal</button><a class="btn" href="/">Daftar Cerita</a></div>`;
  } else if (scene.choices) {
    content = `<div class="prose">${body}</div><p class="kicker">Persimpangan ${current} dari ${total}</p><h1 class="question" tabindex="-1">${esc(scene.question)}</h1>
      <div class="choices" role="group" aria-label="Pilihan">${scene.choices.map((c, i) => `<button class="choice" data-act="choose" data-index="${i}">${esc(c.label)}</button>`).join('')}</div>
      <div class="actions">${back}</div>`;
  } else {
    content = `<h1 tabindex="-1">${esc(scene.heading)}</h1><div class="prose">${body}</div><div class="actions"><button class="btn primary" data-act="next">Lanjut</button>${back}</div>`;
  }

  return `<div class="view story${end ? ' is-end' : ''}${scene.choices ? ' is-choice' : ''}">
    <header class="bar"><a href="/">Daftar Cerita</a><span class="bar-title">${esc(story.title)}</span><span class="knots" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i < current ? 'on' : ''}"></i>`).join('')}</span></header>
    <main class="book"><div class="plate"><div class="plate-art">${drawArt(scene.art, story.characters)}</div></div><article class="sheet">${content}</article></main></div>`;
}
