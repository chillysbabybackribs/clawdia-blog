import { Github, Twitter } from 'lucide-react';

export function Footer() {
  const links = {
    product: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: 'Docs', href: '/docs' }
    ],
    connect: [
      { label: 'GitHub', href: 'https://github.com/chillysbabybackribs/Clawdia', external: true },
      { label: 'Twitter', href: 'https://x.com/Blackdogatlanta', external: true }
    ]
  };

  return (
    <footer className="border-t border-border-subtle bg-background-primary">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-text-primary">clawdia</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Open-source desktop automation powered by AI. Replace expensive SaaS tools with a single app.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/chillysbabybackribs/Clawdia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-background-tertiary border border-border-subtle flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-fast"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Blackdogatlanta"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-background-tertiary border border-border-subtle flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-fast"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Product</h4>
            <ul className="space-y-3">
              {links.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-fast"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Connect</h4>
            <ul className="space-y-3">
              {links.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-fast"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/docs#getting-started"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-fast"
                >
                  Getting Started
                </a>
              </li>
              <li>
                <a
                  href="/docs#api"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-fast"
                >
                  API Reference
                </a>
              </li>
              <li>
                <a
                  href="/docs#examples"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-fast"
                >
                  Examples
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-tertiary">
            © 2026 Clawdia. Open-source under MIT License.
          </p>
          <p className="text-sm text-text-tertiary">
            Built with Claude Sonnet 4.5
          </p>
        </div>
      </div>
    </footer>
  );
}
