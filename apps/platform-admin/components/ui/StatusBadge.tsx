import React from 'react';

interface StatusBadgeProps {
  status: 'online' | 'offline' | 'pending' | 'warning';
  label: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const styles = {
    online: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    offline: 'bg-rose-50 text-rose-700 border-rose-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  };

  const dots = {
    online: 'bg-emerald-500',
    offline: 'bg-rose-500',
    pending: 'bg-amber-500',
    warning: 'bg-yellow-500',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {label}
    </span>
  );
};

