import React from 'react';
import Link from 'next/link';
import { Post } from '@/types/blog';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PostNavigationProps {
  prev?: Post;
  next?: Post;
}

export function PostNavigation({ prev, next }: PostNavigationProps) {
  if (!prev && !next) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
      {prev ? (
        <Link
          href={`/blog/${prev.slug}`}
          className="group p-5 bg-surface rounded-xl border border-border hover:border-stone-300 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
        >
          <span className="flex items-center gap-1.5 text-xs text-foreground-muted mb-2 group-hover:text-accent transition-colors">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Previous Monograph
          </span>
          <h4 className="font-serif font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-2">
            {prev.title}
          </h4>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next && (
        <Link
          href={`/blog/${next.slug}`}
          className="group p-5 bg-surface rounded-xl border border-border hover:border-stone-300 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between text-left sm:text-right"
        >
          <span className="flex items-center gap-1.5 text-xs text-foreground-muted mb-2 group-hover:text-accent transition-colors justify-start sm:justify-end">
            Next Monograph
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
          <h4 className="font-serif font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-2">
            {next.title}
          </h4>
        </Link>
      )}
    </div>
  );
}
