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

/** Paket harga, sama dengan canvas yang disetujui 14 Des 2026. */
export const PLANS = [
  {
    name: "Super Basic",
    description: "Untuk satu outlet yang baru mulai merapikan catatan.",
    strike: "",
    price: "Gratis",
    unit: "",
    note: "Selamanya",
    cta: "Mulai gratis",
    highlighted: false,
    items: [
      "1 outlet, 1 terminal kasir",
      "Maks. 1.000 transaksi per bulan",
      "Laporan penjualan harian",
      "Aplikasi kasir Android",
      "Menu online toko sendiri",
      "Terima pembayaran QRIS",
    ],
  },
  {
    name: "Basic",
    description: "Untuk outlet ramai, dengan dapur, pesanan online, dan ojol.",
    strike: "Rp149.000",
    price: "Rp85.000",
    unit: "/bulan",
    note: "Gratis 30 hari",
    cta: "Coba Basic 30 hari",
    highlighted: true,
    items: [
      "1 outlet, 2 terminal kasir",
      "Transaksi tanpa batas",
      "Diskon dan promo",
      "Inventori dan stok",
      "Printer dapur dan nomor antrian",
      "Harga GoFood dan metode bayar sendiri",
      "QR meja, pelanggan bayar dari HP",
    ],
  },
  {
    name: "Pro",
    description: "Untuk beberapa outlet yang butuh laporan lebih dalam.",
    strike: "",
    price: "Rp149.000",
    unit: "/bulan",
    note: "Gratis 30 hari",
    cta: "Coba Pro 30 hari",
    highlighted: false,
    items: [
      "Sampai 3 outlet, 2 kasir per outlet",
      "Semua fitur Basic",
      "Laporan per produk, kategori, diskon",
      "Manajemen karyawan",
      "CRM dan data pelanggan",
      "Kartu stempel digital",
      "WhatsApp toko",
      "Transfer stok antar outlet",
    ],
  },
  {
    name: "Enterprise",
    description: "Untuk usaha bercabang yang butuh semua modul.",
    strike: "",
    price: "Custom",
    unit: "",
    note: "Disesuaikan jumlah outlet",
    cta: "Bicara dengan kami",
    highlighted: false,
    items: [
      "Semua fitur, outlet tanpa batas",
      "Gudang pusat ke outlet",
      "Pengadaan ke supplier",
      "Layar dapur (KDS) dan bahan baku",
      "Kasir minta bahan",
      "Kolaborasi brand",
      "Keuangan dan pembukuan",
      "Didampingi sampai jalan sendiri",
    ],
  },
] as const;

export const FAQ = [
  {
    q: "Apakah paket Super Basic benar-benar gratis?",
    a: "Ya. Tidak ada batas waktu dan tidak meminta kartu kredit. Yang dibatasi hanya kapasitasnya: satu outlet, satu terminal kasir, maksimal 1.000 transaksi per bulan, dan laporan harian. Menu online dan QRIS sudah termasuk.",
  },
  {
    q: "Apa bedanya Basic, Pro, dan Enterprise?",
    a: "Basic untuk satu outlet dengan dua kasir dan fitur dapur, ojol, serta QR meja. Pro menambah sampai tiga outlet, laporan lengkap, karyawan, CRM, kartu stempel, WhatsApp, dan transfer stok. Enterprise membuka semua modul.",
  },
  {
    q: "Kasir tetap bisa dipakai saat internet mati?",
    a: "Bisa. Transaksi disimpan di perangkat lalu dikirim ke server begitu internet kembali. Struk tetap bisa dicetak.",
  },
  {
    q: "Bagaimana kalau saya sudah punya data di Excel?",
    a: "Daftar barang, harga, dan stok awal bisa ditarik dari Excel atau CSV. Kalau berantakan, kirim lewat WhatsApp, tim kami yang rapikan.",
  },
  {
    q: "Perangkat apa saja yang didukung?",
    a: "Dashboard jalan di browser apa saja. Aplikasi kasir ada untuk HP dan tablet Android, unduh di Google Play. Versi iPhone masih kami kerjakan.",
  },
  {
    q: "Apa itu Hifood dan Hifood Mitra?",
    a: "Hifood adalah aplikasi untuk pembeli: cari kedai terdekat, pesan dari HP, ambil tanpa antre. Hifood Mitra untuk penjual yang belum memakai kasir Hifloo. Keduanya segera hadir di Google Play.",
  },
  {
    q: "Bagaimana data saya disimpan?",
    a: "Di server cloud, lewat koneksi terenkripsi, dan dicadangkan otomatis tiap hari. Data tiap usaha terpisah dan tidak kami jual atau bagikan.",
  },
  {
    q: "Kalau berhenti berlangganan, data saya hilang?",
    a: "Tidak. Data bisa diunduh ke Excel kapan saja. Akun turun ke paket Super Basic yang gratis, bukan dihapus.",
  },
] as const;
