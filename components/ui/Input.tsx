'use client';

import { cn } from '@/lib/utils';
import { forwardRef, type ReactNode } from 'react';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'search' | 'url' | 'number' | 'tel';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  required?: boolean;
  error?: string;
  label?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  className = '',
  required = false,
  error,
  label,
  leftIcon,
  rightIcon,
  size = 'md',
  fullWidth = true,
  ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg'
  };

  const inputElement = (
    <div className="relative">
      {leftIcon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted">
          {leftIcon}
        </div>
      )}
      
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        required={required}
        className={cn(
          'bg-input border border-border rounded-lg text-text-primary placeholder-text-muted',
          'focus:border-primary focus:outline-none transition-colors duration-200',
          'focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed',
          sizeClasses[size],
          leftIcon && 'pl-10',
          rightIcon && 'pr-10',
          error && 'border-error focus:border-error focus:ring-error/20',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
      
      {rightIcon && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted">
          {rightIcon}
        </div>
      )}
    </div>
  );

  if (label || error) {
    return (
      <div className={cn('space-y-2', !fullWidth && 'inline-block')}>
        {label && (
          <label className="block text-sm font-medium text-text-primary">
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        {inputElement}
        {error && (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return inputElement;
});

Input.displayName = 'Input';
