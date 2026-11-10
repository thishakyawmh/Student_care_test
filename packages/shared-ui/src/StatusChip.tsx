import React from 'react';

export type StatusType =
  | 'active'
  | 'pending'
  | 'suspended'
  | 'failed'
  | 'draft'
  | 'submitted'
  | 'present'
  | 'absent'
  | 'late'
  | 'excused';

export interface StatusChipProps {
  status: StatusType | string;
  label?: string;
  className?: string;
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, label, className = '' }) => {
  const norm = status.toLowerCase() as StatusType;

  // Google 4-color semantic token mapping
  const configMap: Record<StatusType, { bg: string; text: string; dot: string; defaultLabel: string }> = {
    active: { bg: 'bg-[#e6f4ea]', text: 'text-[#137333]', dot: 'bg-[#137333]', defaultLabel: 'Active' },
    present: { bg: 'bg-[#e6f4ea]', text: 'text-[#137333]', dot: 'bg-[#137333]', defaultLabel: 'Present' },
    pending: { bg: 'bg-[#fef7e0]', text: 'text-[#b06000]', dot: 'bg-[#f9ab00]', defaultLabel: 'Pending' },
    late: { bg: 'bg-[#fef7e0]', text: 'text-[#b06000]', dot: 'bg-[#f9ab00]', defaultLabel: 'Late' },
    suspended: { bg: 'bg-[#fce8e6]', text: 'text-[#c5221f]', dot: 'bg-[#d93025]', defaultLabel: 'Suspended' },
    failed: { bg: 'bg-[#fce8e6]', text: 'text-[#c5221f]', dot: 'bg-[#d93025]', defaultLabel: 'Failed' },
    absent: { bg: 'bg-[#fce8e6]', text: 'text-[#c5221f]', dot: 'bg-[#d93025]', defaultLabel: 'Absent' },
    draft: { bg: 'bg-[#f1f3f4]', text: 'text-[#5f6368]', dot: 'bg-[#5f6368]', defaultLabel: 'Draft' },
    submitted: { bg: 'bg-[#e8f0fe]', text: 'text-[#1a73e8]', dot: 'bg-[#1a73e8]', defaultLabel: 'Submitted' },
    excused: { bg: 'bg-[#e8f0fe]', text: 'text-[#1a73e8]', dot: 'bg-[#1a73e8]', defaultLabel: 'Excused' },
  };

  const current = configMap[norm] || {
    bg: 'bg-[#f1f3f4]',
    text: 'text-[#202124]',
    dot: 'bg-[#5f6368]',
    defaultLabel: status,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium select-none font-sans ${current.bg} ${current.text} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${current.dot}`} />
      <span>{label || current.defaultLabel}</span>
    </span>
  );
};
