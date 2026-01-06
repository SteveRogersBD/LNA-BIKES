import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'info';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider';
  
  const variantStyles = {
    default: 'bg-gray-800 text-gray-300 border border-gray-700',
    primary: 'bg-[var(--accent-primary)] bg-opacity-20 text-[var(--accent-primary)] border border-[var(--accent-primary)] border-opacity-50',
    secondary: 'bg-[var(--accent-secondary)] bg-opacity-20 text-[var(--accent-secondary)] border border-[var(--accent-secondary)] border-opacity-50',
    success: 'bg-green-900 bg-opacity-30 text-green-400 border border-green-700',
    warning: 'bg-yellow-900 bg-opacity-30 text-yellow-400 border border-yellow-700',
    info: 'bg-blue-900 bg-opacity-30 text-blue-400 border border-blue-700',
  };
  
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();
  
  return (
    <span className={combinedClassName}>
      {children}
    </span>
  );
};
