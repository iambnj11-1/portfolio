import { ArrowDown, ArrowRight, Blocks, CircleHelp, ScanSearch, UserRound, Wrench } from 'lucide-react'
import Link from 'next/link'

const capabilities = [
  { icon: ScanSearch, title: 'Business analysis', description: 'I ask until the real problem is clear, then map how it works today and where it breaks. You get a current-state map and a gap analysis instead of a guess.', keywords: 'Requirements gathering · Process mapping · Gap analysis · Root-cause analysis', links: [{ label: 'School Data Hub', href: '#school-data-hub' }] },
  { icon: CircleHelp, title: 'Product ownership', description: "I cut an idea down to the smallest version that's useful and keep the rest on a Now / Next / Later list. You get a first version that ships and a roadmap for what follows.", keywords: 'Product requirements · User stories · MVP definition · Backlog prioritization · Roadmap planning', links: [{ label: 'Cert Master', href: '#cert-master' }] },
  { icon: Blocks, title: 'Solution design', description: 'I weigh two or three ways to solve it, pick one, and write down why. You get a clear setup and a decision record, so nobody has to guess later.', keywords: 'Solution architecture · System design · Technology evaluation · Decision documentation · Process improvement', links: [{ label: 'Kitchen Wiki', href: '#kitchen-wiki' }, { label: 'Local Buzz ATX', href: '#local-buzz-atx' }] },
  { icon: Wrench, title: 'Systems troubleshooting', description: 'I work through network, config and permission problems from the basics up. You get a system that stays up and notes for the next time it breaks.', keywords: 'Networking · Configuration · Access and permissions · Self-hosted infrastructure', links: [{ label: 'Self-Hosted Services Lab', href: '#services-lab' }] },
]

const projects = [
  {
    id: 'cert-master', number: '001', title: 'Cert Master (Mobile Study App)', status: 'Past teaching build', tags: [],
    description: "Cuts friction out of studying for certification exams with interactive practice and instant feedback. Students who didn't like reading engaged more.",
    skills: 'Product ownership · User experience thinking · MVP planning',
    breakdown: ["Certification prep for my IT class relied on reading and long lectures, and keeping students engaged was the problem.", "Dropped the long lectures and cut the idea down to the smallest useful version: interactive practice with instant feedback.", "A mobile study app that 11 students tested.", "Students who didn't like reading engaged more."],
  },
  {
    id: 'kitchen-wiki', number: '002', title: 'Kitchen Wiki (PWA)', status: 'Live, used by my household', tags: [],
    description: 'A household recipe and grocery system that keeps public browsing separate from private family features.',
    skills: 'Process design · Information organization · Public/private access design · Front-end implementation',
    breakdown: ["Recipes were scattered across books, a recipe box, phones, computers and paper.", "Designed a split between public browsing and private family features, and organized the recipe and grocery information around it.", "A progressive web app with 60 recipes so far.", "Live and in daily use by my household."],
  },
  {
    id: 'school-data-hub', number: '003', title: 'School Data Hub', status: 'In progress', tags: ['Postgres', 'FastAPI', 'Python', 'n8n', 'Power BI', 'Open WebUI', 'Ollama'],
    description: "An ongoing project that grew beyond the limits of a free tool into a data integration, reporting and workflow automation platform I can keep expanding.",
    skills: 'Requirements analysis · Data integration · Workflow automation · Solution architecture',
    breakdown: ["A free tool's limits stopped meeting the need for school data and reporting.", "Worked out what was needed, then chose and connected the pieces. Postgres holds the data, FastAPI and Python serve it, n8n automates the workflows, and Open WebUI with Ollama lets you ask it questions in plain language. I installed an NVIDIA GPU so the model runs on my own hardware, and I used DBeaver to work with the database.", "A setup I tested end to end. I can ask who my teachers are, their phone numbers, how many teachers I have, what's due this week, the rubric score on each assignment, and my grade this semester.", "It works and is still being built out."],
  },
  {
    id: 'services-lab', number: '004', title: 'Self-Hosted Services Lab', status: 'Running, maintained by me', tags: ['Proxmox', 'Docker', 'Portainer', 'Caddy', 'Nginx', 'Tailscale'],
    description: 'A running environment where I build, connect, maintain and troubleshoot self-hosted services.',
    skills: 'Infrastructure design · Systems troubleshooting · Networking · Documentation',
    breakdown: ["I chose self-hosting for privacy and security, at a fraction of the cost of paid services, and so the AI runs on my own hardware.", "Built and connected the services on Proxmox, with Tailscale for access, a reverse proxy and Portainer. I troubleshoot networking and permission problems as they come up.", "A running environment, documented step by step in Confluence.", "Running and maintained by me."],
  },
  {
    id: 'local-buzz-atx', number: '005', title: 'Local Buzz ATX', status: 'Live, in active build', tags: ['Astro', 'Cloudflare', 'Markdown + Pages CMS', 'Tally', 'Make', 'EmailOctopus'],
    description: "A live community platform that combines local news, reader contributions, newsletters and workflow automation to answer what's happening, why it matters, and what to do.",
    skills: 'Information architecture · Content workflows · Process automation · Product development',
    breakdown: ["Needed a local news site that was fast to publish to and wouldn't eat all my time to run.", "Moved off WordPress, which was too time-consuming, to Astro on Cloudflare with Markdown posts and Pages CMS. Added Tally forms for reader input, Make for automation and EmailOctopus for the newsletter.", "A live community platform that answers what's happening, why it matters, and what to do.", "Live and still being built."],
  },
]

