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
      bg: 'bg-[#fce8e6]',
      border: 'border-[#fad2cf]',
      title: 'text-[#c5221f]',
      desc: 'text-[#5f6368]',
      action: 'text-[#c5221f] hover:bg-[#fad2cf] border-[#fad2cf]',
    },
    warning: {
      bg: 'bg-[#fef7e0]',
      border: 'border-[#feefc3]',
      title: 'text-[#b06000]',
      desc: 'text-[#5f6368]',
      action: 'text-[#b06000] hover:bg-[#feefc3] border-[#feefc3]',
    },
    info: {
      bg: 'bg-[#e8f0fe]',
      border: 'border-[#d2e3fc]',
      title: 'text-[#1a73e8]',
      desc: 'text-[#5f6368]',
      action: 'text-[#1a73e8] hover:bg-[#d2e3fc] border-[#d2e3fc]',
    },
  };

  const current = styles[normalizedSeverity] || styles.info;

  return (
    <div
      className={`rounded-2xl border p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 font-sans ${current.bg} ${current.border} ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex-shrink-0">
          {normalizedSeverity === 'error' && (
            <svg className="w-5 h-5 text-[#c5221f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          )}
          {normalizedSeverity === 'warning' && (
            <svg className="w-5 h-5 text-[#b06000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          )}
          {normalizedSeverity === 'info' && (
            <svg className="w-5 h-5 text-[#1a73e8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </span>
        <div>
          <h4 className={`text-sm font-medium ${current.title}`}>{title}</h4>
          <p className={`text-xs mt-0.5 ${current.desc}`}>{description}</p>
        </div>
      </div>

      {(actionLabel && (actionHref || onAction)) && (
        <div className="flex-shrink-0 self-start md:self-auto">
          {actionHref ? (
            <a
              href={actionHref}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white border transition-all ${current.action}`}
            >
              <span>{actionLabel}</span>
              <span>→</span>
            </a>
          ) : (
            <button
              onClick={onAction}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white border transition-all ${current.action}`}
            >
              <span>{actionLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
