# CGV Cinemas - Redesign Concept

Halaman beranda CGV dengan tema merah-oranye. HTML, CSS, dan JavaScript biasa, tanpa build tool.

## Cara menjalankan
Buka `index.html` di browser (klik dua kali). Tidak perlu server.

## Struktur
- `index.html` - markup halaman
- `css/style.css` - semua style (design token ada di `:root`)
- `js/data.js` - data contoh: bioskop, film, jadwal tayang (ganti dengan data dari API)
- `js/app.js` - logika booking bar, scroller film, dan render promo

## Catatan
- Data bioskop, film, dan jam tayang hanyalah contoh.
- Poster masih gradasi warna, ganti dengan gambar asli.
- Tombol "Pilih Kursi" hanya membuka cgv.id/en.


## Update: sinkron dengan Figma
- `index.html` : booking bar Cinema → Movie → Date → Time → Book Now (4 bioskop, 5 film, 5 jam, tanggal mulai 6 Des 2026, sama dengan prototype Figma)
- `seats.html` : pilih kursi (E5, E6 terpilih awal, Rp50.000/tiket), tombol Confirm Booking
- `confirmed.html` : e-ticket dan kode booking
- `design-system.html` : warna, tipografi, tombol, form, badge, alert, legenda kursi
- Data booking dibawa antarhalaman lewat `sessionStorage`. Harga dan kursi terisi hanya contoh.
