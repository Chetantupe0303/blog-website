import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { categories, getAllPosts } from '@/lib/posts';
import { Layers, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Editorial Categories & Themes',
  description: 'Explore monographs by intellectual theme: Craft & Design, Intentional Tech, Small Web & Culture, Mindful Living.',
};

export default function CategoriesPage() {
  const allPosts = getAllPosts();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            Taxonomy
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Editorial Columns
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            Our writing is structured around four primary disciplines: deliberate craft, sovereign technology, small web cultures, and contemplative living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => {
            const categoryPosts = allPosts.filter((p) => p.category.slug === category.slug);

            return (
              <div
                key={category.id}
                className="p-8 rounded-2xl bg-surface border border-border shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Column
                    </span>
                    <span className="text-xs font-mono text-stone-400">
                      {categoryPosts.length} {categoryPosts.length === 1 ? 'Essay' : 'Essays'}
                    </span>
                  </div>

                  <Link href={`/categories/${category.slug}`}>
                    <h2 className="font-serif font-bold text-2xl text-foreground hover:text-accent transition-colors mb-3">
                      {category.name}
                    </h2>
                  </Link>

                  <p className="text-foreground-secondary text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-foreground-muted">
                    Latest: {categoryPosts[0]?.title.slice(0, 32)}…
                  </span>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline group"
                  >
                    <span>Read Column</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
