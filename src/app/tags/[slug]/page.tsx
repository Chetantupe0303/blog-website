import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { PostCard } from '@/components/blog/PostCard';
import { getTagBySlug, getPostsByTag, allTags } from '@/lib/posts';
import { ArrowLeft, Tag as TagIcon } from 'lucide-react';

interface TagPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return allTags.map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tag = getTagBySlug(params.slug);
  if (!tag) return { title: 'Tag Not Found' };

  return {
    title: `#${tag.name} — Topic Archive`,
    description: `Essays and articles tagged with #${tag.name} on Monograph Journal.`,
  };
}

export default function TagDetailPage({ params }: TagPageProps) {
  const tag = getTagBySlug(params.slug);

  if (!tag) {
    notFound();
  }

  const posts = getPostsByTag(tag.slug);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 pb-4 border-b border-border">
          <Link
            href="/tags"
            className="inline-flex items-center gap-1.5 text-xs text-foreground-secondary hover:text-accent font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Topics</span>
          </Link>
        </div>

        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            <TagIcon className="w-3.5 h-3.5" />
            <span>Tagged Archive</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            #{tag.name}
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            Viewing {posts.length} {posts.length === 1 ? 'essay' : 'essays'} categorized under this topic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </div>
  );
}
