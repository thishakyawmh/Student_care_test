import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'pill' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 select-none';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded-lg h-8 gap-1.5',
    md: 'text-sm px-4 py-2 rounded-lg h-10 gap-2',
    lg: 'text-base px-5 py-2.5 rounded-lg h-12 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-[#6750a4] text-white hover:bg-[#533f85] focus:ring-[#6750a4] disabled:bg-[#cac4d0] disabled:text-[#49454f]',
    secondary: 'bg-white border border-[#cac4d0] text-[#1d1b20] hover:bg-[#f3edf7] focus:ring-[#6750a4] disabled:text-[#cac4d0]',
    danger: 'bg-[#b3261e] text-white hover:bg-[#8c1d18] focus:ring-[#b3261e] disabled:bg-[#f9dedc]',
    pill: 'bg-[#f3edf7] text-[#1d1b20] hover:bg-[#eaddff] hover:text-[#6750a4] rounded-full px-3 py-1 text-xs h-7 font-medium',
    outline: 'bg-transparent border border-[#cac4d0] text-[#1d1b20] hover:bg-[#f7f2fa]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

