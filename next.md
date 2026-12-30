# Konsep UI/UX: Links dan Apps

## Tujuan

Menambahkan katalog aplikasi yang dibuat Yefta ke halaman profil yang sama. Pengunjung dapat berpindah antara tautan sosial dan aplikasi tanpa membuka halaman baru. Setiap aplikasi membuka detail dalam modal, lalu pengunjung memilih sendiri apakah akan mengambil aplikasinya.

## Navigasi tab

Tempatkan kontrol tab setelah bagian profil dan sebelum konten utama:

- **Links** — daftar tautan profil yang sudah ada.
- **Apps** — katalog aplikasi buatan Yefta.

Rekomendasi nama tab adalah **Apps**. Nama ini ringkas, langsung menjelaskan isi, dan tetap cocok jika sebagian aplikasi kelak berbayar. **Shop** terdengar seperti toko yang fokus pada transaksi, sedangkan **Get Apps** lebih terdengar sebagai tombol aksi daripada nama bagian.

Gunakan tab switcher berbentuk segmented control yang selaras dengan gaya kartu saat ini. Tab aktif diberi latar dan kontras yang jelas. Hanya satu panel tampil dalam satu waktu; mengganti tab tidak mengubah URL dan tidak memuat ulang halaman. Pada layar sempit, kontrol tetap satu baris dan bisa memenuhi lebar konten.

## Panel Links

Pertahankan daftar tautan dan bubble dukungan yang sekarang. Saat tab **Links** aktif, tampilkan daftar tersebut seperti biasa.

## Panel Apps

Tampilkan aplikasi sebagai kartu yang konsisten dengan daftar link, tetapi beri petunjuk bahwa kartu membuka detail, bukan langsung menuju tautan luar.

Informasi yang disarankan pada kartu:

- Ikon atau gambar utama aplikasi.
- Nama aplikasi.
- Ringkasan satu baris.
- Label kategori opsional, misalnya `Utility`, `Game`, atau `Web app`.
- Indikator detail, seperti chevron, agar affordance modal terlihat.

Klik atau tekan Enter/Space pada kartu untuk membuka modal detail. Klik tombol/link yang mungkin ditambahkan di dalam kartu harus punya aksi tersendiri.

## Modal detail aplikasi

Susunan konten dari atas ke bawah:

1. **Galeri gambar** dengan gambar utama yang cukup besar, tombol sebelumnya/berikutnya, dan indikator posisi seperti `1 / 4` atau titik navigasi.
2. **Nama aplikasi** dan deskripsi singkat, sekitar satu sampai tiga paragraf pendek.
3. **Tombol aksi utama** yang menonjol: **Get Free**.
4. Detail tambahan opsional: platform yang didukung, versi, atau catatan singkat.

Untuk tahap awal, semua aplikasi berstatus gratis sehingga tombol menampilkan **Get Free**. Tombol ini membuka halaman unduhan atau halaman proyek aplikasi yang sesuai. Jika nanti ada aplikasi berbayar, label harga bisa menggantikan CTA pada aplikasi itu, misalnya `Buy · $4.99`; informasi harga perlu ditampilkan jelas sebelum pengguna membuka tautan pembelian.

Galeri dapat digeser dengan swipe di ponsel dan memakai tombol kiri/kanan di desktop. Klik gambar atau kontrol navigasi juga dapat mengganti gambar. Jika hanya ada satu gambar, sembunyikan navigasi galeri.

## Perilaku modal dan aksesibilitas

- Tutup lewat tombol `×`, tombol Escape, atau klik backdrop di luar modal.
- Klik di dalam modal tidak menutup modal.
- Saat modal terbuka, fokus keyboard berada di dalam modal; saat ditutup, fokus kembali ke kartu aplikasi pemicu.
- Beri label aksesibel pada tombol tutup dan kontrol galeri.
- Cegah halaman belakang ikut bergulir ketika modal terbuka.
- Pada ponsel, modal dapat memakai hampir seluruh tinggi layar dengan area isi yang bisa digulir. CTA tetap mudah dijangkau.

## Struktur data aplikasi

Simpan data aplikasi dalam satu struktur agar kartu dan modal memakai informasi yang sama:

- `id`
- `name`
- `summary`
- `description`
- `icon`
- `images` (daftar gambar galeri)
- `category` (opsional)
- `platforms` (opsional)
- `actionLabel` (default `Get Free`)
- `actionUrl`

Dengan struktur ini, aplikasi baru bisa ditambahkan tanpa membuat markup kartu dan modal secara terpisah.

## Urutan halaman

1. Header dengan kontrol tema dan share.
2. Profil, termasuk bubble dukungan Ko-fi dan Trakteer.
3. Tab **Links / Apps**.
4. Konten panel yang sedang aktif.
5. Footer.

Bubble dukungan tetap berada di area profil sehingga selalu terlihat saat pengguna berpindah tab.

## Rekomendasi visual

Pertahankan palet dan radius yang sudah dipakai halaman. Panel Apps dapat memakai grid dua kolom pada layar lebar dan satu kolom di ponsel. Kartu aplikasi sebaiknya memakai gambar/icon persegi, judul yang jelas, dan ringkasan singkat. Hindari menaruh seluruh deskripsi di kartu; modal menjadi tempat untuk informasi lengkap dan CTA.

## Tahapan implementasi

1. Buat tab switcher dan dua panel, lalu pindahkan daftar link ke panel **Links**.
2. Tambahkan data contoh untuk satu aplikasi dan kartu di panel **Apps**.
3. Buat modal detail beserta kontrol tutup dan galeri.
4. Tambahkan navigasi keyboard, swipe galeri, dan layout mobile.
5. Isi katalog dengan data aplikasi yang sebenarnya.
