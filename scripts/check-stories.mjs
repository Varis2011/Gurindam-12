// Memeriksa setiap cerita di katalog: tautan adegan, bait, ilustrasi, dan seluruh jalur sampai akhir.
import catalog from '../public/stories/catalog.js';
import { ART_NAMES } from '../public/js/art.js';

let failed = false;
const slugs = new Set();
for (const story of catalog) {
  const errors = [];
  const need = (ok, msg) => ok || errors.push(msg);
  need(/^[a-z0-9-]+$/.test(story.slug || ''), 'slug tidak sah');
  need(!slugs.has(story.slug), 'slug dipakai lebih dari satu kali');
  slugs.add(story.slug);
  for (const key of ['title', 'synopsis', 'cover', 'start', 'scenes']) need(story[key], `${key} belum diisi`);

  const art = (a, id) => {
    if (!a || a.image) return need(a?.alt, `${id}: ilustrasi tanpa alt`);
    need(a.alt, `${id}: ilustrasi tanpa alt`);
    need(ART_NAMES.sets.includes(a.set), `${id}: latar "${a.set}" tidak ada`);
    need(!a.time || ART_NAMES.times.includes(a.time), `${id}: waktu "${a.time}" tidak ada`);
    for (const m of a.cast || []) {
      need(story.characters?.[m.as], `${id}: tokoh "${m.as}" tidak ada`);
      need(ART_NAMES.poses.includes(m.pose), `${id}: pose "${m.pose}" tidak ada`);
      need(ART_NAMES.moods.includes(m.mood) || m.pose === 'back', `${id}: ekspresi "${m.mood}" tidak ada`);
    }
  };
  art(story.cover, 'cover');

  for (const [id, s] of Object.entries(story.scenes)) {
    art(s.art, id);
    need([s.next, s.choices, s.ending].filter(Boolean).length === 1, `${id}: harus punya tepat satu dari next, choices, ending`);
    need(s.heading || s.question || s.ending?.title, `${id}: tanpa judul`);
    for (const to of s.choices ? s.choices.map((c) => c.to) : s.next ? [s.next] : []) need(story.scenes[to], `${id}: menuju adegan "${to}" yang tidak ada`);
    for (const v of [...s.body.filter((b) => b.type === 'verse').map((b) => b.verse), ...(s.ending ? [s.ending.verse] : [])]) need(story.verses?.[v]?.length, `${id}: bait "${v}" tidak ada`);
  }

  const seen = new Set();
  const paths = [];
  const walk = (id, picks, trail) => {
    const s = story.scenes[id];
    if (!s) return;
    if (trail.includes(id)) return need(false, `${id}: jalur berputar`);
    seen.add(id);
    const t = [...trail, id];
    if (s.ending) paths.push({ picks, code: s.ending.code, id });
    else if (s.choices) s.choices.forEach((c) => walk(c.to, [...picks, c.id], t));
    else walk(s.next, picks, t);
  };
  walk(story.start, [], []);
  for (const id of Object.keys(story.scenes)) need(seen.has(id), `${id}: tidak dapat dicapai`);

  console.log(`\n${story.title}: ${seen.size} adegan, ${new Set(paths.map((p) => p.id)).size} akhir`);
  for (const p of paths) console.log(`  ${p.picks.join(' > ')}  (${p.picks.length} pilihan)  ${story.scenes[p.id].ending.title}`);
  if (errors.length) { failed = true; errors.forEach((e) => console.error('  GALAT', e)); }
}
process.exit(failed ? 1 : 0);
