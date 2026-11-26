import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Feather, ArrowLeft, Search, Compass, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="py-20 sm:py-32 text-center">
      <Container size="narrow">
        {/* Editorial 404 Illustration / Motif */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-8 rounded-full bg-accent-tint border-2 border-orange-200 flex items-center justify-center text-accent shadow-card">
          <Feather className="w-10 h-10 sm:w-12 sm:h-12 rotate-[-25deg]" />
          <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-accent text-white font-mono text-xs font-bold shadow-xs">
            404
          </span>
        </div>

        <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Page Extinguished from Ledger
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-foreground mb-4">
          A Blank Leaf in the Archive
        </h1>

        <p className="font-serif italic text-base sm:text-xl text-foreground-secondary max-w-lg mx-auto mb-8 leading-relaxed">
          The monograph you seek has either been re-bound under another title, filed into another shelf, or has dissolved into the quiet ether of time.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>Return to Front Page</span>
            </Button>
          </Link>

          <Link href="/blog">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              <BookOpen className="w-4 h-4 mr-2" />
              <span>Browse All Monographs</span>
            </Button>
          </Link>
        </div>

        {/* Suggestions Box */}
        <div className="p-6 rounded-2xl bg-surface border border-border max-w-md mx-auto text-left shadow-card">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
            <Compass className="w-3.5 h-3.5 text-accent" />
            <span>Recommended Paths</span>
          </div>
          <ul className="space-y-2 text-xs text-foreground-secondary">
            <li>
              <Link href="/categories/craft-and-design" className="hover:text-accent transition-colors flex items-center justify-between">
                <span>Craft & Design Column</span>
                <span>→</span>
              </Link>
            </li>
            <li>
              <Link href="/categories/intentional-tech" className="hover:text-accent transition-colors flex items-center justify-between">
                <span>Intentional Tech Column</span>
                <span>→</span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent transition-colors flex items-center justify-between">
                <span>Editorial Colophon & Manifesto</span>
                <span>→</span>
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
}
