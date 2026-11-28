/* ============================================================
   DATA KATALOG ANIFLORALS  (dibuat oleh tools/build_katalog.py dari tools/katalog_data.py)
   Ubah katalog lewat katalog_data.py lalu jalankan build, supaya foto ikut dikecilkan.
   Edit manual di sini tetap jalan, tapi akan tertimpa saat build berikutnya.
   harga 0 = "Tanya harga".  "tampil": false = disembunyikan.
   ============================================================ */

const TOKO = {
 "nama": "Aniflorals",
 "tagline": "Gift for your beloved",
 "lokasi": "Kalianyar, Kapas, Bojonegoro",
 "wa": "6289672676706",
 "instagram": "aniflorals",
 "tiktok": "aniflorals",
 "intro": "Buket bunga artificial, snack, boneka, money bouquet, dan custom. Pilih buketnya, chat WhatsApp, kami siapkan.",
 "pengiriman": "Bisa ambil di tempat atau order online, dikirim lewat GrabExpress, GoSend, atau jasa kirim lainnya.",
 "catatan": "Harga dapat berubah sewaktu-waktu mengikuti harga bahan. Mau warna lain atau isi berbeda? Chat saja, kami bantu sesuaikan.",
 "footer": "Aniflorals · Kalianyar, Kapas, Bojonegoro, Jawa Timur",
 "logo": "foto/logo.png",
 "hero": "foto/hero.jpg",
 "catatanUkuran": "Setiap buket dirangkai dengan tangan, jadi ukurannya bisa sedikit berbeda dari foto. Sudut pengambilan foto juga memengaruhi kesan besar-kecilnya. Masih ragu? Tanyakan ke admin, kami bantu pilihkan.",
 "reseller": [
  "Open Reseller & Affiliate",
  "Mau jualan buket tanpa repot merangkai, atau dapat komisi dari rekomendasi? Gabung jadi reseller atau affiliate Aniflorals. Info syarat dan keuntungannya lewat WhatsApp."
 ]
};

const SIZE = [
 {
  "id": "tiny-mini",
  "judul": "Tiny Mini",
  "foto": [
   "foto/mini-single-mini-lainnya-4.jpg",
   "foto/mini-single-mini-lainnya-3.jpg",
   "foto/mini-mini-single-20k-45k-1.jpg"
  ],
  "ket": "Single / satu tangkai, cukup digenggam satu tangan."
 },
 {
  "id": "mini",
  "judul": "Mini",
  "foto": [
   "foto/mini-mini-single-20k-45k-4.jpg",
   "foto/mini-mini-single-20k-45k-7.jpg",
   "foto/mini-mini-single-20k-45k-5.jpg"
  ],
  "ket": "Buket kecil, digenggam satu tangan."
 },
 {
  "id": "small",
  "judul": "Small",
  "foto": [
   "foto/size-small-1.jpg",
   "foto/size-small-2.jpg",
   "foto/size-small-3.jpg"
  ],
  "ket": "Ramping, kira-kira setinggi dada."
 },
 {
  "id": "medium",
  "judul": "Medium",
  "foto": [
   "foto/size-medium-1.jpg",
   "foto/snack-snack-50k-60k-1.jpg",
   "foto/snack-snack-30k-37k-7.jpg"
  ],
  "ket": "Menutupi dada sampai perut."
 },
 {
  "id": "large",
  "judul": "Large",
  "foto": [
   "foto/artificial-bouquet-145k-180k-11.jpg",
   "foto/size-large-2.jpg",
   "foto/snack-snack-75k-85k-4.jpg",
   "foto/artificial-bouquet-145k-180k-6.jpg"
  ],
  "ket": "Menutupi badan bagian atas, dipeluk dua tangan."
 },
 {
  "id": "extra-large",
  "judul": "Extra Large",
  "foto": [
   "foto/size-extra-large-1.jpg",
   "foto/size-extra-large-2.jpg"
  ],
  "ket": "Hampir selebar badan, buket paling besar."
 }
];

const MOMEN = [
 {
  "id": "ibu",
  "label": "Hari Ibu",
  "emoji": "💐",
  "tanggal": "12-22",
  "warnaDulu": [],
  "maks": 10,
  "utamaJudul": "",
  "utamaUrut": []
 },
 {
  "id": "natal",
  "label": "Natal",
  "emoji": "🎄",
  "tanggal": "12-25",
  "warnaDulu": [
   "merah"
  ],
  "maks": 10,
  "utamaJudul": "",
  "utamaUrut": []
 },
 {
  "id": "ultah",
  "label": "Ulang Tahun",
  "emoji": "🎂",
  "tanggal": null,
  "warnaDulu": [],
  "maks": 10,
  "utamaJudul": "",
  "utamaUrut": []
 },
 {
  "id": "sorry",
  "label": "Sorry Gift",
  "emoji": "🥺",
  "tanggal": null,
  "warnaDulu": [],
  "maks": 10,
  "utamaJudul": "",
  "utamaUrut": []
 },
 {
  "id": "wisuda",
  "label": "Wisuda",
  "emoji": "🎓",
  "tanggal": null,
  "warnaDulu": [],
  "maks": 10,
  "utamaJudul": "🧸 Pilihan utama: Buket Boneka Wisuda",
  "utamaUrut": [
   "foto/boneka-boneka-80k-100k-1.jpg",
   "foto/boneka-boneka-80k-100k-2.jpg",
   "foto/boneka-boneka-80k-100k-3.jpg",
   "foto/boneka-boneka-115k-155k-2.jpg",
   "foto/boneka-boneka-115k-155k-3.jpg"
  ]
 },
 {
  "id": "budget",
  "label": "Budget Friendly",
  "emoji": "💸",
  "tanggal": null,
  "warnaDulu": [],
  "maks": 0,
  "utamaJudul": "",
  "utamaUrut": []
 }
];

