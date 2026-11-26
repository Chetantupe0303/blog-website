'use client';

import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Inline RFC email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMessage('Please provide a valid email format (e.g. name@domain.com).');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Simulate reliable dispatch submission
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 800);
  };

  return (
    <section id="newsletter" className="my-16 sm:my-24">
      <div className="relative rounded-2xl bg-surface border border-border p-8 sm:p-12 lg:p-16 shadow-card overflow-hidden">
        {/* Subtle decorative background watermarks */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-accent-tint/50 pointer-events-none blur-2xl" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-stone-100/70 pointer-events-none blur-2xl" />

        <div className="relative max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-tint border border-orange-200/80 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>The Fortnightly Dispatch</span>
          </div>

          <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-foreground mb-4">
            Curated reflections delivered to your sanctuary.
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary mb-8 leading-relaxed">
            Every other Sunday morning. Zero promotional noise, zero sponsors. Just two essays on digital craft, quiet software, and contemplative living.
          </p>

          {status === 'success' ? (
            <div className="p-6 bg-accent-tint border border-orange-200 rounded-xl flex items-center justify-center gap-3 text-foreground animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <div className="text-left">
                <p className="font-medium text-sm">You are on the dispatch ledger.</p>
                <p className="text-xs text-foreground-secondary mt-0.5">
                  We look forward to writing to you this coming Sunday.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Enter your personal email…"
                  aria-label="Email address for dispatch"
                  disabled={status === 'loading'}
                  className={`w-full px-4 py-3 rounded-lg bg-surface border text-sm text-foreground placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all ${
                    status === 'error' ? 'border-red-500' : 'border-border hover:border-stone-400'
                  }`}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={status === 'loading'}
                className="whitespace-nowrap px-6 h-12"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </form>
          )}

          {status === 'error' && (
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-red-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <p className="text-[11px] text-foreground-muted mt-4">
            Unsubscribe anytime with a single click. We honor your cognitive sanctuary and never share data.
          </p>
        </div>
      </div>
    </section>
  );
}
