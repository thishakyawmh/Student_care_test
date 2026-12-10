import React from 'react';

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label htmlFor={inputId} className="text-xs font-medium text-[#1f1f1f] font-sans">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={`h-11 px-3.5 bg-white border border-[#c4c7c5] rounded-xl text-sm text-[#1f1f1f] placeholder-[#747775] focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/15 focus:outline-none transition-all disabled:opacity-50 disabled:bg-[#f0f4f9] font-sans ${
            error ? 'border-[#b3261e] focus:border-[#b3261e] focus:ring-[#b3261e]/15' : ''
          } ${className}`}
          {...props}
        />
        {helperText && !error && (
          <span className="text-xs text-[#444746]">{helperText}</span>
        )}
        {error && <span className="text-xs text-[#b3261e] font-medium">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
