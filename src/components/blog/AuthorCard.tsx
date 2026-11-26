import React from 'react';
import Image from 'next/image';
import { Author } from '@/types/blog';
import { Twitter, Github, Globe } from 'lucide-react';

interface AuthorCardProps {
  author: Author;
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <div className="p-6 sm:p-8 bg-surface rounded-xl border border-border shadow-card flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-accent/20 bg-stone-100 shadow-xs">
        <Image
          src={author.avatar}
          alt={author.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex-1">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-accent mb-1">
          Written by
        </div>
        <h3 className="font-serif font-bold text-xl text-foreground">
          {author.name}
        </h3>
        <p className="text-xs text-foreground-muted font-sans mb-3">
          {author.role}
        </p>
        <p className="text-sm text-foreground-secondary leading-relaxed mb-4">
          {author.bio}
        </p>

        <div className="flex items-center justify-center sm:justify-start gap-3">
          {author.twitter && (
            <a
              href={author.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-accent transition-colors"
              aria-label={`${author.name} on Twitter`}
            >
              <Twitter className="w-4 h-4" />
            </a>
          )}
          {author.github && (
            <a
              href={author.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-accent transition-colors"
              aria-label={`${author.name} on GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          <span className="text-xs font-mono text-stone-400">
            {author.handle}
          </span>
        </div>
      </div>
    </div>
  );
}
