/**
 * Seluruh naskah landing page ada di sini supaya bisa diubah tanpa
 * menyentuh markup. Nama ikon merujuk ke lucide-react, dipetakan di komponen.
 */

/**
 * Kartu bagian Fitur (grid bento, tanpa ikon). Tiap `id` punya gambar mini
 * sendiri di components/features-bento.tsx — menambah kartu berarti menambah
 * gambarnya juga.
 */
export const FEATURES = [
  {
    id: "offline",
    eyebrow: "Mode offline",
    title: "Internet mati, kasir jalan terus.",
    description:
      "Transaksi tersimpan di perangkat, lalu terkirim sendiri begitu koneksi kembali. Tidak ada yang dobel.",
  },
  {
    id: "menu-online",
    title: "Menu online & pesan dari meja",
    description: "Pelanggan scan QR di meja, pilih menu, bayar QRIS dari HP-nya.",
  },
  { id: "stok", title: "Stok bergerak sendiri", description: "Es Kopi Susu terjual, stok langsung berkurang." },
  { id: "laporan", title: "Laporan siap kapan saja", description: "Per produk, kategori, diskon. Excel & PDF." },
  { id: "whatsapp", title: "Kabar lewat WhatsApp", description: "Dari nomor WA toko Anda." },
  { id: "stempel", title: "Kartu stempel digital", description: "4 lagi, kopi gratis." },
  {
    id: "ojol",
    title: "Harga khusus GoFood dan kawan-kawan",
    description: "Satu produk, harga per saluran. Laporannya tetap terpisah.",
  },
  { id: "dapur", title: "Dapur ikut bergerak", description: "Tercetak di printer dapur & bar." },
  { id: "qris", title: "Terima QRIS, cairkan ke rekening", description: "Saldo usaha" },
  { id: "absensi", title: "Absen & gaji menyatu", description: "Lembur 1 j 30 m masuk ke slip gaji." },
  { id: "cabang", title: "Banyak cabang, satu dashboard", description: "" },
  { id: "audit", title: "Rapi saat diperiksa", description: "" },
] as const;

/** Screenshot aplikasi kasir dari aset Google Play (data contoh "Kedai Kopi Teras"). */
export const APP_SCREENS = {
  phone: [
    { src: "/images/app/kasir-ponsel-01.jpg", title: "Jualan", text: "Pilih produk, cek keranjang, satu tangan." },
    { src: "/images/app/kasir-ponsel-02.jpg", title: "Bayar", text: "Tunai, QRIS, atau metode bayar Anda sendiri." },
    { src: "/images/app/kasir-ponsel-03.jpg", title: "Pesanan online", text: "Pesanan Web Menu masuk langsung ke kasir." },
    { src: "/images/app/kasir-ponsel-04.jpg", title: "Struk", text: "Cetak ke printer Bluetooth atau kirim lewat WA." },
  ],
  tablet: [
    { src: "/images/app/kasir-tablet-01.jpg", title: "Kasir", text: "Produk dan keranjang dalam satu layar lebar." },
    { src: "/images/app/kasir-tablet-02.jpg", title: "Pembayaran", text: "Rincian tagihan dan pilihan bayar berdampingan." },
    { src: "/images/app/kasir-tablet-03.jpg", title: "Pesanan web", text: "Terima, siapkan, dan selesaikan pesanan online." },
    { src: "/images/app/kasir-tablet-04.jpg", title: "Struk", text: "Pratinjau struk sebelum dicetak." },
  ],
} as const;

