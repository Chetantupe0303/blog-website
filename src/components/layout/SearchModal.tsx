'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, CornerDownLeft, BookOpen, Tag as TagIcon } from 'lucide-react';
import { samplePosts, allTags } from '@/lib/posts';
import { Badge } from '@/components/ui/Badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Global keyboard shortcut Cmd+K or Ctrl+K & Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredPosts = useMemo(() => {
    if (!query.trim()) return samplePosts.slice(0, 4); // default suggestions
    const q = query.toLowerCase().trim();
    return samplePosts.filter((post) => {
      return (
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.name.toLowerCase().includes(q) ||
        post.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    });
  }, [query]);

  // Handle keyboard navigation inside the modal
  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredPosts.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredPosts.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const current = filteredPosts[selectedIndex];
      if (current) {
        router.push(`/blog/${current.slug}`);
        onClose();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-2xl bg-surface border border-border rounded-xl shadow-dropdown overflow-hidden z-10 flex flex-col max-h-[80vh]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-border gap-3 bg-surface">
              <Search className="w-5 h-5 text-stone-400 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyNavigation}
                placeholder="Search stories, essays, categories, tags..."
                className="w-full bg-transparent text-foreground placeholder:text-stone-400 text-base font-sans focus:outline-none"
                aria-label="Search articles"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 text-stone-400 hover:text-foreground rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-stone-400 bg-surface-subtle px-2 py-0.5 rounded border border-border">
                ESC
              </kbd>
            </div>

            {/* Popular Topics / Tags Pill bar */}
            {!query && (
              <div className="px-4 py-2.5 bg-surface-subtle/50 border-b border-border flex items-center gap-2 overflow-x-auto text-xs text-foreground-secondary">
                <TagIcon className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                <span className="font-medium text-stone-500 flex-shrink-0">Topics:</span>
                {allTags.slice(0, 5).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setQuery(t.name)}
                    className="hover:text-accent font-medium hover:underline flex-shrink-0 transition-colors"
                  >
                    #{t.name}
                  </button>
                ))}
              </div>
            )}

            {/* Results List */}
            <div className="overflow-y-auto p-2 divide-y divide-border/40">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <BookOpen className="w-8 h-8 text-stone-400 mx-auto mb-3 opacity-60" />
                  <p className="font-serif text-lg text-foreground font-semibold">No stories found</p>
                  <p className="text-sm text-foreground-secondary mt-1 max-w-sm mx-auto">
                    No articles match &ldquo;{query}&rdquo;. Try searching for &ldquo;typography&rdquo;, &ldquo;hardware&rdquo;, or &ldquo;local-first&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                    {query ? `Results (${filteredPosts.length})` : 'Recommended Stories'}
                  </div>
                  {filteredPosts.map((post, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <Link
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        onClick={onClose}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex items-start justify-between gap-4 p-3 rounded-lg transition-colors ${
                          isSelected ? 'bg-surface-subtle text-foreground' : 'text-foreground hover:bg-surface-subtle/60'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="accent" size="sm">
                              {post.category.name}
                            </Badge>
                            <span className="text-xs text-stone-400">{post.readingTime}</span>
                          </div>
                          <h4 className="font-serif font-semibold text-base leading-snug line-clamp-1">
                            {post.title}
                          </h4>
                          <p className="text-xs text-foreground-secondary line-clamp-1 mt-0.5">
                            {post.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-stone-400 pt-1 flex-shrink-0">
                          {isSelected && (
                            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-accent font-medium">
                              Read <CornerDownLeft className="w-3 h-3" />
                            </span>
                          )}
                          <ArrowRight className="w-4 h-4 opacity-50" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 py-2.5 bg-surface-subtle border-t border-border flex items-center justify-between text-xs text-stone-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface rounded border border-border font-mono text-[10px]">↑</kbd>
                  <kbd className="px-1.5 py-0.5 bg-surface rounded border border-border font-mono text-[10px]">↓</kbd>
                  <span>navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface rounded border border-border font-mono text-[10px]">↵</kbd>
                  <span>select</span>
                </span>
              </div>
              <span className="text-[11px]">Monograph Editorial Search</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
