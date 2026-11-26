import React from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = 'No monographs found',
  description = 'We could not find any essays matching your selected filters or search terms.',
  actionText = 'Reset all filters',
  onAction,
}: EmptyStateProps) {
  return (
    <div className="py-16 sm:py-24 text-center border border-dashed border-border rounded-2xl bg-surface/60 p-8 my-8">
      <div className="w-14 h-14 rounded-full bg-surface-subtle border border-border flex items-center justify-center mx-auto mb-4 text-stone-400">
        <BookOpen className="w-6 h-6 text-accent" />
      </div>
      <h3 className="font-serif font-bold text-xl text-foreground mb-2">
        {title}
      </h3>
      <p className="text-foreground-secondary text-sm max-w-md mx-auto mb-6 leading-relaxed">
        {description}
      </p>
      {onAction && (
        <Button variant="secondary" size="md" onClick={onAction}>
          <RefreshCw className="w-4 h-4 mr-1.5" />
          <span>{actionText}</span>
        </Button>
      )}
    </div>
  );
}
