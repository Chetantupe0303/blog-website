# MONOGRAPH — Editorial Journal for Craft, Design & Contemplative Technology

A distinctive, production-grade editorial blog engineered with Next.js (App Router), TypeScript, Tailwind CSS with design tokens in CSS custom properties, and Framer Motion.

Designed with a warm editorial / magazine feel—reading comfort comes first.

---

## Design System & Decisions

### 1. Palette & Surface Hierarchy (Light Theme Only)
- **Background (`--bg-main`):** `#FAF8F5` — Warm off-white reminiscent of archival book paper, preventing retinal glare.
- **Card Surfaces (`--bg-surface`):** `#FFFFFF` with 1px soft borders (`#EAE5DE`) and layered multi-step shadows.
- **Text:** Near-black (`#1C1917`, Stone 900) for highest readability, secondary (`#57534E`, Stone 600), muted (`#78716C`, Stone 500). All pairings exceed WCAG AA contrast (minimum 4.5:1, headings 7:1+).
- **Brand Accent (`--accent`):** Deep terracotta (`#C2410C`), with soft background tint (`#FFF7ED` / `#FFEDD5`) and hand-drawn SVG underline flourishes.

### 2. Typography & Reading Comfort
- **Headings:** *Newsreader* / *Fraunces* serif with fluid type scaling using `clamp()` for distinct editorial punch without horizontal overflow.
- **Body & UI:** *Inter* with strict line measures (max `68ch`) and generous line-height (`1.75`), optimized for sustained attention and reduced ocular fatigue.
- **Code:** *JetBrains Mono* with syntax-themed dark containers, language badges, and one-click clipboard copy.

### 3. Motion & Micro-Interactions
- Minimal sticky header that hides on scroll-down and shows on scroll-up.
- Reading progress bar pinned to the top on post pages via Framer Motion springs.
- Interactive Cmd/Ctrl+K search modal with keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).
- LocalStorage-backed bookmarking system (`useBookmarks`) and toast feedback (`useToast`).
- Full respect for `prefers-reduced-motion`.

---

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with fonts, providers, header & footer
│   │   ├── page.tsx                # Homepage (Hero, Categories, Latest Stories, Picks, Dispatch)
│   │   ├── globals.css             # Design tokens in CSS variables & utility classes
│   │   ├── not-found.tsx           # Custom editorial 404
│   │   ├── sitemap.ts              # Dynamic sitemap for SEO
│   │   ├── robots.ts               # Robots.txt configuration
│   │   ├── rss.xml/route.ts        # RSS 2.0 XML feed endpoint
│   │   ├── blog/
│   │   │   ├── page.tsx            # Full archive with live search, filters, sort & pagination
│   │   │   └── [slug]/page.tsx     # Single post with sticky TOC, progress, share, schema
│   │   ├── categories/
│   │   │   ├── page.tsx            # Category taxonomy grid
│   │   │   └── [slug]/page.tsx     # Category archive
│   │   ├── tags/
│   │   │   ├── page.tsx            # Topic cloud / index
│   │   │   └── [slug]/page.tsx     # Topic archive
│   │   ├── bookmarks/
│   │   │   └── page.tsx            # Saved reading list (localStorage synced)
│   │   ├── about/
│   │   │   └── page.tsx            # Editorial colophon & manifesto
│   │   └── contact/
│   │       └── page.tsx            # Validated correspondence form
│   ├── components/
│   │   ├── ui/                     # Button, Badge, Card, Input, Container, Skeleton
│   │   ├── layout/                 # Header, Footer, SearchModal, ReadingProgressBar, SkipLink
│   │   └── blog/                   # PostCard, FeaturedHero, TableOfContents, ShareButtons,
│   │                               # BookmarkButton, AuthorCard, PostNavigation, PostFilters,
│   │                               # NewsletterSection, ArticleContent, EmptyState
│   ├── context/
│   │   ├── ToastContext.tsx        # Toast notifications
│   │   └── BookmarkContext.tsx     # LocalStorage reading list state
│   ├── lib/
│   │   ├── posts.ts                # 9 realistic editorial monographs, categories & query helpers
│   │   └── utils.ts                # cn, formatDate, slugify
│   └── types/
│       └── blog.ts                 # Full TypeScript interfaces
├── tailwind.config.ts              # Extended Tailwind tokens & Typography plugin
├── tsconfig.json                   # Strict TypeScript compiler options
└── package.json
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```
