'use client';

import React from 'react';
import { Bookmark } from 'lucide-react';
import { useBookmarks } from '@/context/BookmarkContext';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  postId: string;
  postTitle?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function BookmarkButton({
  postId,
  postTitle,
  className,
  size = 'md',
}: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(postId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(postId, postTitle);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={saved ? 'Remove from reading list' : 'Save to reading list'}
      title={saved ? 'Remove from reading list' : 'Save to reading list'}
      className={cn(
        'rounded-full p-2 transition-all duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        saved
          ? 'bg-accent text-white shadow-xs'
          : 'bg-surface/80 hover:bg-surface text-stone-400 hover:text-accent border border-border/80 shadow-xs',
        size === 'sm' && 'p-1.5',
        className
      )}
    >
      <Bookmark
        className={cn(
          size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
          saved && 'fill-current'
        )}
      />
    </button>
  );
}
