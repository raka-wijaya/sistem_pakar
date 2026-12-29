import { Gejala, Kerusakan, Aturan } from './types';

export const DAFTAR_GEJALA_DEFAULT: Gejala[] = [
  // Kategori Daya & Listrik
  { id: 1, kode: 'G01', nama: 'Laptop mati total dan tidak merespons tombol power', kategori: 'daya', aktif: true },
  { id: 2, kode: 'G02', nama: 'Lampu indikator pengisian daya (charger) tidak menyala', kategori: 'daya', aktif: true },
  { id: 3, kode: 'G03', nama: 'Lampu indikator menyala sebentar lalu langsung mati', kategori: 'daya', aktif: true },
  { id: 4, kode: 'G04', nama: 'Laptop hanya bisa menyala jika charger terpasang', kategori: 'baterai', aktif: true },
  { id: 5, kode: 'G05', nama: 'Baterai laptop cepat habis dalam hitungan menit', kategori: 'baterai', aktif: true },
  { id: 6, kode: 'G06', nama: 'Persentase baterai stuck tidak bertambah saat dicas', kategori: 'baterai', aktif: true },

  // Kategori Layar & Display
  { id: 7, kode: 'G07', nama: 'Mesin laptop menyala tetapi layar tetap hitam pekat', kategori: 'layar', aktif: true },
  { id: 8, kode: 'G08', nama: 'Layar bergaris-garis vertikal atau horizontal', kategori: 'layar', aktif: true },
  { id: 9, kode: 'G09', nama: 'Tampilan layar berkedip (flickering) saat engsel digerakkan', kategori: 'layar', aktif: true },
  { id: 10, kode: 'G10', nama: 'Gambar tampak sangat redup (hanya terlihat dengan lampu senter)', kategori: 'layar', aktif: true },

  // Kategori Suhu & Kipas
  { id: 11, kode: 'G11', nama: 'Bodi laptop terasa sangat panas dalam waktu singkat', kategori: 'suhu', aktif: true },
  { id: 12, kode: 'G12', nama: 'Kipas pendingin tidak berputar atau tidak ada hembusan angin', kategori: 'suhu', aktif: true },
  { id: 13, kode: 'G13', nama: 'Kipas berputar dengan kecepatan penuh terus-menerus dan bising', kategori: 'suhu', aktif: true },
  { id: 14, kode: 'G14', nama: 'Laptop tiba-tiba mati sendiri (shutdown mendadak) saat menjalankan aplikasi berat', kategori: 'suhu', aktif: true },

  // Kategori Kinerja & Memori
  { id: 15, kode: 'G15', nama: 'Sistem operasi sangat lambat dan sering not responding', kategori: 'performa', aktif: true },
  { id: 16, kode: 'G16', nama: 'Penggunaan RAM (Task Manager) mencapai 90-100% meski aplikasi sedikit', kategori: 'performa', aktif: true },
  { id: 17, kode: 'G17', nama: 'Sering muncul Blue Screen of Death (BSOD) secara acak', kategori: 'performa', aktif: true },

  // Kategori Penyimpanan & Booting
  { id: 18, kode: 'G18', nama: 'Muncul pesan error "No Bootable Device" atau langsung masuk BIOS', kategori: 'penyimpanan', aktif: true },
  { id: 19, kode: 'G19', nama: 'Terdengar bunyi klik/gesekan halus berulang dari dalam bodi laptop', kategori: 'penyimpanan', aktif: true },
  { id: 20, kode: 'G20', nama: 'Waktu booting Windows memakan waktu sangat lama (lebih dari 5 menit)', kategori: 'penyimpanan', aktif: true },
];