/** Aplikasi keluarga Hifloo yang belum terbit di Google Play. */
export const FAMILY_APPS = [
  {
    name: "Hifood",
    who: "Untuk pembeli",
    icon: "/images/hifood/ikon-hifood.png",
    text: "Cari kedai di dekatmu, pesan dari HP, ambil tanpa antre. Stempel dari semua toko terkumpul di satu kartu.",
    note: "Mulai di Pontianak",
    shots: ["/images/hifood/hifood-01.jpg", "/images/hifood/hifood-02.jpg", "/images/hifood/hifood-03.jpg", "/images/hifood/hifood-04.jpg"],
  },
  {
    name: "Hifood Mitra",
    who: "Untuk penjual tanpa kasir Hifloo",
    icon: "/images/hifood/ikon-mitra.png",
    text: "Daftar dengan WhatsApp, atur menu, dan terima pesanan Hifood dari HP. Kasir bisa diaktifkan kapan saja.",
    note: "Gratis daftar",
    shots: ["/images/hifood/mitra-01.jpg", "/images/hifood/mitra-02.jpg", "/images/hifood/mitra-03.jpg", "/images/hifood/mitra-04.jpg"],
  },
] as const;

export const MINI_DISPLAY_POINTS = [
  {
    title: "Daftar pesanan langsung tampil",
    description: "Setiap item yang ditambah kasir muncul di layar, lengkap dengan total.",
  },
  {
    title: "QRIS besar, tidak perlu putar HP",
    description: "Pelanggan scan dari layar, hitung mundur berubah merah saat hampir habis.",
  },
  {
    title: "Terima kasih dan stempel",
    description: "Setelah bayar, tunai atau QRIS, layar menampilkan QR kartu stempel.",
  },
] as const;

export const HIGHLIGHTS = [
  {
    id: "offline",
    label: "Mode offline",
    title: "Internet mati, kasir jalan terus",
    paragraph:
      "Saat koneksi hilang, transaksi tetap tercatat di perangkat. Begitu internet datang lagi, semuanya terkirim ke server dengan sendirinya.",
    points: [
      {
        title: "Antrean tidak berhenti",
        description:
          "Kasir tetap bisa memindai barang, memberi diskon, dan mencetak struk.",
      },
      {
        title: "Sinkron otomatis",
        description:
          "Transaksi yang sempat tertahan dikirim berurutan begitu koneksi pulih.",
      },
      {
        title: "Tidak ada yang tertimpa",
        description:
          "Setiap transaksi punya penanda sendiri, jadi tidak ada data yang dobel saat sinkron.",
      },
    ],
    visual: "offline",
  },
  {
    id: "absensi",
    label: "Absensi karyawan",
    title: "Absen dari HP, rekapnya jadi sendiri",
    paragraph:
      "Karyawan tinggal buka aplikasi dan tekan absen masuk. Lokasinya terekam saat itu juga, dan rekap bulanan tidak perlu diketik ulang.",
    points: [
      {
        title: "Tanpa mesin absen",
        description:
          "Cukup pakai HP karyawan. Bisa dikunci ke radius outlet, atau lewat scan QR.",
      },
      {
        title: "Lembur terhitung",
        description:
          "Keterlambatan dan jam lembur dihitung dari jadwal shift yang Anda tentukan.",
      },
      {
        title: "Langsung ke gaji",
        description:
          "Hasil rekapnya langsung dipakai menghitung gaji, lengkap dengan slip gaji digital.",
      },
    ],
    visual: "absensi",
    guide: { label: "Baca panduan absensi", path: "/panduan/absensi" },
  },
  {
    id: "cabang",
    label: "Multi cabang",
    title: "Satu gudang pusat, semua cabang terlihat",
    paragraph:
      "Kirim barang dari gudang ke outlet, atau dari outlet ke outlet. Setiap perpindahan tercatat: siapa yang mengirim, siapa yang menerima.",
    points: [
      {
        title: "Stok terpisah per lokasi",
        description:
          "Gudang dan toko punya angka stok sendiri-sendiri, dengan batas minimum masing-masing.",
      },
      {
        title: "Serah terima tercatat",
        description:
          "Barang dihitung saat dikirim dan saat diterima. Kalau ada selisih, langsung kelihatan.",
      },
      {
        title: "Laporan gabungan",
        description:
          "Omzet dan laba semua cabang dalam satu tampilan, atau dipisah per outlet.",
      },
    ],
    visual: "cabang",
  },
] as const;

