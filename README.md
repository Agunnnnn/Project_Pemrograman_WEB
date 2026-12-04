# Project Web E-Commerce (HTML, CSS Terpisah, JS & Bootstrap 5)

Template dasar aplikasi E-Commerce untuk tugas mata kuliah Pemrograman Web.

## Struktur Folder
```text
ecommerce-bootstrap-project/
├── index.html       # Halaman utama (Navbar, Hero, Katalog, Modal Detail, Offcanvas Keranjang, Modal Checkout)
├── css/
│   └── style.css    # File CSS custom terpisah dari HTML
├── js/
│   └── app.js       # Logika data produk, filter, pencarian, keranjang (localStorage), dan checkout
└── README.md        # Panduan singkat pengembangan
```

## Fitur yang Sudah Tersedia
1. **Responsive Layout** menggunakan Bootstrap 5.3 (CDN).
2. **Filter Kategori & Pencarian Real-time** pada katalog produk.
3. **Modal Detail Produk** saat tombol *Detail* diklik.
4. **Keranjang Belanja (Offcanvas)** dengan fitur tambah/kurang kuantitas, hapus item, hitung total otomatis, dan penyimpanan `localStorage`.
5. **Simulasi Form Checkout** dengan validasi input dasar.

## Ide Pengembangan Lanjutan
- Menambahkan halaman terpisah seperti `login.html` atau `admin.html` (CRUD produk via `localStorage`).
- Menambahkan fitur filter rentang harga atau pengurutan (termurah/termahal).
- Mengganti gambar produk dari URL Unsplash menjadi aset lokal di dalam folder `img/`.
