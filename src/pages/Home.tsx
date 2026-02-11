import { ArrowRight, Github, Zap, Terminal, Clock, FileCode, Database, BarChart3 } from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: Terminal,
      title: "Browser Automation",
      description: "Navigate sites, click buttons, fill forms, extract data. All automated.",
      benefits: "Replace Zapier ($50-500/mo) → $1-20/mo"
    },
    {
      icon: Clock,
      title: "Task Scheduling",
      description: "Run tasks on cron schedules or conditions. Set it and forget it.",
      benefits: "60-80% time savings on repetitive work"
    },
    {
      icon: FileCode,
      title: "File Operations",
      description: "Read, write, edit files. Batch process documents. Automated backups.",
      benefits: "Handle 1000s of files in seconds"
    },
    {
      icon: Database,
      title: "System Control",
      description: "Shell commands, process management, system monitoring.",
      benefits: "Full desktop automation capability"
    },
    {
      icon: BarChart3,
      title: "Cost Tracking",
      description: "Monitor API usage, token costs, task execution time.",
      benefits: "Optimize spending automatically"
    },
    {
      icon: Zap,
      title: "Error Handling",
      description: "Automatic retries, rollback support, detailed logs.",
      benefits: "99.5% uptime for critical tasks"
    }
  ];

  const useCases = [
    {
      title: "Research Database",
      description: "Scrape competitor sites daily. Extract pricing, features, releases. Auto-generate reports.",
      saved: "$4K/mo analyst time"
    },
    {
      title: "Social Media",
      description: "Schedule posts across platforms. Monitor mentions. Reply to comments. Track metrics.",
      saved: "$2K/mo agency fees"
    },
    {
      title: "Data Pipeline",
      description: "ETL workflows. Transform CSVs. Load to databases. Run analytics. Email reports.",
      saved: "$8K/mo developer time"
    },
    {
      title: "Testing & QA",
      description: "Run UI tests nightly. Check for broken links. Verify forms. Screenshot diffs.",
      saved: "$6K/mo QA time"
    }
  ];

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Hero Section */}
      <section className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-32 space-y-12">
          <div className="space-y-8 max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-tertiary border border-border-subtle">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-text-secondary">Open-source desktop automation</span>
            </div>

            {/* Headline */}
            <h1 className="text-6xl font-bold text-text-primary leading-[1.1] tracking-tight">
              Automate your desktop.
              <br />
              <span className="text-accent">Save 60-80% of your time.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-text-secondary leading-relaxed">
              AI-powered automation for browser tasks, file operations, scheduled jobs, and system control. Replace expensive SaaS tools with a single desktop app.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-text-primary">$1-20</div>
                <div className="text-sm text-text-secondary">per month</div>
              </div>
              <div className="border-l border-border-subtle" />
              <div>
                <div className="text-3xl font-bold text-text-primary">60-80%</div>
                <div className="text-sm text-text-secondary">cost reduction</div>
              </div>
              <div className="border-l border-border-subtle" />
              <div>
                <div className="text-3xl font-bold text-text-primary">100%</div>
                <div className="text-sm text-text-secondary">open-source</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-6">
              <a
                href="https://github.com/chillysbabybackribs/Clawdia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-background-primary font-semibold hover:bg-accent-hover transition-all duration-fast hover:shadow-lg hover:shadow-accent/20 active:scale-[0.98]"
              >
                <Github className="w-5 h-5" />
                View on GitHub
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/docs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border-subtle text-text-primary font-semibold hover:bg-background-tertiary hover:border-border-hover transition-all duration-fast"
              >
                Read Docs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-12">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-text-primary">What it does</h2>
            <p className="text-text-secondary text-lg">Six core capabilities that replace multiple SaaS tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-lg border border-border-subtle bg-background-secondary p-6 hover:border-accent/30 hover:bg-background-tertiary transition-all duration-normal cursor-pointer"
                >
                  <div className="mb-4 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary mb-3 leading-relaxed">{feature.description}</p>
                  <div className="text-xs text-accent font-medium">{feature.benefits}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-12">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-text-primary">Real-world use cases</h2>
            <p className="text-text-secondary text-lg">How teams are using Clawdia to save thousands per month.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-lg border border-border-subtle bg-background-secondary p-8 hover:border-accent/30 transition-all duration-normal"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-text-primary">{useCase.title}</h3>
                  <div className="text-sm font-semibold text-accent whitespace-nowrap">{useCase.saved}</div>
                </div>
                <p className="text-text-secondary leading-relaxed">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section>
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="rounded-2xl border border-border-subtle bg-gradient-to-br from-background-secondary to-background-tertiary p-12 text-center space-y-6">
            <h2 className="text-4xl font-bold text-text-primary">Ready to automate?</h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Install Clawdia, connect your Anthropic API key, and start automating in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href="https://github.com/chillysbabybackribs/Clawdia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-accent text-background-primary font-semibold hover:bg-accent-hover transition-all duration-fast hover:shadow-xl hover:shadow-accent/20 active:scale-[0.98]"
              >
                <Github className="w-5 h-5" />
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/blog"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-border-subtle text-text-primary font-semibold hover:bg-background-tertiary hover:border-border-hover transition-all duration-fast"
              >
                Read the Blog
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
