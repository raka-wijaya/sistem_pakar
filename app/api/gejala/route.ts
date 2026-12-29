import { NextResponse } from 'next/server';
import { DAFTAR_GEJALA_DEFAULT } from '@/lib/knowledge-base';

export async function GET() {
  const gejalaAktif = DAFTAR_GEJALA_DEFAULT.filter((g) => g.aktif);
  return NextResponse.json(gejalaAktif);
}

