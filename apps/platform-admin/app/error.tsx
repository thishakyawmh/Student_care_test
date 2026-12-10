'use client';

import React from 'react';
import Link from 'next/link';

export default function PlatformAdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#e2e7ee] p-8 text-center space-y-4 max-w-lg mx-auto my-12">
      <div className="w-12 h-12 rounded-full bg-[#fce8e6] text-[#c5221f] flex items-center justify-center mx-auto font-bold text-lg">
        !
      </div>
      <h2 className="text-xl font-medium text-[#1f1f1f]">Something went wrong</h2>
      <p className="text-sm text-[#444746]">
        {error?.message || 'An unexpected error occurred while rendering this page.'}
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-2 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-sm font-medium rounded-full hover:bg-[#e2e7ee] transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

