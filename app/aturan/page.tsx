import { DAFTAR_ATURAN_DEFAULT, DAFTAR_GEJALA_DEFAULT, DAFTAR_KERUSAKAN_DEFAULT } from '@/lib/knowledge-base';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AturanPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Basis Pengetahuan & Aturan Inferensi
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Daftar aturan penalaran (IF–THEN) yang digunakan oleh mesin Forward Chaining untuk mendeteksi kerusakan laptop.
        </p>
      </div>

      <div className="space-y-4">
        {DAFTAR_ATURAN_DEFAULT.map((aturan) => {
          const kerusakan = DAFTAR_KERUSAKAN_DEFAULT.find(
            (k) => k.kode === aturan.kesimpulanKerusakanKode
          );

          return (
            <div
              key={aturan.kode}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                    {aturan.kode}
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {aturan.nama}
                  </h3>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {aturan.kesimpulanKerusakanKode}
                </span>
              </div>

              {/* Logika Aturan */}
              <div className="rounded-lg bg-zinc-50 p-3.5 font-mono text-xs dark:bg-zinc-950/60 border border-zinc-200/60 dark:border-zinc-800 space-y-2">
                <div className="text-zinc-600 dark:text-zinc-400">
                  <strong className="text-zinc-900 dark:text-zinc-200">Kondisi IF (Semua Wajib Terpenuhi):</strong>
                </div>
                <ul className="list-disc list-inside space-y-1 pl-1 text-zinc-700 dark:text-zinc-300">
                  {aturan.kondisiGejalaKode.map((kodeG) => {
                    const g = DAFTAR_GEJALA_DEFAULT.find((item) => item.kode === kodeG);
                    return (
                      <li key={kodeG}>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">[{kodeG}]</span>{' '}
                        {g ? g.nama : kodeG}
                      </li>
                    );
                  })}
                </ul>
                <div className="pt-1 border-t border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
                  <strong className="text-zinc-900 dark:text-zinc-200">Kesimpulan THEN:</strong>{' '}
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    [{kerusakan?.kode}] {kerusakan?.nama}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 flex justify-between items-center">
        <Link
          href="/diagnosis"
          className="btn-tactile h-10 px-5 text-sm bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          <span>Uji Coba dengan Diagnosis</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
