import React from 'react';

export interface StatCardProps {
  label?: string;
  title?: string;
  value: string | number;
  subtext?: string;
  subtitle?: string;
  trend?: string | { value: string; isPositive?: boolean };
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  title,
  value,
  subtext,
  subtitle,
  trend,
  icon,
  className = '',
}) => {
  const displayLabel = title || label || '';
  const displaySubtext = subtitle || subtext || '';

  const renderTrend = () => {
    if (!trend) return null;
    if (typeof trend === 'string') {
      const trendColors: Record<string, string> = {
        positive: 'text-[#146c43]',
        negative: 'text-[#b3261e]',
        warning: 'text-[#8a5300]',
        neutral: 'text-[#49454f]',
      };
      return (
        <span className={`text-xs font-semibold ${trendColors[trend] || 'text-[#49454f]'}`}>
          {displaySubtext || trend}
        </span>
      );
    }

    return (
      <span
        className={`text-xs font-semibold flex items-center gap-1 ${
          trend.isPositive ? 'text-[#146c43]' : 'text-[#b3261e]'
        }`}
      >
        <span>{trend.isPositive ? '↑' : '↓'}</span>
        <span>{trend.value}</span>
      </span>
    );
  };

  return (
    <div
      className={`bg-white border border-[#cac4d0] rounded-xl p-5 shadow-xs transition hover:shadow-sm flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between text-[#49454f] mb-1">
        <span className="text-xs font-semibold uppercase tracking-wider">{displayLabel}</span>
        {icon && <span className="p-1.5 rounded-lg bg-[#f7f2fa] text-[#6750a4]">{icon}</span>}
      </div>

      <div className="text-2xl font-bold text-[#1d1b20] my-1 tracking-tight">{value}</div>

      <div className="flex items-center justify-between text-xs text-[#79747e] mt-2 pt-2 border-t border-[#cac4d0]/40">
        {displaySubtext && <span className="truncate">{displaySubtext}</span>}
        {renderTrend()}
      </div>
    </div>
  );
};
