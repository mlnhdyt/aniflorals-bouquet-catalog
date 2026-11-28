/* ============================================================
   FILE INI SATU-SATUNYA YANG PERLU KAMU EDIT UNTUK UBAH KATALOG.
   - Ganti harga: ubah angka "harga" (tanpa titik, contoh 80000)
   - Sembunyikan produk / kategori: ubah tampil: true  ->  tampil: false
   - Tambah foto: taruh file foto di folder "foto", lalu isi foto: "foto/namafile.jpg"
   - Tambah produk: salin satu baris produk { ... }, tempel di bawahnya, ubah isinya
   Hati-hati: jangan hapus tanda kutip " " , koma , dan kurung { } [ ]
   ============================================================ */

const TOKO = {
  nama: "Bouquet by Melan",
  wa: "6289672676706",            // nomor WhatsApp, awali 62 tanpa + dan tanpa 0
  tagline: "Bunga artificial • Buket boneka • Buket snack",
  intro: "Hadiah cantik untuk wisuda, ulang tahun, dan Hari Ibu. Pilih buketnya, chat WhatsApp, kami siapkan.",
  catatan: "Mau beli banyak atau borongan? Chat saja, harga paket bisa dibicarakan.",
  footer: "Harga dapat berubah sewaktu-waktu. Tanyakan ketersediaan lewat WhatsApp."
};

const KATEGORI = [
  { id: "artifisial", judul: "Bouquet Artifisial", sub: "Awet, tidak layu, cantik dipajang bertahun-tahun.", warna: "#fde8ef", tampil: true, produk: [
    { nama: "Mix mawar", harga: 80000, deskripsi: "Buket mix mawar artifisial. Tambah lampu jadi Rp 90.000.", emoji: "🌹", foto: "foto/mix-mawar.jpg", tampil: true },
    { nama: "Big mix flowers", harga: 150000, deskripsi: "Buket besar campuran bunga artifisial.", emoji: "💐", foto: "foto/big-mix-flowers.jpg", tampil: true }
  ]},
  { id: "boneka", judul: "Buket Boneka", sub: "Boneka kecil, bunga, dan cokelat dalam satu buket.", warna: "#fff0d9", tampil: true, produk: [
    { nama: "1 coklat + boneka + bunga", harga: 100000, deskripsi: "Paket hemat: satu cokelat, boneka, dan bunga.", emoji: "🧸", foto: "foto/coklat-boneka-bunga.jpg", tampil: true },
    { nama: "Cika boneka x bunga", harga: 115000, deskripsi: "Buket boneka dengan rangkaian bunga.", emoji: "🧸", foto: "foto/cika-boneka-bunga.jpg", tampil: true },
    { nama: "Tina Silverqueen x boneka x bunga", harga: 155000, deskripsi: "Silverqueen, boneka, dan bunga dalam satu buket.", emoji: "🍫", foto: "foto/tina-silverqueen-boneka.jpg", tampil: true }
  ]},
  { id: "snack", judul: "Buket Snack", sub: "Snack dibuat sesuai warna request. Jika ingin snack tertentu, tuliskan dengan jelas.", warna: "#e8f4e6", tampil: true, produk: [
    { nama: "Kolokium", harga: 35000, deskripsi: "Buket snack ukuran kecil.", emoji: "🍬", foto: "foto/kolokium.jpg", tampil: true },
    { nama: "Buket snack kolokium", harga: 37000, deskripsi: "Pesan warna dan snack mix. Snack senilai dan sesuai warna request, jarang persis sama dengan foto kecuali diminta.", emoji: "🍿", foto: "foto/buket-snack-kolokium.jpg", tampil: true },
    { nama: "Majestic monarda large", harga: 150000, deskripsi: "Buket snack ukuran large.", emoji: "🍫", foto: "foto/majestic-monarda-large.jpg", tampil: true }
  ]},
  { id: "fresh", judul: "Bunga Fresh", sub: "Harga bisa naik saat Valentine dan Hari Ibu. Tanyakan stok dulu jika beli dadakan.", warna: "#fde4e4", tampil: false, produk: [
    { nama: "Mawar fresh 5 tangkai + peacock", harga: 150000, deskripsi: "Rangkaian 5 tangkai mawar fresh dengan peacock.", emoji: "🌷", foto: "", tampil: true },
    { nama: "YEO full mawar fresh 10 tangkai", harga: 165000, deskripsi: "Add-on: baby breath +Rp 45.000, peacock +Rp 20.000. Versi 20 tangkai Rp 330.000.", emoji: "🌹", foto: "", tampil: true },
    { nama: "100 tangkai mawar", harga: 1500000, deskripsi: "Wajib pesan minimal H-4. Pilihan artifisial: beludru Rp 1.200.000, biasa Rp 1.000.000.", emoji: "🌹", foto: "", tampil: true }
  ]},
  { id: "paperbag", judul: "Paperbag", sub: "Pelengkap hadiah.", warna: "#f3ece4", tampil: true, produk: [
    { nama: "Paper bag polos", harga: 3000, deskripsi: "Satu ukuran saja: 30 × 40 × 8 cm.", emoji: "🛍️", foto: "", tampil: true }
  ]}
];
