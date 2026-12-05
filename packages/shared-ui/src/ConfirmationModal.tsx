import React, { useEffect } from 'react';
import { Button, ButtonVariant } from './Button';

export interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  body?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  isDanger?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
  onClose?: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  body,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant,
  isDanger = false,
  onConfirm,
  onCancel,
  onClose,
}) => {
  const handleClose = onClose || onCancel || (() => {});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const content = description || body || '';
  const resolvedVariant: ButtonVariant =
    variant === 'danger' || isDanger
      ? 'danger'
      : 'primary';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="w-full max-w-[460px] bg-white border border-[#dadce0] rounded-3xl shadow-google-modal p-6 flex flex-col gap-4 font-sans"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-modal-title"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#f1f3f4]">
          <h3 id="confirmation-modal-title" className="text-lg font-medium text-[#202124]">
            {title}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] p-1.5 rounded-full transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {content && <p className="text-sm text-[#5f6368] leading-relaxed">{content}</p>}

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#f1f3f4]">
          <Button variant="outline" size="sm" onClick={handleClose}>
            {cancelLabel}
          </Button>
          <Button variant={resolvedVariant} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
