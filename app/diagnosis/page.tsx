'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DAFTAR_GEJALA_DEFAULT } from '@/lib/knowledge-base';
import { Gejala } from '@/lib/types';
import {
  Zap,
  Battery,
  Monitor,
  Flame,
  Gauge,
  HardDrive,
  RotateCcw,
  HelpCircle,
  ArrowRight,
  Loader2,
  AlertCircle,
  LucideIcon,
  Search,
  X,
  Filter,
} from 'lucide-react';

const KATEGORI_META: Record<
  Gejala['kategori'],
  { label: string; icon: LucideIcon; deskripsi: string }
> = {
  daya: { label: 'Kelistrikan & Daya', icon: Zap, deskripsi: 'Indikasi adaptor, port charging, dan motherboard' },
  baterai: { label: 'Baterai & Pengisian', icon: Battery, deskripsi: 'Kondisi kesehatan cell baterai dan pengisian' },
  layar: { label: 'Layar & Visual', icon: Monitor, deskripsi: 'Display LCD, kabel fleksibel eDP, dan backlight' },
  suhu: { label: 'Termal & Pendingin', icon: Flame, deskripsi: 'Suhu prosesor, kipas radiator, dan sirkulasi udara' },
  performa: { label: 'Performa & Memori RAM', icon: Gauge, deskripsi: 'Stabilitas memori, BSOD, dan respon sistem' },
  penyimpanan: { label: 'Penyimpanan & Booting', icon: HardDrive, deskripsi: 'Media SSD/HDD dan bootloader sistem operasi' },
  suara_audio: { label: 'Audio & Bunyi', icon: HelpCircle, deskripsi: 'Bunyi fisik hardware atau kendala audio' },
};

