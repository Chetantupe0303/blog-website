import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { allTags, getAllPosts } from '@/lib/posts';
import { Tag as TagIcon } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Topics & Tags',
  description: 'Index of topics and keywords explored throughout Monograph Journal.',
};

export default function TagsPage() {
  const posts = getAllPosts();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            Index
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Topics & Tags
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            Specific concepts, movements, and research threads that cross editorial boundaries.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 max-w-3xl">
          {allTags.map((tag) => {
            const tagPosts = posts.filter((p) => p.tags.some((t) => t.slug === tag.slug));
            return (
              <Link
                key={tag.id}
                href={`/tags/${tag.slug}`}
                className="group p-4 bg-surface rounded-xl border border-border hover:border-stone-400 shadow-card hover:shadow-card-hover transition-all flex items-center gap-3"
              >
                <TagIcon className="w-4 h-4 text-accent" />
                <span className="font-serif font-semibold text-base text-foreground group-hover:text-accent transition-colors">
                  #{tag.name}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-surface-subtle text-foreground-muted">
                  {tagPosts.length}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
