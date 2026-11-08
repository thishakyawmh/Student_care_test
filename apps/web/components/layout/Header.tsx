import React from 'react';
import Link from 'next/link';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-surface-200 bg-white/95 backdrop-blur px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            SC
          </div>
          <div>
            <Link href="/" className="text-lg font-semibold text-slate-900 hover:text-brand-600 transition">
              Student Care Test
            </Link>
            <span className="ml-2 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
              Experimental MVP
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition">
            Home
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition">
            Dashboard
          </Link>
          <span className="text-xs text-slate-400 border border-slate-200 rounded px-2 py-1">
            API: http://localhost:4000
          </span>
        </nav>
      </div>
    </header>
  );
};

