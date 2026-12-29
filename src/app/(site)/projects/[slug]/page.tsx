import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { EditorialPortableText } from '@/components/portable-text'
import {
  AFFILIATION_LABELS,
  buildImageUrl,
  CATEGORY_LABELS,
  formatArea,
  formatPlateIndex,
  getImageObjectPosition,
  STATUS_LABELS,
} from '@/lib/project-labels'
import { getAllProjects, getProjectBySlug } from '@/sanity/lib/queries'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  const ogImage = buildImageUrl(project.coverImage, {
    width: 1200,
    height: 630,
    fit: 'crop',
  })

  return {
    title: project.title,
    description:
      project.brief ||
      `${CATEGORY_LABELS[project.category] ?? project.category} project by Tiara Herlambang.`,
    openGraph: ogImage
      ? {
          images: [{ url: ogImage, width: 1200, height: 630 }],
        }
      : undefined,
  }
}

function ProjectDetailFallback() {
  return (
    <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
      <div className="border-b border-hairline pb-8">
        <p className="spec-label text-umber">Loading Project Monograph</p>
        <div className="mt-4 h-12 w-2/3 bg-travertine" />
      </div>
      <div className="mt-10 aspect-[16/9] w-full border border-hairline bg-travertine" />
    </div>
  )
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
  ])

  if (!project) {
    notFound()
  }

  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug)
  const previousProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null

  const coverUrl = buildImageUrl(project.coverImage, {
    width: 1800,
    height: 1012,
    fit: 'crop',
  })
  const coverLqip = project.coverImage?.asset?.metadata?.lqip ?? undefined
  const coverPosition = getImageObjectPosition(project.coverImage)

  const specItems = [
    {
      label: 'Category',
      value: CATEGORY_LABELS[project.category] ?? project.category,
    },
    {
      label: 'Context',
      value: AFFILIATION_LABELS[project.affiliation] ?? project.affiliation,
    },
    {
      label: 'Status',
      value: STATUS_LABELS[project.status] ?? project.status,
    },
    project.year ? { label: 'Year', value: String(project.year) } : null,
    project.location ? { label: 'Location', value: project.location } : null,
    formatArea(project.areaSqm)
      ? { label: 'Area', value: formatArea(project.areaSqm)! }
      : null,
    project.style ? { label: 'Style', value: project.style } : null,
    project.role ? { label: 'Role', value: project.role } : null,
    project.clientLabel ? { label: 'Client', value: project.clientLabel } : null,
    project.award ? { label: 'Recognition', value: project.award } : null,
  ].filter((item): item is { label: string; value: string } => item !== null)

  return (
    <article className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1360px] px-6 pt-10 md:px-12 md:pt-14 lg:px-16">
        <Link
          href="/projects"
          className="spec-label inline-block text-umber underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-teak"
        >
          &larr; Back to Projects
        </Link>

        <header className="mt-8 pb-10">
          {project.award && (
            <p className="spec-label mb-3 text-teak-deep">{project.award}</p>
          )}
          <h1 className="max-w-4xl font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.5rem]">
            {project.title}
          </h1>
        </header>
      </div>

      {/* Spatial Spec Strip */}
      <section
        aria-label="Project specifications"
        className="border-y border-hairline bg-travertine"
      >
        <div className="mx-auto max-w-[1360px] px-6 py-6 md:px-12 lg:px-16">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-5">
            {specItems.map((item) => (
              <div key={item.label}>
                <dt className="spec-label text-umber">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-ink tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-6 pt-10 md:px-12 lg:px-16">
        {project.attributionNote && (
          <aside className="mb-10 border border-hairline bg-travertine px-6 py-4">
            <p className="spec-label text-teak-deep">Attribution &amp; Context</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {project.attributionNote}
            </p>
          </aside>
        )}

        {coverUrl && (
          <figure>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-hairline bg-travertine">
              <Image
                src={coverUrl}
                alt={
                  project.coverImage?.alt || `${project.title} primary render`
                }
                fill
                priority
                placeholder={coverLqip ? 'blur' : 'empty'}
                blurDataURL={coverLqip}
                sizes="(max-width: 768px) 100vw, 1232px"
                style={{ objectPosition: coverPosition }}
                className="object-cover"
              />
            </div>
            {project.coverImage?.alt && (
              <figcaption className="mt-3 text-xs text-umber">
                {project.coverImage.alt}
              </figcaption>
            )}
          </figure>
        )}

        {/* Brief, Concept & Deliverables */}
        {(project.brief ||
          (project.concept && project.concept.length > 0) ||
          (project.deliverables && project.deliverables.length > 0) ||
          project.externalUrl) && (
          <section className="mt-14 grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {project.brief && (
                <div>
                  <h2 className="spec-label text-umber">Project Brief</h2>
                  <p className="mt-3 max-w-[62ch] text-lg leading-[1.6] text-ink">
                    {project.brief}
                  </p>
                </div>
              )}

              {project.concept && project.concept.length > 0 && (
                <div>
                  <h2 className="spec-label mb-4 text-umber">
                    Design Concept
                  </h2>
                  <EditorialPortableText value={project.concept} />
                </div>
              )}
            </div>

            {(project.deliverables?.length || project.externalUrl) && (
              <aside className="space-y-8 lg:col-span-4">
                {project.deliverables && project.deliverables.length > 0 && (
                  <div>
                    <h2 className="spec-label border-b border-hairline pb-3 text-umber">
                      Deliverables
                    </h2>
                    <ul className="divide-y divide-hairline">
                      {project.deliverables.map((item) => (
                        <li key={item} className="py-3 text-sm text-ink">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.externalUrl && (
                  <div className="border-t border-hairline pt-6">
                    <p className="spec-label text-umber">External Reference</p>
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-teak-deep underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-teak"
                    >
                      View external documentation &rarr;
                    </a>
                  </div>
                )}
              </aside>
            )}
          </section>
        )}

        {/* Editorial Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-16 border-t border-hairline pt-14 md:mt-24">
            <h2 className="spec-label mb-10 text-umber">
              Visual Plates ({String(project.gallery.length).padStart(2, '0')})
            </h2>
            <div className="space-y-12 md:space-y-16">
              {project.gallery.map((item, idx) => {
                const dims = item.asset?.metadata?.dimensions
                const naturalWidth = dims?.width ?? 1600
                const naturalHeight = dims?.height ?? 1000
                const imageUrl = buildImageUrl(item, {
                  width: 1800,
                  fit: 'max',
                })
                if (!imageUrl) return null
                const itemLqip = item.asset?.metadata?.lqip ?? undefined

                return (
                  <figure key={item._key} className="space-y-3">
                    <div className="overflow-hidden rounded-[2px] border border-hairline bg-travertine">
                      <Image
                        src={imageUrl}
                        alt={
                          item.alt ||
                          item.caption ||
                          `${project.title} plate ${formatPlateIndex(idx)}`
                        }
                        width={naturalWidth}
                        height={naturalHeight}
                        placeholder={itemLqip ? 'blur' : 'empty'}
                        blurDataURL={itemLqip}
                        sizes="(max-width: 768px) 100vw, 1232px"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-3">
                      <span className="spec-label text-umber">
                        Plate {formatPlateIndex(idx)}
                      </span>
                      {(item.caption || item.alt) && (
                        <span className="text-sm text-umber">
                          {item.caption || item.alt}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </section>
        )}

        {/* Next / Previous Navigation */}
        {(previousProject || nextProject) && (
          <nav
            aria-label="Project navigation"
            className="mt-20 grid grid-cols-1 gap-6 border-t border-hairline pt-10 sm:grid-cols-2"
          >
            <div>
              {previousProject && (
                <Link
                  href={`/projects/${previousProject.slug}`}
                  className="group block"
                >
                  <span className="spec-label text-umber">
                    &larr; Previous Project
                  </span>
                  <p className="mt-2 font-serif text-2xl text-ink transition-colors group-hover:text-teak-deep">
                    {previousProject.title}
                  </p>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group block"
                >
                  <span className="spec-label text-umber">
                    Next Project &rarr;
                  </span>
                  <p className="mt-2 font-serif text-2xl text-ink transition-colors group-hover:text-teak-deep">
                    {nextProject.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </article>
  )
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  )
}
