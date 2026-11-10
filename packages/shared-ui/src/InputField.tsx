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
        <label htmlFor={inputId} className="text-xs font-medium text-[#202124] font-sans">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={`h-11 px-3.5 bg-white border border-[#dadce0] rounded-lg text-sm text-[#202124] placeholder-[#5f6368] focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 focus:outline-none transition-all disabled:opacity-50 disabled:bg-[#f1f3f4] font-sans ${
            error ? 'border-[#d93025] focus:border-[#d93025] focus:ring-[#d93025]/20' : ''
          } ${className}`}
          {...props}
        />
        {helperText && !error && (
          <span className="text-xs text-[#5f6368]">{helperText}</span>
        )}
        {error && <span className="text-xs text-[#d93025] font-medium">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
