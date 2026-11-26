import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'accent' | 'neutral' | 'outline' | 'subtle';
  size?: 'sm' | 'md';
}

export function Badge({
  className,
  variant = 'accent',
  size = 'sm',
  children,
  ...props
}: BadgeProps) {
  const variants = {
    accent: 'bg-accent-tint text-accent border border-orange-200/80 font-medium',
    neutral: 'bg-surface-subtle text-foreground-secondary border border-border',
    outline: 'bg-transparent text-foreground-secondary border border-border hover:border-border-strong',
    subtle: 'bg-stone-100 text-stone-600 border border-transparent',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 rounded-full tracking-wide uppercase font-semibold',
    md: 'text-xs px-3 py-1 rounded-full font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-sans transition-colors',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
