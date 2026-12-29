import { NextRequest, NextResponse } from 'next/server';
import { jalankanForwardChaining } from '@/lib/forward-chaining';
import { DAFTAR_GEJALA_DEFAULT, DAFTAR_KERUSAKAN_DEFAULT, DAFTAR_ATURAN_DEFAULT } from '@/lib/knowledge-base';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { kodeGejala } = body;

    if (!Array.isArray(kodeGejala) || kodeGejala.length === 0) {
      return NextResponse.json(
        { error: 'Pilih minimal satu gejala untuk memproses diagnosis.' },
        { status: 400 }
      );
    }

    // Jalankan inferensi Forward Chaining di server
    const hasilDiagnosis = jalankanForwardChaining({
      kodeGejalaTerpilih: kodeGejala,
      kumpulanGejala: DAFTAR_GEJALA_DEFAULT,
      kumpulanKerusakan: DAFTAR_KERUSAKAN_DEFAULT,
      kumpulanAturan: DAFTAR_ATURAN_DEFAULT,
    });

    return NextResponse.json(hasilDiagnosis, { status: 200 });
  } catch (error) {
    console.error('API Diagnosis Error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem saat memproses diagnosis.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    totalGejala: DAFTAR_GEJALA_DEFAULT.length,
    totalAturan: DAFTAR_ATURAN_DEFAULT.length,
    totalKerusakan: DAFTAR_KERUSAKAN_DEFAULT.length,
  });
}