const REVIEW = [];

const KATEGORI = [
 {
  "id": "artificial",
  "judul": "Bouquet Artificial",
  "sub": "Bunga artificial, awet dan tidak layu.",
  "cover": "foto/artificial-bouquet-145k-180k-5.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Bouquet 65k – 85k",
    "hargaMin": 65000,
    "hargaMax": 85000,
    "foto": [
     {
      "src": "foto/artificial-bouquet-65k-85k-1.jpg",
      "harga": 65000,
      "ket": "5 tangkai",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-2.jpg",
      "harga": 70000,
      "ket": "6 tangkai",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-3.jpg",
      "harga": 70000,
      "ket": "6 tangkai",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-4.jpg",
      "harga": 75000,
      "ket": "7 tangkai",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-5.jpg",
      "harga": 75000,
      "ket": "7 tangkai",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-6.jpg",
      "harga": 75000,
      "ket": "",
      "warna": "hitam",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-7.jpg",
      "harga": 75000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-8.jpg",
      "harga": 75000,
      "ket": "rose",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-9.jpg",
      "harga": 75000,
      "ket": "rose",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-10.jpg",
      "harga": 80000,
      "ket": "2 sunflower",
      "warna": "hitam",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-11.jpg",
      "harga": 80000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-12.jpg",
      "harga": 80000,
      "ket": "5 tangkai + lampu",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-13.jpg",
      "harga": 80000,
      "ket": "",
      "warna": "hijau",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-14.jpg",
      "harga": 80000,
      "ket": "pretty",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-15.jpg",
      "harga": 85000,
      "ket": "butterfly",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-65k-85k-16.jpg",
      "harga": 85000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Medium",
    "bestseller": false,
    "tagline": "Manis dan simpel, pas untuk kejutan kecil.",
    "tampil": true
   },
   {
    "nama": "Bouquet 95k – 130k",
    "hargaMin": 95000,
    "hargaMax": 130000,
    "foto": [
     {
      "src": "foto/artificial-bouquet-95k-130k-1.jpg",
      "harga": 95000,
      "ket": "royal queen",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-2.jpg",
      "harga": 95000,
      "ket": "majesty roses",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-3.jpg",
      "harga": 100000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-4.jpg",
      "harga": 115000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-5.jpg",
      "harga": 125000,
      "ket": "9 mawar",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-6.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-7.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-8.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "hitam",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-9.jpg",
      "harga": 130000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-95k-130k-10.jpg",
      "harga": 130000,
      "ket": "",
      "warna": "hitam",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Medium",
    "bestseller": false,
    "tagline": "Best for anniversary dan hari spesial.",
    "tampil": true
   },
   {
    "nama": "Bouquet 145k – 180k",
    "hargaMin": 145000,
    "hargaMax": 180000,
    "foto": [
     {
      "src": "foto/artificial-bouquet-145k-180k-1.jpg",
      "harga": 145000,
      "ket": "9 mawar + caspea",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-2.jpg",
      "harga": 145000,
      "ket": "9 mawar + caspea",
      "warna": "merah",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-3.jpg",
      "harga": 145000,
      "ket": "mawar beludru + caspea",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-4.jpg",
      "harga": 145000,
      "ket": "9 mawar + caspea",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-5.jpg",
      "harga": 145000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-6.jpg",
      "harga": 150000,
      "ket": "big mix flowers",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-7.jpg",
      "harga": 175000,
      "ket": "",
      "warna": "kuning",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-8.jpg",
      "harga": 175000,
      "ket": "15 tangkai mawar",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-9.jpg",
      "harga": 175000,
      "ket": "15 tangkai mawar",
      "warna": "peach",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-10.jpg",
      "harga": 175000,
      "ket": "15 tangkai mawar",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-11.jpg",
      "harga": 175000,
      "ket": "15 tangkai mawar",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-12.jpg",
      "harga": 175000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-13.jpg",
      "harga": 175000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-14.jpg",
      "harga": 175000,
      "ket": "fia tulip & roses",
      "warna": "coklat",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     },
     {
      "src": "foto/artificial-bouquet-145k-180k-15.jpg",
      "harga": 180000,
      "ket": "15 tangkai mawar",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Medium – Large",
    "bestseller": false,
    "tagline": "Mewah dan berkesan, untuk momen yang tak terlupa.",
    "tampil": true
   },
   {
    "nama": "Bouquet 230k",
    "hargaMin": 230000,
    "hargaMax": 230000,
    "foto": [
     {
      "src": "foto/artificial-bouquet-230k-1.jpg",
      "harga": 230000,
      "ket": "15 mawar + Beng-Beng",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Large",
    "bestseller": false,
    "tagline": "Statement bouquet untuk orang paling tersayang.",
    "tampil": true
   },
   {
    "nama": "Round bouquet butterfly",
    "hargaMin": 0,
    "hargaMax": 0,
    "foto": [
     {
      "src": "foto/artificial-round-bouquet-butterfly-1.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-2.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-3.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-4.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-5.jpg",
      "harga": 0,
      "ket": "",
      "warna": "ungu",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-6.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-7.jpg",
      "harga": 0,
      "ket": "",
      "warna": "kuning",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/artificial-round-bouquet-butterfly-8.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     }
    ],
    "lain": [
     "Bentuk bulat dengan hiasan kupu-kupu. Harga sesuai ukuran."
    ],
    "ukuran": "Medium",
    "bestseller": false,
    "tagline": "Bulat cantik dengan kupu-kupu yang menari.",
    "tampil": true
   }
  ]
 },
 {
  "id": "mini",
  "judul": "Mini & Single",
  "sub": "Hadiah kecil yang tetap manis.",
  "cover": "foto/mini-mini-single-20k-45k-1.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Mini & single 20k – 45k",
    "hargaMin": 20000,
    "hargaMax": 45000,
    "foto": [
     {
      "src": "foto/mini-mini-single-20k-45k-1.jpg",
      "harga": 20000,
      "ket": "single rose",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-2.jpg",
      "harga": 20000,
      "ket": "single",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-3.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-4.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-5.jpg",
      "harga": 45000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-6.jpg",
      "harga": 45000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/mini-mini-single-20k-45k-7.jpg",
      "harga": 45000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Tiny Mini – Mini",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   },
   {
    "nama": "Single mini lainnya",
    "hargaMin": 0,
    "hargaMax": 0,
    "foto": [
     {
      "src": "foto/mini-single-mini-lainnya-1.jpg",
      "harga": 0,
      "ket": "",
      "warna": "ungu",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/mini-single-mini-lainnya-2.jpg",
      "harga": 0,
      "ket": "",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/mini-single-mini-lainnya-3.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/mini-single-mini-lainnya-4.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/mini-single-mini-lainnya-5.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Tiny Mini",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "snack",
  "judul": "Snack Only",
  "sub": "Full snack. Snack senilai dan sesuai warna request, jarang persis sama dengan foto kecuali diminta.",
  "cover": "foto/snack-snack-115k-145k-2.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Snack 30k – 37k",
    "hargaMin": 30000,
    "hargaMax": 37000,
    "foto": [
     {
      "src": "foto/snack-snack-30k-37k-12.jpg",
      "harga": 37000,
      "ket": "kolokium",
      "warna": "ungu",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-1.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "hijau",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-2.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-3.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-4.jpg",
      "harga": 30000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-5.jpg",
      "harga": 35000,
      "ket": "",
      "warna": "hijau",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-6.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-7.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-8.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-9.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "ungu",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-10.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "hijau",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-30k-37k-11.jpg",
      "harga": 35000,
      "ket": "kolokium",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small",
    "bestseller": false,
    "tagline": "Best for graduation dan sahabat dekat.",
    "tampil": true
   },
   {
    "nama": "Snack 50k – 60k",
    "hargaMin": 50000,
    "hargaMax": 60000,
    "foto": [
     {
      "src": "foto/snack-snack-50k-60k-5.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-1.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-2.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "hitam",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-3.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "hitam",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-4.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-6.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-7.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "ungu",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-8.jpg",
      "harga": 50000,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-9.jpg",
      "harga": 55000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-10.jpg",
      "harga": 55000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-11.jpg",
      "harga": 60000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-50k-60k-12.jpg",
      "harga": 60000,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Medium",
    "bestseller": false,
    "tagline": "Hadiah ulang tahun yang bikin senyum lebar.",
    "tampil": true
   },
   {
    "nama": "Snack 75k – 85k",
    "hargaMin": 75000,
    "hargaMax": 85000,
    "foto": [
     {
      "src": "foto/snack-snack-75k-85k-10.jpg",
      "harga": 85000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-1.jpg",
      "harga": 75000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-2.jpg",
      "harga": 75000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-3.jpg",
      "harga": 75000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-4.jpg",
      "harga": 80000,
      "ket": "large",
      "warna": "biru",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-5.jpg",
      "harga": 80000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-6.jpg",
      "harga": 80000,
      "ket": "large",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-7.jpg",
      "harga": 85000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-8.jpg",
      "harga": 85000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-75k-85k-9.jpg",
      "harga": 85000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Medium – Large",
    "bestseller": false,
    "tagline": "Lebih besar, lebih banyak, lebih seru.",
    "tampil": true
   },
   {
    "nama": "Snack 115k – 145k",
    "hargaMin": 115000,
    "hargaMax": 145000,
    "foto": [
     {
      "src": "foto/snack-snack-115k-145k-4.jpg",
      "harga": 145000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-115k-145k-1.jpg",
      "harga": 115000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-115k-145k-2.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snack-snack-115k-145k-3.jpg",
      "harga": 145000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [
     "Juga tersedia: Majestic monarda large Rp 150.000"
    ],
    "ukuran": "Large",
    "bestseller": false,
    "tagline": "Untuk si pecinta ngemil yang pantas dimanja.",
    "tampil": true
   }
  ]
 },
 {
  "id": "snackflower",
  "judul": "Snack x Flower",
  "sub": "Perpaduan snack dan bunga artificial dalam satu buket.",
  "cover": "foto/snackflower-snack-x-flower-100k-125k-7.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Snack x flower 65k",
    "hargaMin": 65000,
    "hargaMax": 65000,
    "foto": [
     {
      "src": "foto/snackflower-snack-x-flower-65k-1.jpg",
      "harga": 65000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-65k-2.jpg",
      "harga": 65000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "budget"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Medium",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   },
   {
    "nama": "Snack x flower 100k – 125k",
    "hargaMin": 100000,
    "hargaMax": 125000,
    "foto": [
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-1.jpg",
      "harga": 100000,
      "ket": "snack + dried flowers",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-2.jpg",
      "harga": 115000,
      "ket": "mix M",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-3.jpg",
      "harga": 115000,
      "ket": "mix M",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-4.jpg",
      "harga": 115000,
      "ket": "mix M",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-5.jpg",
      "harga": 120000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-6.jpg",
      "harga": 120000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-7.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-8.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "ungu",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-9.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-100k-125k-10.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Medium – Large",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   },
   {
    "nama": "Snack x flower 135k – 155k",
    "hargaMin": 135000,
    "hargaMax": 155000,
    "foto": [
     {
      "src": "foto/snackflower-snack-x-flower-135k-155k-1.jpg",
      "harga": 135000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-135k-155k-2.jpg",
      "harga": 140000,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/snackflower-snack-x-flower-135k-155k-3.jpg",
      "harga": 155000,
      "ket": "silverqueen",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "sorry",
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Large",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "boneka",
  "judul": "Buket Boneka",
  "sub": "Boneka, bunga, dan cokelat dalam satu buket. Cocok untuk wisuda.",
  "cover": "foto/boneka-boneka-custom-1.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Boneka 80k – 100k",
    "hargaMin": 80000,
    "hargaMax": 100000,
    "foto": [
     {
      "src": "foto/boneka-boneka-80k-100k-1.jpg",
      "harga": 80000,
      "ket": "wisuda",
      "warna": "hitam",
      "momen": [
       "budget",
       "wisuda"
      ],
      "utama": [
       "wisuda"
      ]
     },
     {
      "src": "foto/boneka-boneka-80k-100k-2.jpg",
      "harga": 80000,
      "ket": "wisuda",
      "warna": "coklat",
      "momen": [
       "budget",
       "wisuda"
      ],
      "utama": [
       "wisuda"
      ]
     },
     {
      "src": "foto/boneka-boneka-80k-100k-3.jpg",
      "harga": 80000,
      "ket": "wisuda",
      "warna": "putih",
      "momen": [
       "budget",
       "wisuda"
      ],
      "utama": [
       "wisuda"
      ]
     },
     {
      "src": "foto/boneka-boneka-80k-100k-4.jpg",
      "harga": 80000,
      "ket": "wisuda",
      "warna": "hitam",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-80k-100k-5.jpg",
      "harga": 80000,
      "ket": "boneka x edelweis",
      "warna": "hijau",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-80k-100k-6.jpg",
      "harga": 100000,
      "ket": "1 coklat + boneka + bunga",
      "warna": "putih",
      "momen": [
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Medium",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   },
   {
    "nama": "Boneka 115k – 155k",
    "hargaMin": 125000,
    "hargaMax": 135000,
    "foto": [
     {
      "src": "foto/boneka-boneka-115k-155k-1.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-115k-155k-2.jpg",
      "harga": 125000,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "wisuda"
      ],
      "utama": [
       "wisuda"
      ]
     },
     {
      "src": "foto/boneka-boneka-115k-155k-3.jpg",
      "harga": 130000,
      "ket": "",
      "warna": "biru",
      "momen": [
       "wisuda"
      ],
      "utama": [
       "wisuda"
      ]
     },
     {
      "src": "foto/boneka-boneka-115k-155k-4.jpg",
      "harga": 135000,
      "ket": "",
      "warna": "peach",
      "momen": [
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [
     "Juga tersedia: Cika boneka x bunga Rp 115.000",
     "Tina Silverqueen x boneka x bunga Rp 155.000"
    ],
    "ukuran": "Medium",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   },
   {
    "nama": "Boneka custom",
    "hargaMin": 0,
    "hargaMax": 0,
    "foto": [
     {
      "src": "foto/boneka-boneka-custom-1.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-custom-2.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-custom-3.jpg",
      "harga": 0,
      "ket": "",
      "warna": "coklat",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-custom-4.jpg",
      "harga": 0,
      "ket": "",
      "warna": "hitam",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/boneka-boneka-custom-5.jpg",
      "harga": 0,
      "ket": "",
      "warna": "hitam",
      "momen": [],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Medium",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "money",
  "judul": "Money Bouquet",
  "sub": "Harga = nominal uang + jasa rangkai. Chat untuk dihitungkan.",
  "cover": "foto/money-money-bouquet-1.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Money bouquet",
    "hargaMin": 0,
    "hargaMax": 0,
    "foto": [
     {
      "src": "foto/money-money-bouquet-1.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-2.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-3.jpg",
      "harga": 0,
      "ket": "",
      "warna": "hijau",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-4.jpg",
      "harga": 0,
      "ket": "",
      "warna": "hijau",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-5.jpg",
      "harga": 0,
      "ket": "",
      "warna": "kuning",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-6.jpg",
      "harga": 0,
      "ket": "",
      "warna": "coklat",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-7.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-8.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-9.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     },
     {
      "src": "foto/money-money-bouquet-10.jpg",
      "harga": 0,
      "ket": "",
      "warna": "peach",
      "momen": [
       "ibu",
       "natal",
       "ultah",
       "wisuda"
      ],
      "utama": []
     }
    ],
    "lain": [
     "Uang dari kamu atau dari kami, bebas pilih warna."
    ],
    "ukuran": "Small – Large",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "custom",
  "judul": "Custom Bouquet",
  "sub": "Isi buket sesuai keinginan: photocard, makeup, rokok, dan lainnya.",
  "cover": "foto/custom-custom-bouquet-1.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Custom bouquet",
    "hargaMin": 0,
    "hargaMax": 0,
    "foto": [
     {
      "src": "foto/custom-custom-bouquet-1.jpg",
      "harga": 0,
      "ket": "makeup",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/custom-custom-bouquet-2.jpg",
      "harga": 0,
      "ket": "photocard",
      "warna": "ungu",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/custom-custom-bouquet-3.jpg",
      "harga": 0,
      "ket": "photocard",
      "warna": "hijau",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/custom-custom-bouquet-4.jpg",
      "harga": 0,
      "ket": "photocard",
      "warna": "hitam",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/custom-custom-bouquet-5.jpg",
      "harga": 0,
      "ket": "rokok",
      "warna": "hitam",
      "momen": [],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Small – Large",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "dried",
  "judul": "Dried Flowers",
  "sub": "Bunga kering, tahan lama dan estetik.",
  "cover": "foto/dried-dried-flowers-90k-115k-2.jpg",
  "pesan": true,
  "tampil": true,
  "produk": [
   {
    "nama": "Dried flowers 90k – 115k",
    "hargaMin": 90000,
    "hargaMax": 115000,
    "foto": [
     {
      "src": "foto/dried-dried-flowers-90k-115k-1.jpg",
      "harga": 90000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "budget"
      ],
      "utama": []
     },
     {
      "src": "foto/dried-dried-flowers-90k-115k-2.jpg",
      "harga": 100000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/dried-dried-flowers-90k-115k-3.jpg",
      "harga": 100000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/dried-dried-flowers-90k-115k-4.jpg",
      "harga": 115000,
      "ket": "",
      "warna": "pink",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     },
     {
      "src": "foto/dried-dried-flowers-90k-115k-5.jpg",
      "harga": 115000,
      "ket": "",
      "warna": "merah",
      "momen": [
       "ibu",
       "natal"
      ],
      "utama": []
     },
     {
      "src": "foto/dried-dried-flowers-90k-115k-6.jpg",
      "harga": 115000,
      "ket": "",
      "warna": "putih",
      "momen": [
       "ibu",
       "natal",
       "sorry"
      ],
      "utama": []
     }
    ],
    "lain": [],
    "ukuran": "Medium",
    "bestseller": false,
    "tagline": "",
    "tampil": true
   }
  ]
 },
 {
  "id": "fresh",
  "judul": "Fresh Flower",
  "sub": "Fresh flower hanya bisa dipesan jauh-jauh hari (maksimal H-2) dan untuk skala besar saja. Tidak bisa dipesan dadakan.",
  "cover": "foto/fresh-contoh-fresh-flower-3.jpg",
  "pesan": false,
  "tampil": true,
  "produk": [
   {
    "nama": "Contoh fresh flower",
    "hargaMin": 135000,
    "hargaMax": 135000,
    "foto": [
     {
      "src": "foto/fresh-contoh-fresh-flower-1.jpg",
      "harga": 135000,
      "ket": "2 mawar + krisan + pikok",
      "warna": "ungu",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-2.jpg",
      "harga": 135000,
      "ket": "2 mawar + krisan + pikok",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-3.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-4.jpg",
      "harga": 0,
      "ket": "",
      "warna": "biru",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-5.jpg",
      "harga": 0,
      "ket": "",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-6.jpg",
      "harga": 0,
      "ket": "",
      "warna": "peach",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-7.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-8.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-9.jpg",
      "harga": 0,
      "ket": "",
      "warna": "ungu",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-10.jpg",
      "harga": 0,
      "ket": "",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-11.jpg",
      "harga": 0,
      "ket": "",
      "warna": "putih",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-12.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-13.jpg",
      "harga": 0,
      "ket": "",
      "warna": "kuning",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-14.jpg",
      "harga": 0,
      "ket": "",
      "warna": "pink",
      "momen": [],
      "utama": []
     },
     {
      "src": "foto/fresh-contoh-fresh-flower-15.jpg",
      "harga": 0,
      "ket": "",
      "warna": "coklat",
      "momen": [],
      "utama": []
     }
    ],
    "lain": [
     "Info harga: mawar fresh 5 tangkai + peacock Rp 150.000; full mawar 10 tangkai Rp 165.000 (20 tangkai Rp 330.000); 100 tangkai mawar Rp 1.500.000 (wajib H-4)."
    ],
    "ukuran": "Medium – Large",
    "bestseller": false,
    "tagline": "",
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
   "foto/artificial-bouquet-65k-85k-4.jpg",
   "foto/artificial-bouquet-65k-85k-7.jpg",
   "foto/artificial-bouquet-65k-85k-8.jpg",
   "foto/artificial-bouquet-65k-85k-14.jpg",
   "foto/artificial-bouquet-65k-85k-15.jpg",
   "foto/artificial-bouquet-65k-85k-16.jpg",
   "foto/artificial-bouquet-95k-130k-2.jpg",
   "foto/artificial-bouquet-95k-130k-3.jpg",
   "foto/artificial-bouquet-95k-130k-5.jpg",
   "foto/artificial-bouquet-95k-130k-6.jpg",
   "foto/artificial-bouquet-95k-130k-7.jpg",
   "foto/artificial-bouquet-145k-180k-1.jpg",
   "foto/artificial-bouquet-145k-180k-3.jpg",
   "foto/artificial-bouquet-145k-180k-4.jpg",
   "foto/artificial-bouquet-145k-180k-6.jpg",
   "foto/artificial-bouquet-145k-180k-8.jpg",
   "foto/artificial-bouquet-145k-180k-11.jpg",
   "foto/artificial-bouquet-145k-180k-12.jpg",
   "foto/artificial-bouquet-145k-180k-13.jpg",
   "foto/artificial-bouquet-145k-180k-15.jpg",
   "foto/artificial-bouquet-230k-1.jpg",
   "foto/artificial-round-bouquet-butterfly-1.jpg",
   "foto/artificial-round-bouquet-butterfly-2.jpg",
   "foto/artificial-round-bouquet-butterfly-3.jpg",
   "foto/artificial-round-bouquet-butterfly-6.jpg",
   "foto/artificial-round-bouquet-butterfly-8.jpg",
   "foto/mini-mini-single-20k-45k-1.jpg",
   "foto/mini-single-mini-lainnya-3.jpg",
   "foto/snack-snack-30k-37k-2.jpg",
   "foto/snack-snack-30k-37k-7.jpg",
   "foto/snack-snack-50k-60k-1.jpg",
   "foto/snack-snack-50k-60k-9.jpg",
   "foto/snack-snack-50k-60k-11.jpg",
   "foto/snack-snack-75k-85k-1.jpg",
   "foto/snack-snack-75k-85k-6.jpg",
   "foto/snack-snack-75k-85k-7.jpg",
   "foto/snack-snack-75k-85k-8.jpg",
   "foto/snack-snack-75k-85k-9.jpg",
   "foto/snack-snack-115k-145k-3.jpg",
   "foto/snackflower-snack-x-flower-65k-1.jpg",
   "foto/snackflower-snack-x-flower-65k-2.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-2.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-3.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-4.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-7.jpg",
   "foto/boneka-boneka-115k-155k-1.jpg",
   "foto/boneka-boneka-custom-1.jpg",
   "foto/boneka-boneka-custom-2.jpg",
   "foto/money-money-bouquet-1.jpg",
   "foto/money-money-bouquet-9.jpg",
   "foto/dried-dried-flowers-90k-115k-4.jpg",
   "foto/fresh-contoh-fresh-flower-3.jpg",
   "foto/fresh-contoh-fresh-flower-7.jpg",
   "foto/fresh-contoh-fresh-flower-8.jpg",
   "foto/fresh-contoh-fresh-flower-12.jpg",
   "foto/fresh-contoh-fresh-flower-14.jpg",
   "foto/koleksi-bunga-01.jpg",
   "foto/koleksi-bunga-02.jpg",
   "foto/koleksi-bunga-03.jpg",
   "foto/koleksi-bunga-05.jpg",
   "foto/koleksi-snack-01.jpg",
   "foto/koleksi-bunga-08.jpg",
   "foto/koleksi-bunga-17.jpg",
   "foto/koleksi-bunga-18.jpg",
   "foto/koleksi-bunga-19.jpg",
   "foto/koleksi-snack-04.jpg",
   "foto/koleksi-snack-07.jpg",
   "foto/koleksi-snack-08.jpg",
   "foto/koleksi-snack-13.jpg"
  ]
 },
 {
  "id": "merah",
  "judul": "Tema Merah",
  "kode": "#c9344a",
  "foto": [
   "foto/artificial-bouquet-145k-180k-2.jpg",
   "foto/mini-mini-single-20k-45k-4.jpg",
   "foto/snack-snack-30k-37k-8.jpg",
   "foto/snack-snack-50k-60k-6.jpg",
   "foto/snack-snack-50k-60k-10.jpg",
   "foto/snack-snack-75k-85k-2.jpg",
   "foto/snack-snack-75k-85k-5.jpg",
   "foto/snack-snack-115k-145k-1.jpg",
   "foto/snack-snack-115k-145k-2.jpg",
   "foto/dried-dried-flowers-90k-115k-5.jpg",
   "foto/koleksi-bunga-10.jpg",
   "foto/koleksi-snack-11.jpg"
  ]
 },
 {
  "id": "peach",
  "judul": "Tema Peach",
  "kode": "#f6c3a1",
  "foto": [
   "foto/artificial-bouquet-65k-85k-3.jpg",
   "foto/artificial-bouquet-65k-85k-11.jpg",
   "foto/artificial-bouquet-65k-85k-12.jpg",
   "foto/artificial-bouquet-145k-180k-9.jpg",
   "foto/mini-mini-single-20k-45k-3.jpg",
   "foto/snack-snack-30k-37k-3.jpg",
   "foto/snack-snack-30k-37k-6.jpg",
   "foto/snack-snack-50k-60k-4.jpg",
   "foto/snack-snack-115k-145k-4.jpg",
   "foto/boneka-boneka-115k-155k-4.jpg",
   "foto/money-money-bouquet-10.jpg",
   "foto/fresh-contoh-fresh-flower-6.jpg",
   "foto/koleksi-bunga-06.jpg",
   "foto/koleksi-bunga-07.jpg",
   "foto/koleksi-bunga-16.jpg",
   "foto/koleksi-bunga-22.jpg"
  ]
 },
 {
  "id": "kuning",
  "judul": "Tema Kuning",
  "kode": "#f3d36b",
  "foto": [
   "foto/artificial-bouquet-145k-180k-7.jpg",
   "foto/artificial-round-bouquet-butterfly-7.jpg",
   "foto/money-money-bouquet-5.jpg",
   "foto/fresh-contoh-fresh-flower-13.jpg"
  ]
 },
 {
  "id": "hijau",
  "judul": "Tema Hijau / Sage",
  "kode": "#9cc5a8",
  "foto": [
   "foto/artificial-bouquet-65k-85k-13.jpg",
   "foto/snack-snack-30k-37k-1.jpg",
   "foto/snack-snack-30k-37k-5.jpg",
   "foto/snack-snack-30k-37k-10.jpg",
   "foto/boneka-boneka-80k-100k-5.jpg",
   "foto/money-money-bouquet-3.jpg",
   "foto/money-money-bouquet-4.jpg",
   "foto/custom-custom-bouquet-3.jpg"
  ]
 },
 {
  "id": "biru",
  "judul": "Tema Biru",
  "kode": "#9cc3e6",
  "foto": [
   "foto/artificial-bouquet-65k-85k-1.jpg",
   "foto/artificial-bouquet-65k-85k-2.jpg",
   "foto/artificial-bouquet-95k-130k-4.jpg",
   "foto/artificial-bouquet-145k-180k-5.jpg",
   "foto/artificial-bouquet-145k-180k-10.jpg",
   "foto/artificial-round-bouquet-butterfly-4.jpg",
   "foto/mini-mini-single-20k-45k-5.jpg",
   "foto/mini-mini-single-20k-45k-6.jpg",
   "foto/mini-mini-single-20k-45k-7.jpg",
   "foto/mini-single-mini-lainnya-4.jpg",
   "foto/mini-single-mini-lainnya-5.jpg",
   "foto/snack-snack-30k-37k-11.jpg",
   "foto/snack-snack-75k-85k-3.jpg",
   "foto/snack-snack-75k-85k-4.jpg",
   "foto/snack-snack-75k-85k-10.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-1.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-9.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-10.jpg",
   "foto/snackflower-snack-x-flower-135k-155k-3.jpg",
   "foto/boneka-boneka-115k-155k-3.jpg",
   "foto/money-money-bouquet-2.jpg",
   "foto/money-money-bouquet-7.jpg",
   "foto/money-money-bouquet-8.jpg",
   "foto/fresh-contoh-fresh-flower-4.jpg",
   "foto/koleksi-snack-02.jpg",
   "foto/koleksi-bunga-11.jpg",
   "foto/koleksi-snack-06.jpg",
   "foto/koleksi-snack-09.jpg"
  ]
 },
 {
  "id": "ungu",
  "judul": "Tema Ungu",
  "kode": "#b9a1dc",
  "foto": [
   "foto/artificial-round-bouquet-butterfly-5.jpg",
   "foto/mini-single-mini-lainnya-1.jpg",
   "foto/snack-snack-30k-37k-9.jpg",
   "foto/snack-snack-30k-37k-12.jpg",
   "foto/snack-snack-50k-60k-7.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-8.jpg",
   "foto/custom-custom-bouquet-2.jpg",
   "foto/fresh-contoh-fresh-flower-1.jpg",
   "foto/fresh-contoh-fresh-flower-9.jpg",
   "foto/koleksi-snack-03.jpg",
   "foto/koleksi-snack-05.jpg",
   "foto/koleksi-snack-10.jpg"
  ]
 },
 {
  "id": "putih",
  "judul": "Tema Putih / Cream",
  "kode": "#f3ede2",
  "foto": [
   "foto/artificial-bouquet-65k-85k-5.jpg",
   "foto/artificial-bouquet-65k-85k-9.jpg",
   "foto/artificial-bouquet-95k-130k-1.jpg",
   "foto/artificial-bouquet-95k-130k-9.jpg",
   "foto/mini-mini-single-20k-45k-2.jpg",
   "foto/mini-single-mini-lainnya-2.jpg",
   "foto/snack-snack-30k-37k-4.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-5.jpg",
   "foto/snackflower-snack-x-flower-100k-125k-6.jpg",
   "foto/snackflower-snack-x-flower-135k-155k-1.jpg",
   "foto/boneka-boneka-80k-100k-3.jpg",
   "foto/boneka-boneka-80k-100k-6.jpg",
   "foto/custom-custom-bouquet-1.jpg",
   "foto/dried-dried-flowers-90k-115k-1.jpg",
   "foto/dried-dried-flowers-90k-115k-2.jpg",
   "foto/dried-dried-flowers-90k-115k-3.jpg",
   "foto/dried-dried-flowers-90k-115k-6.jpg",
   "foto/fresh-contoh-fresh-flower-2.jpg",
   "foto/fresh-contoh-fresh-flower-5.jpg",
   "foto/fresh-contoh-fresh-flower-10.jpg",
   "foto/fresh-contoh-fresh-flower-11.jpg",
   "foto/koleksi-bunga-04.jpg",
   "foto/koleksi-bunga-09.jpg",
   "foto/koleksi-bunga-12.jpg",
   "foto/koleksi-bunga-13.jpg",
   "foto/koleksi-bunga-15.jpg",
   "foto/koleksi-bunga-20.jpg",
   "foto/koleksi-boneka-01.jpg",
   "foto/koleksi-boneka-02.jpg"
  ]
 },
 {
  "id": "coklat",
  "judul": "Tema Coklat / Nude",
  "kode": "#b08868",
  "foto": [
   "foto/artificial-bouquet-145k-180k-14.jpg",
   "foto/snack-snack-50k-60k-5.jpg",
   "foto/snack-snack-50k-60k-8.jpg",
   "foto/snack-snack-50k-60k-12.jpg",
   "foto/snackflower-snack-x-flower-135k-155k-2.jpg",
   "foto/boneka-boneka-80k-100k-2.jpg",
   "foto/boneka-boneka-115k-155k-2.jpg",
   "foto/boneka-boneka-custom-3.jpg",
   "foto/money-money-bouquet-6.jpg",
   "foto/fresh-contoh-fresh-flower-15.jpg",
   "foto/koleksi-snack-14.jpg"
  ]
 },
 {
  "id": "hitam",
  "judul": "Tema Hitam / Abu",
  "kode": "#55575c",
  "foto": [
   "foto/artificial-bouquet-65k-85k-6.jpg",
   "foto/artificial-bouquet-65k-85k-10.jpg",
   "foto/artificial-bouquet-95k-130k-8.jpg",
   "foto/artificial-bouquet-95k-130k-10.jpg",
   "foto/snack-snack-50k-60k-2.jpg",
   "foto/snack-snack-50k-60k-3.jpg",
   "foto/boneka-boneka-80k-100k-1.jpg",
   "foto/boneka-boneka-80k-100k-4.jpg",
   "foto/boneka-boneka-custom-4.jpg",
   "foto/boneka-boneka-custom-5.jpg",
   "foto/custom-custom-bouquet-4.jpg",
   "foto/custom-custom-bouquet-5.jpg",
   "foto/koleksi-bunga-14.jpg",
   "foto/koleksi-bunga-21.jpg",
   "foto/koleksi-snack-12.jpg",
   "foto/koleksi-boneka-03.jpg"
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
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-05.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-01.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-06.jpg",
  "tag": "bunga",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-bunga-07.jpg",
  "tag": "bunga",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-bunga-08.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-09.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-snack-02.jpg",
  "tag": "snack",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-bunga-10.jpg",
  "tag": "bunga",
  "warna": "merah"
 },
 {
  "foto": "foto/koleksi-bunga-11.jpg",
  "tag": "bunga",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-bunga-12.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-13.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-14.jpg",
  "tag": "bunga",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-bunga-15.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-16.jpg",
  "tag": "bunga",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-bunga-17.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-18.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-19.jpg",
  "tag": "bunga",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-bunga-20.jpg",
  "tag": "bunga",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-bunga-21.jpg",
  "tag": "bunga",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-bunga-22.jpg",
  "tag": "bunga",
  "warna": "peach"
 },
 {
  "foto": "foto/koleksi-snack-03.jpg",
  "tag": "snack",
  "warna": "ungu"
 },
 {
  "foto": "foto/koleksi-snack-04.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-05.jpg",
  "tag": "snack",
  "warna": "ungu"
 },
 {
  "foto": "foto/koleksi-snack-06.jpg",
  "tag": "snack",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-snack-07.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-08.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-09.jpg",
  "tag": "snack",
  "warna": "biru"
 },
 {
  "foto": "foto/koleksi-snack-10.jpg",
  "tag": "snack",
  "warna": "ungu"
 },
 {
  "foto": "foto/koleksi-snack-11.jpg",
  "tag": "snack",
  "warna": "merah"
 },
 {
  "foto": "foto/koleksi-snack-12.jpg",
  "tag": "snack",
  "warna": "hitam"
 },
 {
  "foto": "foto/koleksi-snack-13.jpg",
  "tag": "snack",
  "warna": "pink"
 },
 {
  "foto": "foto/koleksi-snack-14.jpg",
  "tag": "snack",
  "warna": "coklat"
 },
 {
  "foto": "foto/koleksi-boneka-01.jpg",
  "tag": "boneka",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-boneka-02.jpg",
  "tag": "boneka",
  "warna": "putih"
 },
 {
  "foto": "foto/koleksi-boneka-03.jpg",
  "tag": "boneka",
  "warna": "hitam"
 }
];
