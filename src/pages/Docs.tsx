import { Terminal, Zap, Clock, FileCode, Github, BookOpen, Code, Wrench } from 'lucide-react';

export function Docs() {
  const quickLinks = [
    { icon: Github, label: 'GitHub Repo', href: 'https://github.com/chillysbabybackribs/Clawdia', external: true },
    { icon: BookOpen, label: 'Getting Started', href: '#getting-started', external: false },
    { icon: Code, label: 'API Reference', href: '#api', external: false },
    { icon: Wrench, label: 'Examples', href: '#examples', external: false }
  ];

  const features = [
    {
      icon: Terminal,
      title: 'Browser Automation',
      description: 'Navigate, click, fill forms, extract data. Uses Claude\'s browser tools—no selectors.',
      code: `task_create({
  trigger_type: "scheduled",
  trigger_config: "0 9 * * *",
  execution_prompt: "Check Gmail, reply to urgent emails"
})`
    },
    {
      icon: Clock,
      title: 'Task Scheduling',
      description: 'Cron schedules, one-time runs, condition-based triggers. Approval modes, cost tracking.',
      code: `task_create({
  trigger_type: "condition",
  trigger_config: "disk_percent > 90",
  execution_prompt: "Alert via Slack, cleanup temp files"
})`
    },
    {
      icon: FileCode,
      title: 'File Operations',
      description: 'Read, write, edit, batch process. Full filesystem access with rollback support.',
      code: `file_write({
  path: "report.csv",
  content: csvData
})`
    }
  ];

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <section className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl font-bold text-text-primary">Documentation</h1>
            <p className="text-xl text-text-secondary">
              Everything you need to install, configure, and automate with Clawdia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="flex flex-col items-center gap-3 p-6 rounded-lg border border-border-subtle bg-background-secondary hover:border-accent/30 hover:bg-background-tertiary transition-all duration-normal group"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-text-primary">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section id="getting-started" className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-8">
          <h2 className="text-3xl font-bold text-text-primary">Getting Started</h2>
          
          <div className="space-y-6">
            <div className="rounded-lg border border-border-subtle bg-background-secondary p-8">
              <h3 className="text-xl font-semibold text-text-primary mb-4">1. Install</h3>
              <div className="bg-background-primary rounded-lg p-4 font-mono text-sm text-text-secondary border border-border-subtle">
                git clone https://github.com/chillysbabybackribs/Clawdia.git<br/>
                cd Clawdia<br/>
                npm install<br/>
                npm start
              </div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-background-secondary p-8">
              <h3 className="text-xl font-semibold text-text-primary mb-4">2. Configure API Key</h3>
              <p className="text-text-secondary mb-4">Add your Anthropic API key in Settings. Get one at console.anthropic.com</p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Cost: $1-20/month for typical usage</span>
              </div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-background-secondary p-8">
              <h3 className="text-xl font-semibold text-text-primary mb-4">3. Create Your First Task</h3>
              <p className="text-text-secondary mb-4">Use natural language to describe what you want automated:</p>
              <div className="bg-background-primary rounded-lg p-4 text-sm text-text-secondary border border-border-subtle">
                "Check Hacker News every morning at 9am for posts about AI agents. If any post has 100+ points, send me a Slack message with the link."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Concepts */}
      <section id="concepts" className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-12">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold text-text-primary">Core Concepts</h2>
            <p className="text-text-secondary text-lg">Three main capabilities that power all automation.</p>
          </div>

          <div className="space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-lg border border-border-subtle bg-background-secondary p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-text-primary mb-2">{feature.title}</h3>
                      <p className="text-text-secondary">{feature.description}</p>
                    </div>
                  </div>
                  <div className="bg-background-primary rounded-lg p-4 font-mono text-sm text-text-secondary border border-border-subtle overflow-x-auto">
                    <pre>{feature.code}</pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* API Reference */}
      <section id="api" className="border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-8">
          <h2 className="text-3xl font-bold text-text-primary">API Reference</h2>
          
          <div className="rounded-lg border border-border-subtle bg-background-secondary p-8">
            <h3 className="text-xl font-semibold text-text-primary mb-4">task_create</h3>
            <p className="text-text-secondary mb-6">Create a persistent task that runs on a schedule or condition.</p>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-2">Parameters:</h4>
                <div className="bg-background-primary rounded-lg p-4 border border-border-subtle space-y-2 text-sm">
                  <div><span className="text-accent font-mono">trigger_type</span> <span className="text-text-tertiary">string</span> — "scheduled", "one_time", or "condition"</div>
                  <div><span className="text-accent font-mono">trigger_config</span> <span className="text-text-tertiary">string</span> — Cron expression or condition</div>
                  <div><span className="text-accent font-mono">execution_prompt</span> <span className="text-text-tertiary">string</span> — What to do when task runs</div>
                  <div><span className="text-accent font-mono">approval_mode</span> <span className="text-text-tertiary">string</span> — "auto" or "approve_always"</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-2">Example:</h4>
                <div className="bg-background-primary rounded-lg p-4 font-mono text-sm text-text-secondary border border-border-subtle overflow-x-auto">
                  <pre>{`task_create({
  description: "Daily backup",
  trigger_type: "scheduled",
  trigger_config: "0 2 * * *",
  execution_prompt: "Backup ~/Documents to ~/Backups",
  approval_mode: "auto"
})`}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section id="examples">
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-8">
          <h2 className="text-3xl font-bold text-text-primary">Examples</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-border-subtle bg-background-secondary p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Email Monitoring</h3>
              <p className="text-sm text-text-secondary mb-4">Check Gmail every 5 minutes for urgent emails and auto-reply.</p>
              <div className="text-xs text-accent font-medium">Saves 2-3 hours/week</div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-background-secondary p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Social Media Scheduler</h3>
              <p className="text-sm text-text-secondary mb-4">Post to Twitter, LinkedIn, Reddit on schedule with approval.</p>
              <div className="text-xs text-accent font-medium">Replaces $50/mo tools</div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-background-secondary p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Competitor Monitoring</h3>
              <p className="text-sm text-text-secondary mb-4">Scrape competitor sites daily, track pricing/feature changes.</p>
              <div className="text-xs text-accent font-medium">$4K/mo analyst savings</div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-background-secondary p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Data Pipeline</h3>
              <p className="text-sm text-text-secondary mb-4">ETL workflows: transform CSVs, load to DB, email reports.</p>
              <div className="text-xs text-accent font-medium">$8K/mo dev savings</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
