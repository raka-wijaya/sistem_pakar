import Link from 'next/link';
import { Stethoscope, ArrowRight, Cpu, ShieldAlert } from 'lucide-react';
import { DAFTAR_GEJALA_DEFAULT, DAFTAR_ATURAN_DEFAULT, DAFTAR_KERUSAKAN_DEFAULT } from '@/lib/knowledge-base';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* Hero Section - 1 Primary Action Focus */}
      <section className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          <Cpu className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span>Metode Forward Chaining (Data-Driven Reasoning)</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
          Sistem Pakar Diagnosis Kerusakan Perangkat Keras Laptop
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Identifikasi kemungkinan kendala komponen laptop Anda secara mandiri melalui inferensi berbasis fakta gejala. Divalidasi dengan logika aturan IF–THEN tanpa asumsi spekulatif.
        </p>

        {/* 1-to-3 Rule: 1 Primary CTA button, 1 secondary */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/diagnosis"
            className="btn-tactile h-11 px-6 text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 shadow-sm"
          >
            <Stethoscope className="h-4 w-4" />
            <span>Mulai Diagnosis Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/aturan"
            className="btn-tactile h-11 px-5 text-sm border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <span>Telusuri Basis Pengetahuan</span>
          </Link>
        </div>
      </section>

      {/* Single source of metric truth - Real Telemetry without fake percentages */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-200 py-6 dark:border-zinc-800">
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono">Total Basis Gejala</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{DAFTAR_GEJALA_DEFAULT.length} Gejala</div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Dikelompokkan ke 6 modul subsistem laptop.</p>
        </div>
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono">Basis Aturan Inferensi</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{DAFTAR_ATURAN_DEFAULT.length} Aturan IF–THEN</div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Pencocokan kondisi terverifikasi operator logika AND.</p>
        </div>
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono">Kategori Kerusakan</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{DAFTAR_KERUSAKAN_DEFAULT.length} Kerusakan Utama</div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Lengkap dengan indikasi dan saran penanganan awal.</p>
        </div>
      </section>

      {/* Alur Kerja Forward Chaining */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Cara Kerja Penalaran Forward Chaining
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Penalaran maju berorientasi data (data-driven) yang mengumpulkan fakta konkrit dari gejala sebelum menarik kesimpulan diagnosis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
            <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs font-bold dark:border-zinc-800 dark:bg-zinc-800">
              01
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">Pemilihan Fakta Gejala</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Pengguna menandai indikasi visual, suara, suhu, atau perilaku abnormal yang diamati langsung pada unit laptop.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
            <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs font-bold dark:border-zinc-800 dark:bg-zinc-800">
              02
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">Pencocokan Aturan di Server</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Mesin inferensi mengevaluasi basis aturan IF–THEN secara iteratif. Kesimpulan yang valid menjadi fakta baru hingga mencapai kesimpulan akhir.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
            <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs font-bold dark:border-zinc-800 dark:bg-zinc-800">
              03
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">Transparansi Hasil & Solusi</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Sistem menyajikan nama kerusakan, riwayat aturan yang terpenuhi, serta langkah teknis pencegahan atau perbaikan awal.
            </p>
          </div>
        </div>
      </section>

      {/* Batasan Sistem & Disclaimer Medis/Teknis */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/40 dark:bg-amber-950/20">
        <div className="flex items-start gap-3.5">
          <ShieldAlert className="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-amber-900 dark:text-amber-300">
              Catatan Validasi Diagnosis Awal
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-400 leading-relaxed">
              Aplikasi ini berfungsi sebagai instrumen bantuan diagnosis awal. Apabila terjadi kendala konsleting listrik, bau terbakar, atau kerusakan komponen kritis lainnya, segera matikan sumber daya dan konsultasikan dengan teknisi profesional bersertifikasi.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