export const AUDIENCES = [
  {
    icon: "Store",
    title: "Toko retail & grosir",
    description:
      "Ribuan jenis barang, barcode, harga grosir bertingkat, dan stok yang tetap cocok walau toko sedang ramai.",
  },
  {
    icon: "CookingPot",
    title: "Kafe & restoran",
    description:
      "Pesanan per meja, dapur langsung dapat pesanannya, dan bahan baku berkurang mengikuti resep.",
  },
  {
    icon: "Pill",
    title: "Apotek & toko obat",
    description:
      "Nomor batch, tanggal kedaluwarsa, dan pengingat sebelum obat lewat tanggalnya.",
  },
  {
    icon: "Scissors",
    title: "Usaha jasa",
    description:
      "Salon, bengkel, laundry. Daftar layanan, tarif per teknisi, dan jadwal karyawan jadi satu.",
  },
] as const;

export const STEPS = [
  {
    title: "Buat akun",
    description:
      "Isi nama usaha dan email. Tanpa kartu kredit, tanpa pasang aplikasi apa pun.",
  },
  {
    title: "Masukkan barang dan karyawan",
    description:
      "Tarik daftar barang dari Excel, atau mulai dari beberapa barang dulu. Akun kasir ditambah seperlunya.",
  },
  {
    title: "Mulai berjualan",
    description:
      "Transaksi pertama sudah masuk laporan hari itu juga. Sisanya jalan sendiri.",
  },
] as const;

export const PLANS = [
  {
    name: "Super Basic",
    description: "Untuk satu outlet yang baru mulai merapikan catatan.",
    price: { type: "free" as const, label: "Gratis", note: "Selamanya" },
    features: [
      "1 outlet, 1 terminal kasir",
      "Maksimal 1.000 transaksi per bulan",
      "Laporan penjualan harian",
      "Aplikasi kasir Android",
      "Menu online toko sendiri",
      "Terima pembayaran QRIS",
    ],
    cta: "Mulai gratis",
  },
  {
    name: "Basic",
    description:
      "Untuk outlet yang ramai, dengan dapur, pesanan online, dan ojek online.",
    price: {
      type: "paid" as const,
      amount: "85.000",
      unit: "/bulan",
      strikethrough: "149.000",
      note: "Gratis 30 hari, tanpa kartu kredit",
    },
    highlighted: true,
    label: "Paling banyak dipakai",
    badge: "Siap jualan",
    features: [
      "1 outlet, 2 terminal kasir",
      "Transaksi tanpa batas",
      "Laporan penjualan harian",
      "Diskon dan promo",
      "Inventori dan stok",
      "Printer dapur dan nomor antrian",
      "Harga GoFood dan metode bayar sendiri",
      "QR meja, pelanggan bayar dari HP",
    ],
    cta: "Coba Basic 30 hari",
  },
  {
    name: "Pro",
    description:
      "Untuk usaha dengan beberapa outlet yang butuh laporan lebih dalam.",
    price: {
      type: "paid" as const,
      amount: "149.000",
      unit: "/bulan",
      note: "Gratis 30 hari, tanpa kartu kredit",
    },
    features: [
      "Sampai 3 outlet, 2 terminal kasir per outlet",
      "Semua fitur Basic",
      "Laporan lengkap: per produk, kategori, dan diskon",
      "Manajemen karyawan",
      "CRM dan data pelanggan",
      "Kartu stempel digital",
      "Struk dan kabar pesanan via WhatsApp",
      "Transfer stok antar outlet",
    ],
    cta: "Coba Pro 30 hari",
  },
  {
    name: "Enterprise",
    description:
      "Untuk usaha bercabang yang butuh semua modul dalam satu sistem.",
    price: {
      type: "custom" as const,
      label: "Custom",
      note: "Disesuaikan jumlah outlet",
    },
    features: [
      "Semua fitur, outlet tanpa batas",
      "Gudang pusat dan pengiriman ke outlet",
      "Pengadaan dan pembelian ke supplier",
      "Layar dapur (KDS) dan stok bahan baku",
      "Kasir minta bahan ke dapur atau gudang",
      "Kolaborasi brand dengan mitra",
      "Keuangan dan pembukuan",
      "Didampingi sampai bisa jalan sendiri",
    ],
    cta: "Bicara dengan kami",
  },
] as const;

