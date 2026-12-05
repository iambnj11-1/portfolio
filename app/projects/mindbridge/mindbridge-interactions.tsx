'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import styles from './mindbridge.module.css'
import {
  getTopBarriers,
  groupCohorts,
  illustrativeNotes,
  studyCohorts,
  summarizeCohorts,
} from './study-data'

type MindBridgeUi = {
  technicalMode: boolean
  toggleTechnicalMode: () => void
}

const MindBridgeContext = createContext<MindBridgeUi | null>(null)

function useMindBridgeUi() {
  const context = useContext(MindBridgeContext)
  if (!context) {
    throw new Error('MindBridge controls must be rendered inside MindBridgeExperience.')
  }
  return context
}

export function MindBridgeExperience({ children }: { children: ReactNode }) {
  const [technicalMode, setTechnicalMode] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const updateProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight * 100, 100) : 0)
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  const ui = useMemo(
    () => ({
      technicalMode,
      toggleTechnicalMode: () => setTechnicalMode((enabled) => !enabled),
    }),
    [technicalMode],
  )

  return (
    <MindBridgeContext.Provider value={ui}>
      {children}
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>
    </MindBridgeContext.Provider>
  )
}

export function MindBridgeTechToggle() {
  const { technicalMode, toggleTechnicalMode } = useMindBridgeUi()

  return (
    <button
      className={styles.techToggle}
      type="button"
      aria-pressed={technicalMode}
      onClick={toggleTechnicalMode}
    >
      <span className={styles.toggleIndicator} aria-hidden="true" />
      {technicalMode ? 'Hide technical view' : 'Technical view'}
    </button>
  )
}

export function MindBridgeTechOnly({ children }: { children: ReactNode }) {
  const { technicalMode } = useMindBridgeUi()
  return technicalMode ? <>{children}</> : null
}

type AnswerTopic = 'wait' | 'followUp' | 'access' | 'overview' | 'unsupported'

type ChartValue = {
  label: string
  value: number
  display: string
}

type DemoAnswer = {
  heading: string
  summary: string
  values: ChartValue[]
  note: string
  metricLabel: string
}

const suggestedQuestions = [
  'Which region has the longest wait?',
  'How does follow-up vary by care type?',
  'What access barriers appear most often?',
  'How many participants are represented?',
]

function answerQuestion(query: string): DemoAnswer {
  const normalized = query.toLowerCase()

  if (/\b(age|ages|gender|race|ethnic|diagnos\w*|clinical|outcomes?)\b/.test(normalized)) {
    return {
      heading: 'That information is not in this demo dataset.',
      summary: 'The synthetic cohorts only include region, care type, coverage, wait time, follow-up, and an illustrative barrier category.',
      values: [],
      note: 'This prototype intentionally avoids inferring demographic or clinical findings that are not represented in its sample data.',
      metricLabel: 'Not available',
    }
  }

  if (/\b(wait|waiting|longest|delay|days|region|rural|metro)\b/.test(normalized)) {
    const groups = groupCohorts(studyCohorts, 'region')
      .filter((group) => group.averageWait !== null)
      .sort((a, b) => (b.averageWait ?? 0) - (a.averageWait ?? 0))
    const longest = groups[0]
    const shortest = groups[groups.length - 1]

    return {
      heading: 'Wait time varies across the illustrative regions.',
      summary: longest && shortest
        ? `${longest.label} has the highest weighted average in this synthetic dataset (${longest.averageWait?.toFixed(1)} days), compared with ${shortest.label} (${shortest.averageWait?.toFixed(1)} days).`
        : 'There are no wait-time values to compare.',
      values: groups.map((group) => ({
        label: group.label,
        value: group.averageWait ?? 0,
        display: `${group.averageWait?.toFixed(1) ?? '—'} days`,
      })),
      note: 'Average wait is weighted by the synthetic participant count in each cohort.',
      metricLabel: 'Weighted average wait',
    }
  }

  if (/\b(follow.?up|completion|complete|care type|telehealth|counseling)\b/.test(normalized)) {
    const groups = groupCohorts(studyCohorts, 'care')
      .filter((group) => group.followUpPct !== null)
      .sort((a, b) => (b.followUpPct ?? 0) - (a.followUpPct ?? 0))
    const highest = groups[0]
    const lowest = groups[groups.length - 1]

    return {
      heading: 'Follow-up rates differ by care type in the sample.',
      summary: highest && lowest
        ? `${highest.label} is highest (${highest.followUpPct?.toFixed(1)}%); ${lowest.label} is lowest (${lowest.followUpPct?.toFixed(1)}%).`
        : 'There are no follow-up values to compare.',
      values: groups.map((group) => ({
        label: group.label,
        value: group.followUpPct ?? 0,
        display: `${group.followUpPct?.toFixed(1) ?? '—'}%`,
      })),
      note: 'These are weighted percentages from synthetic cohorts, not measured program outcomes.',
      metricLabel: 'Weighted follow-up rate',
    }
  }

  if (/\b(barrier|barriers|access|cost|transit|transport|broadband|insurance|coverage)\b/.test(normalized)) {
    const barriers = getTopBarriers(studyCohorts)
    const topBarriers = barriers.slice(0, 5)

    return {
      heading: 'The sample includes several different access barriers.',
      summary: topBarriers.length
        ? `“${topBarriers[0].label}” ranks highest among the illustrative barrier categories.`
        : 'No barrier values are available.',
      values: topBarriers.map((barrier) => ({
        label: barrier.label,
        value: barrier.percent,
        display: `${barrier.percent.toFixed(1)}%`,
      })),
      note: 'Barrier percentages are weighted synthetic scenario values; the categories are examples, not interview findings.',
      metricLabel: 'Illustrative barrier rate',
    }
  }

  const summary = summarizeCohorts(studyCohorts)
  return {
    heading: 'A quick overview of the synthetic scenario.',
    summary: `${summary.participants.toLocaleString()} illustrative participants are represented across ${groupCohorts(studyCohorts, 'region').length} regions and ${groupCohorts(studyCohorts, 'care').length} care types.`,
    values: groupCohorts(studyCohorts, 'region').map((group) => ({
      label: group.label,
      value: group.participants,
      display: `${group.participants.toLocaleString()} participants`,
    })),
    note: 'All values are generated for this portfolio demonstration and do not describe a real service or study.',
    metricLabel: 'Synthetic cohort size',
  }
}

