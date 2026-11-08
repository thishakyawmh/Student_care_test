import React from 'react';

export type AlertSeverity = 'error' | 'warning' | 'info' | 'critical' | 'WARNING' | 'ERROR' | 'INFO';

export interface AlertBannerProps {
  title: string;
  description: string;
  severity?: AlertSeverity;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  title,
  description,
  severity = 'warning',
  actionLabel,
  actionHref,
  onAction,
  className = '',
}) => {
  const normalizedSeverity =
    severity === 'critical' || severity === 'ERROR'
      ? 'error'
      : severity === 'WARNING'
      ? 'warning'
      : severity === 'INFO'
      ? 'info'
      : severity;

  const styles = {
    error: {
      bg: 'bg-[#f9dedc]/60',
      border: 'border-[#f2b8b5]',
      title: 'text-[#b3261e]',
      desc: 'text-[#49454f]',
      action: 'text-[#b3261e] hover:text-[#8c1d18] bg-white/80',
    },
    warning: {
      bg: 'bg-[#fff4d6]',
      border: 'border-[#ffe082]',
      title: 'text-[#8a5300]',
      desc: 'text-[#49454f]',
      action: 'text-[#8a5300] hover:text-[#5c3800] bg-white/80',
    },
    info: {
      bg: 'bg-[#f3edf7]',
      border: 'border-[#eaddff]',
      title: 'text-[#6750a4]',
      desc: 'text-[#49454f]',
      action: 'text-[#6750a4] hover:text-[#533f85] bg-white/80',
    },
  };

  const current = styles[normalizedSeverity] || styles.warning;

  return (
    <div
      className={`rounded-xl p-4 border flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs ${current.bg} ${current.border} ${className}`}
    >
      <div className="space-y-0.5">
        <h4 className={`text-sm font-bold ${current.title}`}>{title}</h4>
        <p className={`text-xs ${current.desc}`}>{description}</p>
      </div>

      {actionLabel && (
        <div className="flex-shrink-0">
          {actionHref ? (
            <a
              href={actionHref}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-current shadow-xs transition-colors ${current.action}`}
            >
              <span>{actionLabel}</span>
              <span>→</span>
            </a>
          ) : (
            <button
              onClick={onAction}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-current shadow-xs transition-colors ${current.action}`}
            >
              <span>{actionLabel}</span>
              <span>→</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
