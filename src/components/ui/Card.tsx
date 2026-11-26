import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function Card({
  className,
  hoverEffect = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface rounded-xl border border-border transition-all duration-200 overflow-hidden',
        hoverEffect && 'hover:border-stone-300 hover:shadow-card-hover hover:-translate-y-0.5',
        !hoverEffect && 'shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
