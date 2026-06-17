// The GTM Engineering Goldmine — every project built live, in public, with Claude Code.
// Companion repo: https://github.com/Clay-Bootcamp/gtme-goldmine

export type ProjectTier = 'beginner' | 'intermediate' | 'advanced'
export type ProjectStatus = 'shipped' | 'building' | 'queued'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  number: number
  title: string
  description: string
  tier: ProjectTier
  status: ProjectStatus
  links?: ProjectLink[]
}

export const GOLDMINE_REPO_URL = 'https://github.com/Clay-Bootcamp/gtme-goldmine'

export const tierMeta: Record<ProjectTier, { label: string; dot: string; blurb: string }> = {
  beginner: {
    label: 'Beginner',
    dot: '🟢',
    blurb: 'Terminal, file ops, simple scripts, deploy. No external orchestration.',
  },
  intermediate: {
    label: 'Intermediate',
    dot: '🟡',
    blurb: 'APIs, MCPs, scheduled jobs, multi-step workflows.',
  },
  advanced: {
    label: 'Advanced',
    dot: '🔴',
    blurb: 'Multi-agent systems, autonomous loops, servers, production infra.',
  },
}

export const projects: Project[] = [
  // 🟢 Beginner
  {
    number: 1,
    title: 'Landing Page / Portfolio Website in Under an Hour',
    description:
      'Download your LinkedIn profile, generate a personal or business site, deploy free to Vercel/Netlify.',
    tier: 'beginner',
    status: 'shipped',
    links: [
      { label: 'Livestream', url: 'https://www.youtube.com/watch?v=u2F_oum4rVw' },
      { label: 'Live demo', url: 'https://genuine-rugelach-843966.netlify.app/' },
      { label: 'Code', url: `${GOLDMINE_REPO_URL}/tree/main/projects/01-landing-page` },
    ],
  },
  {
    number: 2,
    title: 'CSV Cleanup & Enrichment',
    description:
      'Dedupe, normalize fields, and run basic enrichment on messy spreadsheets. Replaces hours of manual list cleaning.',
    tier: 'beginner',
    status: 'shipped',
    links: [
      { label: 'Livestream', url: 'https://youtube.com/live/hGc3fYiSpVA' },
      { label: 'Code', url: `${GOLDMINE_REPO_URL}/tree/main/projects/02-csv-cleanup` },
    ],
  },
  {
    number: 3,
    title: 'Lead Scoring from a CSV',
    description:
      'A deterministic, CSV-only scorer that ranks a lead list against a written ICP rubric and appends score + fit label + justification.',
    tier: 'beginner',
    status: 'shipped',
    links: [
      { label: 'Livestream', url: 'https://www.youtube.com/watch?v=HdG5IxNUUc4' },
      { label: 'Code', url: `${GOLDMINE_REPO_URL}/tree/main/projects/03-lead-scoring` },
    ],
  },
  {
    number: 4,
    title: 'Sales Email Personalizer',
    description:
      'Scale one winning template across many sites: live-crawl each, ground the message in real per-site facts, and skip-and-flag when the angle can’t be verified.',
    tier: 'beginner',
    status: 'shipped',
    links: [
      { label: 'Livestream', url: 'https://youtu.be/WbAr9jErXkE' },
      { label: 'Code', url: `${GOLDMINE_REPO_URL}/tree/main/projects/04-email-personalizer` },
    ],
  },
  {
    number: 5,
    title: 'LinkedIn Content System: Inspiration + Drafting',
    description:
      'Pull top-performing posts in a niche, extract hooks and formats, and draft new posts in your voice using CLAUDE.md.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 6,
    title: 'Transcript Mining (3 Flavors)',
    description:
      'Drop sales calls, support tickets, or webinars into a Claude Project and mine them — for objections and deal-killers, for content hooks, or for a support FAQ knowledge base.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 7,
    title: 'Client / CRM Reporting Dashboard',
    description:
      'Take campaign or CRM data and produce a branded HTML dashboard with charts. No-code feel.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 8,
    title: 'Claude Code Controls Google Chrome',
    description:
      'Headless browser tasks — including the "grab hidden YouTube channel emails" trick.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 9,
    title: 'Build n8n Workflows With Claude Code',
    description:
      'Use Claude Code to scaffold and edit n8n flows instead of clicking through the GUI.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 10,
    title: 'Edit a Video with Claude Code (FFmpeg)',
    description:
      'Trim, caption, and splice clips by talking to Claude Code instead of learning FFmpeg syntax.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 11,
    title: 'Deanonymize Website Visitors → Warm Email',
    description:
      'RB2B-style visitor identification → research → semi-cold-semi-warm outreach.',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 12,
    title: 'Apify / Firecrawl Web Scraping',
    description:
      'Pull public directory and map data at scale for lead lists (incl. Google Maps via Serper/RapidAPI).',
    tier: 'beginner',
    status: 'queued',
  },
  {
    number: 13,
    title: 'ICP Scoring & Account Qualification Machine',
    description:
      'Account-level fit scoring + enrichment + ranking in one workflow.',
    tier: 'beginner',
    status: 'queued',
  },

  // 🟡 Intermediate
  {
    number: 14,
    title: 'Job Posting Scraper → Sequence Add',
    description:
      'Track hiring signals, scrape hiring managers, and auto-add them to outreach sequences. The cleanest signal-based outbound play.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 15,
    title: 'Deep Prospect Research Agent (Exa MCP)',
    description:
      'Person/company name in → deep research out: news, funding, hiring signals, exec moves, recent activity.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 16,
    title: 'Signal-Based Outbound Engine',
    description:
      'Monitor hiring, funding, tech-stack changes, and leadership moves. Score and prioritize accounts automatically.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 17,
    title: 'Trello / Project Tool Controller',
    description:
      'Create cards, move tasks, and comment from the terminal via MCP.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 18,
    title: 'Pipeline Hygiene Automation',
    description:
      'A weekly job that flags stale deals, suggests next actions, and surfaces forecast risk.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 19,
    title: 'Proactive Churn Detection',
    description:
      'Monitor usage drops, support-ticket spikes, and payment issues. Assign risk scores and alert CS.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 20,
    title: 'Content Engine from Conversations & Webinars',
    description:
      'Ingest sales/support calls or webinars → blog posts, LinkedIn content, customer success docs, email sequences.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 21,
    title: 'Playwright Browser Automation',
    description:
      'Form filling, data extraction, and screenshots for sites without APIs.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 22,
    title: 'Daily Website Observer → Slack Alerts',
    description:
      'Crawl target accounts daily, diff for meaningful changes, and post outreach angles to Slack.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 23,
    title: 'LinkedIn People/Company Watchlist → Slack Digest',
    description:
      'Track job changes, posts, and company updates across a watchlist; daily "why this matters" digest.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 24,
    title: 'AI Phone Call Handler',
    description:
      'A voice agent for scheduling, confirmations, and basic inquiries. Async phone calls.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 25,
    title: 'AI News Daily Digest (Cron)',
    description:
      'A scheduled job that monitors AI/industry developments and posts a signal-not-noise summary.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 26,
    title: 'Slack → OpenAI → Notion Content Pipeline',
    description:
      'The classic three-stage workflow: a Slack message triggers the run, OpenAI structures it, and the output lands as a Notion draft.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 27,
    title: 'Claude Code as Proactive Project Manager',
    description:
      'Claude Code tracks projects, nudges you, and surfaces blockers (likely needs OpenClaw / async loop).',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 28,
    title: 'Attio Invisible CRM',
    description:
      'Auto-populate fields by stage, detect data decay, flag stale deals, and generate loss reasons from calls — directly in Attio.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 29,
    title: 'Copywriting Agent (Your Voice, No Slop)',
    description:
      'A general-purpose copywriter trained on your own writing — emails, LinkedIn, blog, landing pages — same voice, no AI tells.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 30,
    title: 'Automate Client Onboarding',
    description:
      'Intake forms, onboarding docs, project scaffolding, and client briefs in one chain.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 31,
    title: 'Social Listening & Content Gap Finder',
    description:
      'Track competitor C-suite LinkedIn activity and surface content gaps and engagement opportunities.',
    tier: 'intermediate',
    status: 'queued',
  },
  {
    number: 32,
    title: 'Claude Code + Clay: Programmable Tables',
    description:
      'Use Claude Code to launch, optimize, and run Clay tables. The bridge between the Clay GUI and code.',
    tier: 'intermediate',
    status: 'queued',
  },

  // 🔴 Advanced
  {
    number: 33,
    title: 'Cold Email Machine',
    description:
      'A multi-agent pipeline: research → qualify → write → send. Give Claude Code an ICP doc, get back validated leads with verified contacts.',
    tier: 'advanced',
    status: 'queued',
  },
  {
    number: 34,
    title: 'Build Your Own Workflow Orchestration',
    description:
      'Roll your own orchestrator, or wire Claude Code into n8n/Trigger.dev as the "brain" with retry, observability, and self-healing.',
    tier: 'advanced',
    status: 'queued',
  },
  {
    number: 35,
    title: 'Webhook Receiver Server',
    description:
      'A server that listens for external webhooks and kicks off Claude Code workflows.',
    tier: 'advanced',
    status: 'queued',
  },
  {
    number: 36,
    title: 'Customer Listening Engine → Product Roadmap',
    description:
      'Ingest support, calls, and CRM notes; extract feature requests; auto-populate the roadmap.',
    tier: 'advanced',
    status: 'queued',
  },
  {
    number: 37,
    title: 'Async Project Architect (Background Agents)',
    description:
      'Long-running agents that monitor repos, run competitive research, and prep morning briefings while you sleep.',
    tier: 'advanced',
    status: 'queued',
  },
  {
    number: 38,
    title: 'Agents SDK for Your Business',
    description:
      'Custom agents built on the Anthropic Agents SDK for internal company workflows.',
    tier: 'advanced',
    status: 'queued',
  },
]

export const shippedProjects = projects.filter((p) => p.status === 'shipped')
export const shippedCount = shippedProjects.length
export const totalCount = projects.length
