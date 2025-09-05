'use client';

import { cn } from '@/lib/utils';
import { type ReactNode, forwardRef } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'outlined' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ 
  children, 
  className = '', 
  variant = 'default',
  padding = 'md',
  hover = false,
  interactive = false,
  onClick,
  role,
  tabIndex,
  ...props
}, ref) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  const variantClasses = {
    default: 'card',
    outlined: 'bg-surface border-2 border-border',
    glass: 'glass-card'
  };

  const isClickable = onClick || interactive;

  return (
    <div
      ref={ref}
      className={cn(
        // Base styles
        'rounded-lg shadow-card transition-all duration-200',
        variantClasses[variant],
        paddingClasses[padding],
        
        // Interactive states
        hover && 'hover:bg-surface-hover hover:shadow-card-hover',
        isClickable && 'cursor-pointer',
        interactive && 'card-interactive',
        
        // Animation
        'animate-fade-in',
        
        className
      )}
      onClick={onClick}
      role={role || (isClickable ? 'button' : undefined)}
      tabIndex={tabIndex || (isClickable ? 0 : undefined)}
      onKeyDown={isClickable ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      } : undefined}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('flex flex-col space-y-1.5 pb-4', className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn('text-lg font-semibold text-text-primary', className)}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn('text-sm text-text-secondary', className)}>
      {children}
    </p>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn('pt-0', className)}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn('flex items-center pt-4', className)}>
      {children}
    </div>
  );
}
