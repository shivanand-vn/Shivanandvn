import { useState } from 'react'
import Button from '../components/Button'
import FeaturedProject, { type Project } from '../components/FeaturedProject'
import ProjectModal from '../components/ProjectModal'
import SectionHeading from '../components/SectionHeading'
import { portfolio } from '../data/portfolio'
import { scrollToId } from '../lib/scroll'

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="section-shell !pt-6 sm:!pt-8">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          description="Some of the projects I’ve worked on. Click any project card to view full details, screenshots, and architecture highlights."
          right={
            <Button variant="secondary" onClick={() => scrollToId('contact')}>
              Let’s work together
            </Button>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {portfolio.projects.map((p, idx) => {
            const total = portfolio.projects.length
            const remainder2 = total % 2
            const remainder3 = total % 3

            const posClasses: string[] = ['lg:col-span-2']

            if (remainder2 === 1 && idx === total - 1) {
              posClasses.push(
                'md:col-span-2 md:w-full md:max-w-[calc(50%-0.75rem)] md:mx-auto lg:max-w-none lg:mx-0',
              )
            }

            if (remainder3 === 1 && idx === total - 1) {
              posClasses.push('lg:col-start-3')
            } else if (remainder3 === 2) {
              if (idx === total - 2) posClasses.push('lg:col-start-2')
              if (idx === total - 1) posClasses.push('lg:col-start-4')
            }

            return (
              <FeaturedProject
                key={p.title}
                project={p}
                onOpenDetails={() => setSelectedProject(p)}
                className={posClasses.join(' ')}
              />
            )
          })}
        </div>

        <ProjectModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      </div>
    </section>
  )
}
