/* ============================================================
   DATA KATALOG ANIFLORALS
   - Ganti harga: ubah angka "harga" (tanpa titik). harga: 0 = tampil "Tanya harga".
   - Sembunyikan produk / kategori: "tampil": true  ->  "tampil": false
   - Foto: taruh file di folder "foto", lalu tambahkan "foto/namafile.jpg" ke daftar "foto".
   - Hati-hati: jangan hapus tanda kutip " " , koma , dan kurung { } [ ]
   (File ini dibuat oleh tools/build_katalog.py; edit manual tetap boleh.)
   ============================================================ */

const TOKO = {
 "nama": "Aniflorals",
 "tagline": "Gift for your beloved",
 "lokasi": "Bojonegoro, Jawa Timur",
 "wa": "6289672676706",
 "intro": "Buket bunga artifisial, snack, boneka, money bouquet, dan custom. Pilih buketnya, chat WhatsApp, kami siapkan.",
 "catatan": "Harga di katalog adalah harga tetap untuk model di foto. Mau warna lain atau isi berbeda? Chat saja, kami bantu sesuaikan.",
 "footer": "Aniflorals · Bojonegoro, Jawa Timur. Harga dapat berubah sewaktu-waktu.",
 "logo": "foto/logo.png"
};

const KATEGORI = [
 {
  "id": "artifisial",
  "judul": "Bouquet Artifisial",
  "sub": "Bunga artifisial, awet dan tidak layu.",
  "tampil": true,
  "produk": [
   {
    "nama": "5 tangkai",
    "harga": 65000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-65k-5-tangkai-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "6 tangkai",
    "harga": 70000,
    "deskripsi": "Pilihan 6 tangkai, atau 5 tangkai + lampu.",
    "foto": [
     "foto/artifisial-70k-6-tangkai-1.jpg",
     "foto/artifisial-70k-6-tangkai-2.jpg",
     "foto/artifisial-70k-6-tangkai-3.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "7 tangkai",
    "harga": 75000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-75k-7-tangkai-1.jpg",
     "foto/artifisial-75k-7-tangkai-2.jpg",
     "foto/artifisial-75k-7-tangkai-3.jpg",
     "foto/artifisial-75k-7-tangkai-4.jpg",
     "foto/artifisial-75k-7-tangkai-5.jpg",
     "foto/artifisial-75k-7-tangkai-6.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix mawar",
    "harga": 80000,
    "deskripsi": "Pilihan: mix mawar, 2 sunflower, atau 5 tangkai + lampu.",
    "foto": [
     "foto/artifisial-80k-mix-mawar-1.jpg",
     "foto/artifisial-80k-mix-mawar-2.jpg",
     "foto/artifisial-80k-mix-mawar-3.jpg",
     "foto/artifisial-80k-mix-mawar-4.jpg",
     "foto/artifisial-80k-mix-mawar-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Butterfly",
    "harga": 85000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-85k-butterfly-1.jpg",
     "foto/artifisial-85k-butterfly-2.jpg",
     "foto/artifisial-85k-butterfly-3.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Royal queen / Majesty roses",
    "harga": 95000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-95k-royal-queen-majesty-roses-1.jpg",
     "foto/artifisial-95k-royal-queen-majesty-roses-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix bunga",
    "harga": 100000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-100k-mix-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix bunga",
    "harga": 115000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-115k-mix-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "9 mawar",
    "harga": 125000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-125k-9-mawar-1.jpg",
     "foto/artifisial-125k-9-mawar-2.jpg",
     "foto/artifisial-125k-9-mawar-3.jpg",
     "foto/artifisial-125k-9-mawar-4.jpg",
     "foto/artifisial-125k-9-mawar-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix bunga",
    "harga": 130000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-130k-mix-bunga-1.jpg",
     "foto/artifisial-130k-mix-bunga-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "9 mawar + caspea",
    "harga": 145000,
    "deskripsi": "Tersedia versi mawar beludru.",
    "foto": [
     "foto/artifisial-145k-9-mawar-caspea-1.jpg",
     "foto/artifisial-145k-9-mawar-caspea-2.jpg",
     "foto/artifisial-145k-9-mawar-caspea-3.jpg",
     "foto/artifisial-145k-9-mawar-caspea-4.jpg",
     "foto/artifisial-145k-9-mawar-caspea-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Big mix flowers",
    "harga": 150000,
    "deskripsi": "Buket besar campuran bunga artifisial.",
    "foto": [
     "foto/artifisial-150k-big-mix-flowers-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix premium",
    "harga": 175000,
    "deskripsi": "Termasuk Fia tulip & roses.",
    "foto": [
     "foto/artifisial-175k-mix-premium-1.jpg",
     "foto/artifisial-175k-mix-premium-2.jpg",
     "foto/artifisial-175k-mix-premium-3.jpg",
     "foto/artifisial-175k-mix-premium-4.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "15 tangkai mawar",
    "harga": 175000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-175k-15-tangkai-mawar-1.jpg",
     "foto/artifisial-175k-15-tangkai-mawar-2.jpg",
     "foto/artifisial-175k-15-tangkai-mawar-3.jpg",
     "foto/artifisial-175k-15-tangkai-mawar-4.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "15 tangkai mawar premium",
    "harga": 180000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-180k-15-tangkai-mawar-premium-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "15 mawar + Beng-Beng",
    "harga": 230000,
    "deskripsi": "",
    "foto": [
     "foto/artifisial-230k-15-mawar-beng-beng-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Round bouquet butterfly",
    "harga": 0,
    "deskripsi": "Bentuk bulat dengan hiasan kupu-kupu. Harga sesuai ukuran.",
    "foto": [
     "foto/artifisial-tanya-round-bouquet-butterfly-1.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-2.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-3.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-4.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-5.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-6.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-7.jpg",
     "foto/artifisial-tanya-round-bouquet-butterfly-8.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "mini",
  "judul": "Mini & Single",
  "sub": "Hadiah kecil yang tetap manis.",
  "tampil": true,
  "produk": [
   {
    "nama": "Single rose",
    "harga": 20000,
    "deskripsi": "",
    "foto": [
     "foto/mini-20k-single-rose-1.jpg",
     "foto/mini-20k-single-rose-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mini bouquet",
    "harga": 30000,
    "deskripsi": "",
    "foto": [
     "foto/mini-30k-mini-bouquet-1.jpg",
     "foto/mini-30k-mini-bouquet-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mini bouquet",
    "harga": 45000,
    "deskripsi": "",
    "foto": [
     "foto/mini-45k-mini-bouquet-1.jpg",
     "foto/mini-45k-mini-bouquet-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Single mini lainnya",
    "harga": 0,
    "deskripsi": "",
    "foto": [
     "foto/mini-tanya-single-mini-lainnya-1.jpg",
     "foto/mini-tanya-single-mini-lainnya-2.jpg",
     "foto/mini-tanya-single-mini-lainnya-3.jpg",
     "foto/mini-tanya-single-mini-lainnya-4.jpg",
     "foto/mini-tanya-single-mini-lainnya-5.jpg",
     "foto/mini-tanya-single-mini-lainnya-6.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "snack",
  "judul": "Buket Snack",
  "sub": "Snack senilai dan sesuai warna request, jarang persis sama dengan foto kecuali diminta.",
  "tampil": true,
  "produk": [
   {
    "nama": "Buket snack",
    "harga": 30000,
    "deskripsi": "",
    "foto": [
     "foto/snack-30k-buket-snack-1.jpg",
     "foto/snack-30k-buket-snack-2.jpg",
     "foto/snack-30k-buket-snack-3.jpg",
     "foto/snack-30k-buket-snack-4.jpg",
     "foto/snack-30k-buket-snack-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Kolokium",
    "harga": 35000,
    "deskripsi": "",
    "foto": [
     "foto/snack-35k-kolokium-1.jpg",
     "foto/snack-35k-kolokium-2.jpg",
     "foto/snack-35k-kolokium-3.jpg",
     "foto/snack-35k-kolokium-4.jpg",
     "foto/snack-35k-kolokium-5.jpg",
     "foto/snack-35k-kolokium-6.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack kolokium",
    "harga": 37000,
    "deskripsi": "",
    "foto": [
     "foto/snack-37k-buket-snack-kolokium-1.jpg",
     "foto/snack-37k-buket-snack-kolokium-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack",
    "harga": 50000,
    "deskripsi": "",
    "foto": [
     "foto/snack-50k-buket-snack-1.jpg",
     "foto/snack-50k-buket-snack-2.jpg",
     "foto/snack-50k-buket-snack-3.jpg",
     "foto/snack-50k-buket-snack-4.jpg",
     "foto/snack-50k-buket-snack-5.jpg",
     "foto/snack-50k-buket-snack-6.jpg",
     "foto/snack-50k-buket-snack-7.jpg",
     "foto/snack-50k-buket-snack-8.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack",
    "harga": 55000,
    "deskripsi": "",
    "foto": [
     "foto/snack-55k-buket-snack-1.jpg",
     "foto/snack-55k-buket-snack-2.jpg",
     "foto/snack-55k-buket-snack-3.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack",
    "harga": 60000,
    "deskripsi": "",
    "foto": [
     "foto/snack-60k-buket-snack-1.jpg",
     "foto/snack-60k-buket-snack-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack + bunga",
    "harga": 65000,
    "deskripsi": "",
    "foto": [
     "foto/snack-65k-snack-bunga-1.jpg",
     "foto/snack-65k-snack-bunga-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack",
    "harga": 75000,
    "deskripsi": "",
    "foto": [
     "foto/snack-75k-buket-snack-1.jpg",
     "foto/snack-75k-buket-snack-2.jpg",
     "foto/snack-75k-buket-snack-3.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack large",
    "harga": 80000,
    "deskripsi": "",
    "foto": [
     "foto/snack-80k-snack-large-1.jpg",
     "foto/snack-80k-snack-large-2.jpg",
     "foto/snack-80k-snack-large-3.jpg",
     "foto/snack-80k-snack-large-4.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Buket snack",
    "harga": 85000,
    "deskripsi": "",
    "foto": [
     "foto/snack-85k-buket-snack-1.jpg",
     "foto/snack-85k-buket-snack-2.jpg",
     "foto/snack-85k-buket-snack-3.jpg",
     "foto/snack-85k-buket-snack-4.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack + mawar",
    "harga": 95000,
    "deskripsi": "",
    "foto": [
     "foto/snack-95k-snack-mawar-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack + dried flowers",
    "harga": 100000,
    "deskripsi": "",
    "foto": [
     "foto/snack-100k-snack-dried-flowers-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Mix snack + bunga",
    "harga": 115000,
    "deskripsi": "",
    "foto": [
     "foto/snack-115k-mix-snack-bunga-1.jpg",
     "foto/snack-115k-mix-snack-bunga-2.jpg",
     "foto/snack-115k-mix-snack-bunga-3.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack + bunga",
    "harga": 120000,
    "deskripsi": "",
    "foto": [
     "foto/snack-120k-snack-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack premium",
    "harga": 125000,
    "deskripsi": "",
    "foto": [
     "foto/snack-125k-snack-premium-1.jpg",
     "foto/snack-125k-snack-premium-2.jpg",
     "foto/snack-125k-snack-premium-3.jpg",
     "foto/snack-125k-snack-premium-4.jpg",
     "foto/snack-125k-snack-premium-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack premium",
    "harga": 140000,
    "deskripsi": "",
    "foto": [
     "foto/snack-140k-snack-premium-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Snack premium",
    "harga": 145000,
    "deskripsi": "",
    "foto": [
     "foto/snack-145k-snack-premium-1.jpg",
     "foto/snack-145k-snack-premium-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Majestic monarda large",
    "harga": 150000,
    "deskripsi": "Buket snack ukuran large.",
    "foto": [],
    "tampil": true
   },
   {
    "nama": "Silverqueen bouquet",
    "harga": 155000,
    "deskripsi": "",
    "foto": [
     "foto/snack-155k-silverqueen-bouquet-1.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "boneka",
  "judul": "Buket Boneka",
  "sub": "Boneka, bunga, dan cokelat dalam satu buket. Cocok untuk wisuda.",
  "tampil": true,
  "produk": [
   {
    "nama": "Boneka wisuda",
    "harga": 80000,
    "deskripsi": "Termasuk boneka x edelweis.",
    "foto": [
     "foto/boneka-80k-boneka-wisuda-1.jpg",
     "foto/boneka-80k-boneka-wisuda-2.jpg",
     "foto/boneka-80k-boneka-wisuda-3.jpg",
     "foto/boneka-80k-boneka-wisuda-4.jpg",
     "foto/boneka-80k-boneka-wisuda-5.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "1 coklat + boneka + bunga",
    "harga": 100000,
    "deskripsi": "",
    "foto": [
     "foto/boneka-100k-1-coklat-boneka-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Cika boneka x bunga",
    "harga": 115000,
    "deskripsi": "",
    "foto": [],
    "tampil": true
   },
   {
    "nama": "Boneka x bunga",
    "harga": 125000,
    "deskripsi": "",
    "foto": [
     "foto/boneka-125k-boneka-x-bunga-1.jpg",
     "foto/boneka-125k-boneka-x-bunga-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Boneka x bunga",
    "harga": 130000,
    "deskripsi": "",
    "foto": [
     "foto/boneka-130k-boneka-x-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Boneka x bunga",
    "harga": 135000,
    "deskripsi": "",
    "foto": [
     "foto/boneka-135k-boneka-x-bunga-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Tina Silverqueen x boneka x bunga",
    "harga": 155000,
    "deskripsi": "",
    "foto": [],
    "tampil": true
   },
   {
    "nama": "Boneka custom",
    "harga": 0,
    "deskripsi": "",
    "foto": [
     "foto/boneka-tanya-boneka-custom-1.jpg",
     "foto/boneka-tanya-boneka-custom-2.jpg",
     "foto/boneka-tanya-boneka-custom-3.jpg",
     "foto/boneka-tanya-boneka-custom-4.jpg",
     "foto/boneka-tanya-boneka-custom-5.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "money",
  "judul": "Money Bouquet",
  "sub": "Harga = nominal uang + jasa rangkai. Chat untuk dihitungkan.",
  "tampil": true,
  "produk": [
   {
    "nama": "Money bouquet",
    "harga": 0,
    "deskripsi": "Uang dari kamu atau dari kami, bebas pilih warna.",
    "foto": [
     "foto/money-tanya-money-bouquet-1.jpg",
     "foto/money-tanya-money-bouquet-2.jpg",
     "foto/money-tanya-money-bouquet-3.jpg",
     "foto/money-tanya-money-bouquet-4.jpg",
     "foto/money-tanya-money-bouquet-5.jpg",
     "foto/money-tanya-money-bouquet-6.jpg",
     "foto/money-tanya-money-bouquet-7.jpg",
     "foto/money-tanya-money-bouquet-8.jpg",
     "foto/money-tanya-money-bouquet-9.jpg",
     "foto/money-tanya-money-bouquet-10.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "custom",
  "judul": "Custom Bouquet",
  "sub": "Isi buket sesuai keinginan: photocard, makeup, rokok, dan lainnya.",
  "tampil": true,
  "produk": [
   {
    "nama": "Photocard bouquet",
    "harga": 0,
    "deskripsi": "",
    "foto": [
     "foto/custom-tanya-photocard-bouquet-1.jpg",
     "foto/custom-tanya-photocard-bouquet-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Makeup bouquet",
    "harga": 0,
    "deskripsi": "",
    "foto": [
     "foto/custom-tanya-makeup-bouquet-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Rokok bouquet",
    "harga": 0,
    "deskripsi": "",
    "foto": [
     "foto/custom-tanya-rokok-bouquet-1.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "dried",
  "judul": "Dried Flowers",
  "sub": "Bunga kering, tahan lama dan estetik.",
  "tampil": true,
  "produk": [
   {
    "nama": "Dried flowers",
    "harga": 90000,
    "deskripsi": "",
    "foto": [
     "foto/dried-90k-dried-flowers-1.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Dried flowers",
    "harga": 100000,
    "deskripsi": "",
    "foto": [
     "foto/dried-100k-dried-flowers-1.jpg",
     "foto/dried-100k-dried-flowers-2.jpg"
    ],
    "tampil": true
   },
   {
    "nama": "Dried flowers",
    "harga": 115000,
    "deskripsi": "",
    "foto": [
     "foto/dried-115k-dried-flowers-1.jpg",
     "foto/dried-115k-dried-flowers-2.jpg",
     "foto/dried-115k-dried-flowers-3.jpg"
    ],
    "tampil": true
   }
  ]
 },
 {
  "id": "fresh",
  "judul": "Bunga Fresh",
  "sub": "Harga bisa naik saat Valentine dan Hari Ibu. Tanyakan stok dulu jika beli dadakan.",
  "tampil": false,
  "produk": [
   {
    "nama": "Mawar fresh 5 tangkai + peacock",
    "harga": 150000,
    "deskripsi": "Rangkaian 5 tangkai mawar fresh dengan peacock.",
    "foto": [],
    "tampil": true
   },
   {
    "nama": "YEO full mawar fresh 10 tangkai",
    "harga": 165000,
    "deskripsi": "Add-on: baby breath +Rp 45.000, peacock +Rp 20.000. Versi 20 tangkai Rp 330.000.",
    "foto": [],
    "tampil": true
   },
   {
    "nama": "100 tangkai mawar",
    "harga": 1500000,
    "deskripsi": "Wajib pesan minimal H-4. Pilihan artifisial: beludru Rp 1.200.000, biasa Rp 1.000.000.",
    "foto": [],
    "tampil": true
   }
  ]
 }
];

const PACKAGING = [
 {
  "nama": "Paper bag polos",
  "harga": 3000,
  "deskripsi": "Satu ukuran: 30 × 40 × 8 cm."
 }
];

const WARNA = [
 {
  "id": "pink",
  "judul": "Tema Pink",
  "kode": "#f4b6c8",
  "foto": [
   "foto/artifisial-75k-7-tangkai-2.jpg",
   "foto/artifisial-75k-7-tangkai-4.jpg",
   "foto/artifisial-75k-7-tangkai-5.jpg",
   "foto/artifisial-80k-mix-mawar-5.jpg",
   "foto/artifisial-85k-butterfly-1.jpg",
   "foto/artifisial-85k-butterfly-2.jpg",
   "foto/artifisial-85k-butterfly-3.jpg",
   "foto/artifisial-95k-royal-queen-majesty-roses-2.jpg",
   "foto/artifisial-100k-mix-bunga-1.jpg",
   "foto/artifisial-125k-9-mawar-1.jpg",
   "foto/artifisial-125k-9-mawar-2.jpg",
   "foto/artifisial-125k-9-mawar-3.jpg",
   "foto/artifisial-125k-9-mawar-4.jpg",
   "foto/artifisial-145k-9-mawar-caspea-1.jpg",
   "foto/artifisial-145k-9-mawar-caspea-3.jpg",
   "foto/artifisial-145k-9-mawar-caspea-4.jpg",
   "foto/artifisial-150k-big-mix-flowers-1.jpg",
   "foto/artifisial-175k-mix-premium-1.jpg",
   "foto/artifisial-175k-mix-premium-3.jpg",
   "foto/artifisial-175k-15-tangkai-mawar-1.jpg",
   "foto/artifisial-175k-15-tangkai-mawar-4.jpg",
   "foto/artifisial-180k-15-tangkai-mawar-premium-1.jpg",
   "foto/artifisial-230k-15-mawar-beng-beng-1.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-1.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-2.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-3.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-6.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-8.jpg",
   "foto/mini-20k-single-rose-2.jpg",
   "foto/mini-tanya-single-mini-lainnya-4.jpg",
   "foto/snack-30k-buket-snack-2.jpg",
   "foto/snack-35k-kolokium-2.jpg",
   "foto/snack-50k-buket-snack-1.jpg",
   "foto/snack-55k-buket-snack-2.jpg",
   "foto/snack-60k-buket-snack-1.jpg",
   "foto/snack-65k-snack-bunga-1.jpg",
   "foto/snack-65k-snack-bunga-2.jpg",
   "foto/snack-75k-buket-snack-1.jpg",
   "foto/snack-80k-snack-large-3.jpg",
   "foto/snack-85k-buket-snack-1.jpg",
   "foto/snack-85k-buket-snack-2.jpg",
   "foto/snack-85k-buket-snack-3.jpg",
   "foto/snack-115k-mix-snack-bunga-1.jpg",
   "foto/snack-115k-mix-snack-bunga-2.jpg",
   "foto/snack-115k-mix-snack-bunga-3.jpg",
   "foto/snack-125k-snack-premium-3.jpg",
   "foto/snack-145k-snack-premium-1.jpg",
   "foto/boneka-125k-boneka-x-bunga-1.jpg",
   "foto/boneka-tanya-boneka-custom-1.jpg",
   "foto/boneka-tanya-boneka-custom-2.jpg",
   "foto/money-tanya-money-bouquet-2.jpg",
   "foto/money-tanya-money-bouquet-9.jpg",
   "foto/dried-115k-dried-flowers-1.jpg",
   "foto/koleksi-bunga-01.jpg",
   "foto/koleksi-bunga-02.jpg",
   "foto/koleksi-bunga-03.jpg",
   "foto/koleksi-bunga-04.jpg",
   "foto/koleksi-bunga-05.jpg",
   "foto/koleksi-bunga-06.jpg",
   "foto/koleksi-bunga-08.jpg",
   "foto/koleksi-snack-01.jpg",
   "foto/koleksi-bunga-12.jpg",
   "foto/koleksi-hijab-01.jpg",
   "foto/koleksi-snack-03.jpg",
   "foto/koleksi-snack-07.jpg",
   "foto/koleksi-snack-10.jpg",
   "foto/koleksi-snack-16.jpg",
   "foto/koleksi-snack-21.jpg"
  ]
 },
 {
  "id": "merah",
  "judul": "Tema Merah",
  "kode": "#c9344a",
  "foto": [
   "foto/artifisial-145k-9-mawar-caspea-2.jpg",
   "foto/mini-30k-mini-bouquet-2.jpg",
   "foto/mini-tanya-single-mini-lainnya-2.jpg",
   "foto/snack-35k-kolokium-3.jpg",
   "foto/snack-50k-buket-snack-6.jpg",
   "foto/snack-55k-buket-snack-3.jpg",
   "foto/snack-75k-buket-snack-2.jpg",
   "foto/snack-80k-snack-large-2.jpg",
   "foto/snack-125k-snack-premium-1.jpg",
   "foto/dried-115k-dried-flowers-2.jpg",
   "foto/koleksi-snack-08.jpg",
   "foto/koleksi-snack-09.jpg",
   "foto/koleksi-snack-19.jpg",
   "foto/koleksi-snack-26.jpg"
  ]
 },
 {
  "id": "peach",
  "judul": "Tema Peach",
  "kode": "#f6c3a1",
  "foto": [
   "foto/artifisial-70k-6-tangkai-2.jpg",
   "foto/artifisial-80k-mix-mawar-3.jpg",
   "foto/artifisial-175k-15-tangkai-mawar-2.jpg",
   "foto/mini-30k-mini-bouquet-1.jpg",
   "foto/snack-30k-buket-snack-4.jpg",
   "foto/snack-35k-kolokium-1.jpg",
   "foto/snack-50k-buket-snack-4.jpg",
   "foto/snack-95k-snack-mawar-1.jpg",
   "foto/snack-145k-snack-premium-2.jpg",
   "foto/boneka-135k-boneka-x-bunga-1.jpg",
   "foto/money-tanya-money-bouquet-10.jpg",
   "foto/koleksi-bunga-11.jpg",
   "foto/koleksi-snack-14.jpg"
  ]
 },
 {
  "id": "kuning",
  "judul": "Tema Kuning",
  "kode": "#f3d36b",
  "foto": [
   "foto/artifisial-175k-mix-premium-2.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-7.jpg",
   "foto/money-tanya-money-bouquet-5.jpg"
  ]
 },
 {
  "id": "hijau",
  "judul": "Tema Hijau / Sage",
  "kode": "#9cc5a8",
  "foto": [
   "foto/artifisial-80k-mix-mawar-4.jpg",
   "foto/snack-30k-buket-snack-1.jpg",
   "foto/snack-30k-buket-snack-3.jpg",
   "foto/snack-35k-kolokium-5.jpg",
   "foto/boneka-80k-boneka-wisuda-5.jpg",
   "foto/money-tanya-money-bouquet-3.jpg",
   "foto/money-tanya-money-bouquet-4.jpg",
   "foto/custom-tanya-photocard-bouquet-2.jpg",
   "foto/koleksi-bunga-09.jpg",
   "foto/koleksi-bunga-10.jpg",
   "foto/koleksi-bunga-14.jpg",
   "foto/koleksi-snack-11.jpg",
   "foto/koleksi-snack-12.jpg",
   "foto/koleksi-snack-20.jpg",
   "foto/koleksi-snack-24.jpg"
  ]
 },
 {
  "id": "biru",
  "judul": "Tema Biru",
  "kode": "#9cc3e6",
  "foto": [
   "foto/artifisial-65k-5-tangkai-1.jpg",
   "foto/artifisial-70k-6-tangkai-1.jpg",
   "foto/artifisial-115k-mix-bunga-1.jpg",
   "foto/artifisial-145k-9-mawar-caspea-5.jpg",
   "foto/artifisial-175k-15-tangkai-mawar-3.jpg",
   "foto/artifisial-tanya-round-bouquet-butterfly-4.jpg",
   "foto/mini-45k-mini-bouquet-1.jpg",
   "foto/mini-45k-mini-bouquet-2.jpg",
   "foto/mini-tanya-single-mini-lainnya-5.jpg",
   "foto/mini-tanya-single-mini-lainnya-6.jpg",
   "foto/snack-35k-kolokium-6.jpg",
   "foto/snack-75k-buket-snack-3.jpg",
   "foto/snack-80k-snack-large-1.jpg",
   "foto/snack-80k-snack-large-4.jpg",
   "foto/snack-85k-buket-snack-4.jpg",
   "foto/snack-100k-snack-dried-flowers-1.jpg",
   "foto/snack-125k-snack-premium-4.jpg",
   "foto/snack-125k-snack-premium-5.jpg",
   "foto/snack-155k-silverqueen-bouquet-1.jpg",
   "foto/boneka-130k-boneka-x-bunga-1.jpg",
   "foto/money-tanya-money-bouquet-1.jpg",
   "foto/money-tanya-money-bouquet-7.jpg",
   "foto/money-tanya-money-bouquet-8.jpg",
   "foto/koleksi-snack-02.jpg",
   "foto/koleksi-snack-13.jpg"
  ]
 },
 {
  "id": "ungu",
  "judul": "Tema Ungu",
  "kode": "#b9a1dc",
  "foto": [
   "foto/artifisial-tanya-round-bouquet-butterfly-5.jpg",
   "foto/mini-tanya-single-mini-lainnya-1.jpg",
   "foto/snack-35k-kolokium-4.jpg",
   "foto/snack-37k-buket-snack-kolokium-1.jpg",
   "foto/snack-37k-buket-snack-kolokium-2.jpg",
   "foto/snack-50k-buket-snack-7.jpg",
   "foto/snack-55k-buket-snack-1.jpg",
   "foto/snack-125k-snack-premium-2.jpg",
   "foto/custom-tanya-photocard-bouquet-1.jpg",
   "foto/koleksi-snack-25.jpg"
  ]
 },
 {
  "id": "putih",
  "judul": "Tema Putih / Cream",
  "kode": "#f3ede2",
  "foto": [
   "foto/artifisial-75k-7-tangkai-1.jpg",
   "foto/artifisial-75k-7-tangkai-6.jpg",
   "foto/artifisial-95k-royal-queen-majesty-roses-1.jpg",
   "foto/artifisial-130k-mix-bunga-1.jpg",
   "foto/mini-20k-single-rose-1.jpg",
   "foto/mini-tanya-single-mini-lainnya-3.jpg",
   "foto/snack-30k-buket-snack-5.jpg",
   "foto/snack-120k-snack-bunga-1.jpg",
   "foto/boneka-80k-boneka-wisuda-3.jpg",
   "foto/boneka-100k-1-coklat-boneka-bunga-1.jpg",
   "foto/custom-tanya-makeup-bouquet-1.jpg",
   "foto/dried-90k-dried-flowers-1.jpg",
   "foto/dried-100k-dried-flowers-1.jpg",
   "foto/dried-100k-dried-flowers-2.jpg",
   "foto/dried-115k-dried-flowers-3.jpg",
   "foto/koleksi-bunga-07.jpg",
   "foto/koleksi-bunga-13.jpg",
   "foto/koleksi-snack-04.jpg",
   "foto/koleksi-snack-05.jpg",
   "foto/koleksi-snack-15.jpg",
   "foto/koleksi-snack-17.jpg",
   "foto/koleksi-snack-18.jpg"
  ]
 },
 {
  "id": "coklat",
  "judul": "Tema Coklat / Nude",
  "kode": "#b08868",
  "foto": [
   "foto/artifisial-175k-mix-premium-4.jpg",
   "foto/snack-50k-buket-snack-5.jpg",
   "foto/snack-50k-buket-snack-8.jpg",
   "foto/snack-60k-buket-snack-2.jpg",
   "foto/snack-140k-snack-premium-1.jpg",
   "foto/boneka-80k-boneka-wisuda-2.jpg",
   "foto/boneka-125k-boneka-x-bunga-2.jpg",
   "foto/boneka-tanya-boneka-custom-3.jpg",
   "foto/money-tanya-money-bouquet-6.jpg",
   "foto/koleksi-boneka-01.jpg"
  ]
 },
 {
  "id": "hitam",
  "judul": "Tema Hitam / Abu",
  "kode": "#55575c",
  "foto": [
   "foto/artifisial-70k-6-tangkai-3.jpg",
   "foto/artifisial-75k-7-tangkai-3.jpg",
   "foto/artifisial-80k-mix-mawar-1.jpg",
   "foto/artifisial-80k-mix-mawar-2.jpg",
   "foto/artifisial-125k-9-mawar-5.jpg",
   "foto/artifisial-130k-mix-bunga-2.jpg",
   "foto/snack-50k-buket-snack-2.jpg",
   "foto/snack-50k-buket-snack-3.jpg",
   "foto/boneka-80k-boneka-wisuda-1.jpg",
   "foto/boneka-80k-boneka-wisuda-4.jpg",
   "foto/boneka-tanya-boneka-custom-4.jpg",
   "foto/boneka-tanya-boneka-custom-5.jpg",
   "foto/custom-tanya-rokok-bouquet-1.jpg",
   "foto/koleksi-snack-06.jpg",
   "foto/koleksi-snack-22.jpg",
   "foto/koleksi-snack-23.jpg"
  ]
 }
];

const KOLEKSI = [
 {
  "foto": "foto/koleksi-bunga-01.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-02.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-03.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-04.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-05.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-06.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-07.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-08.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-01.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-09.jpg",
  "tag": "bunga",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-bunga-10.jpg",
  "tag": "bunga",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-bunga-11.jpg",
  "tag": "bunga",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-bunga-12.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-13.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-boneka-01.jpg",
  "tag": "boneka",
  "warna": "coklat"
 },
 {
  "foto": "foto/koleksi-snack-02.jpg",
  "tag": "snack",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-hijab-01.jpg",
  "tag": "hijab",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-14.jpg",
  "tag": "bunga",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-snack-03.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-04.jpg",
  "tag": "snack",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-05.jpg",
  "tag": "snack",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-06.jpg",
  "tag": "snack",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-snack-07.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-08.jpg",
  "tag": "snack",
  "warna": "merah"
 },
 {
  "foto": "foto/koleksi-snack-09.jpg",
  "tag": "snack",
  "warna": "merah"
 },
 {
  "foto": "foto/koleksi-snack-10.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-11.jpg",
  "tag": "snack",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-snack-12.jpg",
  "tag": "snack",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-snack-13.jpg",
  "tag": "snack",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-snack-14.jpg",
  "tag": "snack",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-snack-15.jpg",
  "tag": "snack",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-16.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-17.jpg",
  "tag": "snack",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-18.jpg",
  "tag": "snack",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-19.jpg",
  "tag": "snack",
  "warna": "merah"
 },
 {
  "foto": "foto/koleksi-snack-20.jpg",
  "tag": "snack",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-snack-21.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-22.jpg",
  "tag": "snack",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-snack-23.jpg",
  "tag": "snack",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-snack-24.jpg",
  "tag": "snack",
  "warna": "hijau"
 },
 {
  "foto": "foto/koleksi-snack-25.jpg",
  "tag": "snack",
  "warna": "ungu"
 },
 {
  "foto": "foto/koleksi-snack-26.jpg",
  "tag": "snack",
  "warna": "merah"
 }
];
