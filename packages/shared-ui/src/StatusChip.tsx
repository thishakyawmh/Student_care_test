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

  // Design Rule from Figma: "Use label + color; never color alone."
  const configMap: Record<StatusType, { bg: string; text: string; dot: string; defaultLabel: string }> = {
    active: { bg: 'bg-[#e8f5e9]', text: 'text-[#146c43]', dot: 'bg-[#146c43]', defaultLabel: 'Active' },
    present: { bg: 'bg-[#e8f5e9]', text: 'text-[#146c43]', dot: 'bg-[#146c43]', defaultLabel: 'Present' },
    pending: { bg: 'bg-[#fff4d6]', text: 'text-[#8a5300]', dot: 'bg-[#8a5300]', defaultLabel: 'Pending' },
    late: { bg: 'bg-[#fff4d6]', text: 'text-[#8a5300]', dot: 'bg-[#8a5300]', defaultLabel: 'Late' },
    suspended: { bg: 'bg-[#f9dedc]', text: 'text-[#b3261e]', dot: 'bg-[#b3261e]', defaultLabel: 'Suspended' },
    failed: { bg: 'bg-[#f9dedc]', text: 'text-[#b3261e]', dot: 'bg-[#b3261e]', defaultLabel: 'Failed' },
    absent: { bg: 'bg-[#f9dedc]', text: 'text-[#b3261e]', dot: 'bg-[#b3261e]', defaultLabel: 'Absent' },
    draft: { bg: 'bg-[#f3edf7]', text: 'text-[#49454f]', dot: 'bg-[#49454f]', defaultLabel: 'Draft' },
    submitted: { bg: 'bg-[#eaddff]', text: 'text-[#6750a4]', dot: 'bg-[#6750a4]', defaultLabel: 'Submitted' },
    excused: { bg: 'bg-[#eaddff]', text: 'text-[#6750a4]', dot: 'bg-[#6750a4]', defaultLabel: 'Excused' },
  };

  const current = configMap[norm] || {
    bg: 'bg-[#f3edf7]',
    text: 'text-[#1d1b20]',
    dot: 'bg-[#49454f]',
    defaultLabel: status,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold select-none ${current.bg} ${current.text} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${current.dot}`} />
      <span>{label || current.defaultLabel}</span>
    </span>
  );
};

