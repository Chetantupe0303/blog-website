import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { authors } from '@/lib/posts';
import { Feather, Heart, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Colophon & Editorial Manifesto',
  description: 'The philosophy, origins, and typographical principles governing Monograph Journal.',
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-tint border border-orange-200 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <Feather className="w-3.5 h-3.5" />
            <span>Editorial Colophon</span>
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            A quiet sanctuary for minds that desire depth.
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl text-foreground-secondary leading-relaxed">
            &ldquo;We make our tools, and thereafter our tools make us.&rdquo;
          </p>
        </div>

        {/* Manifesto Content */}
        <div className="max-w-prose-article mx-auto space-y-8 text-foreground-secondary text-base sm:text-body-lg leading-relaxed mb-20 font-sans">
          <p className="font-serif text-xl sm:text-2xl text-foreground leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-accent">
            Monograph was founded in the winter of 2024 as an explicit counter-weight to the algorithmic commodification of human prose. The modern internet has become a blinding arcade of flashing incentives, surveillance analytics, and shallow bullet points engineered for engagement algorithms rather than reflective contemplation.
          </p>

          <p>
            We believe that reading is an architectural act. When you sit with a well-crafted essay, you enter a private chamber with the author. If that chamber is cluttered with screaming billboards, floating banners, and auto-playing video streams, conversation becomes impossible.
          </p>

          <blockquote className="my-10 p-6 sm:p-8 bg-surface rounded-r-xl border-l-4 border-accent text-foreground font-serif italic text-xl leading-relaxed shadow-card">
            &ldquo;A publication should be as calm and dignified as a library room at dawn. The light must be gentle, the paper unhurried, and the ideas durable.&rdquo;
          </blockquote>

          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-foreground pt-6 pb-2 border-b border-border">
            Our Four Tenets
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8 not-prose">
            <div className="p-6 rounded-xl bg-surface border border-border shadow-card">
              <div className="w-8 h-8 rounded-lg bg-accent-tint text-accent flex items-center justify-center mb-3">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-1.5">
                Reading Comfort First
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                60-68 character measures, generous line height, warm off-white tones (#FAF8F5), and strict WCAG AA optical contrast.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border shadow-card">
              <div className="w-8 h-8 rounded-lg bg-accent-tint text-accent flex items-center justify-center mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-1.5">
                Zero Surveillance
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                No third-party trackers, no behavioral pixel cookies, and no data syndication. We write for people, not programmatic advertisers.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border shadow-card">
              <div className="w-8 h-8 rounded-lg bg-accent-tint text-accent flex items-center justify-center mb-3">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-1.5">
                Tactile Longevity
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                We celebrate physical knobs, fountain pens, local-first architectures, and digital systems designed with a fifty-year horizon.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border shadow-card">
              <div className="w-8 h-8 rounded-lg bg-accent-tint text-accent flex items-center justify-center mb-3">
                <Heart className="w-4 h-4" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-1.5">
                Small Web Devotion
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                Independent publishing through open standards: clean semantic HTML, full RSS syndication, and sovereign data ownership.
              </p>
            </div>
          </div>
        </div>

        {/* The Editorial Board */}
        <section className="my-20 pt-16 border-t border-border">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              The Editorial Board
            </span>
            <h2 className="font-serif font-bold text-3xl text-foreground mt-2">
              The Minds Behind the Quill
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.values(authors).map((author) => (
              <div
                key={author.id}
                className="p-6 rounded-xl bg-surface border border-border shadow-card text-center flex flex-col items-center"
              >
                <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-accent/20">
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-1">
                  {author.name}
                </h3>
                <div className="text-xs text-accent font-medium mb-3">
                  {author.role}
                </div>
                <p className="text-xs text-foreground-secondary leading-relaxed">
                  {author.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Colophon */}
        <section className="my-16 p-8 rounded-2xl bg-surface-subtle border border-border max-w-3xl mx-auto text-xs text-foreground-secondary">
          <h3 className="font-serif font-bold text-base text-foreground mb-3 uppercase tracking-wider">
            Technical Specification & Colophon
          </h3>
          <p className="mb-3 leading-relaxed">
            Typeset in <strong className="text-foreground">Newsreader</strong>, a serif typeface designed by Production Type for sustained screen reading, paired with <strong className="text-foreground">Inter</strong> by Rasmus Andersson for functional metadata.
          </p>
          <p className="leading-relaxed">
            Engineered with Next.js App Router, Tailwind CSS with design tokens defined via CSS custom variables, and Framer Motion for micro-interactions respecting <code className="text-[11px] bg-white px-1 py-0.5 rounded border border-border">prefers-reduced-motion</code>. Built for maximum accessibility and performance.
          </p>
        </section>
      </Container>
    </div>
  );
}
