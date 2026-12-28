import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ai' | 'coral' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'teal';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';

  const variantStyles = {
    primary:
      'btn-gradient-primary focus-visible:ring-[#19C7A0]',
    ai:
      'btn-gradient-ai focus-visible:ring-[#A78BFA]',
    coral:
      'btn-gradient-coral focus-visible:ring-[#FB7185]',
    secondary:
      'bg-[#F0F0EB] dark:bg-[#202B3C] hover:bg-[#E5E4DE] dark:hover:bg-[#283548] text-[#172033] dark:text-[#F7F6F2] focus-visible:ring-[#19C7A0]',
    outline:
      'bg-transparent hover:bg-[#F0F0EB] dark:hover:bg-[#202B3C] text-[#172033] dark:text-[#F7F6F2] border border-[#E5E4DE] dark:border-[#283548] focus-visible:ring-[#19C7A0]',
    danger:
      'bg-[#FB7185] hover:bg-[#F43F5E] text-white shadow-sm focus-visible:ring-[#FB7185]',
    ghost:
      'bg-transparent hover:bg-[#F0F0EB] dark:hover:bg-[#202B3C] text-[#697386] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white focus-visible:ring-[#19C7A0]',
    teal:
      'btn-gradient-primary focus-visible:ring-[#19C7A0]'
  };

  const sizeStyles = {
    sm: 'text-xs px-3 py-2 gap-1.5 min-h-[36px]',
    md: 'text-xs sm:text-sm px-4 py-2.5 gap-2 min-h-[44px]',
    lg: 'text-sm sm:text-base px-6 py-3.5 gap-2.5 min-h-[48px]'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
