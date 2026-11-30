# App Portfolio

Portofolio aplikasi milik Ardiansyah. Berisi daftar aplikasi Android, iOS, dan web yang sudah saya kembangkan.

## Fitur

- Tampilan gelap dengan aksen merah dan teks putih
- Filter aplikasi berdasarkan platform (Android, iOS, Web)
- Detail aplikasi dalam modal, lengkap dengan fitur utama dan teknologi
- Statistik dan daftar keahlian yang terisi otomatis dari data aplikasi
- Navbar responsif dengan menu untuk layar kecil
- Animasi muncul saat di-scroll
- Kontak langsung lewat WhatsApp dan email

## Teknologi

HTML5, CSS3, dan JavaScript murni tanpa framework. Font dari Google Fonts (Inter).

## Struktur

- `index.html`: struktur halaman
- `style.css`: tampilan dan responsivitas
- `script.js`: data aplikasi dan logika (edit bagian DATA di paling atas)
- `README.md`: dokumentasi ini

## Cara Menjalankan

Download atau clone repo ini, lalu buka `index.html` di browser. Tidak perlu instalasi apa pun.

## Mengubah Konten

- Data aplikasi ada di array `apps` pada `script.js`. Isi `name`, `category`, `platform`, `summary`, `features`, `tech`, dan `link`.
- Nilai `platform` harus sama dengan tombol filter di `index.html`, yaitu Android, iOS, atau Web.
- Nama, bio, dan kontak ada di `index.html`.

## Deploy ke GitHub Pages

1. Buka **Settings → Pages**.
2. Pada Source, pilih *Deploy from a branch*. Lalu pilih Branch `main` dengan folder `/ (root)`.
3. Klik **Save**. Website akan tayang di `https://USERNAME.github.io/app-portfolio/`.

## Kontak

- WhatsApp: [+62 831-7894-0557](https://wa.me/6283178940557)
- Email: [ardiansyah65923@gmail.com](mailto:ardiansyah65923@gmail.com)
