import type { Metadata } from 'next';
import { Newsreader, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/context/ToastContext';
import { BookmarkProvider } from '@/context/BookmarkContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MONOGRAPH — Craft, Design & Contemplative Tech',
    template: '%s | MONOGRAPH',
  },
  description:
    'An independent editorial journal defending deep reading, quiet software architectures, and tactile craft in an era of hyper-acceleration.',
  keywords: [
    'editorial blog',
    'software craft',
    'design systems',
    'typography',
    'local-first',
    'minimalism',
    'deep work',
  ],
  authors: [{ name: 'Elena Vance' }, { name: 'Marcus Thorne' }, { name: 'Clara Sterling' }],
  creator: 'Monograph Editorial Collective',
  publisher: 'Monograph Press',
  metadataBase: new URL('https://monograph-journal.example.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://monograph-journal.example.com',
    siteName: 'MONOGRAPH',
    title: 'MONOGRAPH — Craft, Design & Contemplative Tech',
    description:
      'An independent editorial journal defending deep reading, quiet software architectures, and tactile craft in an era of hyper-acceleration.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Monograph Editorial Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MONOGRAPH — Craft, Design & Contemplative Tech',
    description:
      'An independent editorial journal defending deep reading, quiet software architectures, and tactile craft.',
    creator: '@MonographJournal',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans bg-[#FAF8F5] text-[#1C1917] antialiased selection:bg-orange-200">
        <ToastProvider>
          <BookmarkProvider>
            <SkipLink />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </BookmarkProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