export const DAFTAR_KERUSAKAN_DEFAULT: Kerusakan[] = [
  {
    id: 1,
    kode: 'K01',
    nama: 'Kerusakan Jalur Daya / Power Adapter',
    deskripsi: 'Sistem kelistrikan tidak menerima pasokan arus. Kemungkinan disebabkan oleh charger/adaptor putus, port DC-in longgar/rusak, atau short circuit pada sirkuit charging motherboard.',
    solusi: '1. Coba gunakan adaptor charger original lain yang kompatibel.\n2. Periksa apakah port colokan adaptor longgar atau hangus.\n3. Jika adaptor normal namun tetap mati, bawa ke teknisi untuk pengecekan fuse atau IC power di motherboard.',
    tingkatKeparahan: 'kritis',
    aktif: true,
  },
  {
    id: 2,
    kode: 'K02',
    nama: 'Baterai Laptop Rusak / Drop (Battery Wear)',
    deskripsi: 'Kondisi cell baterai telah mengalami degradasi parah atau modul BMS (Battery Management System) internal mendeteksi cell proteksi.',
    solusi: '1. Periksa Battery Report melalui command prompt (powercfg /batteryreport).\n2. Kalibrasi baterai jika memungkinkan.\n3. Ganti baterai dengan suku cadang original atau OEM berkualitas.',
    tingkatKeparahan: 'sedang',
    aktif: true,
  },
  {
    id: 3,
    kode: 'K03',
    nama: 'Masalah Layar Panel LCD / Kabel Fleksibel eDP',
    deskripsi: 'Kerusakan pada panel kristal LCD atau jalur kabel fleksibel yang menghubungkan display motherboard ke layar.',
    solusi: '1. Sambungkan laptop ke monitor eksternal lewat HDMI. Jika monitor eksternal tampil normal, kerusakan dipastikan pada panel LCD atau kabel fleksibel display.\n2. Bawa ke teknisi untuk reposisi kabel fleksibel atau penggantian modul panel LCD.',
    tingkatKeparahan: 'sedang',
    aktif: true,
  },
  {
    id: 4,
    kode: 'K04',
    nama: 'Kerusakan Backlight Inverter Layar',
    deskripsi: 'Panel LCD memproses grafis tetapi lampu latar (LED backlight) tidak menyala sehingga tampilan tampak gelap pekat kecuali disorot cahaya.',
    solusi: '1. Periksa tombol pengaturan brightness.\n2. Cek apakah ada induksi pada konektor backlight.\n3. Perlu servis jalur backlight atau penggantian unit panel layar.',
    tingkatKeparahan: 'sedang',
    aktif: true,
  },
  {
    id: 5,
    kode: 'K05',
    nama: 'Overheating & Kegagalan Sistem Pendingin (Thermal Assembly)',
    deskripsi: 'Suhu prosesor (CPU/GPU) melampaui ambang batas termal aman (TjMax) akibat pasta termal kering atau kipas macet, memicu auto-shutdown darurat.',
    solusi: '1. Bersihkan kisi-kisi heatsink dari tumpukan debu.\n2. Lakukan repasting termal dengan thermal paste berkualitas tinggi.\n3. Ganti unit fan/kipas pendingin jika motor bearing sudah macet.',
    tingkatKeparahan: 'kritis',
    aktif: true,
  },
  {
    id: 6,
    kode: 'K06',
    nama: 'Beban Memori Berlebih atau Masalah RAM',
    deskripsi: 'Kapasitas RAM fisik tidak mencukupi untuk kebutuhan sistem, atau terdapat bad memory address yang menyebabkan sistem tidak stabil (BSOD).',
    solusi: '1. Jalankan Windows Memory Diagnostic tool untuk memindai error memori.\n2. Bersihkan pin kuningan keping RAM dengan karet penghapus.\n3. Lakukan upgrade kapasitas RAM (contoh dari 4GB/8GB ke 16GB).',
    tingkatKeparahan: 'ringan',
    aktif: true,
  },
  {
    id: 7,
    kode: 'K07',
    nama: 'Kerusakan Media Penyimpanan (SSD/HDD Failure)',
    deskripsi: 'Penyimpanan utama mengalami bad sector, kegagalan controller SSD, atau kerusakan mekanis piringan pada HDD.',
    solusi: '1. Masuk ke BIOS dan pastikan SSD/HDD terdeteksi di menu Boot / Storage.\n2. Gunakan software diagnostik (seperti CrystalDiskInfo) untuk melihat kesehatan S.M.A.R.T.\n3. Segera cadangkan (backup) data penting dan ganti drive dengan SSD baru.',
    tingkatKeparahan: 'kritis',
    aktif: true,
  },
];

