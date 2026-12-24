# Gurindam Dua Belas

Perpustakaan cerita interaktif berbahasa Indonesia. Situs statis (HTML, CSS, JavaScript) tanpa dependensi dan tanpa proses build.

## Menjalankan

Perlu Node.js 18 atau lebih baru.

```
npm start
```

Buka http://localhost:4173. Untuk port lain, atur variabel lingkungan `PORT`.

`npm run check` memeriksa semua cerita: tautan antaradegan, nama bait dan ilustrasi, serta setiap jalur sampai akhir. Jalankan setiap kali mengubah data cerita.

## Susunan

| Lokasi | Isi |
| --- | --- |
| `public/stories/` | Data cerita dan `catalog.js` |
| `public/js/render.js` | Satu perender untuk semua cerita, termasuk efek adegan |
| `public/js/app.js` | Navigasi, transisi, pengaman ketukan cepat |
| `public/js/art.js` | Ilustrasi SVG: latar, tokoh, benda |
| `public/style.css` | Tampilan dan animasi |

## Menambah cerita

1. Buat `public/stories/slug-cerita.js`. Contoh lengkap: `amanah-di-persimpangan-jalan.js`.
2. Impor berkas itu di `public/stories/catalog.js` dan masukkan ke daftar.
3. Jalankan `npm run check`.

Cerita langsung tampil di beranda dan memiliki alamat `/cerita/slug-cerita`. Jumlah pilihan dan akhir cerita bebas. Keterangan "Persimpangan 1 dari 3" dihitung dari datanya, memakai jalur terpanjang yang masih mungkin.

```js
export default {
  slug: 'slug-cerita',
  title: 'Judul',
  synopsis: 'Satu atau dua kalimat.',
  cover: { set: 'simpang', time: 'sore', cast: [], alt: 'Keterangan gambar' },
  animation: { transition: 'page-turn', transitionMs: 220, highlightMs: 110, lineDelayMs: 420 },
  characters: { tokoh: { name: 'Nama', skin: '#c98d5f', head: 'rapi', outfit: 'melayu', top: '#2f6f79' } },
  verseSource: 'Raja Ali Haji, *Gurindam Dua Belas*, Pasal 1',
  verses: { kunci: ['Baris pertama,', 'Baris kedua.'] },
  epilogue: ['Paragraf penutup, boleh dihilangkan.'],
  start: 'awal',
  scenes: {
    awal: { heading: 'Judul adegan', art: { /* ... */ }, body: ['Paragraf.'], next: 'pilih' },
    pilih: { art: { /* ... */ }, body: ['Paragraf.'], question: 'Pertanyaan?',
      choices: [{ id: 'A', label: 'Tindakan', to: 'akhirA' }] },
    akhirA: { art: { /* ... */ }, body: ['Paragraf.'],
      ending: { code: 'A', title: 'Judul akhir', verse: 'kunci', reflection: 'Renungan.' } },
  },
};
```

Setiap adegan memakai tepat satu dari `next`, `choices`, atau `ending`.

### Isi dan efek adegan

`body` berisi paragraf (gunakan `*teks*` untuk huruf miring) dan blok berikut:

| Blok | Efek |
| --- | --- |
| `{ type: 'verse', verse: 'kunci', effect: 'open-book' }` | Buku terbuka, bait muncul baris demi baris |
| `{ type: 'verse', verse: 'kunci', effect: 'lines' }` | Bait muncul baris demi baris |
| `{ type: 'compare', effect: 'reveal', left: { label, prop, text }, right: { ... } }` | Dua keterangan terungkap bersebelahan |
| `{ type: 'message', effect: 'slide-in', from: 'Pembeli', lines: ['...'] }` | Pesan masuk dari samping |

`lineDelayMs` dapat diatur per bait. `transition` (`page-turn` atau `crossfade`), `transitionMs`, dan `highlightMs` dapat diatur per cerita atau per adegan lewat `animation`. Sorotan dan transisi selalu dibatasi di bawah 400 ms.

### Ilustrasi

- Susunan SVG: `{ set, time, cast: [{ as, x, pose, mood }], alt }`. Nama latar, waktu, pose, dan ekspresi yang tersedia ada di `ART_NAMES` pada `art.js`.
- Gambar sendiri: `{ image: '/gambar/adegan.webp', alt }`, dengan berkas di `public/gambar/`. Ukuran yang cocok adalah 5:6, dengan wajah tokoh di sekitar tengah.

## Menerbitkan

Unggah isi folder `public/` ke akar domain. Semua alamat `/cerita/...` harus dijawab dengan `index.html`. Aturan untuk Vercel ada di `vercel.json`, dan untuk Netlify serta Cloudflare Pages di `public/_redirects`. Di layanan lain, aktifkan pengaturan "single-page app" atau "fallback".
