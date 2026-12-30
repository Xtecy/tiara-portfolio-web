'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { ProjectPlate } from '@/components/project-plate'
import { AFFILIATION_LABELS, CATEGORY_LABELS } from '@/lib/project-labels'
import type {
  Project,
  ProjectAffiliation,
  ProjectCategory,
} from '@/sanity/lib/types'

interface ProjectsIndexClientProps {
  projects: Project[]
}

export function ProjectsIndexClient({ projects }: ProjectsIndexClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | 'all'
  >('all')
  const [selectedAffiliation, setSelectedAffiliation] = useState<
    ProjectAffiliation | 'all'
  >('all')

  const categories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>()
    for (const project of projects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1)
    }
    return Array.from(counts.entries())
  }, [projects])

  const affiliations = useMemo(() => {
    const counts = new Map<ProjectAffiliation, number>()
    for (const project of projects) {
      counts.set(
        project.affiliation,
        (counts.get(project.affiliation) ?? 0) + 1,
      )
    }
    return Array.from(counts.entries())
  }, [projects])

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCategory =
        selectedCategory === 'all' || project.category === selectedCategory
      const matchAffiliation =
        selectedAffiliation === 'all' ||
        project.affiliation === selectedAffiliation
      return matchCategory && matchAffiliation
    })
  }, [projects, selectedCategory, selectedAffiliation])

  if (projects.length === 0) {
    return (
      <section className="border border-hairline bg-travertine p-8 md:p-12">
        <p className="spec-label text-umber">Archive · 00 Works Published</p>
        <h2 className="mt-4 font-serif text-3xl leading-[1.15] tracking-[-0.015em] text-ink">
          Projects are currently being added
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-[1.65] text-umber">
          Spatial case studies, floor plans, and 3D visualizations will appear
          here once published in the portfolio CMS.
        </p>
        <div className="mt-8 flex flex-wrap gap-6 border-t border-hairline pt-6">
          <Link
            href="/about"
            className="spec-label text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
          >
            Practice &amp; Bio
          </Link>
          <Link
            href="/studio"
            className="spec-label text-umber underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep"
          >
            Open Studio
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div className="space-y-12">
      <div className="space-y-6 border-y border-hairline py-6">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
          <span className="spec-label text-umber">Category</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`border-b py-1 text-sm tabular-nums transition-colors ${
                selectedCategory === 'all'
                  ? 'border-teak font-medium text-ink'
                  : 'border-transparent text-umber hover:text-ink'
              }`}
            >
              All ({projects.length})
            </button>
            {categories.map(([category, count]) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`border-b py-1 text-sm tabular-nums transition-colors ${
                    active
                      ? 'border-teak font-medium text-ink'
                      : 'border-transparent text-umber hover:text-ink'
                  }`}
                >
                  {CATEGORY_LABELS[category] ?? category} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {affiliations.length > 1 && (
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-hairline pt-4">
            <span className="spec-label text-umber">Context</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter by context">
              <button
                type="button"
                onClick={() => setSelectedAffiliation('all')}
                aria-pressed={selectedAffiliation === 'all'}
                className={`border-b py-1 text-sm tabular-nums transition-colors ${
                  selectedAffiliation === 'all'
                    ? 'border-teak font-medium text-ink'
                    : 'border-transparent text-umber hover:text-ink'
                }`}
              >
                All ({projects.length})
              </button>
              {affiliations.map(([affiliation, count]) => {
                const active = selectedAffiliation === affiliation
                return (
                  <button
                    key={affiliation}
                    type="button"
                    onClick={() => setSelectedAffiliation(affiliation)}
                    aria-pressed={active}
                    className={`border-b py-1 text-sm tabular-nums transition-colors ${
                      active
                        ? 'border-teak font-medium text-ink'
                        : 'border-transparent text-umber hover:text-ink'
                    }`}
                  >
                    {AFFILIATION_LABELS[affiliation] ?? affiliation} ({count})
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="spec-label text-umber">
          Showing {filteredProjects.length} of {projects.length} works
        </p>
        {(selectedCategory !== 'all' || selectedAffiliation !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setSelectedAffiliation('all')
            }}
            className="spec-label text-teak-deep underline decoration-hairline underline-offset-4 transition-colors hover:text-ink"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="border border-hairline bg-travertine p-8">
          <p className="font-serif text-2xl text-ink">
            No works match the current selection
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setSelectedAffiliation('all')
            }}
            className="mt-4 border border-ink px-6 py-3 spec-label text-ink transition-colors hover:bg-ink hover:text-limestone"
          >
            Show all works
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-y-16">
          {filteredProjects.map((project, index) => (
            <ProjectPlate
              key={project._id}
              project={project}
              index={index}
              headingLevel="h2"
            />
          ))}
        </div>
      )}
    </div>
  )
}
