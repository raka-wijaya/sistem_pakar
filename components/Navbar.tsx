import { Suspense } from 'react';
import Link from 'next/link';
import { Laptop } from 'lucide-react';
import { NavLinks, NavLinksFallback } from './NavLinks';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand identity: strictly 1 logo */}
        <Link href="/" className="flex items-center gap-2.5 text-zinc-900 transition-opacity hover:opacity-90 dark:text-zinc-100">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
            <Laptop className="h-4 w-4 text-zinc-800 dark:text-zinc-200" strokeWidth={1.8} />
          </div>
          <div>
            <span className="font-semibold text-sm tracking-tight">Sistem Pakar Laptop</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-mono text-zinc-600 dark:text-zinc-400">Forward Chaining</span>
          </div>
        </Link>

        {/* Navigation items wrapped inside Suspense for Next.js 15+ prerendering compatibility */}
        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}
