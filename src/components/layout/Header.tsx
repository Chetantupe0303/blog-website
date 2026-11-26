'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bookmark, Menu, X, Compass, Feather } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useBookmarks } from '@/context/BookmarkContext';
import { SearchModal } from './SearchModal';

const navItems = [
  { label: 'Journal', href: '/blog' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const pathname = usePathname();
  const { count: bookmarkCount } = useBookmarks();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auto-hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-transform duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } bg-[#FAF8F5]/90 backdrop-blur-md border-b border-border/80`}
      >
        <Container>
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left: Brand Identity */}
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="group flex items-center gap-2.5 text-foreground hover:text-accent transition-colors"
                aria-label="Monograph Home"
              >
                <div className="w-8 h-8 rounded-lg bg-surface border border-border shadow-xs flex items-center justify-center text-accent group-hover:bg-accent-tint transition-colors">
                  <Feather className="w-4 h-4 text-accent" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-xl sm:text-2xl tracking-tight text-foreground leading-none">
                    MONOGRAPH
                  </span>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-foreground-muted mt-0.5">
                    Craft & Thought
                  </span>
                </div>
              </Link>

              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center gap-1 ml-4" aria-label="Main Navigation">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-3.5 py-1.5 rounded-md text-sm font-sans font-medium transition-colors ${
                        isActive
                          ? 'text-accent bg-accent-tint/60 font-semibold'
                          : 'text-foreground-secondary hover:text-foreground hover:bg-surface-subtle'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right: Actions (Search, Bookmarks, Mobile Toggle) */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Cmd+K Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border text-foreground-secondary hover:text-foreground hover:border-stone-400 text-xs sm:text-sm font-sans transition-all shadow-xs"
                aria-label="Search articles (Cmd+K)"
              >
                <Search className="w-3.5 h-3.5 text-stone-400" />
                <span className="hidden sm:inline text-stone-500">Search…</span>
                <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-mono text-stone-400 bg-surface-subtle px-1.5 py-0.5 rounded border border-border">
                  ⌘K
                </kbd>
              </button>

              {/* Bookmarks Link */}
              <Link
                href="/bookmarks"
                className={`relative p-2 rounded-lg border transition-colors ${
                  pathname === '/bookmarks'
                    ? 'border-accent bg-accent-tint text-accent'
                    : 'border-border bg-surface text-foreground-secondary hover:text-foreground hover:border-stone-400 shadow-xs'
                }`}
                aria-label={`Reading list (${bookmarkCount} saved)`}
              >
                <Bookmark className="w-4 h-4" />
                {bookmarkCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg border border-border bg-surface text-foreground hover:text-accent transition-colors"
                aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-surface border-l border-border z-50 p-6 flex flex-col justify-between shadow-dropdown md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Feather className="w-4 h-4 text-accent" />
                    <span className="font-serif font-bold text-lg">MONOGRAPH</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded text-foreground-muted hover:text-foreground"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  <Link
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-surface-subtle transition-colors"
                  >
                    Home
                  </Link>
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-surface-subtle transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/bookmarks"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-surface-subtle flex items-center justify-between"
                  >
                    <span>Reading List</span>
                    {bookmarkCount > 0 && (
                      <span className="text-xs bg-accent-tint text-accent px-2 py-0.5 rounded-full font-semibold">
                        {bookmarkCount}
                      </span>
                    )}
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-border text-xs text-foreground-muted">
                <p className="font-serif italic text-foreground mb-1">A sanctuary for deep thought.</p>
                <p>© 2026 Monograph Journal.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Live Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
