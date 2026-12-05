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
import { studyCohorts, summarizeCohorts } from './study-data'

export const metadata: Metadata = {
  title: 'MindBridge | Case Study',
  description: 'An illustrative product concept for making community mental-health access data easier to explore. All sample data is synthetic.',
}

const overall = summarizeCohorts(studyCohorts)
const rural = summarizeCohorts(studyCohorts.filter((cohort) => cohort.region === 'Rural Outskirts'))

function displayPercent(value: number | null) {
  return value === null ? '—' : `${value.toFixed(1)}%`
}

function displayDays(value: number | null) {
  return value === null ? '—' : `${value.toFixed(1)} days`
}

export default function MindBridgePage() {
  return (
    <MindBridgeExperience>
      <div className={styles.page}>
        <header className={styles.siteHeader}>
          <div className={styles.headerInner}>
            <Link className={styles.wordmark} href="/projects/" aria-label="MindBridge case study home">
              <span className={styles.wordmarkIcon} aria-hidden="true">M</span>
              <span>MindBridge</span>
            </Link>
            <nav className={styles.navigation} aria-label="Case study sections">
              <a href="#the-challenge">Challenge</a>
              <a href="#ask-analyst">Demo</a>
              <a href="#study-breakdown">Sample data</a>
              <a href="#approach">Approach</a>
            </nav>
            <MindBridgeTechToggle />
          </div>
        </header>

        <main className={styles.main}>
          <section className={styles.hero} aria-labelledby="mindbridge-title">
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Product concept <span>·</span> Case study</p>
              <h1 id="mindbridge-title">Make the path to support <em>easier to see.</em></h1>
              <p className={styles.heroDescription}>
                MindBridge is a concept for helping community program teams explore access patterns
                and turn scattered service information into clearer questions.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#ask-analyst">Explore the demo <span aria-hidden="true">↓</span></a>
                <a className={styles.secondaryButton} href="#the-challenge">Read the case study</a>
              </div>
              <p className={styles.heroFootnote}>
                Concept prototype only. No real service, study, participant records, or clinical findings are represented.
              </p>
            </div>

            <aside className={styles.heroCard} aria-label="MindBridge concept summary">
              <div className={styles.heroCardTop}>
                <span className={styles.pulseMark} aria-hidden="true" />
                <span>Exploration concept</span>
              </div>
              <div className={styles.bridgeGraphic} aria-hidden="true">
                <span className={styles.bridgeNode}>Need</span>
                <span className={styles.bridgeLine} />
                <span className={styles.bridgeNode}>Insight</span>
                <span className={styles.bridgeLine} />
                <span className={styles.bridgeNode}>Action</span>
              </div>
              <p>From complex information to a more human-centered next step.</p>
              <span className={styles.conceptBadge}>Synthetic demo</span>
            </aside>
          </section>

          <div className={styles.disclaimer} role="note">
            <span className={styles.disclaimerIcon} aria-hidden="true">i</span>
            <p>
              <strong>Important:</strong> Every number and example statement on this page is synthetic and for interface demonstration only.
              Nothing here describes actual people, services, research, or health outcomes.
            </p>
          </div>

          <section className={styles.metricsSection} aria-label="Synthetic scenario metrics">
            <div className={styles.metricCard}>
              <span className={styles.metricValue}>{overall.participants.toLocaleString()}</span>
              <span className={styles.metricLabel}>synthetic participants represented in the example</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricValue}>{displayDays(rural.averageWait)}</span>
              <span className={styles.metricLabel}>weighted wait in the rural sample</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricValue}>{displayPercent(overall.followUpPct)}</span>
              <span className={styles.metricLabel}>weighted follow-up in the full sample</span>
            </div>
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
