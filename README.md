# PORTOFOLIO

Website portofolio Ardiansyah S.Pd, bidang Pengembangan Pendidikan Keagamaan dan Umum.

Live: https://primedexs.github.io/App-portofolio/

## Fitur

- Animasi pembuka dengan tulisan PORTOFOLIO
- Tema hitam, merah, dan teks putih
- Navbar responsif dengan menu untuk layar kecil
- Kartu foto profil di bagian atas
- Tombol Lihat CV yang menampilkan CV dalam jendela pop-up
- Bagian tentang dengan informasi singkat
- Daftar keahlian yang diatur dari satu tempat
- Bagian penghargaan berupa template, siap diisi dokumentasi
- Kontak langsung lewat WhatsApp dan email
- Animasi muncul saat di-scroll
- Menghormati pengaturan "kurangi animasi" di perangkat

## Teknologi

HTML5, CSS3, dan JavaScript murni tanpa framework. Font dari Google Fonts (Inter).

## Struktur

- `index.html`: struktur halaman dan konten utama (nama, bidang, deskripsi, kontak, link foto dan CV)
- `style.css`: tampilan, warna, dan responsivitas
- `script.js`: data keahlian dan penghargaan di bagian paling atas, serta logika animasi, menu, dan jendela CV
- `README.md`: dokumentasi ini

## Cara Menjalankan

Download atau clone repo ini, lalu buka `index.html` di browser. Tidak perlu instalasi apa pun. Koneksi internet dibutuhkan untuk font dan gambar dari link luar.

## Mengubah Konten

- Nama, gelar, bidang, dan deskripsi ada di `index.html`.
- Kontak (WhatsApp dan email) juga ada di `index.html`, di bagian Kontak.
- Keahlian: ubah isi array `skills` di `script.js`.
- Penghargaan: ubah isi array `awards` di `script.js`. Isi `title`, `info` (tahun dan penyelenggara), dan `image` (link gambar). Kosongkan `image` kalau belum ada, nanti otomatis muncul tulisan "Dokumentasi menyusul".
- Link CV: ganti di `index.html` pada bagian `cv-modal`. Ada dua tempat, yaitu gambar CV dan tombol "Buka di tab baru".
- Link foto kartu: ganti `src` pada gambar di bagian hero di `index.html`.
- Warna: ubah variabel di bagian `:root` pada `style.css`.
- Durasi animasi pembuka: ubah angka `2000` (milidetik) di `script.js`.

Gambar disimpan di link luar (catbox.moe). Kalau suatu saat tidak tampil, unggah ulang gambarnya ke repo lalu ganti link-nya.

## Deploy ke GitHub Pages

1. Buka Settings → Pages.
2. Di bagian Source, pilih Deploy from a branch. Pilih Branch `main` dan folder `/ (root)`, lalu klik Save.
3. Tunggu 1–2 menit. Website tayang di https://primedexs.github.io/App-portofolio/

## Kontak

- WhatsApp: +62 831-7894-0557
- Email: ardiansyah65923@gmail.com
