export interface Gejala {
  id: number;
  kode: string; // misal 'G01'
  nama: string;
  kategori: 'daya' | 'layar' | 'suhu' | 'performa' | 'baterai' | 'penyimpanan' | 'suara_audio';
  deskripsi?: string;
  aktif: boolean;
}

export interface Kerusakan {
  id: number;
  kode: string; // misal 'K01'
  nama: string;
  deskripsi: string;
  solusi: string;
  tingkatKeparahan?: 'ringan' | 'sedang' | 'kritis';
  aktif: boolean;
}

export interface Aturan {
  id: number;
  kode: string; // misal 'R01'
  nama: string;
  kondisiGejalaKode: string[]; // ['G01', 'G02']
  kesimpulanKerusakanKode: string; // 'K01'
  aktif: boolean;
}

export interface HasilDiagnosisItem {
  kerusakan: Kerusakan;
  aturanTerpenuhi: Aturan[];
  gejalaPemicu: Gejala[];
}

export interface HasilDiagnosisResponse {
  idDiagnosis: string;
  timestamp: string;
  gejalaDipilih: Gejala[];
  hasil: HasilDiagnosisItem[];
  aturanTerpakai: Aturan[];
  catatanPemeriksaan: string;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  ringkasan: string;
  jumlahGejala: number;
  kerusakanTerdeteksi: string[];
}