export const FAQ = [
  {
    q: "Apakah paket Super Basic benar-benar gratis?",
    a: "Ya. Paket Super Basic tidak ada batas waktunya dan tidak meminta kartu kredit. Yang dibatasi cuma kapasitasnya: satu outlet, satu terminal kasir, maksimal 1.000 transaksi per bulan, dan laporan harian. Menu online dan pembayaran QRIS sudah termasuk. Selama itu masih cukup, Anda tidak perlu bayar apa pun.",
  },
  {
    q: "Apa bedanya Basic, Pro, dan Enterprise?",
    a: "Basic untuk satu outlet dengan dua terminal kasir: transaksi tanpa batas, promo, inventori, printer dapur dengan nomor antrian, harga khusus GoFood dan kawan-kawan, serta QR meja yang dibayar pelanggan dari HP. Pro menambah sampai tiga outlet, laporan lengkap, manajemen karyawan, CRM, kartu stempel, WhatsApp toko, dan transfer stok antar outlet. Enterprise membuka semua modul, termasuk layar dapur (KDS), gudang pusat, pengadaan, stok bahan baku, keuangan, dan kolaborasi brand dengan mitra. Harga Enterprise menyesuaikan jumlah outlet dan fitur yang dipakai.",
  },
  {
    q: "Kasir tetap bisa dipakai saat internet mati?",
    a: "Bisa. Kalau koneksi hilang, aplikasi kasir menyimpan transaksinya di perangkat, lalu mengirim ke server begitu internet kembali. Struk tetap bisa dicetak selama itu.",
  },
  {
    q: "Bagaimana kalau saya sudah punya data di Excel?",
    a: "Daftar barang, harga, dan stok awal bisa ditarik langsung dari file Excel atau CSV. Kalau susunannya berantakan, kirim saja filenya lewat WhatsApp, nanti tim kami yang rapikan.",
  },
  {
    q: "Perangkat apa saja yang didukung?",
    a: "Dashboard-nya jalan di browser apa saja, entah dari komputer, tablet, atau HP. Aplikasi kasirnya ada untuk HP dan tablet Android, unduh gratis di Google Play. Versi iPhone masih kami kerjakan.",
  },
  {
    q: "Bagaimana pelanggan bisa pesan dan bayar online?",
    a: "Setiap toko dapat halaman menu sendiri yang bisa dibuka dari HP tanpa pasang aplikasi. Pelanggan memilih menu, lalu membayar dengan QRIS dari HP-nya. Pesanan langsung masuk ke kasir. Uangnya tercatat di saldo usaha Anda dan bisa dicairkan ke rekening, dengan rincian biaya yang terlihat jelas.",
  },
  {
    q: "Apa itu Hifood dan Hifood Mitra?",
    a: "Hifood adalah aplikasi untuk pembeli: cari kedai terdekat, pesan dari HP, lalu ambil tanpa antre. Hifood Mitra untuk penjual yang belum memakai kasir Hifloo: daftar dengan WhatsApp, atur menu, dan terima pesanan dari HP. Keduanya segera hadir di Google Play.",
  },
  {
    q: "Bagaimana data saya disimpan?",
    a: "Data disimpan di server cloud, dikirim lewat koneksi terenkripsi (HTTPS), dan dicadangkan otomatis tiap hari. Data tiap usaha terpisah satu sama lain. Kami tidak menjual atau membagikan data Anda ke pihak mana pun.",
  },
  {
    q: "Kalau nanti saya berhenti berlangganan, data saya hilang?",
    a: "Tidak hilang. Seluruh data transaksi dan barang bisa Anda unduh ke Excel kapan saja, termasuk sebelum berhenti. Akun yang berhenti berlangganan turun ke paket Super Basic yang gratis, bukan dihapus.",
  },
] as const;
