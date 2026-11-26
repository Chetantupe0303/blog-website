import React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide' | 'prose';
}

export function Container({
  className,
  size = 'default',
  children,
  ...props
}: ContainerProps) {
  const sizeClasses = {
    narrow: 'max-w-4xl',
    default: 'max-w-6xl',
    wide: 'max-w-7xl',
    prose: 'max-w-[68ch]',
  };

  return (
    <div
      className={cn('mx-auto w-full px-5 sm:px-8 md:px-10', sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
