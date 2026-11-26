'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types/blog';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { BookmarkButton } from './BookmarkButton';
import { Clock } from 'lucide-react';

interface PostCardProps {
  post: Post;
  layout?: 'grid' | 'horizontal' | 'compact';
  priority?: boolean;
}

export function PostCard({ post, layout = 'grid', priority = false }: PostCardProps) {
  if (layout === 'horizontal') {
    return (
      <article className="group bg-surface rounded-xl border border-border hover:border-stone-300 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
        {/* Cover Image */}
        <div className="relative md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden bg-stone-100">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            priority={priority}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 z-10">
            <BookmarkButton postId={post.id} postTitle={post.title} />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 md:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Link href={`/categories/${post.category.slug}`}>
                <Badge variant="accent">{post.category.name}</Badge>
              </Link>
              <span className="flex items-center gap-1 text-xs text-foreground-muted">
                <Clock className="w-3.5 h-3.5" />
                {post.readingTime}
              </span>
            </div>

            <Link href={`/blog/${post.slug}`} className="block group-hover:text-accent transition-colors">
              <h3 className="font-serif font-bold text-xl sm:text-2xl leading-snug mb-2 text-foreground group-hover:text-accent transition-colors">
                {post.title}
              </h3>
            </Link>

            <p className="text-foreground-secondary text-sm sm:text-base leading-relaxed line-clamp-2 sm:line-clamp-3 mb-4">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/60 text-xs text-foreground-muted">
            <div className="flex items-center gap-2.5">
              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-border">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-medium text-foreground">{post.author.name}</span>
            </div>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </div>
        </div>
      </article>
    );
  }

  if (layout === 'compact') {
    return (
      <article className="group flex items-start gap-4 py-4 border-b border-border/80 last:border-b-0">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 bg-stone-100 border border-border">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            sizes="96px"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase text-accent">
              {post.category.name}
            </span>
            <span className="text-stone-300">•</span>
            <span className="text-xs text-foreground-muted">{post.readingTime}</span>
          </div>
          <Link href={`/blog/${post.slug}`}>
            <h4 className="font-serif font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-2 leading-snug">
              {post.title}
            </h4>
          </Link>
          <time dateTime={post.publishedAt} className="text-xs text-stone-400 mt-1 block">
            {formatDate(post.publishedAt)}
          </time>
        </div>
      </article>
    );
  }

  // Default Grid Layout
  return (
    <article className="group bg-surface rounded-xl border border-border hover:border-stone-300 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Cover Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <Image
          src={post.coverImage}
          alt={post.coverImageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 z-10">
          <BookmarkButton postId={post.id} postTitle={post.title} />
        </div>
      </div>

      {/* Text Container */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Metadata Row */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <Link href={`/categories/${post.category.slug}`}>
              <Badge variant="accent">{post.category.name}</Badge>
            </Link>
            <span className="flex items-center gap-1 text-xs text-foreground-muted">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
          </div>

          {/* Heading */}
          <Link href={`/blog/${post.slug}`} className="block group-hover:text-accent transition-colors">
            <h3 className="font-serif font-bold text-lg sm:text-xl leading-snug mb-2 text-foreground group-hover:text-accent transition-colors">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="text-foreground-secondary text-sm leading-relaxed line-clamp-3 mb-5">
            {post.excerpt}
          </p>
        </div>

        {/* Footer Row */}
        <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-foreground-muted mt-auto">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-border">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <span className="font-medium text-foreground">{post.author.name}</span>
          </div>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
      </div>
    </article>
  );
}
