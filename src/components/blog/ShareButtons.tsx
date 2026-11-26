'use client';

import React from 'react';
import { Copy, Check, Twitter, Linkedin, Share2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ShareButtonsProps {
  title: string;
  url?: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const getShareUrl = () => {
    if (url) return url;
    if (typeof window !== 'undefined') return window.location.href;
    return '';
  };

  const copyToClipboard = async () => {
    try {
      const shareUrl = getShareUrl();
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Article link copied to clipboard', 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Could not copy link to clipboard', 'error');
    }
  };

  const shareNative = async () => {
    const shareUrl = getShareUrl();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          url: shareUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      copyToClipboard();
    }
  };

  const shareOnTwitter = () => {
    const shareUrl = encodeURIComponent(getShareUrl());
    const text = encodeURIComponent(`"${title}" via @MonographJournal`);
    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const shareOnLinkedIn = () => {
    const shareUrl = encodeURIComponent(getShareUrl());
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted mr-1">
        Share
      </span>
      <button
        onClick={copyToClipboard}
        className="p-2 rounded-lg bg-surface border border-border text-foreground-secondary hover:text-accent hover:border-stone-400 transition-colors shadow-xs"
        aria-label="Copy article link"
        title="Copy link"
      >
        {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
      </button>

      <button
        onClick={shareOnTwitter}
        className="p-2 rounded-lg bg-surface border border-border text-foreground-secondary hover:text-accent hover:border-stone-400 transition-colors shadow-xs"
        aria-label="Share on X (Twitter)"
        title="Share on X"
      >
        <Twitter className="w-4 h-4" />
      </button>

      <button
        onClick={shareOnLinkedIn}
        className="p-2 rounded-lg bg-surface border border-border text-foreground-secondary hover:text-accent hover:border-stone-400 transition-colors shadow-xs"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
      >
        <Linkedin className="w-4 h-4" />
      </button>

      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <button
          onClick={shareNative}
          className="p-2 rounded-lg bg-surface border border-border text-foreground-secondary hover:text-accent hover:border-stone-400 transition-colors shadow-xs"
          aria-label="Share via device"
          title="Share"
        >
          <Share2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
