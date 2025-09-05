'use client';

import { cn } from '@/lib/utils';

interface TextareaProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
  rows?: number;
}

export function Textarea({ 
  placeholder,
  value,
  onChange,
  className = '',
  disabled = false,
  rows = 4
}: TextareaProps) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      rows={rows}
      className={cn(
        'input-field w-full resize-none',
        className
      )}
    />
  );
}
