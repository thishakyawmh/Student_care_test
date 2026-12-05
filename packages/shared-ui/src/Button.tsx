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
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 select-none font-sans';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 rounded-full h-8 gap-1.5',
    md: 'text-sm px-5 py-2.5 rounded-full h-10 gap-2',
    lg: 'text-base px-6 py-3 rounded-full h-12 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-[#1a73e8] text-white hover:bg-[#1557b0] hover:shadow-sm active:bg-[#174ea6] focus:ring-[#1a73e8] disabled:bg-[#dadce0] disabled:text-[#5f6368]',
    secondary: 'bg-white border border-[#dadce0] text-[#1a73e8] hover:bg-[#f8f9fa] hover:border-[#1a73e8] active:bg-[#f1f3f4] focus:ring-[#1a73e8] disabled:text-[#dadce0]',
    danger: 'bg-[#d93025] text-white hover:bg-[#b31412] active:bg-[#a50e0e] focus:ring-[#d93025] disabled:bg-[#fce8e6] disabled:text-[#c5221f]',
    pill: 'bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] active:bg-[#aecbfa] rounded-full px-3.5 py-1 text-xs h-7 font-medium',
    outline: 'bg-transparent border border-[#dadce0] text-[#202124] hover:bg-[#f8f9fa] hover:border-[#202124]',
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
