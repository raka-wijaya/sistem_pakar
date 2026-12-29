'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HasilDiagnosisResponse } from '@/lib/types';
import {
  AlertTriangle,
  RotateCcw,
  Wrench,
  FileText,
  HelpCircle,
} from 'lucide-react';

interface Props {
  diagnosisId: string;
}

export default function HasilDiagnosisClient({ diagnosisId }: Props) {
  const [data, setData] = useState<HasilDiagnosisResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && diagnosisId) {
      const stored = sessionStorage.getItem(`diagnosis_${diagnosisId}`);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setTimeout(() => {
            setData(parsed);
            setLoading(false);
          }, 0);
          return;
        } catch (e) {
          console.error(e);
        }
      }
      setTimeout(() => setLoading(false), 0);
    }
  }, [diagnosisId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-sm text-zinc-500">Memuat hasil diagnosis...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
        <div className="h-12 w-12 mx-auto rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          Sesi Diagnosis Tidak Ditemukan
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Data hasil pemeriksaan mungkin telah kedaluwarsa atau Anda membuka tautan ini langsung.
        </p>
        <Link
          href="/diagnosis"
          className="btn-tactile inline-flex h-10 px-5 text-sm bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Lakukan Diagnosis Baru</span>
        </Link>
      </div>
    );
  }

  const adaHasil = data.hasil.length > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Header Info Diagnosis */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
              ID: {data.idDiagnosis}
            </span>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {new Date(data.timestamp).toLocaleString('id-ID')}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Laporan Hasil Diagnosis
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/diagnosis"
            className="btn-tactile h-9 px-4 text-xs border border-zinc-300 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Diagnosis Ulang</span>
          </Link>
        </div>
      </div>

      {/* Ringkasan Gejala yang Dipilih */}
      <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <FileText className="h-4 w-4 text-zinc-500" />
          <span>Fakta Awal: {data.gejalaDipilih.length} Gejala Ditandai</span>
        </h2>
        <div className="flex flex-wrap gap-2 pt-1">
          {data.gejalaDipilih.map((g) => (
            <span
              key={g.kode}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
            >
              <span className="font-mono font-semibold">{g.kode}</span>
              <span>— {g.nama}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Hasil Inferensi Forward Chaining */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Kesimpulan Penalaran Mesin Inferensi
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {data.catatanPemeriksaan}
          </p>
        </div>

        {!adaHasil ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-center space-y-3 dark:border-zinc-800 dark:bg-zinc-900/30">
            <AlertTriangle className="h-8 w-8 mx-auto text-amber-500" />
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Belum Ada Aturan yang Cocok Penuh
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              Kombinasi gejala yang Anda pilih belum memenuhi seluruh syarat kondisi aturan IF-THEN dalam basis pengetahuan saat ini. Cobalah memilih gejala tambahan yang lebih spesifik.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.hasil.map((item) => (
              <div
                key={item.kerusakan.kode}
                className="rounded-xl border border-zinc-200 bg-white p-6 space-y-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs"
              >
                {/* Header Kerusakan */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                        {item.kerusakan.kode}
                      </span>
                      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        Prioritas Tingkat: {item.kerusakan.tingkatKeparahan?.toUpperCase() || 'SEDANG'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                      {item.kerusakan.nama}
                    </h3>
                  </div>
                  <div className="shrink-0">
                    <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded">
                      Dipicu oleh {item.aturanTerpenuhi.length} Aturan
                    </span>
                  </div>
                </div>

                {/* Deskripsi Analisis */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono">
                    Penjelasan Analisis Pakar
                  </h4>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {item.kerusakan.deskripsi}
                  </p>
                </div>

                {/* Jalur Penalaran Aturan (Explainability) */}
                <div className="space-y-2 rounded-lg border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/40">
                  <h4 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    Penjelasan Alur Logika Aturan (Explainability):
                  </h4>
                  <div className="space-y-2 text-xs">
                    {item.aturanTerpenuhi.map((aturan) => (
                      <div key={aturan.kode} className="font-mono text-zinc-600 dark:text-zinc-400">
                        <strong className="text-zinc-900 dark:text-zinc-200">[{aturan.kode}]</strong> IF ({aturan.kondisiGejalaKode.join(' AND ')}) THEN <span className="text-blue-600 dark:text-blue-400">{aturan.kesimpulanKerusakanKode}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solusi & Langkah Penanganan */}
                <div className="space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono flex items-center gap-1.5">
                    <Wrench className="h-3.5 w-3.5 text-zinc-600 dark:text-zinc-400" />
                    <span>Langkah Penanganan & Solusi Awal</span>
                  </h4>
                  <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/40 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line font-normal">
                    {item.kerusakan.solusi}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Disclaimer */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 flex items-center justify-between">
        <span>Hasil diagnosis merupakan alat bantu identifikasi awal berdasarkan data gejala yang dimasukkan.</span>
        <Link href="/diagnosis" className="font-medium text-zinc-900 dark:text-zinc-100 hover:underline">
          Ulangi Tes
        </Link>
      </div>
    </div>
  );
}

