# 🌳 EcoSchool Quest — Dunia Sekolah Hijau!

Game petualangan interaktif penuh warna untuk anak SD yang memadukan mata pelajaran **IPAS (Pelestarian Alam & Lingkungan)** dan **Pendidikan Kewarganegaraan (Tata Tertib Lingkungan Sekolah & Nilai Pancasila)** — seru, mudah dipahami, dan terasa seperti **masuk ke dalam dunia game**!

> Dibuat agar anak-anak **tidak bosan dan tidak mengantuk** saat belajar melalui dunia sekolah yang hidup, mini-game aksi cepat, karakter lucu, efek suara ceria, serta hadiah lencana dan sertifikat.

## ✨ Fitur Seru di Dalam Dunia Game

- **Dunia Sekolah 2.5D yang Hidup & Berubah Warna**
  - Jalan bebas di halaman **SD Hijau Ceria** menggunakan **Arrow Keys / WASD**, **klik/ketuk halaman**, atau **D-Pad sentuh** (ramah HP & tablet).
  - Pilih 1 dari 4 karakter jagoan: **Gita**, **Raka**, **Siti**, atau **Budi**.
  - Pungut 5 sampah berserakan langsung di halaman untuk mendapat **XP**, bintang, dan percikan bintang!
  - **Transformasi Eco-Meter (0%–100%)**: makin bersih sekolah, makin banyak bunga mekar, kupu-kupu beterbangan, pohon rindang, dan **pelangi muncul di langit**!

- **4 Zona Petualangan Berbeda (Bukan Sekadar Kuis Biasa!)**
  1. **♻️ Bank Sampah Ajaib (IPAS)** — Mini-game kilat memilah sampah ke tong **Organik (1)**, **Anorganik (2)**, dan **B3 Berbahaya (3)** + kuis singkat prinsip **3R** (*Reduce, Reuse, Recycle*).
  2. **🌿 Taman & Energi Hijau (IPAS)** — Rawat 6 titik masalah di taman (siram bunga layu, tutup keran, matikan lampu siang hari, bersihkan selokan, tanam pohon, pungut sampah) + kuis fotosintesis, energi surya, dan siklus air.
  3. **🚦 Koridor Tata Tertib (PKn)** — Petualangan dilema sehari-hari di sekolah (antre kantin, jadwal piket, kejujuran, musyawarah Sila ke-4, menjaga fasilitas bersama).
  4. **⚡ Festival Sekolah Hijau — Arena Bos (IPAS + PKn)** — Kalahkan **Monster Sampah & Malas** dengan kombinasi tantangan seru untuk membuka **Sertifikat Pahlawan Sekolah Hijau** yang bisa dicetak!

- **Hadiah, Audio & Penyimpanan Otomatis**
  - 6 **Lencana Koleksi** dengan notifikasi *pop-up* dan *confetti* meriah.
  - **Buku Saku Eco** (kartu visual ringkas IPAS & PKn) yang bisa dibuka kapan saja.
  - Efek suara ceria berbasis **Web Audio API** (tombol *Mute/Unmute* tersedia).
  - Progres tersimpan otomatis di browser (`localStorage`).

## 📂 Daftar Berkas

| Berkas | Deskripsi |
| :--- | :--- |
| `index.html` | Halaman utama game (**zero build / langsung jalan** di browser & GitHub Pages). |
| `style.css` | Desain UI kartun penuh warna, tombol 3D empuk, animasi, responsif mobile & cetak sertifikat. |
| `content.js` | Data kurikulum ramah anak (IPAS, PKn, item sampah, skenario tata tertib, bos, lencana, buku saku). |
| `game.js` | Engine dunia sekolah interaktif, karakter berjalan, audio Web Audio API, 4 mini-game & *confetti*. |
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
