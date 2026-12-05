import Link from 'next/link'

const sections = ['Context', 'Problem', 'Approach', 'Outcome', 'Next steps']

type CaseStudyPlaceholderProps = {
  title: string
}

export function CaseStudyPlaceholder({ title }: CaseStudyPlaceholderProps) {
  return (
    <main className="container">
      <section className="page-section">
        <Link href="/projects/">Back to projects</Link>
        <p className="eyebrow">CASE STUDY</p>
        <h1 className="font-serif">{title}</h1>
        <p className="section-description">
          This case study is being prepared. Project details will be added here.
        </p>
      </section>

      <section className="page-section">
        <div className="process-band">
          {sections.map((section) => (
            <div key={section}>
              <h2 className="font-serif">{section}</h2>
              <p>Details coming soon.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
