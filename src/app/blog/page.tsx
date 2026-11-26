'use client';

import React, { useState, useMemo } from 'react';
import { Container } from '@/components/ui/Container';
import { PostCard } from '@/components/blog/PostCard';
import { PostFilters } from '@/components/blog/PostFilters';
import { EmptyState } from '@/components/blog/EmptyState';
import { getAllPosts, categories, allTags } from '@/lib/posts';
import { SortOption } from '@/types/blog';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const POSTS_PER_PAGE = 6;

export default function BlogListingPage() {
  const allPosts = useMemo(() => getAllPosts(), []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter & Sort Logic
  const filteredAndSortedPosts = useMemo(() => {
    let result = [...allPosts];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.name.toLowerCase().includes(q) ||
          p.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category.slug === selectedCategory);
    }

    // Tag filter
    if (selectedTag) {
      result = result.filter((p) => p.tags.some((t) => t.slug === selectedTag));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      }
      if (sortBy === 'reading-time') {
        const timeA = parseInt(a.readingTime) || 0;
        const timeB = parseInt(b.readingTime) || 0;
        return timeB - timeA;
      }
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return result;
  }, [allPosts, searchQuery, selectedCategory, selectedTag, sortBy]);

  // Pagination calculation
  const totalPosts = filteredAndSortedPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredAndSortedPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedTag('');
    setSortBy('latest');
    setCurrentPage(1);
  };

  const hasActiveFilters = Boolean(searchQuery || selectedCategory || selectedTag || sortBy !== 'latest');

  return (
    <div className="py-12 sm:py-16">
      <Container>
        {/* Page Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            The Complete Archive
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            The Monograph Ledger
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            Deliberate explorations on tactile hardware, calm software engineering, human attention, and the small web.
          </p>
        </div>

        {/* Filter Toolbar */}
        <PostFilters
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setCurrentPage(1);
          }}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={(c) => {
            setSelectedCategory(c);
            setCurrentPage(1);
          }}
          tags={allTags}
          selectedTag={selectedTag}
          onTagChange={(t) => {
            setSelectedTag(t);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          onSortChange={(s) => {
            setSortBy(s);
            setCurrentPage(1);
          }}
          onReset={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          totalCount={allPosts.length}
        />

        {/* Post Grid or Empty State */}
        {paginatedPosts.length === 0 ? (
          <EmptyState
            title="No monographs found"
            description="We couldn’t find any essays matching your filter criteria. Try adjusting your search query or selecting a different theme."
            actionText="Clear all filters"
            onAction={handleResetFilters}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
              {paginatedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pt-8 border-t border-border flex items-center justify-between">
                <div className="text-xs text-foreground-muted">
                  Showing {startIndex + 1}–{Math.min(startIndex + POSTS_PER_PAGE, totalPosts)} of {totalPosts} essays
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((p) => Math.max(p - 1, 1));
                      window.scrollTo({ top: 200, behavior: 'smooth' });
                    }}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>

                  <div className="hidden sm:flex items-center gap-1 px-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setCurrentPage(pageNum);
                          window.scrollTo({ top: 200, behavior: 'smooth' });
                        }}
                        className={`w-8 h-8 rounded-md text-xs font-medium transition-colors ${
                          currentPage === pageNum
                            ? 'bg-accent text-white font-semibold'
                            : 'text-foreground-secondary hover:bg-surface-subtle'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage((p) => Math.min(p + 1, totalPages));
                      window.scrollTo({ top: 200, behavior: 'smooth' });
                    }}
                    aria-label="Next page"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </Container>
    </div>
  );
}
