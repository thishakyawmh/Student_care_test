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
        <label htmlFor={inputId} className="text-sm font-semibold text-[#1d1b20]">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={`h-11 px-3.5 bg-[#f7f2fa] border border-[#cac4d0] rounded-lg text-sm text-[#1d1b20] placeholder-[#79747e] focus:bg-white focus:outline-none focus:border-[#6750a4] focus:ring-1 focus:ring-[#6750a4] transition-all disabled:opacity-50 ${
            error ? 'border-[#b3261e] focus:ring-[#b3261e]' : ''
          } ${className}`}
          {...props}
        />
        {helperText && !error && (
          <span className="text-xs text-[#49454f]">{helperText}</span>
        )}
        {error && <span className="text-xs text-[#b3261e] font-medium">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