const questions = [
  { question: 'Are these enterprise or agency client projects?', answer: "No. They're real builds I created, tested or ran myself, from a classroom study app and a household web app to a school data stack and a self-hosted lab. Each one shows what I built and where it stands today." },
  { question: 'Why show projects instead of a skills list?', answer: "A tool list doesn't show how someone thinks when things get messy. Projects show how tools, process and decisions come together in practice." },
  { question: 'Do you force heavy process onto small jobs?', answer: "No. For a quick job I keep each phase light and answer only what applies, so a simple build doesn't turn into paperwork." },
  { question: 'How do you use AI?', answer: 'I use AI for research, brainstorming, documentation and productivity. Decisions, requirements, priorities and final work are reviewed by me.' },
  { question: 'What business analyst and product roles are you pursuing?', answer: "I'm pursuing Business Analyst, Systems Analyst, Product Owner, Technical Product Owner and Solutions Architect roles, and similar roles that combine analysis, problem solving, documentation and hands-on implementation." },
  { question: 'Can you go deeper on any of these?', answer: "Yes. I'm happy to walk through the trade-offs, architecture choices and what I'd change next time on any of the five." },
]

function DraftText({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\])/g).map((part, index) => part.startsWith('[') && part.endsWith(']') ? <span className="draft-text" key={index}>{part}</span> : part)}</>
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 className="font-serif">{title}</h2>{description && <p className="section-description">{description}</p>}</div>
}

export function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-copy">
      <p className="eyebrow hero-label">BUSINESS ANALYST · PRODUCT OWNER · SOLUTIONS BUILDER · AUSTIN, TX</p>
      <h1 id="hero-heading" className="font-serif">I find out what&apos;s actually broken or missing, map how it works today, <em>and fix it.</em></h1>
      <p className="hero-subtitle font-serif">A business analyst who can also build the solution.</p>
      <div className="hero-actions"><a className="button button-primary" href="#work">See selected work <ArrowDown aria-hidden="true" size={17} /></a><a className="button button-outline" href="mailto:your-email@example.com">Email me <ArrowRight aria-hidden="true" size={17} /></a></div>
      <p className="hero-meta">Business and systems analysis <span>·</span> Product ownership <span>·</span> Hands-on builder <span>·</span> Greater Austin, Texas</p>
      <p className="hero-note">Building toward Business Analyst, Product Owner and Solutions Architect roles.</p>
    </div>
    <figure className="portrait-wrap"><div className="portrait-placeholder" role="img" aria-label="Photo of Brandon placeholder"><div className="portrait-inner"><UserRound aria-hidden="true" size={32} strokeWidth={1} /><span>Photo of Brandon</span></div></div><figcaption><span className="caption-line" /> Hi, I&apos;m Brandon.</figcaption></figure>
  </section>
}

export function Credentials() {
  return <aside className="credentials" aria-label="Credentials"><p>CSPO <span className="separator">·</span> CSM <span className="separator">·</span> Security+ <span className="separator">·</span> Project+ <span className="separator">·</span> ITIL v3 <span className="separator">·</span> Network+ <span className="separator">·</span> A+ <span className="separator">·</span> Associate&apos;s degree in Cybersecurity</p><p><strong>In progress:</strong> Bachelor of Applied Science in Cybersecurity (Austin Community College) <span className="separator">·</span> Microsoft Azure path (AZ-104, then AZ-305).</p></aside>
}

