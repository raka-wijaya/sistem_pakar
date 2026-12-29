import { Gejala, Kerusakan, Aturan, HasilDiagnosisResponse, HasilDiagnosisItem } from './types';
import { DAFTAR_GEJALA_DEFAULT, DAFTAR_KERUSAKAN_DEFAULT, DAFTAR_ATURAN_DEFAULT } from './knowledge-base';

export interface ForwardChainingInput {
  kodeGejalaTerpilih: string[];
  kumpulanGejala?: Gejala[];
  kumpulanKerusakan?: Kerusakan[];
  kumpulanAturan?: Aturan[];
}

/**
 * Mesin Inferensi Forward Chaining untuk Diagnosis Kerusakan Laptop
 * 
 * Prinsip:
 * 1. Mulai dari fakta awal (gejala yang dirasakan pengguna).
 * 2. Evaluasi aturan IF-THEN dalam basis pengetahuan.
 * 3. Jika seluruh kondisi gejala aturan terpenuhi (AND operator), inferensikan kesimpulan kerusakan.
 * 4. Tambahkan kesimpulan ke dalam fakta, loop sampai tidak ada lagi aturan baru yang dapat dipicu.
 * 5. Menjaga audit trail lengkap (aturan mana yang terpicu dan gejala pemicunya).
 */
export function jalankanForwardChaining({
  kodeGejalaTerpilih,
  kumpulanGejala = DAFTAR_GEJALA_DEFAULT,
  kumpulanKerusakan = DAFTAR_KERUSAKAN_DEFAULT,
  kumpulanAturan = DAFTAR_ATURAN_DEFAULT,
}: ForwardChainingInput): HasilDiagnosisResponse {
  // 1. Inisialisasi fakta awal
  const setFakta = new Set<string>(kodeGejalaTerpilih);
  const aturanTerpakai: Aturan[] = [];
  const kesimpulanTeridentifikasi = new Set<string>();

  // Filter aturan yang aktif saja
  const aturanAktif = kumpulanAturan.filter((a) => a.aktif);

  let adaFaktaBaru = true;
  let iterasi = 0;
  const MAKS_ITERASI = 50; // Safety guard terhadap circular logic

  while (adaFaktaBaru && iterasi < MAKS_ITERASI) {
    adaFaktaBaru = false;
    iterasi++;

    for (const aturan of aturanAktif) {
      // Kondisi AND: Semua kode gejala dalam kondisi harus ada di set fakta
      const semuaKondisiTerpenuhi = aturan.kondisiGejalaKode.every((kodeG) => setFakta.has(kodeG));

      // Jika kondisi terpenuhi dan kesimpulan belum dicatat untuk aturan ini
      if (semuaKondisiTerpenuhi) {
        if (!kesimpulanTeridentifikasi.has(aturan.kesimpulanKerusakanKode)) {
          kesimpulanTeridentifikasi.add(aturan.kesimpulanKerusakanKode);
          setFakta.add(aturan.kesimpulanKerusakanKode); // Kesimpulan menjadi fakta baru
          adaFaktaBaru = true;
        }

        if (!aturanTerpakai.some((a) => a.kode === aturan.kode)) {
          aturanTerpakai.push(aturan);
        }
      }
    }
  }

  // 2. Pemetaan detail hasil kesimpulan
  const hasilItems: HasilDiagnosisItem[] = [];

  for (const kodeK of kesimpulanTeridentifikasi) {
    const kerusakan = kumpulanKerusakan.find((k) => k.kode === kodeK && k.aktif);
    if (!kerusakan) continue;

    // Aturan-aturan yang menghasilkan kerusakan ini
    const aturanTerkait = aturanTerpakai.filter((a) => a.kesimpulanKerusakanKode === kodeK);

    // Kumpulkan kode gejala unik yang menjadi penyebab aturan di atas
    const kodeGejalaPemicu = Array.from(
      new Set(aturanTerkait.flatMap((a) => a.kondisiGejalaKode))
    );

    const gejalaPemicu = kumpulanGejala.filter((g) => kodeGejalaPemicu.includes(g.kode));

    hasilItems.push({
      kerusakan,
      aturanTerpenuhi: aturanTerkait,
      gejalaPemicu,
    });
  }

  // Ambil objek lengkap gejala yang dipilih
  const gejalaDipilihObj = kumpulanGejala.filter((g) => kodeGejalaTerpilih.includes(g.kode));

  // Buat ID Diagnosis unik & human-readable (misal: DX-20261110-XXXX)
  const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const idDiagnosis = `DX-${dateStr}-${randomSuffix}`;

  const catatanPemeriksaan =
    hasilItems.length > 0
      ? `Teridentifikasi ${hasilItems.length} kemungkinan indikasi kerusakan berdasarkan ${aturanTerpakai.length} aturan penarikan kesimpulan.`
      : 'Kombinasi gejala yang Anda pilih belum memenuhi aturan spesifik pada basis pengetahuan saat ini.';

  return {
    idDiagnosis,
    timestamp: new Date().toISOString(),
    gejalaDipilih: gejalaDipilihObj,
    hasil: hasilItems,
    aturanTerpakai,
    catatanPemeriksaan,
  };
}

