import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { GuidePicker } from './guide-picker'
import styles from './localbuzzatx.module.css'

export const metadata: Metadata = {
  title: 'Local Buzz ATX | Case Study',
  description:
    'How exploratory community research shaped a live local information platform for Central Texas.',
}

const researchTracks = [
  'Digital Access',
  'Digital Skills',
  'Digital Health',
  'Jobs & Training',
  'Mental Health',
  'Safety & Scams',
]

const beforeAndAfter = [
  {
    before: 'Scattered help and hard-to-check scam links',
    after: 'Situation-based guides with links to official sources',
  },
  {
    before: 'A WordPress setup with more maintenance overhead',
    after: 'Astro on Cloudflare with a Markdown editing workflow',
  },
  {
    before: 'Separate signup forms and list management',
    after: 'A Tally signup connected through Make to EmailOctopus',
  },
]

const userNeeds = [
  {
    title: 'Share safely',
    description: 'Offer feedback without being required to provide a name or email in research polls.',
  },
  {
    title: 'Understand the next step',
    description: 'Find plain-language guidance organized around a real situation, not a maze of pages.',
  },
  {
    title: 'Check the destination',
    description: 'See official and trusted sources before acting on a link or recommendation.',
  },
  {
    title: 'See what changed',
    description: 'Understand how community input can shape future guides and resources.',
  },
]

const contentStructure = [
  {
    label: 'Voice',
    items: 'Tori’s Take · Real Talk with Ray · Digital Life with Caleb',
  },
  {
    label: 'Topic',
    items: 'Digital security · Money · Health and support · Jobs · Community',
  },
  {
    label: 'Format',
    items: 'Hubs · Decision guides · Articles · Polls · Resource lists',
  },
]

const architecture = [
  {
    label: 'EDITORIAL',
    title: 'Markdown → Pages CMS → Astro',
    description: 'Publish and edit content without hand-editing every page.',
  },
  {
    label: 'NEWS FEED',
    title: 'Cloudflare Workers + D1',
    description: 'Use D1 as the database for the site’s news feed.',
  },
  {
    label: 'COMMUNITY INPUT',
    title: 'Tally → track-based review',
    description: 'Anonymous polls and forms organize input by research track.',
  },
  {
    label: 'NEWSLETTER',
    title: 'Tally → Make → EmailOctopus',
    description: 'Connect newsletter signups to one active list automation.',
  },
]

const decisions = [
  {
    number: '01',
    title: 'Move from WordPress to Astro on Cloudflare',
    decision: 'Choose a lower-maintenance site and keep the deployment and data platform together.',
    tradeoff: 'More setup and learning up front in exchange for less ongoing platform maintenance.',
  },
  {
    number: '02',
    title: 'Use Markdown and Pages CMS',
    decision: 'Make routine content changes possible without editing application code.',
    tradeoff: 'Existing posts needed a one-time conversion to the new publishing workflow.',
  },
  {
    number: '03',
    title: 'Connect free-tier tools instead of buying a suite',
    decision: 'Use Tally, Make, and EmailOctopus for forms and newsletter operations.',
    tradeoff: 'Work within free-plan limits and test integrations carefully before promotion.',
  },
  {
    number: '04',
    title: 'Make trust visible in the product',
    decision: 'Keep research polls anonymous, label them non-scientific, and check sources before publishing.',
    tradeoff: 'Anonymous polls reduce the ability to follow up with individual respondents.',
  },
  {
    number: '05',
    title: 'Prefer plain names and useful guides',
    decision: 'Prioritize recognizable topic hubs and situation-based guidance over clever labels or unfinished pages.',
    tradeoff: 'Launch with a narrower set of complete paths instead of a broader, unfinished catalog.',
  },
]

const proofPoints = [
  {
    title: 'Fact-check before publishing',
    description: 'Source review is part of the content workflow, not a clean-up step after launch.',
  },
  {
    title: 'Plain names beat clever names',
    description: 'People should recognize where to go from the label: Scam Center, Money Matters, or Get Support.',
  },
  {
    title: 'AI drafts; a human approves',
    description: 'AI tools can assist with drafting and implementation, but content and decisions are reviewed before release.',
  },
]

const stack = [
  'Astro',
  'Cloudflare Workers',
  'D1',
  'Tally',
  'Make',
  'EmailOctopus',
  'Pages CMS',
]

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  )
}

