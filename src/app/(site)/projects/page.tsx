import type { Metadata } from 'next'

import { ProjectsIndexClient } from '@/components/projects-index-client'
import { getAllProjects } from '@/sanity/lib/queries'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Complete index of residential, retail, workplace, hospitality, competition, and furniture design works by Tiara Herlambang.',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
      <header className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className="font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            Works &amp; Spatial Studies
          </h1>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="spec-label text-umber">
            {String(projects.length).padStart(2, '0')} Catalogued{' '}
            {projects.length === 1 ? 'Work' : 'Works'}
          </p>
        </div>
      </header>

      <ProjectsIndexClient projects={projects} />
    </div>
  )
}
