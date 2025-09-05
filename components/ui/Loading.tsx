'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export function Loading({ size = 'md', text, fullScreen = false }: LoadingProps) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <Loader2 className={`${sizeClasses[size]} text-primary`} />
      </motion.div>
      {text && (
        <p className="text-sm text-text-secondary animate-pulse">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return content;
}

// Skeleton loading components
export function SkeletonCard() {
  return (
    <div className="bg-surface border border-border rounded-lg p-4 space-y-3 animate-pulse">
      <div className="h-4 bg-border rounded w-3/4"></div>
      <div className="h-3 bg-border rounded w-1/2"></div>
      <div className="space-y-2">
        <div className="h-3 bg-border rounded"></div>
        <div className="h-3 bg-border rounded w-5/6"></div>
      </div>
    </div>
  );
}

export function SkeletonPost() {
  return (
    <div className="bg-surface border border-border rounded-lg p-4 space-y-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-border rounded-full"></div>
        <div className="space-y-2">
          <div className="h-3 bg-border rounded w-24"></div>
          <div className="h-2 bg-border rounded w-16"></div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-border rounded"></div>
        <div className="h-3 bg-border rounded w-4/5"></div>
        <div className="h-3 bg-border rounded w-3/5"></div>
      </div>
      <div className="flex gap-4">
        <div className="h-8 bg-border rounded w-16"></div>
        <div className="h-8 bg-border rounded w-16"></div>
        <div className="h-8 bg-border rounded w-16"></div>
      </div>
    </div>
  );
}

export function SkeletonLearningPath() {
  return (
    <div className="bg-surface border border-border rounded-lg p-4 space-y-4 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-border rounded w-3/4"></div>
          <div className="h-3 bg-border rounded w-1/2"></div>
        </div>
        <div className="h-6 bg-border rounded w-16"></div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-border rounded"></div>
        <div className="h-3 bg-border rounded w-5/6"></div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <div className="h-6 bg-border rounded w-12"></div>
          <div className="h-6 bg-border rounded w-16"></div>
        </div>
        <div className="h-8 bg-border rounded w-20"></div>
      </div>
    </div>
  );
}

// Loading states for different sections
export function LoadingGrid({ count = 6, type = 'card' }: { count?: number; type?: 'card' | 'post' | 'path' }) {
  const SkeletonComponent = {
    card: SkeletonCard,
    post: SkeletonPost,
    path: SkeletonLearningPath,
  }[type];

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonComponent key={index} />
      ))}
    </div>
  );
}

// Inline loading for buttons
export function ButtonLoading({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <Loader2 className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
    </motion.div>
  );
}
