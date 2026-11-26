'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Mail, CheckCircle2, Send, MessageSquare, Clock, MapPin, Feather } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface FormState {
  name: string;
  email: string;
  subject: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    topic: 'essay-pitch',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a concise subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please write your message or essay pitch.';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Please provide a bit more context (at least 20 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      showToast('Please fix the errors in the form.', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission to editorial inbox
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast('Your message has been delivered to the editors.', 'success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        topic: 'essay-pitch',
        message: '',
      });
    }, 900);
  };

  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            <Feather className="w-3.5 h-3.5" />
            <span>Correspondence</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Send a Dispatch to the Editors
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-foreground-secondary leading-relaxed">
            We welcome essay proposals, typographic critiques, letters to the editor, and quiet reflections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border shadow-card">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-accent-tint border border-orange-200 flex items-center justify-center mx-auto mb-4 text-accent">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-foreground mb-2">
                    Dispatch Received
                  </h3>
                  <p className="text-sm text-foreground-secondary max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for writing. Our editors read all correspondence manually. We typically reply within three to five working days.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsSuccess(false)}
                  >
                    Send another dispatch
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      id="name"
                      label="Your Name"
                      placeholder="e.g. Robin Banks"
                      value={formData.name}
                      error={errors.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      required
                    />

                    <Input
                      id="email"
                      type="email"
                      label="Email Address"
                      placeholder="e.g. robin@domain.com"
                      value={formData.email}
                      error={errors.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-foreground-secondary mb-1.5"
                    >
                      Nature of Inquiry
                    </label>
                    <select
                      id="topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                    >
                      <option value="essay-pitch">Propose an Essay / Monograph</option>
                      <option value="reader-reflection">Letter to the Editor</option>
                      <option value="typographic-note">Typographic & Design Feedback</option>
                      <option value="general-inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <Input
                    id="subject"
                    label="Subject"
                    placeholder="Brief synopsis of your thought"
                    value={formData.subject}
                    error={errors.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    required
                  />

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-foreground-secondary mb-1.5"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      placeholder="Share your thoughts, outline, or thesis here..."
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-surface border text-foreground placeholder:text-stone-400 text-sm font-sans transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent ${
                        errors.message ? 'border-red-500' : 'border-border hover:border-stone-400'
                      }`}
                      required
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    <span>Deliver to Editorial Desk</span>
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Context Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-surface border border-border shadow-card space-y-4">
              <h3 className="font-serif font-bold text-lg text-foreground">
                Editorial Etiquette
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                We read every letter carefully. If proposing an essay, please include a 2-3 paragraph outline, target word count (typically 1,200 to 2,000 words), and why the thesis aligns with durable craft or contemplative technology.
              </p>
              <div className="flex items-center gap-2 text-xs text-foreground-muted pt-2 border-t border-border">
                <Clock className="w-3.5 h-3.5 text-accent" />
                <span>Typical review time: 3–5 business days</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border shadow-card space-y-3 text-xs text-foreground-secondary">
              <div className="flex items-center gap-2 text-foreground font-semibold uppercase tracking-wider text-[11px]">
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>Direct Correspondence</span>
              </div>
              <p className="font-mono text-foreground">
                editor@monograph-journal.example.com
              </p>
              <p className="text-foreground-muted">
                PGP Key Fingerprint: 4E91 B28D 771F 93C4
              </p>
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border shadow-card space-y-3 text-xs text-foreground-secondary">
              <div className="flex items-center gap-2 text-foreground font-semibold uppercase tracking-wider text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>The Printing House</span>
              </div>
              <p className="leading-relaxed">
                Monograph Press Collective<br />
                42 Gutenberg Way, Sanctuary Quarter<br />
                Edinburgh, Scotland
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
