'use client';

import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface TagProps {
  variant?: 'default' | 'outline';
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Tag({ 
  variant = 'default',
  children,
  className = '',
  onClick
}: TagProps) {
  const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200';
  
  const variantClasses = {
    default: 'bg-primary/20 text-primary',
    outline: 'border border-primary/50 text-primary hover:bg-primary/10'
  };
  
  const interactiveClasses = onClick ? 'cursor-pointer hover:bg-primary/30' : '';

  return (
    <span
      onClick={onClick}
      className={cn(
        baseClasses,
        variantClasses[variant],
        interactiveClasses,
        className
      )}
    >
      {children}
    </span>
  );
}
