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
    primary: 'bg-[#0b57d0] text-white hover:bg-[#0842a0] hover:shadow-[0_1px_3px_0_rgba(11,87,208,0.3)] active:bg-[#062e6f] focus:ring-[#0b57d0] disabled:bg-[#e3e3e3] disabled:text-[#747775]',
    secondary: 'bg-white border border-[#c4c7c5] text-[#0b57d0] hover:bg-[#edf2fa] hover:border-[#0b57d0] active:bg-[#d3e3fd] focus:ring-[#0b57d0] disabled:text-[#c4c7c5]',
    danger: 'bg-[#b3261e] text-white hover:bg-[#8c1d18] active:bg-[#601410] focus:ring-[#b3261e] disabled:bg-[#fce8e6] disabled:text-[#c5221f]',
    pill: 'bg-[#d3e3fd] text-[#041e49] hover:bg-[#c2d7fa] active:bg-[#a8c7fa] rounded-full px-3.5 py-1 text-xs h-7 font-medium',
    outline: 'bg-transparent border border-[#c4c7c5] text-[#1f1f1f] hover:bg-[#f0f4f9] hover:border-[#747775]',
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
