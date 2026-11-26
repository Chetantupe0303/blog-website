'use client';

import React, { useState, useEffect } from 'react';
import { TOCHeading } from '@/types/blog';
import { AlignLeft } from 'lucide-react';

interface TableOfContentsProps {
  headings: TOCHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');

  useEffect(() => {
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0% -60% 0%',
        threshold: 0,
      }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav
      className="p-5 bg-surface rounded-xl border border-border shadow-card"
      aria-label="Table of contents"
    >
      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-border/80">
        <AlignLeft className="w-4 h-4 text-accent" />
        <h4 className="font-serif font-bold text-sm tracking-wide text-foreground">
          Contents
        </h4>
      </div>

      <ul className="space-y-2 text-xs leading-normal">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li
              key={heading.id}
              className={`${heading.level === 3 ? 'pl-3' : 'pl-0'}`}
            >
              <a
                href={`#${heading.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(heading.id);
                  if (target) {
                    const yOffset = -90;
                    const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                    setActiveId(heading.id);
                  }
                }}
                className={`block py-1 transition-all duration-150 ${
                  isActive
                    ? 'text-accent font-semibold pl-2 border-l-2 border-accent'
                    : 'text-foreground-secondary hover:text-foreground pl-2 border-l-2 border-transparent hover:border-stone-300'
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
