'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from './ToastContext';

interface BookmarkContextValue {
  bookmarkedIds: string[];
  isBookmarked: (id: string) => boolean;
  toggleBookmark: (id: string, postTitle?: string) => void;
  count: number;
}

const BookmarkContext = createContext<BookmarkContextValue | undefined>(undefined);

const STORAGE_KEY = 'monograph_bookmarks_v1';

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBookmarkedIds(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not read bookmarks from localStorage:', e);
    }
  }, []);

  const isBookmarked = (id: string) => {
    return bookmarkedIds.includes(id);
  };

  const toggleBookmark = (id: string, postTitle?: string) => {
    setBookmarkedIds((prev) => {
      let updated: string[];
      if (prev.includes(id)) {
        updated = prev.filter((item) => item !== id);
        showToast(
          postTitle ? `Removed "${postTitle.slice(0, 28)}…" from bookmarks` : 'Removed from bookmarks',
          'info'
        );
      } else {
        updated = [...prev, id];
        showToast(
          postTitle ? `Saved "${postTitle.slice(0, 28)}…" to reading list` : 'Saved to reading list',
          'success'
        );
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not persist bookmarks to localStorage:', e);
      }
      return updated;
    });
  };

  return (
    <BookmarkContext.Provider
      value={{
        bookmarkedIds: isMounted ? bookmarkedIds : [],
        isBookmarked,
        toggleBookmark,
        count: isMounted ? bookmarkedIds.length : 0,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
