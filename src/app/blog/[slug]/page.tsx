import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { TableOfContents } from '@/components/blog/TableOfContents';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { BookmarkButton } from '@/components/blog/BookmarkButton';
import { AuthorCard } from '@/components/blog/AuthorCard';
import { PostNavigation } from '@/components/blog/PostNavigation';
import { PostCard } from '@/components/blog/PostCard';
import { ReadingProgressBar } from '@/components/layout/ReadingProgressBar';
import { ArticleContent } from '@/components/blog/ArticleContent';
import { NewsletterSection } from '@/components/blog/NewsletterSection';
import {
  getPostBySlug,
  getAllPosts,
  getRelatedPosts,
  getAdjacentPosts,
} from '@/lib/posts';
import { formatFullDate, formatDate } from '@/lib/utils';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags.map((t) => t.name),
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      creator: post.author.handle,
    },
  };
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const { prev, next } = getAdjacentPosts(post.id);

  // Structured JSON-LD Article Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
      image: post.author.avatar,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Monograph Journal',
      logo: {
        '@type': 'ImageObject',
        url: 'https://monograph-journal.example.com/logo.png',
      },
    },
    articleSection: post.category.name,
    keywords: post.tags.map((t) => t.name).join(', '),
    wordCount: post.wordCount,
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <ReadingProgressBar />

      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pb-16 pt-8 sm:pt-12">
        <Container>
          {/* Breadcrumb & Back Link */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/80 text-xs text-foreground-muted">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-foreground hover:text-accent font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all essays</span>
            </Link>

            <div className="flex items-center gap-2">
              <Link href={`/categories/${post.category.slug}`} className="hover:text-accent">
                {post.category.name}
              </Link>
              <span>/</span>
              <span className="truncate max-w-[180px] sm:max-w-none text-foreground-secondary">
                {post.title}
              </span>
            </div>
          </div>

          {/* Article Header */}
          <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <Link href={`/categories/${post.category.slug}`}>
                <Badge variant="accent" size="md">
                  {post.category.name}
                </Badge>
              </Link>
              <span className="text-stone-300">•</span>
              <span className="text-xs text-foreground-muted flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readingTime}
              </span>
            </div>

            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-[1.18] mb-6">
              {post.title}
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-foreground-secondary leading-relaxed mb-8 max-w-2xl mx-auto">
              {post.subtitle}
            </p>

            {/* Author Byline & Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border max-w-2xl mx-auto">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-border shadow-xs">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-medium text-sm text-foreground">{post.author.name}</div>
                  <div className="text-xs text-foreground-muted flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    <time dateTime={post.publishedAt}>{formatFullDate(post.publishedAt)}</time>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShareButtons title={post.title} />
                <div className="h-5 w-px bg-border hidden sm:block" />
                <BookmarkButton postId={post.id} postTitle={post.title} />
              </div>
            </div>
          </header>

          {/* Hero Cover Image with Caption */}
          <figure className="relative my-10 max-w-4xl mx-auto rounded-2xl overflow-hidden border border-border shadow-card bg-stone-100">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
            {post.coverCaption && (
              <figcaption className="p-3 sm:p-4 text-center text-xs font-serif italic text-foreground-muted bg-surface border-t border-border">
                {post.coverCaption}
              </figcaption>
            )}
          </figure>

          {/* Main Content Layout with Sticky TOC sidebar on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12">
            {/* Sticky TOC Column (Desktop) */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-6">
                <TableOfContents headings={post.headings} />
                <div className="p-4 rounded-xl bg-surface-subtle/50 border border-border text-xs text-foreground-secondary space-y-2">
                  <div className="font-semibold text-foreground uppercase tracking-wider text-[10px]">
                    Reading Statistics
                  </div>
                  <div className="flex justify-between">
                    <span>Length:</span>
                    <span className="font-mono text-foreground">{post.wordCount} words</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Est. Time:</span>
                    <span className="font-mono text-foreground">{post.readingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Published:</span>
                    <span className="font-mono text-foreground">{formatDate(post.publishedAt)}</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Central Article Body Column */}
            <div className="lg:col-span-8 lg:col-start-4">
              <ArticleContent content={post.content} />

              {/* Tags Section */}
              <div className="mt-12 pt-6 border-t border-border flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted mr-2">
                  Topics:
                </span>
                {post.tags.map((tag) => (
                  <Link key={tag.id} href={`/tags/${tag.slug}`}>
                    <Badge variant="neutral" size="md" className="hover:border-stone-400">
                      #{tag.name}
                    </Badge>
                  </Link>
                ))}
              </div>

              {/* Author Bio Box */}
              <div className="my-12">
                <AuthorCard author={post.author} />
              </div>

              {/* Previous / Next Post Navigation */}
              <PostNavigation prev={prev} next={next} />
            </div>
          </div>

          {/* Related Posts Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-20 pt-12 border-t border-border">
              <div className="mb-8 text-center max-w-xl mx-auto">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Further Reading
                </span>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-foreground mt-1">
                  Related Monographs
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <PostCard key={related.id} post={related} />
                ))}
              </div>
            </section>
          )}

          {/* Newsletter Box */}
          <NewsletterSection />
        </Container>
      </article>
    </>
  );
}
