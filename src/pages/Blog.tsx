import { useState } from 'react';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Why We Built Clawdia: The Cost of SaaS Automation',
    excerpt: 'Zapier costs $50-500/mo. Make costs $29-299/mo. For basic automation. We built Clawdia to run the same workflows for $1-20/mo using Claude API. Here\'s how.',
    date: '2026-02-10',
    readTime: '8 min',
    category: 'Product',
    slug: 'why-we-built-clawdia'
  },
  {
    id: '2',
    title: 'Browser Automation Without Puppeteer: How Clawdia Works',
    excerpt: 'Most automation tools use Puppeteer or Selenium. Clawdia uses Claude with browser tools. No selectors to break. No wait conditions to tune. Just natural language.',
    date: '2026-02-08',
    readTime: '12 min',
    category: 'Technical',
    slug: 'browser-automation-without-puppeteer'
  },
  {
    id: '3',
    title: 'Task Scheduling at Desktop Scale: Cron for AI Agents',
    excerpt: 'We built a task scheduler that runs AI agents on cron schedules. Approval modes, cost tracking, error handling, rollback support. All built-in.',
    date: '2026-02-05',
    readTime: '10 min',
    category: 'Technical',
    slug: 'task-scheduling-for-ai-agents'
  },
  {
    id: '4',
    title: 'Open-Source AI Desktop Tools: Market Analysis 2026',
    excerpt: 'We analyzed 47 AI desktop tools. Most are closed-source, cloud-only, or require API proxies. Only 3 run fully local. Here\'s what we learned.',
    date: '2026-02-01',
    readTime: '15 min',
    category: 'Research',
    slug: 'ai-desktop-tools-market-analysis-2026'
  }
];

export function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(blogPosts.map(post => post.category)))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <section className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl font-bold text-text-primary">Blog</h1>
            <p className="text-xl text-text-secondary">
              Insights on desktop automation, AI agents, cost optimization, and open-source development.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-background-secondary border border-border-subtle text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-fast ${
                    selectedCategory === category
                      ? 'bg-accent text-background-primary'
                      : 'bg-background-secondary border border-border-subtle text-text-secondary hover:bg-background-tertiary hover:text-text-primary'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-text-secondary text-lg">No posts found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {filteredPosts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-lg border border-border-subtle bg-background-secondary p-8 hover:border-accent/30 hover:bg-background-tertiary transition-all duration-normal"
                >
                  <div className="space-y-4">
                    {/* Category Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                      <span className="text-xs font-semibold text-accent">{post.category}</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-text-primary group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-text-secondary leading-relaxed">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-text-tertiary">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                      <div className="ml-auto flex items-center gap-1.5 text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Read more</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="rounded-2xl border border-border-subtle bg-gradient-to-br from-background-secondary to-background-tertiary p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold text-text-primary">Get updates</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              New posts on automation, AI agents, and cost optimization. No spam, unsubscribe anytime.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-lg bg-background-primary border border-border-subtle text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent/50 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-accent text-background-primary font-semibold hover:bg-accent-hover transition-all duration-fast hover:shadow-lg hover:shadow-accent/20 active:scale-[0.98]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
