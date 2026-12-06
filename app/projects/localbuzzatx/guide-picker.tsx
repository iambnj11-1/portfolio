'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import styles from './localbuzzatx.module.css'

const situations = [
  {
    label: 'Suspicious text',
    prompt: 'A text says you owe a toll or need to fix an account right away.',
    guide: 'Scam Center',
    guideDescription: 'Start with what to do when a text, email, or call feels suspicious.',
    guideHref: 'https://localbuzzatx.com/digital-security-center/scam-center',
    source: 'FTC ReportFraud',
    sourceDescription: 'Report scams and fraud through the Federal Trade Commission.',
    sourceHref: 'https://reportfraud.ftc.gov',
  },
  {
    label: 'Overdue bill',
    prompt: 'A utility bill is overdue and you need to find a safe place to start.',
    guide: 'Money Matters · Need help now',
    guideDescription: 'Find local utility assistance and other practical money resources.',
    guideHref: 'https://localbuzzatx.com/money-and-opportunity#help',
    source: 'City of Austin Bill Help',
    sourceDescription: 'Check the City of Austin utility assistance information.',
    sourceHref: 'https://www.austinbillhelp.com',
  },
  {
    label: 'Job search',
    prompt: 'You have a job offer and want to compare the pay, costs, and trade-offs.',
    guide: 'Should I Take This Job?',
    guideDescription: 'Review the full offer, estimated take-home pay, benefits, and conditions.',
    guideHref: 'https://localbuzzatx.com/money-and-opportunity/should-i-take-this-job',
    source: 'Texas Workforce Commission',
    sourceDescription: 'Find official Texas workforce and job-search resources.',
    sourceHref: 'https://www.twc.texas.gov',
  },
]

export function GuidePicker() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedSituation = situations[selectedIndex]

  return (
    <div className={styles.guidePicker}>
      <div className={styles.situationChoices} role="group" aria-label="Choose a situation">
        {situations.map((situation, index) => (
          <button
            aria-pressed={selectedIndex === index}
            className={styles.situationButton}
            key={situation.label}
            onClick={() => setSelectedIndex(index)}
            type="button"
          >
            {situation.label}
          </button>
        ))}
      </div>

      <div className={styles.guideResult} aria-atomic="true" aria-live="polite">
        <p className={styles.guidePrompt}>{selectedSituation.prompt}</p>
        <article className={styles.guideCard}>
          <span className={styles.liveCardLabel}>LIVE LOCAL BUZZ GUIDE</span>
          <h3>{selectedSituation.guide}</h3>
          <p>{selectedSituation.guideDescription}</p>
          <a href={selectedSituation.guideHref} rel="noopener noreferrer" target="_blank">
            Open guide <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </article>
        <article className={styles.sourceCard}>
          <span className={styles.sourceLabel}>CHECK THE SOURCE</span>
          <h3>{selectedSituation.source}</h3>
          <p>{selectedSituation.sourceDescription}</p>
          <a href={selectedSituation.sourceHref} rel="noopener noreferrer" target="_blank">
            Visit official source <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </article>
      </div>
    </div>
  )
}
