import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { Docs } from './pages/Docs';
import './index.css';

type Page = 'home' | 'blog' | 'docs';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Handle browser navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/blog') setCurrentPage('blog');
      else if (path === '/docs') setCurrentPage('docs');
      else setCurrentPage('home');
    };

    window.addEventListener('popstate', handlePopState);
    handlePopState();

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    const paths: Record<Page, string> = {
      home: '/',
      blog: '/blog',
      docs: '/docs',
    };
    window.history.pushState(null, '', paths[page]);
  };

  // Override link clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) return;

      e.preventDefault();

      if (href === '/') handleNavigate('home');
      else if (href === '/blog') handleNavigate('blog');
      else if (href === '/docs') handleNavigate('docs');
      else if (href.startsWith('/blog/')) {
        // Blog post - not implemented yet
        console.log('Blog post:', href);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-background-primary text-text-primary flex flex-col">
      <Header />
      
      <main className="flex-1">
        {currentPage === 'home' && <Home />}
        {currentPage === 'blog' && <Blog />}
        {currentPage === 'docs' && <Docs />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
