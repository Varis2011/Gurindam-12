// Sumber cerita: AMANAH DI PERSIMPANGAN JALAN.docx. Sumber bait: Gurindam 12.pdf, Pasal 1.
// Tulis *teks* untuk huruf miring. Penjelasan lengkap format ini ada di README.md.

const amir = (x, pose, mood, more = {}) => ({ as: 'amir', x, pose, mood, ...more });
const rizal = (x, pose, mood, more = {}) => ({ as: 'rizal', x, pose, mood, ...more });
const pakHamdan = (x, pose, mood, more = {}) => ({ as: 'pakHamdan', x, pose, mood, ...more });
const ibu = (x, pose, mood, more = {}) => ({ as: 'ibuAminah', x, pose, mood, ...more });

export default {
  slug: 'amanah-di-persimpangan-jalan',
  title: 'Amanah di Persimpangan Jalan',
  synopsis: 'Amir sedang membutuhkan uang ketika Rizal, sahabatnya, menawarkan pekerjaan yang menuntutnya menyesatkan pembeli. Kamu yang menentukan langkah Amir.',
  theme: 'Ketakwaan kepada Tuhan Yang Maha Esa',
  cover: {
    set: 'simpang', time: 'sore', cast: [{ as: 'amir', pose: 'back', x: 288, y: 668, s: 1.12 }],
    alt: 'Amir berdiri di persimpangan jalan sambil membawa buku peninggalan ayahnya.',
  },

  // Pengaturan animasi. Sorotan pilihan + perpindahan halaman dibatasi di bawah 400 ms.
  animation: { transition: 'page-turn', transitionMs: 220, highlightMs: 110, lineDelayMs: 420 },

  characters: {
    amir: { name: 'Amir', skin: '#c98d5f', head: 'rapi', outfit: 'melayu', top: '#2f6f79', trim: '#d9a93f' },
    rizal: { name: 'Rizal', skin: '#b87a4e', head: 'ikal', hair: '#3a2620', outfit: 'jaket', top: '#c2542f', trim: '#f3e2ba' },
    pakHamdan: { name: 'Pak Hamdan', skin: '#bd8359', head: 'peci', hair: '#77706c', outfit: 'melayu', top: '#efe3c4', trim: '#5b7350', beard: '#d9d4cb', greyBrow: true, glasses: true },
    ibuAminah: { name: 'Ibu Aminah', skin: '#cf9568', head: 'kerudung', outfit: 'kerudung', top: '#a5647a', veil: '#7b3f5a' },
    petugas: { name: 'Petugas', skin: '#c08656', head: 'rapi', hair: '#2b2422', outfit: 'kemeja', top: '#8c8557', trim: '#a39c6b' },
    pemilikToko: { name: 'Pemilik toko', skin: '#c68a5c', head: 'rapi', hair: '#8b8580', outfit: 'kemeja', top: '#d2a447', trim: '#e3bd66' },
  },

  verseSource: 'Raja Ali Haji, *Gurindam Dua Belas*, Pasal 1',
  verses: {
    agama: ['Barang siapa tiada memegang agama,', 'Sekali-kali tiada boleh dibilangkan nama.'],
    empat: ['Barang siapa mengenal yang empat,', 'Maka ia itulah orang yang ma’rifat.'],
    allah: ['Barang siapa mengenal Allah,', 'Suruh dan tegahnya tiada ia menyalah.'],
    diri: ['Barang siapa mengenal diri,', 'Maka telah mengenal akan Tuhan yang bahri.'],
    dunia: ['Barang siapa mengenal dunia,', 'Tahulah ia barang yang teperdaya.'],
    akhirat: ['Barang siapa mengenal akhirat,', 'Tahulah ia dunia mudarat.'],
  },

  // Penutup dari naskah, bisa dibuka pembaca di setiap akhir cerita.
  epilogue: [
    'Kisah Amir menunjukkan bahwa kehidupan selalu menghadirkan berbagai pilihan. Terkadang, seseorang dihadapkan pada keputusan yang terlihat menguntungkan, tetapi bertentangan dengan nilai kejujuran dan ajaran agama.',
    'Ketakwaan kepada Tuhan Yang Maha Esa tidak cukup hanya diungkapkan melalui perkataan atau pengetahuan. Ketakwaan juga perlu tercermin dalam tindakan sehari-hari, seperti bekerja dengan jujur, bertanggung jawab, menghormati sesama, serta berani mengakui dan memperbaiki kesalahan.',
    'Pada akhirnya, setiap pilihan memiliki konsekuensi. Jangan biarkan keuntungan dunia membuat kita melupakan Tuhan.',
  ],

  start: 'pembuka',

  scenes: {
    /* ===== Awal cerita ===== */
    pembuka: {
      heading: 'Buku Peninggalan Ayah',
      art: { set: 'perpustakaan', time: 'sore', cast: [amir(330, 'book', 'think', { y: 420, look: -4 })], alt: 'Amir membaca buku di perpustakaan rumahnya, disinari cahaya sore dari jendela.' },
      body: [
        'Sore itu, Amir duduk sendirian di perpustakaan rumahnya. Di atas meja terdapat sebuah buku lama peninggalan ayahnya, *Gurindam Dua Belas* karya Raja Ali Haji. Kali ini, satu bait menarik perhatiannya.',
        { type: 'verse', verse: 'agama', effect: 'open-book' },
        'Amir membaca bait itu berulang kali. Ia mulai memikirkan bagaimana agama seharusnya menjadi pedoman dalam menjalani kehidupan, bukan hanya sesuatu yang diucapkan atau diketahui.',
      ],
      next: 'nasihatIbu',
    },
    nasihatIbu: {
      heading: 'Pesan Ibu',
      art: { set: 'perpustakaan', time: 'sore', cast: [ibu(190, 'heart', 'smile', { look: 6 }), amir(420, 'book', 'calm', { look: -7, y: 425 })], alt: 'Ibu Aminah tersenyum di samping Amir yang memegang buku.' },
      body: [
        'Tidak lama kemudian, ibunya, Aminah, menghampiri.',
        '“Kenapa kamu terlihat serius sekali?”',
        '“Amir sedang membaca buku peninggalan Ayah, Bu. Amir sedang mencoba memahami beberapa nasihat di dalamnya.”',
        'Ibu Aminah tersenyum. “Bagus kalau begitu. Ingat, Nak, apa yang kamu pelajari harus berusaha kamu terapkan dalam kehidupan sehari-hari. Jangan hanya berhenti pada membaca.”',
        'Amir mengangguk. Ia tahu, terkadang seseorang harus memilih antara sesuatu yang menguntungkan dirinya dan sesuatu yang benar.',
      ],
      next: 'tawaran',
    },
    tawaran: {
      heading: 'Sebuah Tawaran',
      art: { set: 'pelantar', time: 'pagi', cast: [rizal(190, 'explain', 'talk', { look: 6 }), amir(425, 'down', 'calm', { look: -7 })], alt: 'Rizal menawarkan pekerjaan kepada Amir di pelantar tepi laut.' },
      body: [
        'Keesokan harinya, Amir bertemu dengan Rizal, sahabatnya sejak lama.',
        '“Aku punya pekerjaan yang bisa menghasilkan uang cukup banyak. Kamu hanya perlu membantuku menawarkan beberapa barang kepada pembeli,” kata Rizal.',
        '“Pekerjaan seperti apa?” tanya Amir.',
        'Rizal menjelaskan bahwa barang-barang itu akan dijual dengan informasi yang tidak sepenuhnya sesuai dengan kondisi sebenarnya. Dengan cara itu, mereka bisa mendapatkan keuntungan lebih besar.',
      ],
      next: 'persimpanganPertama',
    },
    persimpanganPertama: {
      art: { set: 'pelantar', time: 'pagi', cast: [rizal(180, 'open', 'smile', { look: 6 }), amir(425, 'think', 'worried', { look: -4 })], alt: 'Amir terdiam memikirkan tawaran Rizal.' },
      body: [
        'Amir terdiam. Ia sedang membutuhkan uang, tetapi ia juga tahu bahwa memberikan informasi palsu kepada pembeli adalah tindakan yang tidak jujur.',
        '“Kamu tidak perlu terlalu memikirkannya. Ini kesempatan bagus untuk mendapatkan uang dengan cepat,” ujar Rizal.',
      ],
      question: 'Apa yang harus dilakukan Amir?',
      choices: [
        { id: 'A', label: 'Tolak tawaran Rizal dan minta nasihat kepada Pak Hamdan', to: 'a_berkunjung' },
        { id: 'B', label: 'Selidiki dahulu kebenaran tawaran Rizal', to: 'b_selidiki' },
        { id: 'C', label: 'Terima tawaran Rizal demi keuntungan yang dijanjikan', to: 'c_menerima' },
      ],
    },

    /* ===== Jalur A: meminta nasihat ===== */
    a_berkunjung: {
      heading: 'Meminta Nasihat kepada Guru',
      art: { set: 'beranda', time: 'sore', cast: [pakHamdan(195, 'fold', 'calm', { look: 6 }), amir(425, 'explain', 'worried', { look: -7, flip: false })], alt: 'Amir menceritakan masalahnya kepada Pak Hamdan di beranda rumah.' },
      body: [
        'Amir memutuskan untuk tidak menerima tawaran Rizal. Ia mengunjungi Pak Hamdan, seorang guru agama yang dihormati di lingkungannya.',
        '“Pak, saya membutuhkan uang, tetapi pekerjaan yang ditawarkan teman saya mengharuskan saya memberikan informasi yang tidak jujur kepada pembeli. Apa yang sebaiknya saya lakukan?”',
        'Pak Hamdan mendengarkan dengan saksama. “Amir, manusia harus memahami ajaran agama dan berusaha menerapkannya dalam kehidupan. Jangan sampai keinginan mendapatkan keuntungan membuat kita mengabaikan hal yang benar.”',
      ],
      next: 'a_bait',
    },
    a_bait: {
      heading: 'Pak Hamdan Membuka Buku',
      art: { set: 'beranda', time: 'sore', cast: [pakHamdan(300, 'book', 'talk', { y: 415, s: 1.28 })], alt: 'Pak Hamdan membuka buku Gurindam Dua Belas.' },
      body: [
        'Pak Hamdan membuka *Gurindam Dua Belas* dan menunjukkan salah satu baitnya.',
        { type: 'verse', verse: 'empat', effect: 'open-book' },
        '“Pengetahuan tentang agama harus mendorong seseorang untuk menjalani kehidupan dengan lebih baik. Jangan hanya mengetahui mana yang baik dan buruk, tetapi berusahalah untuk memilih yang baik,” jelas Pak Hamdan.',
      ],
      next: 'a_persimpangan',
    },
    a_persimpangan: {
      art: { set: 'beranda', time: 'senja', cast: [amir(300, 'heart', 'think', { s: 1.24, y: 415 })], alt: 'Amir merenungkan nasihat Pak Hamdan saat senja.' },
      body: [
        'Amir mulai memahami bahwa keputusan yang benar terkadang membutuhkan pengorbanan. Ia mungkin kehilangan kesempatan mendapatkan uang dengan cepat, tetapi ia tidak ingin memperoleh keuntungan melalui kebohongan.',
        'Ia merasa lebih tenang. Namun, ia masih harus menentukan cara menghadapi tawaran Rizal.',
      ],
      question: 'Apa langkah Amir selanjutnya?',
      choices: [
        { id: 'A1', label: 'Cari pekerjaan lain yang halal', to: 'a1_toko' },
        { id: 'A2', label: 'Temui Rizal dan jelaskan alasan penolakannya', to: 'a2_bertemu' },
      ],
    },

    a1_toko: {
      heading: 'Mencari Rezeki yang Halal',
      art: { set: 'toko', time: 'pagi', cast: [amir(300, 'box', 'smile', { s: 1.24, y: 410 })], alt: 'Amir bekerja di sebuah toko milik warga setempat.' },
      body: [
        'Amir menolak tawaran Rizal. Beberapa hari kemudian, ia mendapatkan kesempatan bekerja di sebuah toko milik warga setempat.',
        'Penghasilannya tidak sebesar yang dijanjikan Rizal, tetapi Amir merasa lebih nyaman karena tidak perlu berbohong kepada siapa pun.',
        'Ia selalu berusaha memberikan informasi yang benar kepada pelanggan. Ia juga mengatur waktunya agar pekerjaan tidak membuatnya melupakan salat lima waktu.',
      ],
      next: 'a1_bait',
    },
    a1_bait: {
      heading: 'Bekerja sebagai Bentuk Ketaatan',
      art: { set: 'toko', time: 'sore', cast: [pakHamdan(190, 'book', 'smile', { look: 5 }), amir(430, 'heart', 'calm', { look: -7 })], alt: 'Pak Hamdan mengingatkan Amir melalui sebuah bait di toko tempatnya bekerja.' },
      body: [
        'Suatu hari, Pak Hamdan kembali mengingatkan Amir melalui sebuah bait.',
        { type: 'verse', verse: 'allah', effect: 'open-book' },
        'Amir memahami bahwa mengenal Tuhan seharusnya tercermin melalui ketaatan dan usaha menjauhi tindakan yang dilarang. Baginya, bekerja bukan sekadar mencari uang, tetapi juga kesempatan untuk menerapkan kejujuran dan tanggung jawab.',
      ],
      next: 'a1_persimpangan',
    },
    a1_persimpangan: {
      art: { set: 'toko', time: 'sore', cast: [{ as: 'pemilikToko', x: 185, pose: 'explain', mood: 'smile', look: 6 }, amir(425, 'think', 'think', { look: -5 })], alt: 'Pemilik toko menawarkan jadwal kerja tambahan kepada Amir.' },
      body: [
        'Beberapa minggu kemudian, pemilik toko merasa puas dengan pekerjaan Amir. Ia menawarkan jadwal kerja tambahan.',
        'Amir menyadari bahwa ia harus tetap mengatur waktunya dengan baik.',
      ],
      question: 'Bagaimana Amir mempertahankan ketakwaannya dalam kehidupan sehari-hari?',
      choices: [
        { id: 'A1-A', label: 'Tolak jadwal tambahan jika membuatnya mengabaikan ibadah', to: 'akhir_a1a' },
        { id: 'A1-B', label: 'Terima jadwal tambahan dan atur waktu agar ibadah tetap terjaga', to: 'akhir_a1b' },
      ],
    },
    akhir_a1a: {
      ending: {
        code: 'A1-A', title: 'Keteguhan dalam Menjaga Kewajiban', verse: 'allah',
        reflection: 'Amir berani menyampaikan batasnya kepada pemilik toko. Ia menaati perintah Tuhan bukan hanya di tempat ibadah, tetapi juga saat rezeki tambahan ditawarkan kepadanya.',
      },
      art: { set: 'surau', time: 'senja', cast: [amir(300, 'back', 'calm', { y: 690, s: 1.05 })], alt: 'Amir berjalan menuju masjid saat senja.' },
      body: [
        'Amir menjelaskan bahwa ia bersedia bekerja lebih banyak, tetapi tidak ingin jadwal itu membuatnya mengabaikan kewajiban beribadah. Pemilik toko sempat mempertimbangkannya. Setelah memahami alasan Amir, ia bersedia mengatur jadwal yang lebih sesuai.',
        'Amir bersyukur dapat bekerja dengan tetap menjaga prinsip hidupnya. Sejak saat itu, ia semakin berusaha menjalani pekerjaannya dengan jujur dan bertanggung jawab, serta tetap teguh menjaga kewajibannya kepada Tuhan.',
      ],
    },
    akhir_a1b: {
      ending: {
        code: 'A1-B', title: 'Menjaga Keseimbangan Rezeki dan Ibadah', verse: 'akhirat',
        reflection: 'Amir menerima pekerjaan tambahan hanya setelah memastikan waktunya cukup untuk beribadah. Jadwal yang ia susun membuat pekerjaan tetap pada tempatnya, dan tujuan hidup yang lebih besar tidak terlupakan.',
      },
      art: { set: 'perpustakaan', time: 'senja', cast: [amir(300, 'paper', 'smile', { s: 1.24, y: 412 })], alt: 'Amir memegang jadwal kegiatan yang ia susun sendiri.' },
      body: [
        'Amir menerima jadwal tambahan setelah memastikan bahwa ia masih dapat mengatur waktunya. Ia membuat jadwal kegiatan agar pekerjaannya tidak mengganggu kewajiban beribadah.',
        'Meskipun hari-harinya menjadi lebih sibuk, Amir menjalani setiap tanggung jawab dengan disiplin. Ia tetap meluangkan waktu untuk keluarganya dan memperdalam pengetahuan agama.',
        'Dari pengalaman itu, Amir belajar bahwa mencari rezeki merupakan bagian dari kehidupan, tetapi pekerjaan dan kewajiban kepada Tuhan harus ditempatkan secara seimbang.',
      ],
    },

    a2_bertemu: {
      heading: 'Menyampaikan Pendirian',
      art: { set: 'pelantar', time: 'sore', cast: [amir(185, 'heart', 'talk', { look: 6 }), rizal(425, 'fold', 'worried', { look: -7 })], alt: 'Amir menjelaskan alasan penolakannya kepada Rizal.' },
      body: [
        'Amir menemui Rizal secara langsung. Ia tidak ingin menghindari sahabatnya tanpa memberikan penjelasan.',
        '“Zal, aku tahu kita sama-sama membutuhkan uang. Tapi aku tidak nyaman kalau harus mendapatkan keuntungan dengan memberikan informasi palsu. Kita seharusnya mencari cara lain.”',
        'Rizal terlihat kecewa. “Kamu terlalu banyak berpikir, Mir. Padahal kita bisa mendapatkan keuntungan besar.”',
        'Amir tetap tenang. Ia tidak bermaksud menghakimi. Ia hanya ingin Rizal memahami bahwa keuntungan tidak seharusnya diperoleh dengan merugikan orang lain.',
      ],
      next: 'a2_berubah',
    },
    a2_berubah: {
      heading: 'Rizal Mempertimbangkan',
      art: { set: 'pelantar', time: 'senja', cast: [rizal(300, 'think', 'think', { s: 1.24, y: 412 })], alt: 'Rizal memikirkan perkataan Amir.' },
      body: [
        'Setelah beberapa saat, Rizal mulai mempertimbangkan perkataan Amir. Ia akhirnya membatalkan rencana tersebut dan berjanji akan mencari pekerjaan yang lebih jujur.',
        'Beberapa hari kemudian, Rizal menghubungi Amir. Ia memiliki rencana pekerjaan lain, tetapi belum menjelaskan secara lengkap bagaimana pekerjaan itu akan dilakukan.',
      ],
      next: 'a2_persimpangan',
    },
    a2_persimpangan: {
      art: { set: 'perpustakaan', time: 'malam', cast: [amir(310, 'phone', 'think', { s: 1.24, y: 412 })], alt: 'Amir membaca kabar dari Rizal di ponselnya pada malam hari.' },
      body: ['Amir menyadari bahwa ia perlu berhati-hati sebelum kembali terlibat dalam suatu pekerjaan.'],
      question: 'Bagaimana Amir menjaga pendiriannya setelah menasihati sahabatnya?',
      choices: [
        { id: 'A2-A', label: 'Minta Rizal menjelaskan pekerjaan barunya secara lengkap', to: 'akhir_a2a' },
        { id: 'A2-B', label: 'Tolak ajakan yang belum jelas dan cari pekerjaan lain', to: 'akhir_a2b' },
      ],
    },
    akhir_a2a: {
      ending: {
        code: 'A2-A', title: 'Kesempatan Kedua dengan Kejujuran', verse: 'dunia',
        reflection: 'Amir bertanya sampai jelas sebelum ikut membantu, sehingga ia tidak teperdaya oleh janji keuntungan. Kehati-hatiannya justru membuka jalan bagi Rizal untuk memperbaiki diri.',
      },
      art: { set: 'pelantar', time: 'pagi', cast: [rizal(185, 'box', 'smile', { look: 6 }), amir(425, 'box', 'smile', { look: -6 })], alt: 'Amir dan Rizal bekerja bersama membawa barang dagangan.' },
      body: [
        'Amir meminta Rizal menjelaskan rencananya secara rinci. Ia ingin memastikan bahwa pekerjaan itu tidak melibatkan kebohongan atau merugikan orang lain. Ternyata, kali ini Rizal ingin menjual barang dengan informasi yang sesuai dengan kondisi sebenarnya.',
        'Amir bersedia membantu. Mereka sepakat untuk bekerja dengan jujur dan tidak mengulangi kesalahan sebelumnya.',
        'Rizal mulai memahami pentingnya kejujuran dalam mencari rezeki. Amir pun menyadari bahwa menasihati seseorang juga berarti memberinya kesempatan untuk memperbaiki diri.',
      ],
    },
    akhir_a2b: {
      ending: {
        code: 'A2-B', title: 'Teguh pada Prinsip', verse: 'agama',
        reflection: 'Amir melepaskan sebuah kesempatan karena belum yakin akan kejujurannya. Dengan menjadikan agama sebagai pegangan, ia tahu kapan harus berkata tidak, bahkan kepada sahabatnya.',
      },
      art: { set: 'simpang', time: 'pagi', cast: [amir(290, 'back', 'calm', { y: 670, s: 1.15 })], alt: 'Amir melangkah mencari jalan lain pada pagi hari.' },
      body: [
        'Amir memutuskan untuk tidak menerima ajakan Rizal. Ia belum memiliki cukup informasi untuk memastikan apakah pekerjaan itu benar-benar aman dan jujur.',
        'Meskipun Rizal sedikit kecewa, Amir tetap pada keputusannya. Ia memilih mencari pekerjaan lain agar tidak kembali terlibat dalam sesuatu yang berpotensi merugikan orang lain.',
        'Ia lebih memilih kehilangan keuntungan daripada kehilangan ketenangan karena melakukan sesuatu yang bertentangan dengan keyakinannya.',
      ],
    },

    /* ===== Jalur B: menyelidiki ===== */
    b_selidiki: {
      heading: 'Menyelidiki Tawaran Rizal',
      art: { set: 'gudang', time: 'sore', cast: [amir(300, 'paper', 'think', { s: 1.24, y: 412 })], alt: 'Amir memeriksa barang-barang yang akan dijual di gudang.' },
      body: [
        'Amir belum ingin menolak atau menerima. Pada hari berikutnya, ia memeriksa barang-barang yang akan dijual dan membandingkannya dengan penjelasan Rizal.',
        {
          type: 'compare', effect: 'reveal',
          left: { label: 'Keterangan untuk pembeli', prop: 'lampu', text: '“Kondisi baik, tanpa cacat.”' },
          right: { label: 'Keadaan sebenarnya', prop: 'lampu-rusak', text: 'Kaki retak, kabel terkelupas.' },
        },
        'Beberapa informasi yang akan disampaikan kepada pembeli tidak sesuai dengan keadaan sebenarnya.',
      ],
      next: 'b_bait',
    },
    b_bait: {
      heading: 'Bukan Pekerjaan Biasa',
      art: { set: 'gudang', time: 'sore', cast: [amir(300, 'heart', 'sad', { s: 1.24, y: 412 })], alt: 'Amir kecewa setelah mengetahui rencana Rizal.' },
      body: [
        'Tawaran itu bukan sekadar pekerjaan biasa, melainkan rencana yang dapat merugikan orang lain. Amir kecewa karena sahabatnya sendiri bersedia melakukannya demi keuntungan. Ia lalu teringat sebuah bait.',
        { type: 'verse', verse: 'allah', effect: 'lines' },
        'Pengetahuan tentang agama seharusnya membimbing manusia untuk memilih tindakan yang benar serta menjauhi perbuatan yang dilarang.',
      ],
      next: 'b_persimpangan',
    },
    b_persimpangan: {
      art: { set: 'pelantar', time: 'senja', cast: [amir(300, 'think', 'worried', { s: 1.24, y: 412 })], alt: 'Amir memikirkan langkah berikutnya di tepi laut.' },
      body: ['Setelah mengetahui keadaan sebenarnya, Amir harus menentukan langkah berikutnya.'],
      question: 'Apa yang harus dilakukan Amir setelah mengetahui rencana Rizal?',
      choices: [
        { id: 'B1', label: 'Temui Rizal dan peringatkan agar tidak menipu pembeli', to: 'b1_menegur' },
        { id: 'B2', label: 'Laporkan rencana itu kepada pihak yang berwenang', to: 'b2_melapor' },
      ],
    },

    b1_menegur: {
      heading: 'Menegur Sahabat dengan Bijak',
      art: { set: 'gudang', time: 'sore', cast: [amir(185, 'explain', 'talk', { look: 6 }), rizal(425, 'open', 'worried', { look: -6 })], alt: 'Amir menegur Rizal di antara tumpukan barang.' },
      body: [
        '“Zal, aku sudah memeriksa barang-barang itu. Informasi yang akan kita berikan kepada pembeli tidak sesuai dengan kondisi sebenarnya. Kita tidak seharusnya melakukan hal seperti ini.”',
        'Rizal membela diri. Ia merasa tindakan itu hal biasa selama mereka bisa mendapatkan keuntungan.',
        'Amir tidak membalasnya dengan kemarahan. Ia menjelaskan bahwa setiap orang harus bertanggung jawab atas tindakannya sendiri.',
      ],
      next: 'b1_bait',
    },
    b1_bait: {
      heading: 'Mengenal Diri',
      art: { set: 'gudang', time: 'sore', cast: [rizal(300, 'heart', 'sad', { s: 1.24, y: 412 })], alt: 'Rizal menyadari bahwa rencananya dapat merugikan orang lain.' },
      body: [
        'Amir mengingat sebuah bait tentang mengenali tanggung jawab, keterbatasan, dan kesalahan diri.',
        { type: 'verse', verse: 'diri', effect: 'lines' },
        'Setelah percakapan yang cukup panjang, Rizal menyadari bahwa rencananya dapat merugikan orang lain. Ia membatalkannya dan memutuskan untuk memberikan informasi yang benar kepada calon pembeli.',
      ],
      next: 'b1_persimpangan',
    },
    b1_persimpangan: {
      art: { set: 'pelantar', time: 'sore', cast: [amir(185, 'think', 'think', { look: 6 }), rizal(425, 'down', 'calm', { look: -6 })], alt: 'Amir memikirkan cara membantu Rizal.' },
      body: ['Namun, Amir masih berpikir tentang cara membantu Rizal agar tidak mengulangi kesalahan yang sama.'],
      question: 'Bagaimana Amir membantu Rizal memperbaiki diri?',
      choices: [
        { id: 'B1-A', label: 'Bantu Rizal membangun usaha yang jujur', to: 'akhir_b1a' },
        { id: 'B1-B', label: 'Sarankan Rizal belajar dan meminta nasihat kepada Pak Hamdan', to: 'akhir_b1b' },
      ],
    },
    akhir_b1a: {
      ending: {
        code: 'B1-A', title: 'Membangun Usaha dengan Kejujuran', verse: 'allah',
        reflection: 'Amir tidak berhenti pada teguran. Ia ikut memperbaiki keterangan barang bersama Rizal, sehingga menjauhi larangan menjadi tindakan nyata yang menumbuhkan kepercayaan.',
      },
      art: { set: 'toko', time: 'pagi', cast: [rizal(185, 'box', 'smile', { look: 6 }), amir(425, 'paper', 'smile', { look: -6 })], alt: 'Rizal dan Amir menjalankan usaha dengan keterangan barang yang jujur.' },
      body: [
        'Amir menawarkan bantuan untuk menjalankan usaha dengan cara yang lebih jujur. Mereka memperbaiki informasi barang yang dijual, termasuk menjelaskan kondisi dan kekurangannya kepada calon pembeli.',
        'Pada awalnya, mereka khawatir keuntungan akan lebih kecil. Namun, seiring waktu, semakin banyak pelanggan yang percaya kepada mereka.',
        'Rizal memahami bahwa kepercayaan dibangun melalui tindakan, bukan sekadar janji. Ia berterima kasih karena Amir telah mengingatkannya sebelum rencana buruk itu terlaksana.',
      ],
    },
    akhir_b1b: {
      ending: {
        code: 'B1-B', title: 'Belajar untuk Memperbaiki Diri', verse: 'empat',
        reflection: 'Amir menyadari bahwa sahabatnya membutuhkan bimbingan, bukan penghakiman. Dengan mengantarnya kepada guru, ia membantu Rizal mencari pengetahuan yang mengubah perbuatan.',
      },
      art: { set: 'beranda', time: 'sore', cast: [pakHamdan(190, 'explain', 'smile', { look: 6 }), rizal(425, 'heart', 'calm', { look: -7 })], alt: 'Rizal mendengarkan nasihat Pak Hamdan di beranda.' },
      body: [
        'Amir menyarankan Rizal untuk menemui Pak Hamdan. Awalnya Rizal merasa malu, tetapi ia akhirnya bersedia datang dan menceritakan rencananya.',
        'Pak Hamdan tidak langsung menghakimi. Ia mengingatkan bahwa setiap manusia dapat melakukan kesalahan, tetapi kesalahan itu harus disadari dan diperbaiki.',
        'Rizal merasa lebih tenang. Ia berjanji untuk lebih berhati-hati dan tidak lagi mengutamakan keuntungan dengan mengorbankan orang lain. Amir memahami bahwa perubahan tidak selalu terjadi dalam waktu singkat, tetapi selalu ada kesempatan bagi orang yang mau belajar.',
      ],
    },

    b2_melapor: {
      heading: 'Mencegah Kerugian',
      art: { set: 'kantor', time: 'pagi', cast: [{ as: 'petugas', x: 185, pose: 'paper', mood: 'think', look: 6 }, amir(425, 'explain', 'talk', { look: -6 })], alt: 'Amir melaporkan rencana Rizal kepada pihak yang berwenang.' },
      body: [
        'Amir melaporkan rencana Rizal kepada pihak yang berwenang agar tidak ada pembeli yang dirugikan. Ia menyampaikan informasi yang telah diperiksanya.',
        'Setelah menerima laporan, pihak yang berwenang mulai memeriksa. Rencana penjualan dengan informasi palsu itu berhasil dihentikan sebelum semakin banyak orang dirugikan.',
        'Rizal merasa malu dan kecewa. Ia menganggap Amir telah mengkhianati persahabatan mereka. Amir menjelaskan bahwa ia tidak bermaksud mempermalukan Rizal. Ia hanya ingin mencegah kerugian yang lebih besar.',
      ],
      next: 'b2_bait',
    },
    b2_bait: {
      heading: 'Perjalanan Pulang',
      art: { set: 'simpang', time: 'senja', cast: [amir(290, 'back', 'calm', { y: 670, s: 1.15 })], alt: 'Amir berjalan pulang saat senja.' },
      body: [
        'Dalam perjalanan pulang, Amir mengingat bait lain dari *Gurindam Dua Belas*.',
        { type: 'verse', verse: 'dunia', effect: 'lines' },
        'Keinginan memperoleh keuntungan duniawi dapat membuat seseorang melupakan nilai yang lebih penting. Amir tidak ingin dirinya maupun orang lain terjebak hingga mengabaikan kejujuran.',
      ],
      next: 'b2_persimpangan',
    },
    b2_persimpangan: {
      art: { set: 'pelantar', time: 'pagi', cast: [amir(300, 'down', 'worried', { s: 1.24, y: 412 })], alt: 'Amir bersiap menghadapi pertanyaan orang-orang.' },
      body: ['Masalah itu sudah berhasil dihentikan. Namun, Amir masih harus menghadapi orang-orang yang mempertanyakan tindakannya.'],
      question: 'Bagaimana Amir menentukan sikap setelah mencegah kesalahan?',
      choices: [
        { id: 'B2-A', label: 'Jelaskan alasannya dengan tenang dan jujur', to: 'akhir_b2a' },
        { id: 'B2-B', label: 'Lanjutkan hidup tanpa mencari pengakuan', to: 'akhir_b2b' },
      ],
    },
    akhir_b2a: {
      ending: {
        code: 'B2-A', title: 'Berani Mempertanggungjawabkan Keputusan', verse: 'agama',
        reflection: 'Saat keputusannya dipertanyakan, Amir menjawab dengan bukti dan ketenangan. Nama baik yang ia jaga bukan berasal dari pujian, melainkan dari keberanian memegang nilai yang diyakininya.',
      },
      art: { set: 'pelantar', time: 'pagi', cast: [{ as: 'pemilikToko', x: 180, pose: 'fold', mood: 'think', look: 6 }, amir(425, 'open', 'talk', { look: -6 })], alt: 'Amir menjelaskan keputusannya dengan tenang kepada warga.' },
      body: [
        'Ketika beberapa orang mempertanyakan keputusannya, Amir menjelaskan bahwa ia telah menemukan bukti mengenai informasi barang yang tidak sesuai. Laporannya bertujuan mencegah kerugian bagi pembeli.',
        'Awalnya, tidak semua orang langsung memahami. Namun, setelah mendengar penjelasannya, mereka mulai mengerti. Rizal juga perlahan menyadari bahwa tindakan Amir bukanlah bentuk kebencian terhadap dirinya.',
        'Amir belajar bahwa melakukan sesuatu yang benar tidak selalu membuat semua orang senang. Ia tetap berani bertanggung jawab atas keputusan yang diambilnya.',
      ],
    },
    akhir_b2b: {
      ending: {
        code: 'B2-B', title: 'Tidak Mencari Pengakuan', verse: 'akhirat',
        reflection: 'Amir mencegah kerugian tanpa menunggu pujian. Ia menyadari bahwa penghargaan manusia bukan tujuan akhir. Yang terpenting adalah menjalankan tanggung jawab dan tidak membiarkan keburukan terjadi.',
      },
      art: { set: 'surau', time: 'sore', cast: [amir(300, 'back', 'calm', { y: 690, s: 1.05 })], alt: 'Amir melanjutkan langkahnya dengan tenang pada sore hari.' },
      body: [
        'Amir memutuskan untuk tidak memperpanjang perdebatan dengan orang-orang yang tidak memahami keputusannya. Ia merasa telah melakukan apa yang benar untuk mencegah kerugian bagi orang lain.',
        'Ia tidak mencari pujian atau pengakuan. Ia memilih melanjutkan kehidupan dan memperbaiki hubungan dengan orang-orang di sekitarnya.',
        'Rizal belum sepenuhnya menerima keputusan itu, tetapi Amir tetap berharap sahabatnya dapat memahami alasannya suatu hari nanti.',
      ],
    },

    /* ===== Jalur C: menerima tawaran ===== */
    c_menerima: {
      heading: 'Menerima Tawaran Rizal',
      art: { set: 'gudang', time: 'sore', cast: [rizal(185, 'box', 'smile', { look: 6 }), amir(425, 'box', 'calm', { look: -6 })], alt: 'Amir membantu Rizal menyiapkan barang dagangan.' },
      body: [
        'Amir akhirnya tergoda oleh keuntungan besar yang dijanjikan Rizal. Ia berpikir pekerjaan itu dapat membantunya memenuhi kebutuhan sehari-hari.',
        'Pada awalnya, semuanya berjalan sesuai rencana. Amir menawarkan barang kepada beberapa calon pembeli dengan menggunakan informasi yang telah disiapkan.',
        'Namun, tidak lama kemudian, salah satu pembeli menghubunginya.',
      ],
      next: 'c_pesan',
    },
    c_pesan: {
      heading: 'Pesan dari Pembeli',
      art: { set: 'perpustakaan', time: 'malam', cast: [amir(310, 'phone', 'worried', { s: 1.24, y: 412 })], alt: 'Amir panik membaca pesan dari pembeli di ponselnya.' },
      body: [
        {
          type: 'message', effect: 'slide-in', from: 'Pembeli',
          lines: ['Barang yang saya beli tidak sesuai dengan informasi yang Anda berikan.', 'Kakinya retak dan kabelnya terkelupas. Tolong jelaskan.'],
        },
        'Amir merasa panik. Ia tahu bahwa informasi yang disampaikannya memang tidak benar.',
        'Ia mulai menyadari bahwa keputusan yang diambilnya telah menimbulkan masalah.',
      ],
      next: 'c_persimpangan',
    },
    c_persimpangan: {
      art: { set: 'perpustakaan', time: 'malam', cast: [amir(310, 'think', 'sad', { s: 1.24, y: 412 })], alt: 'Amir merenungkan perbuatannya pada malam hari.' },
      body: [
        'Dalam keadaan bingung, Amir teringat sebuah bait.',
        { type: 'verse', verse: 'diri', effect: 'lines' },
        'Mengenali diri juga berarti berani menyadari kesalahan. Kini, Amir harus menghadapi akibat dari keputusannya.',
      ],
      question: 'Apa yang harus dilakukan Amir setelah kesalahannya terungkap?',
      choices: [
        { id: 'C1', label: 'Akui kesalahan dan ganti kerugian pembeli', to: 'c1_mengakui' },
        { id: 'C2', label: 'Salahkan Rizal dan hindari tanggung jawab', to: 'c2_menghindar' },
      ],
    },

    c1_mengakui: {
      heading: 'Mengakui Kesalahan',
      art: { set: 'pelantar', time: 'pagi', cast: [amir(300, 'phone', 'sad', { s: 1.24, y: 412 })], alt: 'Amir menghubungi pembeli untuk meminta maaf.' },
      body: [
        'Amir menghubungi pembeli itu dan meminta maaf karena telah memberikan informasi yang tidak sesuai dengan kondisi barang.',
        'Ia juga bersedia membantu mengganti kerugian yang dialami pembeli. Meskipun tidak mudah, Amir memahami bahwa ia harus bertanggung jawab atas keterlibatannya.',
        'Setelah menyelesaikan masalah itu, Amir merasa sangat menyesal. Ia menemui Pak Hamdan untuk menceritakan apa yang telah terjadi.',
      ],
      next: 'c1_bait',
    },
    c1_bait: {
      heading: 'Dunia dan Akhirat',
      art: { set: 'beranda', time: 'sore', cast: [pakHamdan(190, 'book', 'calm', { look: 6 }), amir(430, 'heart', 'sad', { look: -7 })], alt: 'Pak Hamdan menunjukkan sebuah bait kepada Amir yang menyesal.' },
      body: [
        'Pak Hamdan mendengarkan dengan tenang. Ia mengingatkan bahwa kehidupan dunia tidak boleh membuat manusia melupakan kehidupan akhirat, lalu menunjukkan sebuah bait.',
        { type: 'verse', verse: 'akhirat', effect: 'open-book' },
        'Amir mulai memahami bahwa keuntungan duniawi tidak seharusnya membuat seseorang mengabaikan nilai agama dan tanggung jawabnya. Ia berjanji untuk tidak mengulangi kesalahan yang sama.',
      ],
      next: 'c1_persimpangan',
    },
    c1_persimpangan: {
      art: { set: 'simpang', time: 'pagi', cast: [amir(185, 'think', 'think', { s: 1.24, y: 412 })], alt: 'Amir mempertimbangkan tawaran pekerjaan baru di persimpangan jalan.' },
      body: ['Beberapa waktu kemudian, Amir mendapatkan sebuah tawaran pekerjaan baru. Kali ini, ia tidak ingin terburu-buru mengambil keputusan.'],
      question: 'Bagaimana Amir memperbaiki diri setelah mengakui kesalahannya?',
      choices: [
        { id: 'C1-A', label: 'Periksa pekerjaan itu dan minta nasihat Pak Hamdan sebelum menerimanya', to: 'akhir_c1a' },
        { id: 'C1-B', label: 'Tolak tawaran itu dan cari pekerjaan yang lebih jelas', to: 'akhir_c1b' },
      ],
    },
    akhir_c1a: {
      ending: {
        code: 'C1-A', title: 'Memulai Kembali dengan Lebih Bijaksana', verse: 'dunia',
        reflection: 'Amir pernah teperdaya oleh keuntungan besar. Kali ini ia memeriksa cara kerjanya dan meminta nasihat lebih dahulu. Kesalahan lama menjadi bekal untuk memilih dengan lebih jernih.',
      },
      art: { set: 'beranda', time: 'pagi', cast: [pakHamdan(190, 'heart', 'smile', { look: 6 }), amir(425, 'paper', 'smile', { look: -6 })], alt: 'Amir meminta pendapat Pak Hamdan tentang pekerjaan barunya.' },
      body: [
        'Amir mencari informasi mengenai tanggung jawab, cara kerja, dan ketentuan pekerjaan baru itu. Ia juga meminta pendapat Pak Hamdan sebelum memberikan keputusan.',
        'Setelah memastikan bahwa pekerjaan itu dilakukan dengan jujur, Amir menerimanya. Ia tidak hanya mempertimbangkan keuntungan, tetapi juga cara mendapatkannya.',
        'Amir bersyukur masih memiliki kesempatan untuk memperbaiki diri. Ia bertekad menjalani pekerjaan barunya dengan jujur, bertanggung jawab, dan tetap berpegang pada nilai-nilai agama.',
      ],
    },
    akhir_c1b: {
      ending: {
        code: 'C1-B', title: 'Belajar dari Kesalahan Masa Lalu', verse: 'empat',
        reflection: 'Amir memilih memulai dari awal daripada tergesa-gesa. Dengan memperdalam pengetahuan agama, ia melatih dirinya membedakan yang baik dan yang buruk sebelum melangkah.',
      },
      art: { set: 'perpustakaan', time: 'pagi', cast: [amir(320, 'book', 'smile', { s: 1.22, y: 414 })], alt: 'Amir kembali belajar di perpustakaan rumahnya pada pagi hari.' },
      body: [
        'Amir menolak tawaran pekerjaan baru itu. Ia belum cukup yakin dan tidak ingin mengambil keputusan secara terburu-buru. Ia lalu mencari pekerjaan lain yang memiliki ketentuan lebih jelas.',
        'Meskipun harus memulai dari awal, Amir tidak lagi menganggap keuntungan besar sebagai hal yang paling penting. Ia juga berusaha meningkatkan pengetahuan agamanya.',
        'Ia menyadari bahwa memperbaiki diri membutuhkan kesabaran dan komitmen. Kesalahan yang pernah dilakukan tidak harus menentukan seluruh masa depannya selama ia mau belajar dan berubah.',
      ],
    },

    c2_menghindar: {
      heading: 'Menghindari Tanggung Jawab',
      art: { set: 'pelantar', time: 'senja', cast: [amir(185, 'open', 'worried', { look: -6 }), rizal(425, 'fold', 'sad', { look: 6 })], alt: 'Amir dan Rizal saling membuang muka setelah Amir menyalahkan Rizal.' },
      body: [
        'Amir takut menghadapi pembeli yang dirugikan. Karena panik, ia menyalahkan Rizal. Ia mengatakan bahwa seluruh rencana berasal dari Rizal dan dirinya hanya mengikuti perintah.',
        'Namun, masalah tidak selesai begitu saja. Rizal kecewa karena Amir tidak mau mengakui keterlibatannya. Persahabatan mereka memburuk.',
        'Beberapa hari kemudian, Amir mulai gelisah. Menyalahkan orang lain ternyata tidak menghapus tanggung jawabnya sendiri.',
      ],
      next: 'c2_bait',
    },
    c2_bait: {
      heading: 'Kerugian yang Lebih Besar',
      art: { set: 'perpustakaan', time: 'malam', cast: [amir(310, 'book', 'sad', { s: 1.22, y: 414 })], alt: 'Amir gelisah membaca kembali buku peninggalan ayahnya.' },
      body: [
        'Ia teringat nasihat Pak Hamdan tentang pentingnya mengenali diri dan memahami akibat dari setiap perbuatan. Ia juga mengingat bait ini.',
        { type: 'verse', verse: 'akhirat', effect: 'lines' },
        'Mengejar keuntungan dunia tanpa mempertimbangkan nilai agama dapat membawa kerugian yang lebih besar. Amir tidak hanya merugikan pembeli, tetapi juga merusak kepercayaan sahabatnya.',
      ],
      next: 'c2_persimpangan',
    },
    c2_persimpangan: {
      art: { set: 'simpang', time: 'malam', cast: [amir(185, 'fold', 'worried', { s: 1.24, y: 412 })], alt: 'Amir bimbang di persimpangan jalan pada malam hari.' },
      body: ['Amir menyadari bahwa ia harus memperbaiki keadaan. Namun, ia masih takut menghadapi orang-orang yang telah dirugikan.'],
      question: 'Bagaimana Amir menghadapi akibat dari keputusannya?',
      choices: [
        { id: 'C2-A', label: 'Minta maaf kepada Rizal dan pembeli serta akui keterlibatannya', to: 'akhir_c2a' },
        { id: 'C2-B', label: 'Ambil waktu untuk merenung dan minta nasihat Pak Hamdan', to: 'akhir_c2b' },
      ],
    },
    akhir_c2a: {
      ending: {
        code: 'C2-A', title: 'Keberanian Mengakui Kesalahan', verse: 'diri',
        reflection: 'Amir berhenti menyalahkan orang lain dan melihat perannya sendiri. Mengenal diri membuatnya berani meminta maaf, lalu berusaha memperbaiki kerugian yang telah ia timbulkan.',
      },
      art: { set: 'pelantar', time: 'pagi', cast: [amir(185, 'heart', 'sad', { look: 6 }), rizal(425, 'down', 'calm', { look: -6 })], alt: 'Amir meminta maaf kepada Rizal di tepi laut.' },
      body: [
        'Amir menemui Rizal dan meminta maaf karena telah menyalahkannya. Ia juga menghubungi pembeli yang dirugikan untuk mengakui keterlibatannya. Ia sadar bahwa meminta maaf saja tidak cukup, sehingga ia berusaha memperbaiki kerugian yang telah ditimbulkannya.',
        'Rizal awalnya masih kecewa, tetapi ia menghargai keberanian Amir. Hubungan mereka membutuhkan waktu untuk membaik, tetapi langkah pertama telah diambil.',
        'Amir berjanji tidak lagi mengutamakan keuntungan dengan mengorbankan kejujuran. Ia memahami bahwa ketakwaan juga tercermin melalui keberanian mengakui kesalahan dan memperbaiki hubungan dengan sesama.',
      ],
    },
    akhir_c2b: {
      ending: {
        code: 'C2-B', title: 'Waktu untuk Merenung dan Berubah', verse: 'diri',
        reflection: 'Amir mengambil jeda untuk memahami dirinya, bukan untuk terus bersembunyi. Dari perenungan dan nasihat gurunya, ia menemukan tekad untuk memperbaiki akibat perbuatannya.',
      },
      art: { set: 'beranda', time: 'senja', cast: [pakHamdan(190, 'explain', 'calm', { look: 6 }), amir(425, 'fold', 'think', { look: -6 })], alt: 'Amir menceritakan seluruh kejadian kepada Pak Hamdan saat senja.' },
      body: [
        'Amir mengambil jarak sementara dari Rizal. Selama beberapa hari, ia lebih banyak berada di rumah, membaca kembali *Gurindam Dua Belas*, dan merenungkan nasihat di dalamnya.',
        'Setelah lebih tenang, ia menemui Pak Hamdan dan menceritakan seluruh kejadian, termasuk bagaimana ia sempat menyalahkan Rizal. Pak Hamdan mengingatkan bahwa menyadari kesalahan merupakan langkah awal, tetapi seseorang juga harus berani memperbaiki akibatnya.',
        'Amir memahami bahwa ia tidak boleh terus bersembunyi dari masalah. Ia bertekad mengambil tanggung jawab dan memperbaiki hubungannya dengan orang-orang yang telah dirugikan.',
      ],
    },
  },
};
