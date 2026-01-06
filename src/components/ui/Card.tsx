import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'dossier' | 'classified';
  hoverable?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverable = false,
  onClick,
  className = '',
}) => {
  const baseStyles = 'rounded-lg p-6 transition-all duration-300 ease-in-out';
  
  const variantStyles = {
    default: 'bg-[var(--bg-panel)] border border-gray-800',
    dossier: 'bg-[var(--bg-panel-alt)] border border-[var(--accent-primary)] border-opacity-30',
    classified: 'bg-[var(--bg-panel)] border-2 border-[var(--accent-secondary)] border-opacity-40',
  };
  
  const hoverStyles = hoverable ? 'card-hover cursor-pointer' : '';
  const clickableStyles = onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-primary' : '';
  
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${clickableStyles} ${className}`.trim();
  
  const Component = onClick ? 'button' : 'div';
  
  return (
    <Component
      onClick={onClick}
      className={combinedClassName}
      {...(onClick && { type: 'button', role: 'button' })}
    >
      {children}
    </Component>
  );
};
