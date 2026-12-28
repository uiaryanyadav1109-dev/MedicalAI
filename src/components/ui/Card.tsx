import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'subtle' | 'elevated' | 'gradient';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverEffect = false,
  className = '',
  ...props
}) => {
  const variantStyles = {
    default:
      'bg-white dark:bg-[#171F30] border border-[#E5E4DE] dark:border-[#283548] shadow-xs',
    glass:
      'clinical-glass shadow-sm',
    subtle:
      'bg-[#F0F0EB] dark:bg-[#202B3C] border border-[#E5E4DE] dark:border-[#283548]',
    elevated:
      'bg-white dark:bg-[#171F30] border border-[#E5E4DE] dark:border-[#283548] shadow-lg',
    gradient:
      'gradient-border-card shadow-sm'
  };

  const hoverStyle = hoverEffect
    ? 'hover:shadow-md hover:border-[#19C7A0]/40 dark:hover:border-[#19C7A0]/40 transition-all duration-200'
    : '';

  return (
    <div
      className={`rounded-2xl sm:rounded-3xl p-5 sm:p-6 ${variantStyles[variant]} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => (
  <div className={`border-b border-[#E5E4DE] dark:border-[#283548] pb-3 mb-4 ${className}`} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className = '',
  ...props
}) => (
  <h3 className={`text-base sm:text-lg font-bold text-[#172033] dark:text-[#F7F6F2] tracking-tight ${className}`} {...props}>
    {children}
  </h3>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => (
  <div className={`space-y-3 ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
