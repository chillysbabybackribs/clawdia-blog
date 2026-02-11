export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  readTime: number;
  featured: boolean;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}
