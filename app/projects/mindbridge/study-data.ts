export type StudyCohort = {
  region: string
  care: string
  insurance: string
  count: number
  waitDays: number
  followUpPct: number
  barrier: string
  barrierPct: number
}

export const studyCohorts: StudyCohort[] = [
  { region: 'Metro Core', care: 'In-Person Counseling', insurance: 'Insured', count: 210, waitDays: 15, followUpPct: 74, barrier: 'Limited evening hours', barrierPct: 31 },
  { region: 'Metro Core', care: 'In-Person Counseling', insurance: 'Uninsured / Sliding Scale', count: 130, waitDays: 21, followUpPct: 58, barrier: 'Out-of-pocket cost', barrierPct: 44 },
  { region: 'Metro Core', care: 'Telehealth', insurance: 'Insured', count: 165, waitDays: 9, followUpPct: 81, barrier: 'Insurance pre-approval', barrierPct: 24 },
  { region: 'Metro Core', care: 'Youth & Family', insurance: 'Uninsured / Sliding Scale', count: 95, waitDays: 24, followUpPct: 62, barrier: 'Bilingual provider availability', barrierPct: 47 },
  { region: 'Metro Core', care: 'Crisis Support', insurance: 'Uninsured / Sliding Scale', count: 60, waitDays: 2, followUpPct: 66, barrier: 'Follow-up handoff', barrierPct: 39 },
  { region: 'Suburban Ring', care: 'In-Person Counseling', insurance: 'Insured', count: 175, waitDays: 19, followUpPct: 72, barrier: 'Limited evening hours', barrierPct: 34 },
  { region: 'Suburban Ring', care: 'Telehealth', insurance: 'Insured', count: 140, waitDays: 11, followUpPct: 79, barrier: 'Work schedule conflicts', barrierPct: 27 },
  { region: 'Suburban Ring', care: 'Telehealth', insurance: 'Uninsured / Sliding Scale', count: 85, waitDays: 16, followUpPct: 64, barrier: 'Out-of-pocket cost', barrierPct: 41 },
  { region: 'Suburban Ring', care: 'Youth & Family', insurance: 'Insured', count: 90, waitDays: 26, followUpPct: 70, barrier: 'Pediatric specialist wait', barrierPct: 43 },
  { region: 'Rural Outskirts', care: 'In-Person Counseling', insurance: 'Uninsured / Sliding Scale', count: 95, waitDays: 39, followUpPct: 49, barrier: 'Transit and distance', barrierPct: 56 },
  { region: 'Rural Outskirts', care: 'In-Person Counseling', insurance: 'Insured', count: 70, waitDays: 33, followUpPct: 57, barrier: 'Few local clinicians', barrierPct: 49 },
  { region: 'Rural Outskirts', care: 'Telehealth', insurance: 'Uninsured / Sliding Scale', count: 65, waitDays: 27, followUpPct: 67, barrier: 'Home broadband access', barrierPct: 45 },
  { region: 'Rural Outskirts', care: 'Crisis Support', insurance: 'Uninsured / Sliding Scale', count: 40, waitDays: 4, followUpPct: 53, barrier: 'No local follow-up clinic', barrierPct: 52 },
]

export const illustrativeNotes = {
  wait: [
    'Illustrative scenario: A long trip and limited appointment availability can make a first visit harder to schedule.',
    'Illustrative scenario: Remote appointments may reduce travel, while reliable private internet access remains a constraint.',
  ],
  followUp: [
    'Illustrative scenario: Clear cost expectations can help people decide whether they can continue care.',
    'Illustrative scenario: A timely follow-up can make it easier to connect an initial contact to ongoing support.',
  ],
  access: [
    'Illustrative scenario: Evening appointments may help people whose work schedules conflict with clinic hours.',
    'Illustrative scenario: Local language access can affect how quickly someone finds an appropriate provider.',
  ],
}

export type CohortSummary = {
  participants: number
  averageWait: number | null
  followUpPct: number | null
}

export type GroupField = 'region' | 'care' | 'insurance'

export function summarizeCohorts(rows: readonly StudyCohort[]): CohortSummary {
  const participants = rows.reduce((total, row) => total + row.count, 0)

  if (participants === 0) {
    return { participants: 0, averageWait: null, followUpPct: null }
  }

  const waitTotal = rows.reduce((total, row) => total + row.waitDays * row.count, 0)
  const followUpTotal = rows.reduce((total, row) => total + row.followUpPct * row.count, 0)

  return {
    participants,
    averageWait: waitTotal / participants,
    followUpPct: followUpTotal / participants,
  }
}

export function groupCohorts(rows: readonly StudyCohort[], field: GroupField) {
  const groups = new Map<string, StudyCohort[]>()

  for (const row of rows) {
    const label = row[field]
    const group = groups.get(label)
    if (group) {
      group.push(row)
    } else {
      groups.set(label, [row])
    }
  }

  return Array.from(groups, ([label, group]) => ({
    label,
    ...summarizeCohorts(group),
  }))
}

export function getTopBarriers(rows: readonly StudyCohort[]) {
  const totals = new Map<string, { mentions: number; participants: number }>()

  for (const row of rows) {
    const current = totals.get(row.barrier) ?? { mentions: 0, participants: 0 }
    current.mentions += row.count * row.barrierPct / 100
    current.participants += row.count
    totals.set(row.barrier, current)
  }

  return Array.from(totals, ([label, totals]) => ({
    label,
    percent: totals.participants ? totals.mentions / totals.participants * 100 : 0,
  })).sort((a, b) => b.percent - a.percent)
}
