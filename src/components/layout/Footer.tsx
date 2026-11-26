import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Feather, ArrowUpRight, Heart, Rss } from 'lucide-react';
import { categories, allTags } from '@/lib/posts';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-[#FAF8F5] pt-16 pb-12 text-sm text-foreground-secondary">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-border">
          {/* Brand & Manifesto Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <Feather className="w-5 h-5 text-accent" />
              <span className="font-serif font-bold text-xl tracking-tight text-foreground">
                MONOGRAPH
              </span>
            </div>
            <p className="font-serif italic text-base text-foreground leading-relaxed">
              &ldquo;A digital journal defending deep reading, thoughtful software craftsmanship, and quiet spaces in an era of hyper-acceleration.&rdquo;
            </p>
            <p className="text-xs text-foreground-muted leading-relaxed">
              Published on archival-style warm paper tones. Light theme only, engineered with high-contrast typography and intentional whitespace.
            </p>
          </div>

          {/* Categories Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Themes & Columns
            </h4>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="hover:text-accent transition-colors flex items-center justify-between group"
                  >
                    <span>{c.name}</span>
                    <span className="text-xs text-stone-400 group-hover:text-accent">→</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categories"
                  className="text-xs text-accent hover:underline font-medium inline-block mt-1"
                >
                  View all categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore & Meta */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Publication
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  All Essays
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  Editorial Colophon
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Submit a Monograph
                </Link>
              </li>
              <li>
                <Link href="/bookmarks" className="hover:text-accent transition-colors">
                  Saved Reading List
                </Link>
              </li>
            </ul>
          </div>

          {/* Colophon & RSS */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#newsletter"
                  className="hover:text-accent transition-colors flex items-center gap-1"
                >
                  <span>Dispatch Letter</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors flex items-center gap-1"
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3 h-3 text-stone-400" />
                </a>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  className="hover:text-accent transition-colors flex items-center gap-1"
                >
                  <Rss className="w-3.5 h-3.5 text-stone-400" />
                  <span>RSS Feed</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground-muted">
          <p>© {new Date().getFullYear()} Monograph Journal. Set in Fraunces and Inter.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-accent fill-accent" /> for patient minds
            </span>
            <Link href="#top" className="text-foreground hover:text-accent hover:underline">
              Back to top ↑
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
