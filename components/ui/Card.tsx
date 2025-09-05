'use client';

import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface CardProps {
  variant?: 'default' | 'outlined';
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function Card({ 
  variant = 'default', 
  className = '',
  children,
  onClick
}: CardProps) {
  const baseClasses = 'rounded-lg shadow-card transition-all duration-200';
  
  const variantClasses = {
    default: 'glass-card',
    outlined: 'bg-surface border-2 border-gray-700'
  };
  
  const interactiveClasses = onClick ? 'cursor-pointer hover:bg-surface/60' : '';

  return (
    <div
      onClick={onClick}
      className={cn(
        baseClasses,
        variantClasses[variant],
        interactiveClasses,
        className
      )}
    >
      {children}
    </div>
  );
}
