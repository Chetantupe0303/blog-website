'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { PostCard } from '@/components/blog/PostCard';
import { useBookmarks } from '@/context/BookmarkContext';
import { getAllPosts } from '@/lib/posts';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function BookmarksPage() {
  const { bookmarkedIds, count } = useBookmarks();
  const allPosts = useMemo(() => getAllPosts(), []);

  const savedPosts = useMemo(() => {
    return allPosts.filter((post) => bookmarkedIds.includes(post.id));
  }, [allPosts, bookmarkedIds]);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Personal Ledger</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Saved Reading List
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            Your private repository of articles saved for sustained, offline, or weekend reading. Stored safely in your local browser cache.
          </p>
        </div>

        {savedPosts.length === 0 ? (
          <div className="text-center py-20 px-4 border border-dashed border-border rounded-2xl bg-surface/50 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-accent-tint border border-orange-200 flex items-center justify-center mx-auto mb-4 text-accent">
              <Bookmark className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-xl text-foreground mb-2">
              Your reading list is empty
            </h3>
            <p className="text-sm text-foreground-secondary mb-6 leading-relaxed">
              When exploring articles, tap the bookmark icon on any card to save it for later contemplation.
            </p>
            <Link href="/blog">
              <Button variant="primary" size="md">
                <span>Explore the Monograph Archive</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {savedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