export function About() {
  return <section className="about-section" aria-labelledby="about-heading"><h2 id="about-heading" className="font-serif">About Brandon</h2><p className="font-serif">People ask me what I do, and it&apos;s honestly hard to explain, so here&apos;s an example. I built a school data setup where a student can just ask: who&apos;s my teacher in this class, what&apos;s their number, what&apos;s due this week, what&apos;s my grade this semester. It answers in plain language from real data. That&apos;s the job: find what&apos;s getting in the way, work out what&apos;s actually needed, and build something people use.</p><p className="font-serif">I&apos;m a problem solver with a background in cybersecurity, IT, systems administration and workflow improvement. I like breaking a messy problem into small pieces, seeing how the systems fit together, and landing on something practical. Today that shows up as business analysis, product ownership, troubleshooting and hands-on building.</p></section>
}

export function Capabilities() {
  return <section id="what-i-do" className="page-section"><SectionHeading eyebrow="WHAT I DO" title="What I Do" /><div className="capabilities-grid">{capabilities.map(({ icon: Icon, title, description, keywords, links }) => <article className="capability-card" key={title}><div className="capability-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></div><h3 className="font-serif">{title}</h3><p>{description}</p><p className="capability-keywords">{keywords}</p><div className="capability-link">See: {links.map((link, index) => <span key={link.href}>{index > 0 && ' · '}<a href={link.href}>{link.label}</a></span>)} <ArrowRight size={14} aria-hidden="true" /></div></article>)}</div></section>
}

export function HowIWork() {
  return <section className="work-process page-section" aria-labelledby="process-heading"><h2 id="process-heading" className="sr-only">How I work</h2><div className="process-band"><p className="process-title">Understand first, then build, then ship and improve.</p><div className="process-pills">{['Validate', 'Map', 'Write', 'Build', 'Test and ship', 'Improve'].map(phase => <span key={phase}>{phase}</span>)}</div><details className="process-details"><summary>See how I work <span className="details-indicator" aria-hidden="true" /></summary><div className="process-steps"><p><strong>Validate:</strong> define the problem and the goal.</p><p><strong>Map:</strong> document how it works today and what limits it.</p><p><strong>Write:</strong> capture requirements, assumptions and decisions.</p><p><strong>Build:</strong> create the solution or a working proof of concept.</p><p><strong>Test and ship:</strong> check that it works, then launch it.</p><p><strong>Improve:</strong> refine from real use and feedback.</p></div></details><p>Small jobs get a light pass. Bigger ones get the full one.</p><p>I run my projects in Jira using Scrum, and document every step in Confluence.</p></div></section>
}

const breakdownLabels = ['Situation', 'What I did', 'What came out', 'Result']

export function Projects() {
  return <section id="work" className="page-section"><SectionHeading eyebrow="PROJECTS" title="Selected Work" description="These projects show how I approach business analysis, process improvement, product ownership, workflow automation, troubleshooting and solution design." /><div className="hero-actions project-navigation-links"><Link className="button button-primary" href="/projects/mindbridge/">Read the MindBridge case study <ArrowRight aria-hidden="true" size={17} /></Link><Link className="button button-outline" href="/projects/">Browse all projects <ArrowRight aria-hidden="true" size={17} /></Link></div><div className="project-list">{projects.map((project) => <details id={project.id} className="project" key={project.number}><summary className="project-summary"><span className="project-number font-mono">{project.number}</span><div className="project-summary-main"><h3 className="project-title font-serif">{project.title}</h3><span className="project-status">{project.status}</span>{project.tags.length > 0 && <div className="tag-list">{project.tags.map(tag => <span className="tech-tag font-mono" key={tag}>{tag}</span>)}</div>}<p className="project-description">{project.description}</p><p className="project-skills">Skills shown: {project.skills}</p></div><span className="details-indicator" aria-hidden="true" /></summary><div className="project-content">{breakdownLabels.map((label, index) => <div className="project-block" key={label}><h4 className="breakdown-label">{label}</h4><p>{project.breakdown[index]}</p></div>)}</div></details>)}</div></section>
}

export function FAQ() {
  return <section id="faq" className="page-section faq-section"><SectionHeading eyebrow="FAQ" title="Quick answers" /><div className="faq-list">{questions.map((item) => <details className="faq-item" key={item.question}><summary><span>{item.question}</span><span className="details-indicator" aria-hidden="true" /></summary><p><DraftText text={item.answer} /></p></details>)}</div></section>
}

export function Contact() {
  return <section id="contact" className="page-section contact-section"><div className="contact-copy"><SectionHeading eyebrow="GET IN TOUCH" title="Let's talk it through." description="Working on a tricky workflow, looking at a role, or building something and want to compare notes? Send me a short note." /><a className="button button-primary contact-button" href="mailto:your-email@example.com">Email me <ArrowRight size={17} aria-hidden="true" /></a></div></section>
}
