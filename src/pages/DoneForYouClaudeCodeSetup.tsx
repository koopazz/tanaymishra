import { useState } from 'react'
import SEO, { generateServiceSchema, generateFAQSchema } from '../components/SEO'

const serviceFAQs = [
  {
    question: 'What exactly do I get for $500?',
    answer: 'A fully configured Claude Code environment on your machine or server, including terminal setup, API configuration, CLAUDE.md file customized to your workflows, and MCP server connections to your existing tools. Plus 30 minutes of walkthrough training.',
  },
  {
    question: 'What about Clawdbot, Moltbot, or OpenClaw setup?',
    answer: 'Same $500 flat rate. I configure your self-hosted instance on your own infrastructure, set up authentication, configure the web interface, and connect it to your preferred LLM provider. You bring the hosting, I handle the technical setup.',
  },
  {
    question: 'Why should I pay when I could set this up myself?',
    answer: "You could. But most people spend 8-15 hours troubleshooting dependency issues, terminal configurations, and MCP connections. That's time you could spend actually using the tool. I've done 50+ installations - I know every edge case.",
  },
  {
    question: 'What does "bring your own hosting" mean?',
    answer: 'For Clawdbot/Moltbot/OpenClaw, you need a server (VPS, cloud instance, or local machine) where the software will run. I configure everything on YOUR infrastructure - you maintain full control and ownership. For Claude Code, it runs on your local machine.',
  },
  {
    question: 'How long does the setup take?',
    answer: 'Most installations are completed within 24-48 hours of receiving access. Complex enterprise setups with multiple MCP integrations may take 3-5 days.',
  },
  {
    question: 'Do you offer ongoing support?',
    answer: 'The $500 includes setup plus 7 days of troubleshooting support. For ongoing support or custom development, we can discuss a retainer arrangement.',
  },
  {
    question: 'What if the setup fails or something breaks?',
    answer: "I don't consider the job done until everything works. If something breaks during the 7-day support window, I fix it at no additional cost.",
  },
  {
    question: 'Where are you based?',
    answer: "I work remotely from Bali, Indonesia, but I've set up Claude Code and self-hosted AI assistants for clients across the US, Europe, Australia, and Asia. Time zones have never been an issue.",
  },
]

