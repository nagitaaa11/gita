# 🌳 EcoSchool Quest — Dunia Sekolah Hijau!

Game petualangan interaktif penuh warna untuk anak SD yang memadukan mata pelajaran **IPAS (Pelestarian Alam & Lingkungan)** dan **Pendidikan Kewarganegaraan (Tata Tertib Lingkungan Sekolah & Nilai Pancasila)** — seru, mudah dipahami, dan terasa seperti **masuk ke dalam dunia game**!

> Dibuat agar anak-anak **tidak bosan dan tidak mengantuk** saat belajar melalui dunia sekolah yang hidup, mini-game aksi cepat, karakter lucu, efek suara ceria, serta hadiah lencana dan sertifikat.

## ✨ Fitur Seru di Dalam Dunia Game

- **Dunia Sekolah 2.5D yang Hidup & Berubah Warna**
  - Jalan bebas di halaman **SD Hijau Ceria** menggunakan **Arrow Keys / WASD**, **klik/ketuk halaman**, atau **D-Pad sentuh** (ramah HP & tablet).
  - Pilih 1 dari 4 karakter jagoan: **Gita**, **Raka**, **Siti**, atau **Budi**.
  - Pungut 5 sampah berserakan langsung di halaman untuk mendapat **XP**, bintang, dan percikan bintang!
  - **Transformasi Eco-Meter (0%–100%)**: makin bersih sekolah, makin banyak bunga mekar, kupu-kupu beterbangan, pohon rindang, dan **pelangi muncul di langit**!

- **5 Zona Petualangan Berbeda + Level 5 Evaluasi Resmi!**
  1. **♻️ Bank Sampah Ajaib (Lv.1 • IPAS)** — Mini-game kilat memilah sampah ke tong **Organik (1)**, **Anorganik (2)**, dan **B3 Berbahaya (3)** + kuis singkat prinsip **3R** (*Reduce, Reuse, Recycle*).
  2. **🌿 Taman & Energi Hijau (Lv.2 • IPAS)** — Rawat 6 titik masalah di taman (siram bunga layu, tutup keran, matikan lampu siang hari, bersihkan selokan, tanam pohon, pungut sampah) + kuis fotosintesis, energi surya, dan siklus air.
  3. **🚦 Koridor Tata Tertib (Lv.3 • PKn)** — Petualangan dilema sehari-hari di sekolah (antre kantin, jadwal piket, kejujuran, musyawarah Sila ke-4, menjaga fasilitas bersama).
  4. **⚡ Festival Sekolah Hijau — Arena Bos (Lv.4 • IPAS + PKn)** — Kalahkan **Monster Sampah & Malas** dengan kombinasi tantangan seru!
  5. **🎓 Akademi Evaluasi Kelas IV (Lv.5 • 10 Soal Resmi)** — 10 soal evaluasi sesuai kisi-kisi (**C2 & C3**), lengkap dengan **alat bantu 50:50 & Petunjuk**, **Combo Streak**, perhitungan **Nilai Resmi (0–100)**, **rekap per indikator**, **pembahasan lengkap**, serta **Cetak Rapor & Sertifikat**!

- **🎵 Musik Lagu Anak Ceria & Efek Suara (Tanpa File Eksternal!)**
  - Dilengkapi **3 lagu anak instrumental ceria** berbasis Web Audio API yang dapat dinyalakan/dijeda dan diganti langsung dari HUD:
    1. *Taman Ceria*
    2. *Petualang Hijau*
    3. *Pesta Pelangi* (otomatis mengiringi **Level 4 Bos** & **Level 5 Evaluasi**!)

- **Hadiah, Audio & Penyimpanan Otomatis**
  - 8 **Lencana Koleksi** (termasuk *Juara Evaluasi IV* & *Nilai Sempurna 100*) dengan notifikasi *pop-up* dan *confetti* meriah.
  - **Buku Saku Eco** (kartu visual ringkas IPAS & PKn) yang bisa dibuka kapan saja.
  - Efek suara ceria berbasis **Web Audio API** (tombol *Mute/Unmute* & tombol musik terpisah).
  - Progres tersimpan otomatis di browser (`localStorage`).

## 📂 Daftar Berkas

| Berkas | Deskripsi |
| :--- | :--- |
| `index.html` | Halaman utama game (**zero build / langsung jalan** di browser & GitHub Pages). |
| `style.css` | Desain UI kartun penuh warna, tombol 3D empuk, animasi, responsif mobile & cetak sertifikat/rapor. |
| `content.js` | Data kurikulum ramah anak (IPAS, PKn, 10 soal evaluasi resmi Kelas IV, kisi-kisi indikator, bos, lencana, buku saku). |
| `game.js` | Engine dunia sekolah 2.5D, **sequencer musik lagu anak 3 trek**, 5 zona mini-game & *confetti*. |
| `evaluasi-kelas-4.md` | Naskah kisi-kisi, kunci jawaban, bobot, dan pedoman penilaian resmi 10 soal evaluasi. |
| `presentasi.html` | **Slide Presentasi Interaktif 16 Slide** (buka di browser, ada Timer 15 menit, Kuis Cepat, Catatan Guru, Confetti & Cetak PDF). |
| `Presentasi-Alam-Lestari-Budaya-Terjaga.pptx` | **File PowerPoint (.pptx) 16 Slide** siap edit & dipaparkan langsung di Microsoft PowerPoint / Google Slides. |
| `panduan-guru.md` | Tujuan pembelajaran, pemetaan materi IPAS & PKn, serta ide aktivitas kelas. |

## 🚀 Cara Menjalankan

1. **Langsung di Komputer**: Cukup buka `index.html` dengan browser (Chrome, Edge, Firefox, Safari). Tidak perlu instalasi apa pun!
2. **Lewat GitHub Pages**:
   - Buka **Settings → Pages** pada repositori ini.
   - Pada **Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
   - Tunggu 1–2 menit, lalu bagikan link GitHub Pages ke siswa!

## 🎮 Kontrol Permainan

- **Berjalan di Halaman:** `WASD` / `Tombol Panah` / `Klik atau Ketuk layar` / `D-Pad sentuh`
- **Masuk Zona:** `Enter` / `Spasi` saat dekat zona, klik langsung zona di peta, atau pakai **tombol pintasan di bawah layar**
- **Pilah Sampah (Zona 1):** Klik tong atau tekan tombol `1` (Organik), `2` (Anorganik), `3` (B3)
- **Tutup Jendela Mini-Game:** `Esc` atau tombol `✕`