export const DAFTAR_ATURAN_DEFAULT: Aturan[] = [
  {
    id: 1,
    kode: 'R01',
    nama: 'Aturan Masalah Kelistrikan / Jalur Adaptor',
    kondisiGejalaKode: ['G01', 'G02'],
    kesimpulanKerusakanKode: 'K01',
    aktif: true,
  },
  {
    id: 2,
    kode: 'R02',
    nama: 'Aturan Short Circuit Jalur Power Motherboard',
    kondisiGejalaKode: ['G01', 'G03'],
    kesimpulanKerusakanKode: 'K01',
    aktif: true,
  },
  {
    id: 3,
    kode: 'R03',
    nama: 'Aturan Kegagalan Baterai Laptop',
    kondisiGejalaKode: ['G04', 'G05'],
    kesimpulanKerusakanKode: 'K02',
    aktif: true,
  },
  {
    id: 4,
    kode: 'R04',
    nama: 'Aturan Kegagalan Pengisian Baterai',
    kondisiGejalaKode: ['G04', 'G06'],
    kesimpulanKerusakanKode: 'K02',
    aktif: true,
  },
  {
    id: 5,
    kode: 'R05',
    nama: 'Aturan Kerusakan Panel Layar / Kabel Fleksibel',
    kondisiGejalaKode: ['G07', 'G09'],
    kesimpulanKerusakanKode: 'K03',
    aktif: true,
  },
  {
    id: 6,
    kode: 'R06',
    nama: 'Aturan Kerusakan Panel Layar LCD Fisik',
    kondisiGejalaKode: ['G08'],
    kesimpulanKerusakanKode: 'K03',
    aktif: true,
  },
  {
    id: 7,
    kode: 'R07',
    nama: 'Aturan Masalah Backlight Layar',
    kondisiGejalaKode: ['G07', 'G10'],
    kesimpulanKerusakanKode: 'K04',
    aktif: true,
  },
  {
    id: 8,
    kode: 'R08',
    nama: 'Aturan Thermal Overheat dan Kipas Macet',
    kondisiGejalaKode: ['G11', 'G12', 'G14'],
    kesimpulanKerusakanKode: 'K05',
    aktif: true,
  },
  {
    id: 9,
    kode: 'R09',
    nama: 'Aturan Thermal Paste Kering dan Kipas Bising',
    kondisiGejalaKode: ['G11', 'G13', 'G14'],
    kesimpulanKerusakanKode: 'K05',
    aktif: true,
  },
  {
    id: 10,
    kode: 'R10',
    nama: 'Aturan Kapasitas RAM Penuh / Degradasi Memori',
    kondisiGejalaKode: ['G15', 'G16'],
    kesimpulanKerusakanKode: 'K06',
    aktif: true,
  },
  {
    id: 11,
    kode: 'R11',
    nama: 'Aturan Instabilitas RAM / Memory Fault',
    kondisiGejalaKode: ['G16', 'G17'],
    kesimpulanKerusakanKode: 'K06',
    aktif: true,
  },
  {
    id: 12,
    kode: 'R12',
    nama: 'Aturan Kerusakan Partisi / Boot Drive SSD',
    kondisiGejalaKode: ['G18'],
    kesimpulanKerusakanKode: 'K07',
    aktif: true,
  },
  {
    id: 13,
    kode: 'R13',
    nama: 'Aturan Kerusakan Fisik Disk / Bad Sector Mekanis',
    kondisiGejalaKode: ['G18', 'G19'],
    kesimpulanKerimpulanKode: 'K07',
    aktif: true,
  } as unknown as Aturan,
  {
    id: 14,
    kode: 'R14',
    nama: 'Aturan Penurunan Performa Hard Drive / Slow Boot',
    kondisiGejalaKode: ['G15', 'G20'],
    kesimpulanKerusakanKode: 'K07',
    aktif: true,
  },
];

// Perbaiki entri R13 kesimpulanKerusakanKode
DAFTAR_ATURAN_DEFAULT[12].kesimpulanKerusakanKode = 'K07';

