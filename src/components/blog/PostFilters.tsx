'use client';

import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { Category, Tag, SortOption } from '@/types/blog';

interface PostFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  tags: Tag[];
  selectedTag: string;
  onTagChange: (slug: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  totalCount: number;
}

export function PostFilters({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  tags,
  selectedTag,
  onTagChange,
  sortBy,
  onSortChange,
  onReset,
  hasActiveFilters,
  totalCount,
}: PostFiltersProps) {
  return (
    <div className="space-y-6 mb-10 pb-8 border-b border-border">
      {/* Top Row: Search Input and Sort Selector */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search articles by title, excerpt or topic…"
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
            aria-label="Filter articles by text"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Selector & Reset */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-stone-400 hidden sm:block" />
            <label htmlFor="sort-selector" className="text-xs text-foreground-muted font-medium">
              Sort by:
            </label>
            <select
              id="sort-selector"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-2 rounded-lg bg-surface border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer"
            >
              <option value="latest">Latest first</option>
              <option value="oldest">Oldest first</option>
              <option value="reading-time">Reading time</option>
              <option value="alphabetical">Title (A-Z)</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-xs text-accent hover:underline font-medium inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => onCategoryChange('')}
          className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
            selectedCategory === ''
              ? 'bg-foreground text-surface font-semibold shadow-xs'
              : 'bg-surface text-foreground-secondary hover:text-foreground border border-border hover:border-stone-400'
          }`}
        >
          All Themes ({totalCount})
        </button>
        {categories.map((c) => {
          const isSelected = selectedCategory === c.slug;
          return (
            <button
              key={c.id}
              onClick={() => onCategoryChange(isSelected ? '' : c.slug)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-accent text-white font-semibold shadow-xs'
                  : 'bg-surface text-foreground-secondary hover:text-foreground border border-border hover:border-stone-400'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {/* Tags Filter Row */}
      <div className="flex items-center gap-1.5 flex-wrap text-xs">
        <span className="text-foreground-muted mr-1 font-medium">Tags:</span>
        {tags.map((t) => {
          const isSelected = selectedTag === t.slug;
          return (
            <button
              key={t.id}
              onClick={() => onTagChange(isSelected ? '' : t.slug)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                isSelected
                  ? 'bg-accent-tint text-accent border border-accent/40 font-semibold'
                  : 'text-stone-600 hover:text-foreground hover:bg-surface-subtle'
              }`}
            >
              #{t.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
