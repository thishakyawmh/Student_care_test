import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-surface-200 bg-white py-6 text-center text-sm text-slate-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          Student Care Test &bull; Isolated Experimental Development Environment
        </p>
        <p className="text-xs text-slate-400">
          Not connected to production or evaluation repository.
        </p>
      </div>
    </footer>
  );
};

