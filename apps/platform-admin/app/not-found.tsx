import React from 'react';
import Link from 'next/link';

export default function PlatformAdminNotFound() {
  return (
    <div className="bg-white rounded-2xl border border-[#e2e7ee] p-8 text-center space-y-4 max-w-lg mx-auto my-12">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-[#d3e3fd] text-[#041e49]">
        404
      </span>
      <h1 className="text-xl font-medium text-[#1f1f1f]">Page Not Found</h1>
      <p className="text-sm text-[#444746]">
        The requested platform administration page could not be found.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-5 py-2 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}

