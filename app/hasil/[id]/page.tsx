import { Suspense } from 'react';
import HasilDiagnosisClient from './HasilDiagnosisClient';

async function HasilContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <HasilDiagnosisClient diagnosisId={id} />;
}

export default function HasilDiagnosisPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <p className="text-sm text-zinc-500">Menyiapkan laporan hasil diagnosis...</p>
        </div>
      }
    >
      <HasilContent params={params} />
    </Suspense>
  );
}
