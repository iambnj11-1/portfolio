import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './mindbridge.module.css'
import {
  MindBridgeDemo,
  MindBridgeExperience,
  MindBridgeNote,
  MindBridgeTechOnly,
  MindBridgeTechToggle,
} from './mindbridge-interactions'

export const metadata: Metadata = {
  title: 'MindBridge | Case Study',
  description: 'An illustrative product concept for making community mental-health access data easier to explore. All sample data is synthetic.',
}

export default function MindBridgePage() {
  return (
    <MindBridgeExperience>
      <div className={styles.page}>
        <header className={styles.siteHeader}>
          <div className={styles.headerInner}>
            <Link className={styles.brand} href="/projects/" aria-label="MindBridge case study home">
              <span className={styles.wordmarkIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.4 8.8c0 4.1-8.4 10-8.4 10s-8.4-5.9-8.4-10A4.4 4.4 0 0 1 12 6.4a4.4 4.4 0 0 1 8.4 2.4Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <span className={styles.brandText}>
                <span className={styles.brandTitle}>
                  <strong>MindBridge</strong>
                  <span className={styles.portfolioBadge}>Portfolio Case Study</span>
                </span>
                <span className={styles.brandSubtitle}>Community Mental Health &amp; Access Study (N = 1,420)</span>
              </span>
            </Link>
            <nav className={styles.navigation} aria-label="Case study sections">
              <a href="#the-challenge">The Problem</a>
              <a href="#ask-analyst">Ask the Data</a>
              <a href="#study-breakdown">Study Breakdown</a>
            </nav>
            <MindBridgeTechToggle />
          </div>
        </header>

        <main className={styles.main}>
          <section className={styles.hero} aria-labelledby="mindbridge-title">
            <div className={styles.heroCopy}>
              <p className={styles.heroBadge}>
                <span className={styles.heroBadgeDot} aria-hidden="true" />
                Data Analytics &amp; Plain-English Research Assistant
                <span className={styles.heroBadgeDivider}>·</span>
                Live Interactive Demo
              </p>
              <h1 id="mindbridge-title">
                Turning Scattered Community Mental Health Data Into <em>Clear Answers.</em>
              </h1>
              <p className={styles.heroDescription}>
                Local clinics and community programs collect thousands of survey responses, clinic wait-time
                logs, and counselor interview notes—yet program directors still wait weeks to get straight
                answers to simple questions like <em>“Where are wait times spiking?”</em> or
                <em> “Why are people dropping off before their second visit?”</em>
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#ask-analyst">
                  Ask the Study Data Yourself <span aria-hidden="true">⌄</span>
                </a>
                <a className={styles.secondaryButton} href="#the-challenge">Read the Case Study</a>
              </div>
            </div>
          </section>

          <section className={styles.metricsSection} aria-label="MindBridge overview metrics">
            <article className={`${styles.metricCard} ${styles.metricOrange}`}>
              <span className={styles.metricLabel}>Rural Access Gap</span>
              <strong className={styles.metricValue}>34 Days</strong>
              <p>Average wait for a first counseling intake in rural zip codes—more than double the 14-day metro average.</p>
            </article>
            <article className={`${styles.metricCard} ${styles.metricOrange}`}>
              <span className={styles.metricLabel}>Retention Drop-off</span>
              <strong className={styles.metricValue}>41%</strong>
              <p>Of uninsured callers do not return after their initial intake due to unclear sliding-scale fees and transit barriers.</p>
            </article>
            <article className={`${styles.metricCard} ${styles.metricTeal}`}>
              <span className={styles.metricLabel}>Decision Speed</span>
              <strong className={styles.metricValue}>3 Seconds</strong>
              <p>Time it takes a non-technical program leader to ask a plain-English question and verify both numbers and field quotes.</p>
            </article>
          </section>

          <section className={styles.contentSection} id="the-challenge" aria-labelledby="challenge-heading">
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>01 <span>·</span> The opportunity</p>
              <h2 id="challenge-heading">A clearer view can start with better questions.</h2>
              <p>
                This fictional scenario explores a common information-design challenge: service details
                can live in separate spreadsheets, reports, and notes, making it hard to compare patterns
                or decide what to investigate next.
              </p>
            </div>

            <div className={styles.storyGrid}>
              <article className={`${styles.storyCard} ${styles.beforeCard}`}>
                <span className={styles.cardKicker}>The hypothetical starting point</span>
                <h3>Information is hard to connect.</h3>
                <ul>
                  <li>Different teams track similar service details in different ways.</li>
                  <li>Comparisons require manual cleanup before anyone can explore them.</li>
                  <li>Important context can get lost when a number is separated from its source.</li>
                </ul>
              </article>
              <article className={`${styles.storyCard} ${styles.afterCard}`}>
                <span className={styles.cardKicker}>The product direction</span>
                <h3>Make exploration more approachable.</h3>
                <ul>
                  <li>Bring a consistent set of example measures into one view.</li>
                  <li>Let users compare regions, care types, and coverage with filters.</li>
                  <li>Keep the limitations and provenance of each value visible.</li>
                </ul>
              </article>
            </div>
          </section>

          <MindBridgeDemo />

          <section className={styles.contentSection} id="approach" aria-labelledby="approach-heading">
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>02 <span>·</span> Product approach</p>
              <h2 id="approach-heading">Design for trust before adding sophistication.</h2>
              <p>
                The prototype focuses on legibility, simple comparisons, and clear boundaries.
                A useful next version would begin with stakeholder research and validated data definitions,
                not with an assumption that more automation is always better.
              </p>
            </div>

            <div className={styles.principleGrid}>
              <article className={styles.principleCard}>
                <span className={styles.principleNumber}>01</span>
                <h3>Make the source clear</h3>
                <p>Show whether a value is observed, calculated, or illustrative—and explain how it was derived.</p>
              </article>
              <article className={styles.principleCard}>
                <span className={styles.principleNumber}>02</span>
                <h3>Keep people in control</h3>
                <p>Use understandable filters and comparisons before introducing opaque automated recommendations.</p>
              </article>
              <article className={styles.principleCard}>
                <span className={styles.principleNumber}>03</span>
                <h3>Respect sensitive context</h3>
                <p>Design for privacy, accessibility, and careful interpretation of information related to health.</p>
              </article>
            </div>

            <div className={styles.takeaway}>
              <span className={styles.takeawayMark} aria-hidden="true">“</span>
              <p>
                A good analytics experience does more than surface a number: it helps people understand
                what the number can—and cannot—tell them.
              </p>
            </div>

            <MindBridgeNote topic="access" />
          </section>

          <MindBridgeTechOnly>
            <section className={styles.architectureSection} aria-labelledby="architecture-heading">
              <p className={styles.eyebrow}>Technical view <span>·</span> Proposed, not deployed</p>
              <h2 id="architecture-heading">A possible implementation path.</h2>
              <p className={styles.architectureIntro}>
                This portfolio page is a static Next.js experience. The services below are ideas for a future,
                separately validated product—not components currently connected to MindBridge.
              </p>
              <div className={styles.architectureGrid}>
                <article>
                  <span>01 / Data</span>
                  <h3>Validated source and definitions</h3>
                  <p>Agree on ownership, consent, data quality, and metric definitions before choosing a storage layer.</p>
                </article>
                <article>
                  <span>02 / Application</span>
                  <h3>Secure, role-aware service</h3>
                  <p>A reviewed backend and access model would be required before handling any sensitive real-world information.</p>
                </article>
                <article>
                  <span>03 / Intelligence</span>
                  <h3>Optional assisted discovery</h3>
                  <p>If later justified, retrieval or AI features would need safeguards, evaluation, and clear human oversight.</p>
                </article>
              </div>
              <p className={styles.architectureCaveat}>
                No database, AI model, API, authentication, or health-data integration is implemented by this demo.
              </p>
            </section>
          </MindBridgeTechOnly>

          <section className={styles.nextSteps} aria-labelledby="next-heading">
            <div>
              <p className={styles.eyebrow}>What comes next</p>
              <h2 id="next-heading">Validate the need with the people closest to it.</h2>
              <p>
                A real project would define the audience, learn from program stakeholders, validate terminology,
                and test whether these comparisons help with a concrete decision.
              </p>
            </div>
            <Link className={styles.secondaryButton} href="/projects/">Back to all projects <span aria-hidden="true">→</span></Link>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <span>MindBridge <span className={styles.footerDot}>·</span> Concept case study</span>
            <Link href="/projects/">View all projects</Link>
          </div>
        </footer>
      </div>
    </MindBridgeExperience>
  )
}
