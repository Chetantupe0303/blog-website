import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types/blog';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BookmarkButton } from './BookmarkButton';
import { Clock, ArrowRight } from 'lucide-react';

interface FeaturedHeroProps {
  post: Post;
}

export function FeaturedHero({ post }: FeaturedHeroProps) {
  return (
    <section className="relative my-8 sm:my-12">
      <div className="bg-surface rounded-2xl border border-border shadow-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Visual Column */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] bg-stone-100 overflow-hidden group">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="bg-stone-900/80 backdrop-blur-sm text-stone-100 text-[11px] font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Lead Monograph
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10">
              <BookmarkButton postId={post.id} postTitle={post.title} />
            </div>
            {post.coverCaption && (
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent text-white text-xs font-serif italic">
                {post.coverCaption}
              </div>
            )}
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-surface">
            <div>
              {/* Category & Time */}
              <div className="flex items-center gap-3 mb-4">
                <Link href={`/categories/${post.category.slug}`}>
                  <Badge variant="accent" size="md">
                    {post.category.name}
                  </Badge>
                </Link>
                <span className="flex items-center gap-1.5 text-xs text-foreground-muted">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readingTime}
                </span>
              </div>

              {/* Headline */}
              <Link href={`/blog/${post.slug}`}>
                <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-foreground hover:text-accent transition-colors leading-[1.2] mb-4">
                  {post.title}
                </h1>
              </Link>

              {/* Subtitle / Excerpt */}
              <p className="font-serif italic text-base sm:text-lg text-foreground-secondary mb-4 leading-relaxed">
                {post.subtitle}
              </p>

              <p className="text-foreground-secondary text-sm leading-relaxed mb-8 line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            {/* Author Byline & CTA */}
            <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-border">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-sans font-medium text-sm text-foreground">
                    {post.author.name}
                  </div>
                  <div className="text-xs text-foreground-muted">
                    {formatDate(post.publishedAt)}
                  </div>
                </div>
              </div>

              <Link href={`/blog/${post.slug}`}>
                <Button variant="primary" size="md" className="w-full sm:w-auto group">
                  <span>Read Monograph</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
