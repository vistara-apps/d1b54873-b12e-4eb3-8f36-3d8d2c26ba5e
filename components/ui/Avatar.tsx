'use client';

import { cn } from '@/lib/utils';

interface AvatarProps {
  variant?: 'default' | 'group';
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ 
  variant = 'default',
  src,
  alt,
  fallback,
  size = 'md',
  className = ''
}: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg'
  };
  
  const baseClasses = 'rounded-full bg-primary/20 flex items-center justify-center font-medium text-primary border-2 border-primary/30';

  if (src) {
    return (
      <img
        src={src}
        alt={alt || 'Avatar'}
        className={cn(
          'rounded-full object-cover',
          sizeClasses[size],
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        baseClasses,
        sizeClasses[size],
        className
      )}
    >
      {fallback || '?'}
    </div>
  );
}
