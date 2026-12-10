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
        positive: 'bg-[#e6f4ea] text-[#137333]',
        negative: 'bg-[#fce8e6] text-[#c5221f]',
        warning: 'bg-[#fef7e0] text-[#b06000]',
        neutral: 'bg-[#f0f4f9] text-[#444746]',
      };
      return (
        <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${trendColors[trend] || 'bg-[#f0f4f9] text-[#444746]'}`}>
          {displaySubtext || trend}
        </span>
      );
    }

    return (
      <span
        className={`text-[11px] font-medium inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${
          trend.isPositive ? 'bg-[#e6f4ea] text-[#137333]' : 'bg-[#fce8e6] text-[#c5221f]'
        }`}
      >
        <span>{trend.isPositive ? '↑' : '↓'}</span>
        <span>{trend.value}</span>
      </span>
    );
  };

  return (
    <div
      className={`bg-white border border-[#e2e7ee] rounded-3xl p-5 md:p-6 shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] hover:shadow-[0_4px_12px_0_rgba(60,64,67,0.1)] hover:border-[#d3e3fd] transition-all duration-200 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between text-[#444746] mb-3">
        <span className="text-xs font-medium tracking-wide text-[#444746] font-sans">
          {displayLabel}
        </span>
        {icon && (
          <span className="w-10 h-10 rounded-2xl bg-[#d3e3fd] text-[#0b57d0] flex items-center justify-center flex-shrink-0">
            {icon}
          </span>
        )}
      </div>

      <div className="text-[32px] leading-tight font-medium text-[#1f1f1f] my-1 tracking-tight tabular-nums font-sans">
        {value}
      </div>

      <div className="flex items-center justify-between gap-2 text-xs text-[#444746] mt-3 pt-3 border-t border-[#eff3f8]">
        {displaySubtext && <span className="truncate">{displaySubtext}</span>}
        {renderTrend()}
      </div>
    </div>
  );
};