function formatMetric(value: number | null, kind: 'days' | 'percent') {
  if (value === null) return '—'
  return kind === 'days' ? `${value.toFixed(1)} days` : `${value.toFixed(1)}%`
}

function ComparisonBars({
  values,
  metricLabel,
}: {
  values: ChartValue[]
  metricLabel: string
}) {
  const max = Math.max(...values.map((item) => item.value), 0)

  if (values.length === 0) {
    return null
  }

  return (
    <div className={styles.barList} role="list" aria-label={metricLabel}>
      {values.map((item) => (
        <div className={styles.barRow} role="listitem" key={item.label}>
          <div className={styles.barText}>
            <span>{item.label}</span>
            <strong>{item.display}</strong>
          </div>
          <div className={styles.barTrack} aria-hidden="true">
            <span
              className={styles.barFill}
              style={{ width: `${max > 0 ? item.value / max * 100 : 0}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function FilterSelect({
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  label: string
  allLabel: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className={styles.filterControl}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="all">{allLabel}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )
}

function StatCard({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className={styles.statCard}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export function MindBridgeDemo() {
  const [query, setQuery] = useState(suggestedQuestions[0])
  const [answer, setAnswer] = useState(() => answerQuestion(suggestedQuestions[0]))
  const [region, setRegion] = useState('all')
  const [care, setCare] = useState('all')
  const [insurance, setInsurance] = useState('all')

  const filteredRows = useMemo(
    () => studyCohorts.filter((row) =>
      (region === 'all' || row.region === region)
      && (care === 'all' || row.care === care)
      && (insurance === 'all' || row.insurance === insurance),
    ),
    [care, insurance, region],
  )
  const summary = useMemo(() => summarizeCohorts(filteredRows), [filteredRows])
  const regions = useMemo(
    () => groupCohorts(studyCohorts.filter((row) =>
      (care === 'all' || row.care === care)
      && (insurance === 'all' || row.insurance === insurance),
    ), 'region'),
    [care, insurance],
  )
  const careTypes = useMemo(
    () => groupCohorts(studyCohorts.filter((row) =>
      (region === 'all' || row.region === region)
      && (insurance === 'all' || row.insurance === insurance),
    ), 'care'),
    [insurance, region],
  )
  const coverageTypes = useMemo(
    () => groupCohorts(studyCohorts.filter((row) =>
      (region === 'all' || row.region === region)
      && (care === 'all' || row.care === care),
    ), 'insurance'),
    [care, region],
  )
  const topBarrier = getTopBarriers(filteredRows)[0]

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAnswer(answerQuestion(query))
  }

  function chooseQuestion(question: string) {
    setQuery(question)
    setAnswer(answerQuestion(question))
  }

  function resetFilters() {
    setRegion('all')
    setCare('all')
    setInsurance('all')
  }

  return (
    <>
      <section className={styles.demoSection} id="ask-analyst" aria-labelledby="demo-heading">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Explore the concept</p>
          <h2 id="demo-heading">Ask the sample data a question.</h2>
          <p>
            This is a local, rule-based interaction over synthetic values—not an AI model,
            a backend service, or real participant records.
          </p>
        </div>

        <div className={styles.questionLayout}>
          <div className={styles.questionPanel}>
            <span className={styles.panelLabel}>Try a question</span>
            <div className={styles.questionChips}>
              {suggestedQuestions.map((question) => (
                <button
                  type="button"
                  className={styles.questionChip}
                  key={question}
                  onClick={() => chooseQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
            <form className={styles.askForm} onSubmit={submitQuestion}>
              <label className={styles.visuallyHidden} htmlFor="mindbridge-question">
                Ask a question about the synthetic sample
              </label>
              <input
                id="mindbridge-question"
                value={query}
                required
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ask about wait times, follow-up, or access..."
              />
              <button className={styles.primaryButton} type="submit">Ask</button>
            </form>
            <p className={styles.inputHint}>
              Supported topics: wait times, follow-up, access barriers, and sample size.
            </p>
          </div>

          <div className={styles.answerPanel} aria-live="polite">
            <div className={styles.answerLabel}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Illustrative answer</span>
            </div>
            <h3>{answer.heading}</h3>
            <p>{answer.summary}</p>
            <ComparisonBars values={answer.values} metricLabel={answer.metricLabel} />
            <p className={styles.answerNote}>{answer.note}</p>
          </div>
        </div>
      </section>

      <section className={styles.studySection} id="study-breakdown" aria-labelledby="study-heading">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Synthetic scenario · {summary.participants.toLocaleString()} participants</p>
          <h2 id="study-heading">Explore the example cohorts.</h2>
          <p>
            Filter the sample to see how a structured dataset can support comparisons.
            Changing filters does not contact a server or alter any real records.
          </p>
        </div>

        <div className={styles.filterBar} aria-label="Filter synthetic cohort data">
          <FilterSelect
            label="Region"
            allLabel="All regions"
            value={region}
            options={Array.from(new Set(studyCohorts.map((row) => row.region)))}
            onChange={setRegion}
          />
          <FilterSelect
            label="Care type"
            allLabel="All care types"
            value={care}
            options={Array.from(new Set(studyCohorts.map((row) => row.care)))}
            onChange={setCare}
          />
          <FilterSelect
            label="Coverage"
            allLabel="All coverage types"
            value={insurance}
            options={Array.from(new Set(studyCohorts.map((row) => row.insurance)))}
            onChange={setInsurance}
          />
          <button className={styles.resetButton} type="button" onClick={resetFilters}>
            Reset filters
          </button>
        </div>

        <div className={styles.statsGrid} aria-live="polite">
          <StatCard label="Participants represented" value={summary.participants.toLocaleString()} />
          <StatCard label="Weighted average wait" value={formatMetric(summary.averageWait, 'days')} />
          <StatCard label="Weighted follow-up" value={formatMetric(summary.followUpPct, 'percent')} />
          <StatCard label="Top illustrative barrier" value={topBarrier?.label ?? '—'} />
        </div>

        {filteredRows.length === 0 ? (
          <p className={styles.emptyState}>No sample cohorts match these filters. Reset the filters to see the full example.</p>
        ) : (
          <div className={styles.chartsGrid}>
            <div className={styles.chartCard}>
              <div className={styles.chartTitle}>
                <h3>Average wait by region</h3>
                <span>weighted · days</span>
              </div>
              <ComparisonBars
                metricLabel="Weighted average wait by region"
                values={regions.map((group) => ({
                  label: group.label,
                  value: group.averageWait ?? 0,
                  display: formatMetric(group.averageWait, 'days'),
                }))}
              />
            </div>
            <div className={styles.chartCard}>
              <div className={styles.chartTitle}>
                <h3>Follow-up by care type</h3>
                <span>weighted · percent</span>
              </div>
              <ComparisonBars
                metricLabel="Weighted follow-up percentage by care type"
                values={careTypes.map((group) => ({
                  label: group.label,
                  value: group.followUpPct ?? 0,
                  display: formatMetric(group.followUpPct, 'percent'),
                }))}
              />
            </div>
            <div className={styles.chartCard}>
              <div className={styles.chartTitle}>
                <h3>Participants by coverage</h3>
                <span>synthetic counts</span>
              </div>
              <ComparisonBars
                metricLabel="Synthetic participant counts by coverage"
                values={coverageTypes.map((group) => ({
                  label: group.label,
                  value: group.participants,
                  display: `${group.participants.toLocaleString()} participants`,
                }))}
              />
            </div>
          </div>
        )}
        <p className={styles.syntheticFootnote}>
          All cohort counts, percentages, and example statements on this page are synthetic.
          They are included to demonstrate an interface and should not be used to guide care or policy.
        </p>
      </section>
    </>
  )
}

export function MindBridgeNote({ topic }: { topic: keyof typeof illustrativeNotes }) {
  return (
    <ul className={styles.noteList}>
      {illustrativeNotes[topic].map((note) => <li key={note}>{note}</li>)}
    </ul>
  )
}