export default function DoneForYouClaudeCodeSetup() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      generateServiceSchema([
        {
          name: 'Done For You Claude Code Setup',
          description: 'Professional installation and configuration of Claude Code, including terminal setup, API configuration, CLAUDE.md customization, and MCP server connections.',
        },
        {
          name: 'Done For You Clawdbot Setup',
          description: 'Self-hosted Clawdbot installation on your infrastructure with full configuration, authentication setup, and LLM provider integration.',
        },
        {
          name: 'Done For You Moltbot Setup',
          description: 'Professional Moltbot deployment on your own servers with complete setup, web interface configuration, and security hardening.',
        },
        {
          name: 'Done For You OpenClaw Setup',
          description: 'OpenClaw installation service including server configuration, user management, and integration with your preferred AI models.',
        },
      ]),
      generateFAQSchema(serviceFAQs),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'Done For You Claude Code & AI Assistant Setup',
        description: 'Professional installation service for Claude Code, Clawdbot, Moltbot, and OpenClaw. $500 flat rate, bring your own hosting.',
        offers: {
          '@type': 'Offer',
          price: '500',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          priceValidUntil: '2026-12-31',
        },
      },
    ],
  }

  return (
    <div className="max-w-3xl mx-auto">
      <SEO
        canonicalUrl="/done-for-you-claude-code-setup"
        title="Done For You Claude Code Setup | Clawdbot, Moltbot, OpenClaw Installation Service"
        description="Skip the frustration. Get Claude Code, Clawdbot, Moltbot, or OpenClaw professionally installed and configured on your machine in 24-48 hours. $500 flat rate. Bring your own hosting."
        keywords="done for you Claude Code setup, done for you Clawdbot setup, done for you Moltbot setup, done for you OpenClaw setup, Claude Code installation service, Clawdbot installation, Moltbot installation, OpenClaw installation, self-hosted AI assistant setup, Claude Code configuration, AI coding assistant setup, professional Claude Code setup"
        ogType="article"
        article={{
          publishedTime: '2026-02-02',
          author: 'Tanay Mishra',
          section: 'Services',
          tags: ['Claude Code', 'Clawdbot', 'Moltbot', 'OpenClaw', 'AI Setup', 'Installation Service'],
        }}
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <header className="mb-12">
        <p className="text-sm text-muted uppercase tracking-wider mb-4">Done-For-You Installation Service</p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
          Stop Struggling With Claude Code Setup. Let Me Handle It.
        </h1>
        <p className="text-lg md:text-xl text-muted leading-relaxed">
          Professional installation of Claude Code, Clawdbot, Moltbot, or OpenClaw — configured exactly how you need it, in 24-48 hours.
        </p>
      </header>

      {/* Opening Pain Point */}
      <blockquote className="border-l-4 border-black pl-6 py-2 my-10 italic text-muted">
        "I've been trying to get Claude Code working for three days. The terminal keeps throwing errors, the MCP connections won't authenticate, and I still haven't written a single line of code with it."
      </blockquote>

      {/* The Problem */}
      <section className="mb-12">
        <p className="text-base leading-relaxed mb-6">
          Sound familiar? You're not alone.
        </p>
        <p className="text-base leading-relaxed mb-6">
          Every week I get messages from people who bought Claude Pro, tried to set up Claude Code, and hit a wall. Dependency conflicts. PATH issues. MCP servers that refuse to connect. Permission errors that make no sense.
        </p>
        <p className="text-base leading-relaxed mb-6">
          The same story plays out with self-hosted alternatives like <strong>Clawdbot</strong>, <strong>Moltbot</strong>, and <strong>OpenClaw</strong>. Incredible tools — if you can get them running.
        </p>
        <p className="text-base leading-relaxed">
          Meanwhile, the people who <em>do</em> have these tools working are shipping automations, building internal tools, and getting more done before lunch than you do all week.
        </p>
      </section>

      {/* Social Proof / Status */}
      <section className="bg-highlight border-2 border-black p-6 md:p-8 mb-12">
        <h2 className="text-xl md:text-2xl mb-4">While You're Debugging, They're Building</h2>
        <p className="text-muted leading-relaxed mb-4">
          The engineers, founders, and operators who figured out their AI coding setup months ago? They're not debugging anymore. They're:
        </p>
        <ul className="space-y-3 text-muted">
          <li className="flex items-start gap-3">
            <span className="text-black font-bold">-</span>
            <span>Automating tedious data processing that used to take hours</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold">-</span>
            <span>Shipping internal tools their team actually uses</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold">-</span>
            <span>Running AI agents that handle research, analysis, and code generation</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold">-</span>
            <span>Looking like wizards to everyone who doesn't understand what they're doing</span>
          </li>
        </ul>
        <p className="text-base mt-6">
          <strong>The difference between them and you isn't skill. It's setup.</strong>
        </p>
      </section>

      {/* The Offer */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">Here's What I'll Do For You</h2>
        <p className="text-base leading-relaxed mb-6">
          For a flat <strong>$500</strong>, I'll handle the entire installation and configuration — so you can skip straight to actually using these tools.
        </p>

        <div className="space-y-8">
          <div className="border border-border p-6">
            <h3 className="text-xl font-medium mb-3">Claude Code Setup</h3>
            <ul className="space-y-2 text-muted">
              <li>- Terminal environment configured correctly (Mac, Windows, or Linux)</li>
              <li>- API keys and authentication set up and tested</li>
              <li>- Custom CLAUDE.md file written for your specific workflows</li>
              <li>- MCP servers connected to your tools (Slack, GitHub, databases, etc.)</li>
              <li>- 30-minute walkthrough so you know exactly how to use it</li>
            </ul>
          </div>

          <div className="border border-border p-6">
            <h3 className="text-xl font-medium mb-3">Clawdbot / Moltbot / OpenClaw Setup</h3>
            <ul className="space-y-2 text-muted">
              <li>- Software installed on YOUR server (you bring the hosting)</li>
              <li>- Web interface configured and secured</li>
              <li>- Authentication and user management set up</li>
              <li>- Connected to your preferred LLM provider (Anthropic, OpenAI, local models)</li>
              <li>- 30-minute walkthrough of the admin panel and daily usage</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Primary CTA */}
      <section className="bg-black text-background p-6 md:p-8 mb-12 text-center shadow-[4px_4px_0px_#C0BDAD]">
        <p className="text-2xl md:text-3xl font-medium mb-4">$500 Flat Rate</p>
        <p className="text-muted mb-6">Bring your own hosting. Setup completed in 24-48 hours.</p>
        <a
          href="mailto:mail@tanaymishra.com?subject=Done%20For%20You%20Claude%20Code%20Setup&body=Hi%20Tanay%2C%0A%0AI'm%20interested%20in%20the%20done-for-you%20setup%20service.%0A%0ATool%20I%20need%20set%20up%3A%20%5BClaude%20Code%20%2F%20Clawdbot%20%2F%20Moltbot%20%2F%20OpenClaw%5D%0A%0AThanks!"
          className="inline-block bg-background text-foreground px-8 py-4 text-lg font-medium hover:bg-highlight transition-colors"
        >
          Email Me to Get Started
        </a>
        <p className="text-sm text-muted mt-4">mail@tanaymishra.com</p>
      </section>

      <hr className="border-border my-12" />

      {/* Why Pay For This */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">Why Pay $500 For Something You Could Do Yourself?</h2>
        <p className="text-base leading-relaxed mb-6">
          You could absolutely set this up yourself. I'm not gatekeeping anything.
        </p>
        <p className="text-base leading-relaxed mb-6">
          But let me ask you this: what's your time worth?
        </p>
        <p className="text-base leading-relaxed mb-6">
          The average person spends <strong>8-15 hours</strong> troubleshooting their first Claude Code or self-hosted AI setup. That's not counting the frustration, the Stack Overflow rabbit holes, and the "it worked yesterday, why is it broken now?" moments.
        </p>
        <p className="text-base leading-relaxed mb-6">
          I've done <strong>50+ installations</strong> across Mac, Windows, Linux, AWS, DigitalOcean, and random VPS providers I'd never heard of. I know every edge case. Every weird permission issue. Every dependency conflict.
        </p>
        <p className="text-base leading-relaxed">
          <strong>You pay $500. You save 10+ hours. You start using the tool tomorrow instead of next week.</strong>
        </p>
      </section>

      <hr className="border-border my-12" />

      {/* Who This Is For */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">This Is For You If...</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <span className="text-black font-bold mt-0.5">-</span>
            <span><strong>You've already tried and failed</strong> to get Claude Code or a self-hosted alternative working, and you're done wasting time on it.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold mt-0.5">-</span>
            <span><strong>You're technical enough to use these tools</strong> but don't want to spend your weekend debugging installation issues.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold mt-0.5">-</span>
            <span><strong>You value your time at more than $50/hour</strong> and would rather pay someone who's done this 50 times than figure it out from scratch.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-black font-bold mt-0.5">-</span>
            <span><strong>You want it done right the first time</strong> — with proper MCP connections, a customized CLAUDE.md, and configurations that actually match how you work.</span>
          </li>
        </ul>
      </section>

      <hr className="border-border my-12" />

      {/* About Me */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">Who Am I?</h2>
        <div className="border-l-2 border-black pl-6">
          <h3 className="text-xl font-medium mb-2">Tanay Mishra</h3>
          <p className="text-muted leading-relaxed mb-4">
            GTM Engineer. Clay Bootcamp Coach. Lindy AI Certified Partner. I've spent 10+ years in marketing automation and the last year deep in AI tooling — Claude Code, self-hosted assistants, MCP integrations, the whole ecosystem.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            I work remotely from <strong>Bali, Indonesia</strong>, but I've helped clients across the US, Europe, Australia, and Asia get their AI setups running. Time zones have never been an issue — I've built systems that work asynchronously.
          </p>
          <a
            href="https://www.linkedin.com/in/tanay-mishra-ai-automation/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block link"
          >
            Connect with me on LinkedIn
          </a>
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="bg-highlight border border-black p-6 md:p-8 mb-12 text-center">
        <p className="text-xl font-medium mb-4">Ready to stop debugging and start building?</p>
        <a
          href="mailto:mail@tanaymishra.com?subject=Done%20For%20You%20Claude%20Code%20Setup&body=Hi%20Tanay%2C%0A%0AI'm%20interested%20in%20the%20done-for-you%20setup%20service.%0A%0ATool%20I%20need%20set%20up%3A%20%5BClaude%20Code%20%2F%20Clawdbot%20%2F%20Moltbot%20%2F%20OpenClaw%5D%0A%0AThanks!"
          className="inline-block bg-black text-background px-8 py-4 text-lg font-medium hover:bg-foreground/80 transition-colors"
        >
          Email Me to Get Started
        </a>
        <p className="text-sm text-muted mt-4">$500 flat rate. 24-48 hour turnaround. 7 days of support included.</p>
      </section>

      <hr className="border-border my-12" />

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {serviceFAQs.map((faq, index) => (
            <div key={index} className="border border-border">
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium">{faq.question}</span>
                <span className={`text-muted transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {openFAQ === index && (
                <div className="px-4 pb-4 text-muted leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <hr className="border-border my-12" />

      {/* Final FOMO Section */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl mb-6">The Longer You Wait, The Further Behind You Fall</h2>
        <p className="text-base leading-relaxed mb-6">
          Every day you spend trying to figure out installation is a day you're not using the tool.
        </p>
        <p className="text-base leading-relaxed mb-6">
          Meanwhile, your competitors — the people who already have Claude Code running — are automating, building, and shipping. They're getting faster. You're staying stuck.
        </p>
        <p className="text-base leading-relaxed mb-6">
          $500 is nothing compared to the cost of falling behind.
        </p>
        <p className="text-base leading-relaxed">
          <strong>Let me handle the setup. You focus on what you actually want to build.</strong>
        </p>
      </section>

      {/* Final CTA */}
      <section className="bg-black text-background p-6 md:p-8 mb-12 text-center shadow-[4px_4px_0px_#C0BDAD]">
        <p className="text-2xl md:text-3xl font-medium mb-2">Done For You Claude Code Setup</p>
        <p className="text-lg mb-4">Clawdbot | Moltbot | OpenClaw</p>
        <p className="text-muted mb-6">$500 flat rate. You bring the hosting. I handle everything else.</p>
        <a
          href="mailto:mail@tanaymishra.com?subject=Done%20For%20You%20Claude%20Code%20Setup&body=Hi%20Tanay%2C%0A%0AI'm%20interested%20in%20the%20done-for-you%20setup%20service.%0A%0ATool%20I%20need%20set%20up%3A%20%5BClaude%20Code%20%2F%20Clawdbot%20%2F%20Moltbot%20%2F%20OpenClaw%5D%0A%0AThanks!"
          className="inline-block bg-background text-foreground px-8 py-4 text-lg font-medium hover:bg-highlight transition-colors"
        >
          Email Me: mail@tanaymishra.com
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-muted py-8 border-t border-border">
        <p>
          Built by{' '}
          <a
            href="https://www.linkedin.com/in/tanay-mishra-ai-automation/"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Tanay Mishra
          </a>
          {' '}from Bali, Indonesia
        </p>
      </footer>
    </div>
  )
}
