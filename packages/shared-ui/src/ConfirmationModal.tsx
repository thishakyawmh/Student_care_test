import React from 'react';
import { Button } from './Button';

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
  if (!isOpen) return null;

  const content = description || body || '';
  const handleClose = onClose || onCancel || (() => {});
  const resolvedVariant = variant || (isDanger ? 'danger' : 'primary');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div
        className="w-full max-w-[460px] bg-white border border-[#cac4d0] rounded-2xl shadow-xl p-6 flex flex-col gap-4 animate-in zoom-in-95"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/60">
          <h3 className="text-base font-bold text-[#1d1b20]">{title}</h3>
          <button
            onClick={handleClose}
            className="text-[#79747e] hover:text-[#1d1b20] p-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-[#49454f] leading-relaxed">{content}</p>

        <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t border-[#cac4d0]/60">
          <Button variant="secondary" size="sm" onClick={handleClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={resolvedVariant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
