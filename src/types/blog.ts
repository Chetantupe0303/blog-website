export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  handle: string;
  twitter?: string;
  github?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface TOCHeading {
  id: string;
  text: string;
  level: number;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string; // Structured Markdown/MDX with headings, quotes, code, figures
  coverImage: string;
  coverImageAlt: string;
  coverCaption?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  wordCount: number;
  category: Category;
  tags: Tag[];
  author: Author;
  featured?: boolean;
  editorsPick?: boolean;
  headings: TOCHeading[];
}

export type SortOption = 'latest' | 'oldest' | 'reading-time' | 'alphabetical';

export interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedTag: string;
  sortBy: SortOption;
}