export default function LocalBuzzAtxPage() {
  return (
    <div className={styles.page}>
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/projects/" aria-label="Back to portfolio projects">
            <span className={styles.brandMark} aria-hidden="true">LB</span>
            <span>
              <strong>Local Buzz ATX</strong>
              <small>Portfolio case study</small>
            </span>
          </Link>
          <nav className={styles.navigation} aria-label="Case study sections">
            <a href="#problem">Problem</a>
            <a href="#approach">Approach</a>
            <a href="#demo">Try the flow</a>
            <a href="#system">System</a>
          </nav>
          <ExternalLink href="https://localbuzzatx.com">Visit live site</ExternalLink>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="case-study-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>PRODUCT CASE STUDY · COMMUNITY INFORMATION · CENTRAL TEXAS</p>
            <h1 id="case-study-title">Turning “what’s happening” into “what do I do?”</h1>
            <p className={styles.heroDescription}>
              Local Buzz ATX connects local context to practical, source-linked next steps. The live
              platform combines topic hubs, decision guides, community input, and a maintainable
              publishing workflow.
            </p>
            <div className={styles.heroBadges}>
              <span><span className={styles.statusDot} aria-hidden="true" /> Live site</span>
              <span>Pre-launch</span>
              <span>Solo build with community research partner</span>
            </div>
            <div className={styles.heroActions}>
              <ExternalLink href="https://localbuzzatx.com">Explore the live experience</ExternalLink>
              <a className={styles.textLink} href="#problem">Read the case study <span aria-hidden="true">↓</span></a>
            </div>
          </div>

          <aside className={styles.heroVisual} aria-label="Local Buzz product principle">
            <div className={styles.visualTopline}>
              <span>LOCAL BUZZ ATX.</span>
              <span>WHAT'S HAPPENING · WHY IT MATTERS · WHAT TO DO</span>
            </div>
            <p className={styles.visualHeadline}>Information should lead somewhere.</p>
            <div className={styles.visualFlow}>
              <span>Understand</span>
              <ArrowRight aria-hidden="true" size={16} />
              <span>Find a next step</span>
            </div>
            <div className={styles.visualBottom}>
              <span>Listen to the community</span>
              <span>Build from what is useful</span>
            </div>
            <p className={styles.visualCaption}>PRODUCT PRINCIPLE · LISTEN, EXPLAIN, ACT</p>
          </aside>
        </section>

        <section className={`${styles.facts} ${styles.factsThree}`} aria-label="What is built">
          <article>
            <strong>6</strong>
            <span>research tracks with published polls</span>
          </article>
          <article>
            <strong>23</strong>
            <span>published Tally forms</span>
          </article>
          <article>
            <strong>1</strong>
            <span>active newsletter automation</span>
          </article>
        </section>
        <p className={styles.statusNote}>
          The site is live but has not been promoted yet. These are delivery counts, not audience-impact results.
        </p>

        <section className={styles.section} id="problem" aria-labelledby="problem-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>01 · CONTEXT AND PROBLEM</p>
            <h2 id="problem-heading">Early fieldwork surfaced a trust and clarity problem.</h2>
            <p>
              Digital-health surveys and ebook feedback raised concerns about scams, confusing
              technology, and knowing which free information to trust. An early “How Full Is Your
              Cup?” check-in received about 40 responses, but it was not designed to measure how
              common these concerns are across Austin.
            </p>
          </div>
          <p className={styles.caveat}>
            These are small-sample, field-observed themes—not representative findings. No direct
            quotes or claims about prevalence are used here.
          </p>

          <div className={styles.beforeAfterGrid}>
            {beforeAndAfter.map((item, index) => (
              <article className={styles.beforeAfterCard} key={item.before}>
                <span className={styles.liveCardLabel}>CHANGE {String(index + 1).padStart(2, '0')}</span>
                <p className={styles.beforeLabel}>BEFORE</p>
                <p className={styles.beforeText}>{item.before}</p>
                <ArrowRight aria-hidden="true" size={18} />
                <p className={styles.afterLabel}>AFTER</p>
                <h3>{item.after}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.insightSection}`} aria-labelledby="insight-heading">
          <div className={styles.insightMark} aria-hidden="true">INSIGHT</div>
          <div>
            <p className={styles.eyebrow}>02 · PRODUCT INSIGHT</p>
            <h2 id="insight-heading">Make the next trustworthy step easier to find.</h2>
            <p>
              The product treats clear labels, visible sources, plain-language guidance, and
              non-scientific poll disclaimers as core experience requirements—not optional copy polish.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="user-needs-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>USER NEEDS AND PRODUCT GOALS</p>
            <h2 id="user-needs-heading">Design for the situation someone is in.</h2>
            <p>
              These are product goals informed by fieldwork, not measured user outcomes.
            </p>
          </div>
          <div className={styles.loopGrid}>
            {userNeeds.map((need, index) => (
              <article className={styles.loopCard} key={need.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{need.title}</h3>
                <p>{need.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="approach" aria-labelledby="approach-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>03 · SOLUTION</p>
            <h2 id="approach-heading">Listen, build, and report back.</h2>
            <p>
              Community Research explains the loop: people answer, responses are counted and dated,
              useful gaps inform guides, and the site reports what changed. Polls are labeled as
              non-scientific and research responses do not ask for a name or email.
            </p>
          </div>
          <div className={styles.loopGrid}>
            {[
              ['01', 'Ask', 'Invite anonymous poll responses, stories, and ideas.'],
              ['02', 'Count', 'Share response totals and dates with any published results.'],
              ['03', 'Build', 'Use the questions to prioritize guides and resources.'],
              ['04', 'Report back', 'Show how community input shaped what the site added.'],
            ].map(([number, title, description]) => (
              <article className={styles.loopCard} key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={styles.trackPanel}>
            <div>
              <span className={styles.panelLabel}>Research tracks</span>
              <h3>Six topics structure the listening system.</h3>
              <p>Stories are tagged by track; these categories do not describe individual readers.</p>
            </div>
            <ul className={styles.trackList}>
              {researchTracks.map((track) => (
                <li key={track}><Check aria-hidden="true" size={16} />{track}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} id="demo" aria-labelledby="demo-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>INTERACTIVE WALKTHROUGH · REAL PAGES</p>
            <h2 id="demo-heading">Pick a situation. Find the guide and its source.</h2>
            <p>
              This walkthrough links to the live Local Buzz guide and a relevant official resource.
              It demonstrates the path without reproducing or inventing site content.
            </p>
          </div>
          <GuidePicker />
        </section>

        <section className={styles.section} aria-labelledby="content-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>INFORMATION ARCHITECTURE</p>
            <h2 id="content-heading">Organize content by voice, topic, and type.</h2>
            <p>
              The site’s content model helps people browse what is published. It is not a profile
              of readers or a system for inferring individual needs.
            </p>
          </div>
          <div className={styles.architecture}>
            {contentStructure.map((group) => (
              <article key={group.label}>
                <span className={styles.architectureNumber}>{group.label.toUpperCase()}</span>
                <p className={styles.taxonomyItems}>{group.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="system" aria-labelledby="system-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>04 · ROLE, CONSTRAINTS, AND ARCHITECTURE</p>
            <h2 id="system-heading">A solo-built system with clear trust boundaries.</h2>
            <p>
              Role: product planning, research, information architecture, design, programming,
              content, and workflow setup. The original surveys involved a community partner; AI
              tools assisted drafting and implementation under human review.
            </p>
          </div>
          <div className={styles.constraintNote}>
            <strong>Constraints</strong>
            <span>One-person build · Free-tier tools · No research budget · Anonymous input · No unsupported claims</span>
          </div>
          <div className={styles.architecture}>
            {architecture.map((item) => (
              <article key={item.label}>
                <span className={styles.architectureNumber}>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className={styles.stackPills} aria-label="Technology stack">
            {stack.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className={styles.decisionList}>
            {decisions.map((decision) => (
              <article className={styles.decision} key={decision.number}>
                <span className={styles.decisionNumber}>{decision.number}</span>
                <div>
                  <h3>{decision.title}</h3>
                  <p>{decision.decision}</p>
                  <p className={styles.tradeoff}><strong>Tradeoff:</strong> {decision.tradeoff}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="proof-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>WHAT THIS PROJECT DEMONSTRATES</p>
            <h2 id="proof-heading">Trust is a product decision.</h2>
          </div>
          <div className={styles.liveGrid}>
            {proofPoints.map((point) => (
              <article className={styles.liveCard} key={point.title}>
                <span className={styles.liveCardLabel}>PRODUCT PRINCIPLE</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="outcome" aria-labelledby="outcome-heading">
          <div className={styles.outcomePanel}>
            <div>
              <p className={styles.eyebrow}>05 · OUTCOME</p>
              <h2 id="outcome-heading">The product is live. Audience impact is not measured yet.</h2>
              <p>
                The site has not been promoted, so there are no audience results to report. The next
                phase is to publish carefully dated response counts, learn from real use, and update
                the guides based on evidence.
              </p>
            </div>
            <div className={styles.outcomeChecks}>
              <p><Check aria-hidden="true" size={17} /> Six research tracks are live</p>
              <p><Check aria-hidden="true" size={17} /> Guides point to official resources</p>
              <p><Check aria-hidden="true" size={17} /> One newsletter automation is active</p>
              <p><Check aria-hidden="true" size={17} /> No audience impact is claimed</p>
            </div>
          </div>
        </section>

        <section className={styles.nextSection} aria-labelledby="next-heading">
          <div>
            <p className={styles.eyebrow}>06 · NEXT ACTION</p>
            <h2 id="next-heading">Build the evidence as the audience arrives.</h2>
            <p>
              Promote the site deliberately, record response counts and dates by research track,
              and report what changed. Use those observations to choose the next guide or workflow.
            </p>
          </div>
          <div className={styles.nextActions}>
            <ExternalLink href="https://localbuzzatx.com">Visit Local Buzz ATX</ExternalLink>
            <Link href="/projects/">Back to all projects <ArrowRight aria-hidden="true" size={17} /></Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>Local Buzz ATX <span aria-hidden="true">·</span> Product case study</span>
        <Link href="/projects/">Portfolio projects</Link>
      </footer>
    </div>
  )
}
