'use client';

import { cn } from '@/lib/utils';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'search';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export function Input({ 
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  disabled = false
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      className={cn(
        'input-field w-full',
        className
      )}
    />
  );
}
