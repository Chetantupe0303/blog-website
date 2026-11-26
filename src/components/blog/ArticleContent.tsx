'use client';

import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ArticleContentProps {
  content: string;
}

export function ArticleContent({ content }: ArticleContentProps) {
  const { showToast } = useToast();
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(index);
    showToast('Code block copied to clipboard', 'success');
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  // Parse markdown content into structured blocks (Headings, Code blocks, Blockquotes, Lists, Paragraphs)
  const blocks = React.useMemo(() => {
    const rawBlocks = content.trim().split(/\n\n+/);
    return rawBlocks;
  }, [content]);

  let codeBlockCounter = 0;

  return (
    <div className="prose prose-stone max-w-prose-article mx-auto text-foreground font-sans">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();

        // 1. Code Block ```
        if (trimmed.startsWith('```')) {
          const firstLineEnd = trimmed.indexOf('\n');
          const lang = trimmed.slice(3, firstLineEnd).trim() || 'code';
          const code = trimmed.slice(firstLineEnd + 1, trimmed.lastIndexOf('```')).trim();
          const currentCodeIndex = codeBlockCounter++;

          return (
            <div
              key={idx}
              className="my-8 rounded-xl overflow-hidden border border-stone-800 bg-[#1C1917] text-stone-200 text-sm font-mono shadow-card not-prose"
            >
              <div className="flex items-center justify-between px-4 py-2 bg-stone-900 border-b border-stone-800 text-xs text-stone-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-stone-400" />
                  <span className="font-semibold uppercase tracking-wider text-[11px] text-stone-300">
                    {lang}
                  </span>
                </div>
                <button
                  onClick={() => copyCode(code, currentCodeIndex)}
                  className="flex items-center gap-1.5 px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
                  aria-label="Copy code"
                >
                  {copiedCodeIndex === currentCodeIndex ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-[11px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 sm:p-5 overflow-x-auto">
                <pre className="m-0 p-0 font-mono text-[13px] leading-relaxed text-stone-200">
                  <code>{code}</code>
                </pre>
              </div>
            </div>
          );
        }

        // 2. Headings (H2: ##, H3: ###)
        if (trimmed.startsWith('### ')) {
          const text = trimmed.replace('### ', '');
          const id = text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-');
          return (
            <h3
              key={idx}
              id={id}
              className="font-serif font-bold text-xl sm:text-2xl mt-10 mb-4 text-foreground scroll-mt-24"
            >
              {text}
            </h3>
          );
        }

        if (trimmed.startsWith('## ')) {
          const text = trimmed.replace('## ', '');
          const id = text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-');
          return (
            <h2
              key={idx}
              id={id}
              className="font-serif font-bold text-2xl sm:text-3xl mt-12 mb-6 text-foreground scroll-mt-24 pb-2 border-b border-border/60"
            >
              {text}
            </h2>
          );
        }

        // 3. Blockquotes (> ...)
        if (trimmed.startsWith('>')) {
          const quoteLines = trimmed
            .split('\n')
            .map((l) => l.replace(/^>\s?/, ''))
            .join(' ');
          return (
            <blockquote
              key={idx}
              className="my-8 p-6 sm:p-8 bg-surface-subtle/70 rounded-r-xl border-l-4 border-accent text-foreground font-serif italic text-lg sm:text-xl leading-relaxed shadow-xs"
            >
              {quoteLines}
            </blockquote>
          );
        }

        // 4. Bullet list (- item or * item)
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const items = trimmed.split('\n').map((l) => l.replace(/^[-*]\s/, ''));
          return (
            <ul key={idx} className="my-6 space-y-2.5 list-disc pl-6 text-foreground-secondary text-base sm:text-body-lg leading-relaxed">
              {items.map((item, itemIdx) => (
                <li key={itemIdx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
              ))}
            </ul>
          );
        }

        // 5. Numbered list (1. item)
        if (/^\d+\.\s/.test(trimmed)) {
          const items = trimmed.split('\n').map((l) => l.replace(/^\d+\.\s/, ''));
          return (
            <ol key={idx} className="my-6 space-y-2.5 list-decimal pl-6 text-foreground-secondary text-base sm:text-body-lg leading-relaxed">
              {items.map((item, itemIdx) => (
                <li key={itemIdx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
              ))}
            </ol>
          );
        }

        // 6. Regular Paragraph
        return (
          <p
            key={idx}
            className="text-foreground-secondary text-base sm:text-body-lg leading-relaxed mb-6 font-sans"
            dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
          />
        );
      })}
    </div>
  );
}

// Simple inline formatter for bold, italic, code spans
function formatInlineMarkdown(str: string): string {
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="italic font-serif text-foreground">$1</em>')
    .replace(/`([^`]+)`/g, '<code class="bg-[#F3EFEA] text-stone-900 px-1.5 py-0.5 rounded text-sm font-mono border border-border">$1</code>');
}
