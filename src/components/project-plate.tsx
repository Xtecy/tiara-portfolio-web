import Image from 'next/image'
import Link from 'next/link'

import {
  AFFILIATION_LABELS,
  buildImageUrl,
  CATEGORY_LABELS,
  formatArea,
  formatPlateIndex,
  getImageObjectPosition,
  STATUS_LABELS,
} from '@/lib/project-labels'
import type { Project } from '@/sanity/lib/types'

interface ProjectPlateProps {
  project: Project
  index: number
  variant?: 'lead' | 'grid'
  priority?: boolean
  headingLevel?: 'h2' | 'h3'
}

export function ProjectPlate({
  project,
  index,
  variant = 'grid',
  priority = false,
  headingLevel = 'h3',
}: ProjectPlateProps) {
  const HeadingTag = headingLevel
  const isLead = variant === 'lead'
  const imageWidth = isLead ? 1600 : 1200
  const imageHeight = isLead ? 900 : 800
  const imageUrl = buildImageUrl(project.coverImage, {
    width: imageWidth,
    height: imageHeight,
    fit: 'crop',
  })
  const lqip = project.coverImage?.asset?.metadata?.lqip ?? undefined
  const objectPosition = getImageObjectPosition(project.coverImage)

  const categoryLabel =
    CATEGORY_LABELS[project.category] ?? project.category
  const affiliationLabel =
    AFFILIATION_LABELS[project.affiliation] ?? project.affiliation
  const statusLabel = STATUS_LABELS[project.status] ?? project.status
  const areaLabel = formatArea(project.areaSqm)

  const metaParts = [
    categoryLabel,
    affiliationLabel,
    project.year ? String(project.year) : null,
    areaLabel,
  ].filter(Boolean)

  return (
    <article className="group">
      <Link href={`/projects/${project.slug}`} className="block">
        <div
          className={`relative w-full overflow-hidden rounded-[2px] border border-hairline bg-travertine ${
            isLead ? 'aspect-[16/9]' : 'aspect-[3/2]'
          }`}
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={project.coverImage?.alt || `${project.title} interior render`}
              fill
              priority={priority}
              placeholder={lqip ? 'blur' : 'empty'}
              blurDataURL={lqip}
              sizes={
                isLead
                  ? '(max-width: 768px) 100vw, 1232px'
                  : '(max-width: 768px) 100vw, 600px'
              }
              style={{ objectPosition }}
              className="plate-image object-cover group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6">
              <span className="spec-label text-umber">
                Plate {formatPlateIndex(index)} — Visual Pending
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 border-t border-hairline pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="spec-label text-umber">
              Plate {formatPlateIndex(index)}
            </span>
            {project.status !== 'completed' && (
              <span className="spec-label text-teak-deep">{statusLabel}</span>
            )}
          </div>

          <HeadingTag
            className={`mt-2 font-serif leading-[1.12] tracking-[-0.015em] text-ink transition-colors group-hover:text-teak-deep ${
              isLead ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
            }`}
          >
            {project.title}
          </HeadingTag>

          {metaParts.length > 0 && (
            <p className="spec-label mt-2 text-umber">
              {metaParts.join(' · ')}
            </p>
          )}

          {project.attributionNote && (
            <p className="mt-2 text-xs leading-relaxed text-umber">
              {project.attributionNote}
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}
