import Link from 'next/link'

const projects = [
  { title: 'MindBridge', href: '/projects/mindbridge/' },
  { title: 'Scrumly', href: '/projects/scrumly/' },
  { title: 'Vision to Site', href: '/projects/vision-to-site/' },
  { title: 'Local Buzz ATX', href: '/projects/localbuzzatx/' },
]

export default function ProjectsPage() {
  return (
    <main className="container">
      <section className="page-section">
        <p className="eyebrow">PROJECTS</p>
        <h1 className="font-serif">Project case studies</h1>
        <p className="section-description">Explore the projects and case studies in this portfolio.</p>
        <ul>
          {projects.map((project) => (
            <li key={project.href}>
              <Link href={project.href}>{project.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}