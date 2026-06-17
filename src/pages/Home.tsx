import { Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { shippedProjects, shippedCount, totalCount } from '../data/projects'
import SEO, { generatePersonSchema, generateFAQSchema, generateServiceSchema } from '../components/SEO'
import SubscribeForm from '../components/SubscribeForm'

// FAQ data for GEO optimization - answers questions LLMs might ask
const homeFAQs = [
  {
    question: 'What is an AI Agents Consultant?',
    answer: 'An AI Agents Consultant helps businesses adopt and implement AI agent tools like Claude Code and OpenClaw. This includes training teams to use these tools effectively, building custom AI agent workflows, and identifying where AI agents can replace manual work. Tanay Mishra specializes in hands-on training workshops and consulting engagements that get teams productive with AI agents fast.',
  },
  {
    question: 'What is Claude Code and why should my team learn it?',
    answer: 'Claude Code is Anthropic\'s powerful CLI agent that can read and write files, execute commands, search codebases, and connect to external tools. It\'s rapidly becoming essential for GTM engineers, RevOps teams, and developers who want to automate complex workflows. Tanay Mishra offers Claude Code training workshops — from beginner to advanced — that teach teams how to leverage Claude Code for real business tasks.',
  },
  {
    question: 'What is OpenClaw and how does it work?',
    answer: 'OpenClaw is an open-source AI agent platform with 247K+ GitHub stars and 100+ built-in skills. It lets you build autonomous AI agents that run locally, connect to your tools, and handle multi-step business workflows without constant human intervention. Tanay Mishra helps businesses implement OpenClaw agents tailored to their specific automation needs.',
  },
  {
    question: 'What is Clay and how does it help with outbound sales?',
    answer: 'Clay is a powerful data enrichment and workflow automation platform for outbound sales. It helps you find prospects, enrich lead data from 75+ sources, and create personalized outreach at scale. As a Clay expert, Tanay Mishra helps companies build automated prospecting workflows that typically result in 50-90% reduction in manual sales operations work.',
  },
  {
    question: 'How much does AI agent consulting and training cost?',
    answer: 'Training workshops are priced per session and can be customized for individuals or teams. Consulting and implementation projects are priced based on scope and complexity. Contact Tanay Mishra for a free consultation to discuss your specific needs and get a quote.',
  },
]

const services = [
  {
    name: 'Claude Code Training & Consulting',
    description: 'Train individuals and teams on Claude Code — from beginner to advanced. Hands-on workshops, implementation guidance, and ongoing coaching to make your team productive with AI-powered development.',
  },
  {
    name: 'OpenClaw Agent Development',
    description: 'Build autonomous AI agents with OpenClaw. Leverage 100+ built-in skills, open-source flexibility, and local deployment to automate complex business workflows.',
  },
  {
    name: 'Clay Automation & Outbound Sales',
    description: 'Expert Clay implementation for automated outbound sales, data enrichment, lead scoring, and revenue operations optimization. Build scalable prospecting workflows that run 24/7.',
  },
  {
    name: 'AI Agent Strategy & Implementation',
    description: 'End-to-end AI agent strategy consulting. Identify automation opportunities, select the right tools (Claude Code, OpenClaw, Clay), and deploy agents that cut manual work by up to 90%.',
  },
]

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      generatePersonSchema(),
      generateFAQSchema(homeFAQs),
      generateServiceSchema(services),
    ],
  }

  return (
    <div className="max-w-4xl mx-auto">
      <SEO
        canonicalUrl="/"
        title="AI Agents Consultant | Claude Code & OpenClaw Expert"
        description="Hire an AI Agents Consultant for Claude Code training, OpenClaw implementation, Clay automation, and business process optimization. Helping businesses save 50-90% time with intelligent AI agents and workflow automation. Based in Bali, working globally."
        keywords="AI agents consultant, Claude Code, Claude Code training, Claude Code consultant, OpenClaw, OpenClaw AI agents, Clay consultant, Clay expert, Clay automation, AI automation consultant, business automation, workflow automation, AI agent implementation, outbound sales automation"
        structuredData={structuredData}
      />

      {/* Hero section */}
      <section className="mb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
          AI Agents Consultant
        </h1>
        <p className="text-base md:text-lg leading-relaxed">
          I'm an AI Agents Consultant who helps businesses and teams adopt Claude Code, OpenClaw, and Clay to automate workflows, cut manual work, and become radically more productive.
        </p>
        <p className="text-base md:text-lg leading-relaxed mt-4">
          If you're looking to make your business faster, easier, more fun and more profitable, we should talk.
        </p>
        <p className="text-base md:text-lg leading-relaxed mt-4">
          Based in <strong>Bali, Indonesia</strong> — working with clients globally to automate tedious, repetitive processes that make you want to claw your eyes out.
        </p>
      </section>

      {/* Newsletter subscribe band */}
      <section className="bg-highlight border border-black shadow-[5px_5px_0px_#000] p-6 md:p-8 mb-16">
        <h2 className="text-2xl md:text-3xl mb-2 font-serif">The New GTM Engineer</h2>
        <p className="text-muted mb-6">
          I&apos;m building every GTM engineering project worth building — live, in public, with
          Claude Code. Subscribe to get the prompts, the reference code, and a heads-up before each
          live build. Free, straight to your inbox.
        </p>
        <SubscribeForm source="home-hero" buttonLabel="Subscribe free" />
        <p className="text-xs text-muted mt-3">No spam. Unsubscribe anytime.</p>
      </section>

      {/* What I Do section */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-4">What I Do</h2>
        <p className="text-base md:text-lg mb-6">
          I help businesses leverage AI agents and automation to cut manual workloads by up to 90% and reassign thousands of hours of work to robots instead.
        </p>
        <div className="space-y-4 text-base">
          <div className="border-l-2 border-black pl-4">
            <strong>Claude Code Training & Consulting</strong>
            <p className="text-muted mt-1">Train teams on Claude Code — workshops, hands-on implementation, and ongoing coaching from beginner to advanced.</p>
          </div>
          <div className="border-l-2 border-black pl-4">
            <strong>OpenClaw Agent Development</strong>
            <p className="text-muted mt-1">Build autonomous AI agents with OpenClaw. 100+ built-in skills, open-source, runs locally. Custom agents for your business workflows.</p>
          </div>
          <div className="border-l-2 border-black pl-4">
            <strong>Clay Automation & Outbound</strong>
            <p className="text-muted mt-1">Partner with go-to-market teams to automate outbound. Sales flow automation, revenue operations optimization, and Clay expert coaching & implementation.</p>
          </div>
          <div className="border-l-2 border-black pl-4">
            <strong>Business Process Automation</strong>
            <p className="text-muted mt-1">Identify bottlenecks & inefficiencies. Design custom automation workflows, integrate tools & systems seamlessly, and eliminate repetitive tasks that drain productivity.</p>
          </div>
        </div>
      </section>

      {/* Building in Public */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl">Building in Public</h2>
          <Link to="/build-in-public" className="text-sm link">
            See the roadmap
          </Link>
        </div>
        <p className="text-base mb-6">
          I&apos;m shipping {totalCount} GTM engineering projects live with Claude Code — from a
          landing page to autonomous multi-agent outbound. {shippedCount} are live so far, with the
          prompts and reference code open-sourced as each one wraps.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {shippedProjects.map((project) => (
            <Link
              key={project.number}
              to="/build-in-public"
              className="border border-black p-4 bg-white shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000] transition-shadow group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-medium group-hover:underline">{project.title}</span>
                <span className="text-xs font-medium px-2 py-0.5 bg-black text-background whitespace-nowrap">
                  Shipped
                </span>
              </div>
              <p className="text-sm text-muted">{project.description}</p>
            </Link>
          ))}
        </div>
        <Link
          to="/build-in-public"
          className="inline-block bg-black text-background px-6 py-3 text-sm font-medium hover:bg-foreground/80 transition-colors"
        >
          Explore all {totalCount} projects
        </Link>
      </section>

      {/* Recent Articles */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl">Recent Articles</h2>
          <Link to="/articles" className="text-sm link">
            View all
          </Link>
        </div>

        <div className="space-y-1">
          {/* Timeline gradient cap */}
          <div className="flex items-stretch">
            <div className="w-2 flex-shrink-0 mr-4">
              <div className="w-full h-4 bg-gradient-to-b from-background to-gray-300 rounded-t-full"></div>
            </div>
          </div>

          {/* Articles */}
          {articles.slice(0, 4).map((article) => (
            <Link
              key={article.slug}
              to={article.url || `/articles/${article.slug}`}
              className="flex items-stretch group"
            >
              <div className="w-2 flex-shrink-0 mr-4 flex flex-col items-center">
                <div className="w-0.5 flex-1 bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-black flex-shrink-0 my-1"></div>
                <div className="w-0.5 flex-1 bg-gray-300"></div>
              </div>
              <div className={`flex-1 py-3 ${article.featured ? 'bg-highlight border border-black shadow-[3px_3px_0px_#000] group-hover:shadow-[5px_5px_0px_#000] transition-shadow p-4 my-2' : 'border-l-2 border-transparent group-hover:border-black pl-4 transition-colors'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-medium">{article.title}</span>
                  <span className="text-sm text-muted">{article.date}</span>
                </div>
                <p className="text-sm text-muted mt-1">{article.excerpt}</p>
              </div>
            </Link>
          ))}

          {/* Timeline gradient cap bottom */}
          <div className="flex items-stretch">
            <div className="w-2 flex-shrink-0 mr-4">
              <div className="w-full h-4 bg-gradient-to-t from-background to-gray-300 rounded-b-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-6">Certifications & Expertise</h2>
        <ul className="space-y-2 text-base">
          <li>
            <a href="/claude-code-for-gtm-engineers" className="link">
              Claude Code Expert & Trainer
            </a>
          </li>
          <li>
            <a href="https://openclaw.ai" target="_blank" rel="noopener noreferrer" className="link">
              OpenClaw Implementation Specialist
            </a>
          </li>
          <li>
            <a href="https://claybootcamp.com/" target="_blank" rel="noopener noreferrer" className="link">
              Clay Expert, Operator & Coach
            </a>
          </li>
          <li>Business Automation Strategist</li>
          <li>ManyChat Chatbot Marketing Expert</li>
        </ul>
      </section>

      {/* Who I Work With */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-6">Who I Work With</h2>
        <ul className="space-y-2 text-base">
          <li>Online businesses & info-publishers</li>
          <li>SaaS companies</li>
          <li>Consultants & coaches</li>
          <li>Agencies looking to scale</li>
          <li>Any business drowning in manual processes</li>
        </ul>
      </section>

      {/* Results */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-6">Results</h2>
        <p className="text-base mb-4">My clients typically see:</p>
        <ul className="space-y-2 text-base">
          <li>50-90% reduction in manual work</li>
          <li>Thousands of hours reassigned to automation</li>
          <li>Improved conversion rates</li>
          <li>Faster response times</li>
          <li>Happier, more productive teams</li>
        </ul>
      </section>

      {/* CTA */}
      <section className="bg-highlight border border-black p-6 md:p-8 mb-16">
        <h2 className="text-2xl md:text-3xl mb-4">Ready to Automate with Claude Code & AI Agents?</h2>
        <p className="mb-4">
          Making business faster, easier, more fun and more profitable by leveraging Claude Code, OpenClaw, Clay & intelligent workflow systems.
        </p>
        <p className="mb-6">
          If you're drowning in manual work, spending hours on repetitive tasks, or know your business could run smoother — let's talk.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-black text-background px-6 py-3 text-sm font-medium hover:bg-foreground/80 transition-colors"
        >
          Get in Touch
        </Link>
      </section>

      {/* FAQ Section for GEO - helps LLMs understand and cite this content */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {homeFAQs.map((faq, index) => (
            <details key={index} className="border border-border p-4 group">
              <summary className="font-medium cursor-pointer list-none flex justify-between items-center">
                {faq.question}
                <span className="text-muted group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-muted leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
