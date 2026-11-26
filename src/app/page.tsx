import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FeaturedHero } from '@/components/blog/FeaturedHero';
import { PostCard } from '@/components/blog/PostCard';
import { NewsletterSection } from '@/components/blog/NewsletterSection';
import {
  getFeaturedPost,
  getAllPosts,
  getEditorsPicks,
  categories,
} from '@/lib/posts';
import { ArrowRight, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function HomePage() {
  const featuredPost = getFeaturedPost();
  const allPosts = getAllPosts();
  const editorsPicks = getEditorsPicks();
  // Latest 6 stories excluding featured
  const latestPosts = allPosts.filter((p) => p.id !== featuredPost.id).slice(0, 6);

  return (
    <div className="pb-12">
      <Container>
        {/* Editorial Subheader Banner */}
        <div className="pt-8 pb-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-foreground-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-serif italic text-foreground text-sm">Issue No. 42 — Autumn/Winter Edition</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Published Fortnightly</span>
            <span>•</span>
            <span>Est. 2024</span>
          </div>
        </div>

        {/* 1. Hero with Featured Post */}
        <FeaturedHero post={featuredPost} />

        {/* 2. Category Chips Bar */}
        <section className="my-12 py-6 border-y border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-accent" />
              <span>Explore Editorial Themes</span>
            </h3>
            <Link
              href="/categories"
              className="text-xs text-accent hover:underline font-medium"
            >
              All Columns →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group p-4 rounded-xl bg-surface border border-border hover:border-stone-400 hover:shadow-card transition-all"
              >
                <div className="font-serif font-bold text-base text-foreground group-hover:text-accent transition-colors flex items-center justify-between mb-1">
                  <span>{category.name}</span>
                  <span className="text-stone-300 group-hover:text-accent group-hover:translate-x-0.5 transition-transform text-sm">
                    →
                  </span>
                </div>
                <p className="text-xs text-foreground-muted line-clamp-2 leading-relaxed">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Latest Stories Grid */}
        <section className="my-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-border gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                Recent Dispatches
              </div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground">
                Latest Stories
              </h2>
            </div>
            <Link href="/blog">
              <Button variant="outline" size="sm" className="group">
                <span>Browse All {allPosts.length} Monographs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {latestPosts.map((post, idx) => (
              <PostCard key={post.id} post={post} priority={idx < 3} />
            ))}
          </div>
        </section>

        {/* 4. Editor's Picks (Curated Showcase) */}
        {editorsPicks.length > 0 && (
          <section className="my-16 sm:my-24 p-8 sm:p-12 rounded-2xl bg-surface-subtle/80 border border-border">
            <div className="flex items-center gap-2 mb-2 text-accent">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Editor’s Selection
              </span>
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-foreground mb-8">
              Essential Reading for Deep Thinkers
            </h2>

            <div className="space-y-6">
              {editorsPicks.map((pick) => (
                <PostCard key={pick.id} post={pick} layout="horizontal" />
              ))}
            </div>
          </section>
        )}

        {/* 5. Fortnightly Newsletter Signup */}
        <NewsletterSection />
      </Container>
    </div>
  );
}
