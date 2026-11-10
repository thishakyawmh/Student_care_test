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
        positive: 'text-[#137333]',
        negative: 'text-[#c5221f]',
        warning: 'text-[#b06000]',
        neutral: 'text-[#5f6368]',
      };
      return (
        <span className={`text-xs font-medium ${trendColors[trend] || 'text-[#5f6368]'}`}>
          {displaySubtext || trend}
        </span>
      );
    }

    return (
      <span
        className={`text-xs font-medium flex items-center gap-1 ${
          trend.isPositive ? 'text-[#137333]' : 'text-[#c5221f]'
        }`}
      >
        <span>{trend.isPositive ? '↑' : '↓'}</span>
        <span>{trend.value}</span>
      </span>
    );
  };

  return (
    <div
      className={`bg-white border border-[#dadce0] rounded-2xl p-5 md:p-6 shadow-none hover:shadow-md transition-all duration-200 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between text-[#5f6368] mb-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[#5f6368] font-sans">
          {displayLabel}
        </span>
        {icon && (
          <span className="p-2 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
            {icon}
          </span>
        )}
      </div>

      <div className="text-3xl font-normal text-[#202124] my-1 tracking-tight font-sans">
        {value}
      </div>

      <div className="flex items-center justify-between text-xs text-[#5f6368] mt-3 pt-3 border-t border-[#f1f3f4]">
        {displaySubtext && <span className="truncate">{displaySubtext}</span>}
        {renderTrend()}
      </div>
    </div>
  );
};
