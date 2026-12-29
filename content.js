/* =========================================================================
   EcoSchool Quest — Konten Kurikulum IPAS & Pendidikan Kewarganegaraan
   Bahasa Indonesia ramah anak, ringkas, ceria, dan mudah dipahami!
   ========================================================================= */

window.ECO_CONTENT = {
  avatars: [
    {
      id: "gita",
      name: "Gita",
      role: "Sahabat Bumi",
      emoji: "👧",
      hat: "#f43f5e",
      shirt: "#ec4899",
      skin: "#fde0bd",
      accent: "#fbcfe8",
      bg: "linear-gradient(135deg, #fbcfe8, #fde68a)"
    },
    {
      id: "raka",
      name: "Raka",
      role: "Kapten 3R",
      emoji: "👦",
      hat: "#16a34a",
      shirt: "#22c55e",
      skin: "#f6c9a0",
      accent: "#bbf7d0",
      bg: "linear-gradient(135deg, #bbf7d0, #7dd3fc)"
    },
    {
      id: "siti",
      name: "Siti",
      role: "Penjaga Taman",
      emoji: "🧕",
      hat: "#0d9488",
      shirt: "#14b8a6",
      skin: "#f5cfa8",
      accent: "#99f6e4",
      bg: "linear-gradient(135deg, #99f6e4, #fef08a)"
    },
    {
      id: "budi",
      name: "Budi",
      role: "Duta Tertib",
      emoji: "🧑‍🎓",
      hat: "#2563eb",
      shirt: "#3b82f6",
      skin: "#f7d4b2",
      accent: "#bfdbfe",
      bg: "linear-gradient(135deg, #bfdbfe, #ddd6fe)"
    }
  ],

  badges: [
    {
      id: "sorter",
      emoji: "♻️",
      name: "Ahli Pilah 3R",
      desc: "Selesaikan Zona Bank Sampah Ajaib"
    },
    {
      id: "gardener",
      emoji: "🌿",
      name: "Penjaga Taman",
      desc: "Selesaikan Zona Taman & Energi"
    },
    {
      id: "citizen",
      emoji: "⚖️",
      name: "Duta Tata Tertib",
      desc: "Selesaikan Zona Koridor Pancasila"
    },
    {
      id: "champion",
      emoji: "🏆",
      name: "Pahlawan Sekolah",
      desc: "Taklukkan Festival Sekolah Hijau"
    },
    {
      id: "streak",
      emoji: "🔥",
      name: "Kombo Hebat",
      desc: "Raih 5 jawaban benar beruntun"
    },
    {
      id: "eco100",
      emoji: "🌈",
      name: "Bumi Berkilau",
      desc: "Capai Kebersihan Sekolah 100%"
    },
    {
      id: "eval4",
      emoji: "🎓",
      name: "Juara Evaluasi IV",
      desc: "Selesaikan Level 5 Akademi Bintang (10 Soal)"
    },
    {
      id: "perfect100",
      emoji: "💯",
      name: "Nilai Sempurna 100",
      desc: "Raih nilai 100 pada Level 5 Evaluasi"
    }
  ],

  // ================= LEVEL 5: AKADEMI EVALUASI KELAS IV (10 SOAL RESMI) =================
  // Tema: Pelestarian Alam: Lingkungan Hijau dan Kearifan Lokal
  // Subtema: Menjaga Kebersihan Lingkungan Sekolah dan Tanggung Jawab Warga Sekolah
  evaluasiKelas4: [
    {
      no: 1,
      mapel: "IPAS",
      indicator: 1,
      topic: "Cara menjaga kebersihan lingkungan sekolah",
      level: "C2",
      emoji: "🍬🏫🧹",
      q: "Saat jam istirahat, beberapa bungkus makanan terlihat berserakan di halaman sekolah. Tindakan yang sebaiknya dilakukan adalah ....",
      choices: [
        "Membiarkannya karena halaman dibersihkan petugas sekolah",
        "Menendang sampah ke sudut halaman",
        "Mengambil sampah dan membuangnya ke tempat sampah yang sesuai",
        "Menunggu sampai ada teman yang membersihkannya"
      ],
      answer: 2,
      hint: "Ingat, halaman sekolah yang bersih adalah tanggung jawab bersama saat itu juga!",
      explain: "Mengambil sampah dan membuangnya ke tempat sampah sesuai jenisnya adalah tindakan tepat untuk menjaga kebersihan halaman sekolah."
    },
    {
      no: 2,
      mapel: "IPAS",
      indicator: 1,
      topic: "Cara menjaga kebersihan lingkungan sekolah",
      level: "C2",
      emoji: "🧹🪑✨",
      q: "Kelas IV akan melaksanakan piket. Kegiatan yang paling tepat untuk menjaga kebersihan kelas adalah ....",
      choices: [
        "Menyapu lantai, merapikan meja, dan membuang sampah pada tempatnya",
        "Menyimpan sampah di bawah meja agar tidak terlihat",
        "Menyiram lantai sebanyak-banyaknya hingga becek",
        "Hanya membersihkan meja sendiri dan membiarkan bagian lain kotor"
      ],
      answer: 0,
      hint: "Pilih kegiatan piket yang benar-benar membuat seluruh kelas bersih dan aman!",
      explain: "Menyapu lantai, merapikan meja, serta membuang sampah pada tempatnya membuat kelas bersih, rapi, dan nyaman."
    },
    {
      no: 3,
      mapel: "IPAS",
      indicator: 2,
      topic: "Manfaat menjaga kebersihan lingkungan sekolah",
      level: "C2",
      emoji: "🌿😊📚",
      q: "Lingkungan sekolah yang bersih membuat peserta didik lebih nyaman saat belajar. Manfaat lain dari lingkungan yang bersih adalah ....",
      choices: [
        "Membuat sampah semakin menumpuk",
        "Mengurangi risiko gangguan kesehatan akibat lingkungan kotor",
        "Membuat tanaman tidak perlu dirawat",
        "Menyebabkan kegiatan belajar terganggu"
      ],
      answer: 1,
      hint: "Lingkungan yang kotor bisa jadi sarang kuman dan nyamuk!",
      explain: "Lingkungan bersih menghindarkan warga sekolah dari kuman, nyamuk, dan bau tidak sedap sehingga kesehatan tetap terjaga."
    },
    {
      no: 4,
      mapel: "IPAS",
      indicator: 2,
      topic: "Manfaat menjaga kebersihan lingkungan sekolah",
      level: "C2",
      emoji: "🌧️🚰⚠️",
      q: "Selokan di dekat kelas dipenuhi sampah sehingga air tidak mengalir dengan lancar. Jika dibiarkan, keadaan tersebut dapat ....",
      choices: [
        "Membuat lingkungan semakin sehat",
        "Menjadikan halaman lebih nyaman",
        "Membuat tanaman tumbuh tanpa dirawat",
        "Menimbulkan genangan dan mengganggu kebersihan lingkungan"
      ],
      answer: 3,
      hint: "Apa yang terjadi saat air hujan tidak bisa mengalir di selokan?",
      explain: "Sampah yang menyumbat selokan menyebabkan air menggenang, bau, licin, bahkan bisa menjadi sarang nyamuk."
    },
    {
      no: 5,
      mapel: "Pendidikan Pancasila",
      indicator: 3,
      topic: "Hak dan kewajiban warga sekolah",
      level: "C2",
      emoji: "🏫✨🙋",
      q: "Contoh hak seorang peserta didik sebagai warga sekolah yang berkaitan dengan kebersihan adalah ....",
      choices: [
        "Mendapatkan lingkungan sekolah yang bersih dan nyaman",
        "Membuang sampah sembarangan",
        "Meminta teman selalu mengerjakan piket",
        "Merusak tanaman di taman sekolah"
      ],
      answer: 0,
      hint: "Hak adalah sesuatu yang layak kita TERIMA atau nikmati di sekolah!",
      explain: "Hak siswa adalah mendapatkan lingkungan belajar yang bersih, sehat, dan nyaman."
    },
    {
      no: 6,
      mapel: "Pendidikan Pancasila",
      indicator: 3,
      topic: "Hak dan kewajiban warga sekolah",
      level: "C2",
      emoji: "📋🧹🪣",
      q: "Berikut ini yang termasuk kewajiban warga sekolah dalam menjaga kebersihan adalah ....",
      choices: [
        "Menggunakan kelas tanpa menjaga kebersihannya",
        "Memperoleh ruang kelas yang nyaman",
        "Melaksanakan piket dan membuang sampah pada tempatnya",
        "Meminta orang lain membersihkan sampah yang dibuatnya"
      ],
      answer: 2,
      hint: "Kewajiban adalah sesuatu yang harus kita LAKUKAN dengan baik!",
      explain: "Melaksanakan piket dan membuang sampah pada tempatnya adalah kewajiban setiap warga sekolah."
    },
    {
      no: 7,
      mapel: "Pendidikan Pancasila",
      indicator: 4,
      topic: "Tanggung jawab menjaga kebersihan sekolah",
      level: "C3",
      emoji: "🍱📦👀",
      q: "Setelah makan bekal, Riko melihat sampah bungkus makanan miliknya tertinggal di bawah meja. Sikap bertanggung jawab yang seharusnya dilakukan Riko adalah ....",
      choices: [
        "Meninggalkannya karena tidak ada yang melihat",
        "Mengambil sampah tersebut dan membuangnya ke tempat sampah",
        "Menyuruh teman membuangnya tanpa alasan",
        "Memindahkannya ke bawah meja teman"
      ],
      answer: 1,
      hint: "Anak jujur dan bertanggung jawab berani membereskan sampah miliknya sendiri!",
      explain: "Tanggung jawab berarti membersihkan sampah sendiri meskipun tidak ada guru atau teman yang melihat."
    },
    {
      no: 8,
      mapel: "Pendidikan Pancasila",
      indicator: 4,
      topic: "Tanggung jawab menjaga kebersihan sekolah",
      level: "C3",
      emoji: "🤝🧹👥",
      q: "Hari ini kelompok Sari mendapat jadwal piket. Salah satu anggota kelompok tidak hadir. Tindakan yang menunjukkan tanggung jawab adalah ....",
      choices: [
        "Membatalkan piket karena anggota tidak lengkap",
        "Meninggalkan kelas dalam keadaan kotor",
        "Menyalahkan teman yang tidak hadir",
        "Membagi tugas kembali dan menyelesaikan piket bersama anggota yang hadir"
      ],
      answer: 3,
      hint: "Kerja tim yang hebat saling membantu agar tugas tetap selesai!",
      explain: "Membagi ulang tugas dan menyelesaikan piket bersama menunjukkan tanggung jawab dan kekompakan tim."
    },
    {
      no: 9,
      mapel: "IPAS & Pancasila",
      indicator: 5,
      topic: "Kerja sama dan gotong royong menjaga lingkungan",
      level: "C3",
      emoji: "🍂♻️🤝",
      q: "Setelah hujan, halaman sekolah dipenuhi daun kering dan beberapa sampah. Cara terbaik untuk mengatasi keadaan tersebut adalah ....",
      choices: [
        "Bekerja sama menyapu halaman dan memilah sampah sesuai jenisnya",
        "Membakar semua sampah di dekat ruang kelas",
        "Menyembunyikan sampah di balik tanaman",
        "Membiarkan halaman sampai petugas datang"
      ],
      answer: 0,
      hint: "Gabungkan gotong royong (Pancasila) dan memilah sampah (IPAS)!",
      explain: "Bekerja sama menyapu dan memilah sampah jauh lebih cepat, sehat, dan bebas asap dibanding membakar sampah."
    },
    {
      no: 10,
      mapel: "IPAS & Pancasila",
      indicator: 5,
      topic: "Kerja sama dan gotong royong menjaga lingkungan",
      level: "C3",
      emoji: "📅🌱💬",
      q: "Kelas IV ingin membuat lingkungan sekolah lebih bersih secara berkelanjutan. Kegiatan yang paling tepat dilakukan bersama adalah ....",
      choices: [
        "Mengadakan lomba membuang sampah sejauh mungkin",
        "Membersihkan kelas hanya ketika akan dinilai",
        "Membuat jadwal piket, merawat tanaman, dan saling mengingatkan untuk menjaga kebersihan",
        "Menyerahkan seluruh tugas kebersihan kepada penjaga sekolah"
      ],
      answer: 2,
      hint: "Cari kebiasaan baik yang terus dilakukan setiap hari bersama-sama!",
      explain: "Jadwal piket rutin, merawat tanaman, dan saling mengingatkan menjaga kebersihan sekolah secara berkelanjutan."
    }
  ],

  evaluasiIndicators: [
    { id: 1, mapel: "IPAS", name: "Cara Menjaga Kebersihan", level: "C2", bobot: 20 },
    { id: 2, mapel: "IPAS", name: "Manfaat Lingkungan Bersih", level: "C2", bobot: 20 },
    { id: 3, mapel: "Pancasila", name: "Hak & Kewajiban Warga Sekolah", level: "C2", bobot: 20 },
    { id: 4, mapel: "Pancasila", name: "Tanggung Jawab Kebersihan", level: "C3", bobot: 20 },
    { id: 5, mapel: "IPAS & Pancasila", name: "Kerja Sama & Gotong Royong", level: "C3", bobot: 20 }
  ],

  // ================= ZONA 1: BANK SAMPAH AJAIB (IPAS) =================
  trashItems: [
    { emoji: "🍌", name: "Kulit Pisang", type: "organik", fact: "Mudah membusuk & bisa jadi kompos penyubur tanaman!" },
    { emoji: "🍂", name: "Daun Kering", type: "organik", fact: "Daun kering sangat bagus diolah menjadi pupuk organik." },
    { emoji: "🧴", name: "Botol Plastik", type: "anorganik", fact: "Bisa didaur ulang (Recycle) atau dipakai ulang (Reuse)!" },
    { emoji: "🔋", name: "Baterai Bekas", type: "b3", fact: "Mengandung zat berbahaya, tidak boleh dibuang sembarangan!" },
    { emoji: "🥫", name: "Kaleng Minuman", type: "anorganik", fact: "Kaleng logam dapat dilebur dan didaur ulang menjadi benda baru." },
    { emoji: "🍎", name: "Sisa Apel", type: "organik", fact: "Sisa buah cepat terurai alami oleh mikroba di tanah." },
    { emoji: "📰", name: "Kertas Bekas", type: "anorganik", fact: "Kertas bekas bisa didaur ulang jadi kertas baru & hemat pohon!" },
    { emoji: "💡", name: "Lampu Neon Rusak", type: "b3", fact: "Pecahan kaca & zat di dalamnya termasuk limbah B3 berbahaya." }
  ],

  zone1Quiz: [
    {
      tag: "IPAS • Prinsip 3R",
      emoji: "🛍️➡️🧺",
      q: "Membawa tas kain sendiri saat belanja agar mengurangi plastik disebut...",
      choices: ["Reduce (Mengurangi)", "Membakar sampah", "Menimbun plastik", "Menyiram air"],
      answer: 0,
      explain: "Reduce artinya mengurangi penggunaan barang sekali pakai seperti kantong plastik!"
    },
    {
      tag: "IPAS • Daur Ulang",
      emoji: "🧴➡️🪴",
      q: "Mengubah botol bekas menjadi pot bunga lucu adalah contoh...",
      choices: ["Reuse (Memakai ulang)", "Buang ke sungai", "Merusak taman", "Boros energi"],
      answer: 0,
      explain: "Reuse artinya memanfaatkan kembali barang bekas agar berguna dan tidak jadi sampah."
    }
  ],

  // ================= ZONA 2: TAMAN & ENERGI HIJAU (IPAS) =================
  gardenPlots: [
    {
      id: "plant1",
      brokenEmoji: "🥀",
      fixedEmoji: "🌻",
      brokenTitle: "Bunga Layu",
      fixedTitle: "Bunga Mekar!",
      actionText: "💧 Siram Air",
      fact: "Air membantu tumbuhan tumbuh segar dan menghasilkan oksigen!"
    },
    {
      id: "faucet",
      brokenEmoji: "🚰",
      fixedEmoji: "✨",
      brokenTitle: "Keran Mengalir",
      fixedTitle: "Air Terhemat!",
      actionText: "🔒 Tutup Keran",
      fact: "Menutup keran setelah dipakai menjaga ketersediaan air bersih."
    },
    {
      id: "lamp",
      brokenEmoji: "💡",
      fixedEmoji: "☀️",
      brokenTitle: "Lampu Siang Hari",
      fixedTitle: "Hemat Listrik!",
      actionText: "⚡ Matikan Lampu",
      fact: "Saat siang pakai cahaya matahari agar hemat listrik & kurangi polusi!"
    },
    {
      id: "drain",
      brokenEmoji: "🍂",
      fixedEmoji: "🌊",
      brokenTitle: "Selokan Tersumbat",
      fixedTitle: "Aliran Lancar!",
      actionText: "🧹 Bersihkan",
      fact: "Selokan bersih mencegah banjir dan mengusir sarang nyamuk."
    },
    {
      id: "seed",
      brokenEmoji: "🕳️",
      fixedEmoji: "🌳",
      brokenTitle: "Tanah Kosong",
      fixedTitle: "Pohon Rindang!",
      actionText: "🌱 Tanam Pohon",
      fact: "Pohon menyerap karbon dioksida & bikin udara sekolah sejuk!"
    },
    {
      id: "bench",
      brokenEmoji: "🧃",
      fixedEmoji: "🦋",
      brokenTitle: "Sampah di Taman",
      fixedTitle: "Kupu-Kupu Datang!",
      actionText: "🗑️ Pungut Sampah",
      fact: "Taman bersih jadi rumah yang nyaman bagi kupu-kupu & lebah."
    }
  ],

  zone2Quiz: [
    {
      tag: "IPAS • Manfaat Tumbuhan",
      emoji: "🌳💨✨",
      q: "Gas segar apa yang dihasilkan tumbuhan hijau saat berfotosintesis di siang hari?",
      choices: ["Oksigen", "Asap knalpot", "Plastik", "Debu"],
      answer: 0,
      explain: "Tumbuhan menghasilkan oksigen yang sangat dibutuhkan manusia dan hewan untuk bernapas!"
    },
    {
      tag: "IPAS • Energi Ramah Lingkungan",
      emoji: "☀️🔋🏫",
      q: "Energi bersih yang datang dari sinar matahari dan tidak membuat polusi adalah...",
      choices: ["Energi Surya", "Asap pembakaran", "Limbah pabrik", "Baterai bocor"],
      answer: 0,
      explain: "Panel surya mengubah sinar matahari menjadi listrik bersih untuk sekolah!"
    },
    {
      tag: "IPAS • Siklus Air",
      emoji: "🌧️🌲💧",
      q: "Kenapa akar pohon penting saat hujan deras turun?",
      choices: ["Menyerap air & cegah banjir", "Membuat jalan licin", "Menambah sampah", "Menghalangi cahaya"],
      answer: 0,
      explain: "Akar pohon membantu tanah menyerap air hujan sehingga mencegah banjir & longsor."
    }
  ],

  // ================= ZONA 3: KORIDOR TATA TERTIB (PKn) =================
  zone3Scenarios: [
    {
      tag: "PKn • Tata Tertib Kantin",
      emoji: "🍜👧👦🚶",
      q: "Perutmu lapar, tapi antrean kantin sedang panjang. Sikap warga sekolah yang baik adalah...",
      choices: [
        "Ikut mengantre dengan sabar dan tertib",
        "Menyerobot ke paling depan",
        "Mendorong teman agar cepat"
      ],
      answer: 0,
      explain: "Mengantre melatih disiplin, menghargai hak teman, dan menjaga ketertiban sekolah!"
    },
    {
      tag: "PKn • Kewajiban Piket",
      emoji: "🧹🪣🏫",
      q: "Hari ini jadwal piketmu. Tapi teman mengajak main bola sekarang. Apa yang kamu lakukan?",
      choices: [
        "Kerjakan piket bersama dulu, baru main",
        "Langsung kabur tanpa menyapu",
        "Menyuruh teman lain yang tidak piket"
      ],
      answer: 0,
      explain: "Hebat! Mendahulukan kewajiban piket membuat kelas nyaman dan mencerminkan tanggung jawab."
    },
    {
      tag: "PKn • Kejujuran",
      emoji: "👛❓🏫",
      q: "Kamu menemukan dompet teman terjatuh di koridor sekolah. Sikapmu adalah...",
      choices: [
        "Menyerahkan ke guru atau pemiliknya",
        "Menyimpannya diam-diam di tas",
        "Membeli jajan dari uang itu"
      ],
      answer: 0,
      explain: "Jujur adalah ciri anak hebat! Mengembalikan barang hilang menjaga kepercayaan di sekolah."
    },
    {
      tag: "PKn • Musyawarah (Sila ke-4)",
      emoji: "🗣️🤝🌸",
      q: "Kelompokmu bingung memilih tema poster sekolah hijau. Cara terbaik memutuskan adalah...",
      choices: [
        "Musyawarah & dengarkan pendapat semua",
        "Marah sampai semua ikut maumu",
        "Diam dan tidak mau ikut kerja"
      ],
      answer: 0,
      explain: "Musyawarah sesuai Sila ke-4 Pancasila sehingga keputusan terasa adil bagi semua teman!"
    },
    {
      tag: "PKn • Fasilitas Sekolah",
      emoji: "🪑🖍️🚫",
      q: "Kamu melihat teman hendak mencoret meja kelas dengan spidol. Apa yang kamu lakukan?",
      choices: [
        "Mengingatkannya dengan sopan agar tidak mencoret",
        "Ikut mencoret meja supaya ramai",
        "Tertawa lalu membiarkannya saja"
      ],
      answer: 0,
      explain: "Meja dan fasilitas sekolah adalah milik bersama. Menjaganya adalah kewajiban kita semua!"
    }
  ],

  // ================= ZONA 4: BOSS FESTIVAL SEKOLAH HIJAU =================
  bossQuestions: [
    {
      tag: "IPAS • Pengelolaan Sampah",
      emoji: "🍌➡️🌱",
      q: "Kulit buah dan sisa sayur termasuk jenis sampah...",
      choices: ["Organik", "Anorganik", "B3 Berbahaya"],
      answer: 0,
      explain: "Benar! Sampah organik berasal dari makhluk hidup dan bisa dijadikan kompos."
    },
    {
      tag: "PKn • Hak & Kewajiban",
      emoji: "🏫✨🙋",
      q: "Belajar di kelas yang bersih adalah contoh ... siswa.",
      choices: ["Hak", "Hukuman", "Larangan"],
      answer: 0,
      explain: "Betul! Hak siswa adalah mendapat kelas nyaman, dan kewajibannya adalah menjaganya."
    },
    {
      tag: "IPAS • Hemat Energi",
      emoji: "🚿💧⏰",
      q: "Supaya air bersih tidak terbuang sia-sia saat cuci tangan, kita harus...",
      choices: ["Matikan keran saat menggosok sabun", "Biarkan keran mengalir kencang", "Bermain semprot air"],
      answer: 0,
      explain: "Serangan telak! Mematikan keran saat menyabuni menghemat banyak liter air tiap hari."
    },
    {
      tag: "PKn • Persatuan (Sila ke-3)",
      emoji: "🤝🇮🇩🌿",
      q: "Membersihkan halaman sekolah bersama-sama disebut...",
      choices: ["Gotong royong", "Berebutan", "Acuh tak acuh"],
      answer: 0,
      explain: "Keren! Gotong royong membuat pekerjaan berat jadi ringan dan mempererat persatuan!"
    },
    {
      tag: "IPAS • Lingkungan Sehat",
      emoji: "🦟🚫🧹",
      q: "Cara mencegah nyamuk berkembang biak di sekolah adalah...",
      choices: ["Menguras bak & buang genangan air", "Menumpuk kaleng berisi air", "Membiarkan sampah basah"],
      answer: 0,
      explain: "Tepat sekali! Lingkungan bersih dan bebas genangan menjauhkan kita dari penyakit."
    },
    {
      tag: "PKn • Aturan Sekolah",
      emoji: "⏰🎒✅",
      q: "Datang tepat waktu ke sekolah dan memakai seragam rapi adalah contoh...",
      choices: ["Mematuhi tata tertib", "Melanggar aturan", "Tidak peduli"],
      answer: 0,
      explain: "Monster makin lemah! Disiplin bikin belajar lebih tenang, semangat, dan menyenangkan!"
    }
  ],

  // ================= BUKU SAKU ECO (VISUAL MINI-GUIDE) =================
  guideIpas: [
    {
      color: "green",
      icon: "♻️",
      title: "Kenali 3 Tempat Sampah",
      text: "Hijau (Organik): sisa makanan & daun. Kuning (Anorganik): plastik, kertas, kaleng. Merah (B3): baterai & lampu rusak."
    },
    {
      color: "blue",
      icon: "🔁",
      title: "Gerakan 3R Ajaib",
      text: "Reduce (kurangi sampah plastik), Reuse (pakai ulang wadah/botol), Recycle (daur ulang jadi barang baru)."
    },
    {
      color: "amber",
      icon: "☀️",
      title: "Hemat Air & Energi",
      text: "Tutup keran saat menyabuni tangan, matikan lampu & kipas saat kelas kosong, dan manfaatkan cahaya matahari!"
    },
    {
      color: "purple",
      icon: "🌳",
      title: "Pohon = Penjaga Bumi",
      text: "Pohon menghasilkan oksigen segar, membuat sekolah sejuk, dan akarnya menyerap air hujan untuk cegah banjir."
    }
  ],

  guidePkn: [
    {
      color: "blue",
      icon: "⚖️",
      title: "Hak & Kewajiban Siswa",
      text: "Hakmu: belajar di kelas bersih & aman. Kewajibanmu: piket, buang sampah pada tempatnya, dan jaga fasilitas."
    },
    {
      color: "green",
      icon: "🤝",
      title: "Gotong Royong (Sila ke-3)",
      text: "Kerja bakti bersama teman tanpa membeda-bedakan membuat sekolah cepat bersih dan hati gembira!"
    },
    {
      color: "amber",
      icon: "🗣️",
      title: "Musyawarah (Sila ke-4)",
      text: "Saat diskusi kelompok atau memilih ketua kelas, dengarkan pendapat teman dengan sopan dan putuskan bersama."
    },
    {
      color: "purple",
      icon: "🌟",
      title: "Jujur & Disiplin",
      text: "Mengantre tertib, datang tepat waktu, dan mengembalikan barang teman yang hilang membuat semua orang nyaman!"
    }
  ],

  guideSongs: [
    { id: "ceria", name: "Taman Ceria", mood: "Lagu pagi sekolah yang ringan & riang!" },
    { id: "petualang", name: "Petualang Hijau", mood: "Irama lincah buat jalan-jalan di halaman!" },
    { id: "pelangi", name: "Pesta Pelangi", mood: "Musik semangat untuk Level 5 & Arena Bos!" }
  ]
};
