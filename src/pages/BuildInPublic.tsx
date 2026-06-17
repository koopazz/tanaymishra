import SEO, { generateBreadcrumbSchema } from '../components/SEO'
import SubscribeForm, { SUBSTACK_URL } from '../components/SubscribeForm'
import {
  projects,
  shippedProjects,
  shippedCount,
  totalCount,
  tierMeta,
  GOLDMINE_REPO_URL,
  type ProjectTier,
  type Project,
} from '../data/projects'

const statusLabel: Record<Project['status'], { text: string; className: string }> = {
  shipped: { text: 'Shipped', className: 'bg-black text-background' },
  building: { text: 'Building', className: 'bg-highlight border border-black' },
  queued: { text: 'Queued', className: 'border border-border text-muted' },
}

const tierOrder: ProjectTier[] = ['beginner', 'intermediate', 'advanced']

const steps = [
  { step: 'Think', blurb: 'Write what you actually want in plain English before opening Claude Code.' },
  { step: 'Ask', blurb: '"Ask me 5 questions before you build anything." Kill the assumptions early.' },
  { step: 'Plan', blurb: 'Read-only plan mode. Claude proposes; you approve before a single file changes.' },
  { step: 'Build', blurb: 'Execute against a plan you already signed off on. Fast, cheap, on-target.' },
]

export default function BuildInPublic() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      generateBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Build in Public', url: '/build-in-public' },
      ]),
      {
        '@type': 'CollectionPage',
        name: 'Building GTM Engineering in Public with Claude Code',
        description:
          'Every GTM engineering project worth building, built live with Claude Code — from a landing page to autonomous multi-agent outbound.',
        url: 'https://tanaymishra.com/build-in-public',
      },
    ],
  }

  return (
    <div className="max-w-4xl mx-auto">
      <SEO
        canonicalUrl="/build-in-public"
        title="Build in Public | GTM Engineering with Claude Code"
        description="I'm building every GTM engineering project worth building — live, in public, with Claude Code. 38 projects from landing pages to autonomous outbound agents. Follow along and get notified before each live build."
        keywords="GTM engineering, Claude Code projects, build in public, GTM automation, Claude Code GTM, lead scoring, email personalization, outbound automation, GTM engineer"
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="mb-14">
        <p className="text-sm uppercase tracking-wider text-muted mb-4">Build in Public</p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
          Every GTM engineering project worth building — live, with Claude Code.
        </h1>
        <p className="text-base md:text-lg leading-relaxed mb-4">
          {totalCount} projects across three tiers — from "ship a landing page" to "autonomous
          multi-agent outbound." Each one gets built live on stream: messy code, real decisions, every
          mistake left in. Then the prompts, notes, and reference code land in the open-source goldmine.
        </p>
        <p className="text-base md:text-lg leading-relaxed">
          I&apos;m <strong>Tanay Mishra</strong> — GTM engineer and Clay Bootcamp coach. The point
          isn&apos;t to copy my code. It&apos;s the <em>method</em>: how a non-developer gets Claude Code
          to build exactly what they need.
        </p>
      </section>

      {/* Subscribe CTA — primary */}
      <section className="bg-highlight border border-black shadow-[5px_5px_0px_#000] p-6 md:p-8 mb-16">
        <h2 className="text-2xl md:text-3xl mb-2 font-serif">Get a heads-up before every live build</h2>
        <p className="text-muted mb-6">
          Subscribe to <strong>The New GTM Engineer</strong> — the newsletter where I build the GTM
          engineer role of the future in public. No algorithm in the way, straight to your inbox.
        </p>
        <SubscribeForm source="build-in-public-hero" buttonLabel="Subscribe free" />
        <p className="text-xs text-muted mt-3">
          Join GTM, RevOps, and Sales Ops people learning to build with Claude Code.
        </p>
      </section>

      {/* The method */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-3">The method: Think → Ask → Plan → Build</h2>
        <p className="text-base leading-relaxed mb-6 text-muted">
          Every build runs on the same four-step ritual — the difference between people who ship and
          people who quit when Claude goes off the rails.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {steps.map(({ step, blurb }, i) => (
            <div key={step} className="border border-border p-5">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-serif text-2xl">{i + 1}</span>
                <h3 className="text-xl font-medium">{step}</h3>
              </div>
              <p className="text-muted text-sm">{blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shipped builds */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl">Shipped so far</h2>
          <span className="text-sm text-muted">
            {shippedCount} of {totalCount} live
          </span>
        </div>
        <div className="space-y-6">
          {shippedProjects.map((project) => (
            <div
              key={project.number}
              className="bg-white border border-black p-6 shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] transition-shadow"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-lg md:text-xl font-medium">
                  <span className="text-muted">#{project.number}</span> {project.title}
                </h3>
                <span className="text-xs font-medium px-2 py-1 bg-black text-background whitespace-nowrap">
                  Shipped
                </span>
              </div>
              <p className="text-muted text-sm mb-4">{project.description}</p>
              {project.links && (
                <div className="flex flex-wrap gap-4 text-sm">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Full roadmap */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-3">The roadmap</h2>
        <p className="text-base leading-relaxed mb-8 text-muted">
          The full list, in build order. Tiers reflect the skill needed to build, not the value
          delivered. All reference code is open-source on{' '}
          <a href={GOLDMINE_REPO_URL} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
          .
        </p>

        {tierOrder.map((tier) => {
          const meta = tierMeta[tier]
          const tierProjects = projects.filter((p) => p.tier === tier)
          return (
            <div key={tier} className="mb-10">
              <div className="mb-4">
                <h3 className="text-xl font-medium">
                  {meta.dot} {meta.label}
                </h3>
                <p className="text-sm text-muted">{meta.blurb}</p>
              </div>
              <ul className="space-y-2">
                {tierProjects.map((project) => {
                  const status = statusLabel[project.status]
                  return (
                    <li
                      key={project.number}
                      className="flex items-start gap-3 border-l-2 border-border hover:border-black pl-4 py-2 transition-colors"
                    >
                      <span className="text-muted text-sm w-6 flex-shrink-0 pt-0.5">
                        {project.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <span className="font-medium">{project.title}</span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 self-start ${status.className}`}
                          >
                            {status.text}
                          </span>
                        </div>
                        <p className="text-sm text-muted mt-1">{project.description}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </section>

      {/* Closing CTA */}
      <section className="bg-highlight border border-black p-6 md:p-8 mb-12">
        <h2 className="text-2xl md:text-3xl mb-3 font-serif">Don&apos;t miss the next build</h2>
        <p className="text-muted mb-6">
          New projects ship live every week. Subscribe and I&apos;ll tell you before each stream goes
          on — plus the prompts and reference code the moment it wraps.
        </p>
        <SubscribeForm source="build-in-public-footer" buttonLabel="Subscribe free" />
        <p className="text-sm text-muted mt-4">
          Prefer to browse first? Read the newsletter at{' '}
          <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="link">
            thenewgtmengineer.substack.com
          </a>{' '}
          or star the{' '}
          <a href={GOLDMINE_REPO_URL} target="_blank" rel="noopener noreferrer" className="link">
            goldmine repo
          </a>
          .
        </p>
      </section>
    </div>
  )
}