export default function DiagnosisPage() {
  const router = useRouter();
  const [selectedGejala, setSelectedGejala] = useState<string[]>([]);
  const [filterKategori, setFilterKategori] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Debounce search query (300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const toggleGejala = (kode: string) => {
    setSelectedGejala((prev) =>
      prev.includes(kode) ? prev.filter((k) => k !== kode) : [...prev, kode]
    );
    if (errorMessage) setErrorMessage(null);
  };

  const handleReset = () => {
    setSelectedGejala([]);
    setErrorMessage(null);
  };

  const handleProses = async () => {
    if (selectedGejala.length === 0) {
      setErrorMessage('Silakan pilih minimal 1 gejala yang sesuai dengan kondisi laptop Anda.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kodeGejala: selectedGejala }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Gagal memproses diagnosis');
      }

      const data = await res.json();
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(`diagnosis_${data.idDiagnosis}`, JSON.stringify(data));
      }

      router.push(`/hasil/${data.idDiagnosis}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi gangguan koneksi ke server.';
      setErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  const kategoriUnik = Array.from(new Set(DAFTAR_GEJALA_DEFAULT.map((g) => g.kategori)));

  const gejalaTampil = DAFTAR_GEJALA_DEFAULT.filter((g) => {
    const matchKategori = filterKategori === 'semua' || g.kategori === filterKategori;
    const q = debouncedQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      g.kode.toLowerCase().includes(q) ||
      g.nama.toLowerCase().includes(q) ||
      (KATEGORI_META[g.kategori]?.label.toLowerCase().includes(q) ?? false);
    return matchKategori && matchSearch;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Formulir Diagnosis Gejala
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Pilih gejala kerusakan yang dialami laptop Anda. Mesin inferensi akan mencocokkan fakta dengan aturan basis pengetahuan.
        </p>
      </div>

      {/* Unified Page-Level Control Bar */}
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs">
        {/* Baris Atas: Search Input & Dropdown Kategori */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* Search Box dengan Debounce */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari gejala atau kode (cth: G01, baterai, layar)..."
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 py-2 pl-9 pr-9 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-100 dark:focus:bg-zinc-950 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
                title="Hapus pencarian"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Dropdown Kategori (Hanya tampil di HP / mobile, tidak muncul di layar lebar) */}
          <div className="relative shrink-0 sm:hidden">
            <Filter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="w-full appearance-none rounded-lg border border-zinc-200 bg-zinc-50/50 py-2 pl-8 pr-8 text-xs sm:text-sm font-medium text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:bg-zinc-950 transition-colors cursor-pointer"
            >
              <option value="semua">Semua Kategori ({DAFTAR_GEJALA_DEFAULT.length})</option>
              {kategoriUnik.map((kat) => {
                const meta = KATEGORI_META[kat];
                const count = DAFTAR_GEJALA_DEFAULT.filter((g) => g.kategori === kat).length;
                return (
                  <option key={kat} value={kat}>
                    {meta ? meta.label : kat} ({count})
                  </option>
                );
              })}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
              ▼
            </div>
          </div>
        </div>

        {/* Baris Bawah: Tab Kategori Desktop & Status Pilihan */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-zinc-100 dark:border-zinc-800/60">
          <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto py-0.5">
            <button
              onClick={() => setFilterKategori('semua')}
              className={`btn-tactile px-2.5 py-1 text-xs font-medium ${
                filterKategori === 'semua'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              Semua ({DAFTAR_GEJALA_DEFAULT.length})
            </button>
            {kategoriUnik.map((kat) => {
              const meta = KATEGORI_META[kat];
              const count = DAFTAR_GEJALA_DEFAULT.filter((g) => g.kategori === kat).length;
              return (
                <button
                  key={kat}
                  onClick={() => setFilterKategori(kat)}
                  className={`btn-tactile px-2.5 py-1 text-xs font-medium ${
                    filterKategori === kat
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                >
                  {meta ? meta.label : kat} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 text-xs">
            <span className="font-mono text-zinc-500 dark:text-zinc-400">
              Terpilih: <strong className="tabular-nums text-zinc-900 dark:text-zinc-100">{selectedGejala.length}</strong> gejala
              {debouncedQuery && (
                <span className="ml-2 font-sans text-zinc-500">
                  (Ditemukan: <strong className="text-zinc-900 dark:text-zinc-100">{gejalaTampil.length}</strong>)
                </span>
              )}
            </span>
            {selectedGejala.length > 0 && (
              <button
                onClick={handleReset}
                className="btn-tactile px-2.5 py-1 text-xs text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50/80 p-3.5 text-xs text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* List Gejala */}
      <div className="space-y-3">
        {gejalaTampil.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 p-8 text-center">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Tidak ada gejala yang cocok dengan pencarian
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Coba gunakan kata kunci lain atau ubah filter kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilterKategori('semua');
              }}
              className="mt-4 btn-tactile px-3 py-1.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-medium"
            >
              Reset Filter & Pencarian
            </button>
          </div>
        ) : (
          gejalaTampil.map((gejala) => {
            const isChecked = selectedGejala.includes(gejala.kode);
            const meta = KATEGORI_META[gejala.kategori];
            const IconComp = meta?.icon || HelpCircle;

            return (
              <label
                key={gejala.kode}
                onClick={() => toggleGejala(gejala.kode)}
                className={`group flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer select-none transition-all duration-140 ${
                  isChecked
                    ? 'border-zinc-900 bg-zinc-50/90 dark:border-zinc-300 dark:bg-zinc-800/60 shadow-xs'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700'
                }`}
              >
                <div className="pt-0.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800"
                  />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {gejala.kode}
                    </span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                      <IconComp className="h-3 w-3" />
                      {meta?.label || gejala.kategori}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                    {gejala.nama}
                  </p>
                </div>
              </label>
            );
          })
        )}
      </div>

      {/* Sticky Bottom Execution Bar */}
      <div className="sticky bottom-4 z-40 flex items-center justify-between rounded-xl border border-zinc-200 bg-white/95 backdrop-blur-md p-4 dark:border-zinc-800 dark:bg-zinc-900/95 shadow-md">
        <div className="space-y-0.5">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Status Pemeriksaan:</p>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {selectedGejala.length > 0
              ? `${selectedGejala.length} gejala siap diproses ke mesin inferensi`
              : 'Pilih minimal 1 gejala untuk melanjutkan'}
          </p>
        </div>

        <button
          onClick={handleProses}
          disabled={selectedGejala.length === 0 || isSubmitting}
          className="btn-tactile h-10 px-5 text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 shadow-xs"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Memproses Inferensi...</span>
            </>
          ) : (
            <>
              <span>Proses Diagnosis</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
