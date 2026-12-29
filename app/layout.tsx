import Navbar from '@/components/Navbar';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sistem Pakar Diagnosis Kerusakan Laptop | Forward Chaining',
  description: 'Aplikasi sistem pakar diagnosis awal kerusakan perangkat keras laptop berbasis metode penalaran maju (Forward Chaining).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 antialiased dark:bg-[#09090b] dark:text-zinc-100">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <footer className="border-t border-zinc-200 py-6 dark:border-zinc-800 text-center text-xs text-zinc-600 dark:text-zinc-400">
          <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>Sistem Pakar Diagnosis Kerusakan Laptop • Metode Forward Chaining</p>
            <div className="flex items-center gap-4">
              <span>Tugas Kuliah Kecerdasan Buatan (AI)</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
