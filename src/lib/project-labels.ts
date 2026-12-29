import { urlFor } from '@/sanity/lib/image'
import type {
  ProjectAffiliation,
  ProjectCategory,
  ProjectStatus,
  SanityImage,
} from '@/sanity/lib/types'

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  residential: 'Residential',
  retail: 'Retail',
  office: 'Office',
  hospitality: 'Hospitality',
  competition: 'Competition',
  furniture: 'Furniture',
}

export const AFFILIATION_LABELS: Record<ProjectAffiliation, string> = {
  dekoruma: 'Dekoruma',
  'bobos-design': 'Bobos Design',
  freelance: 'Freelance',
  'binus-university': 'BINUS University',
  competition: 'Competition',
  personal: 'Personal',
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  ongoing: 'Ongoing',
  conceptual: 'Conceptual',
}

export function formatArea(areaSqm?: number | null): string | null {
  if (typeof areaSqm !== 'number' || Number.isNaN(areaSqm) || areaSqm <= 0) {
    return null
  }
  return `${areaSqm} sqm`
}

export function formatPlateIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}

export function getImageObjectPosition(image?: SanityImage | null): string {
  const x = image?.hotspot?.x
  const y = image?.hotspot?.y
  if (typeof x === 'number' && typeof y === 'number') {
    return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`
  }
  return '50% 50%'
}

export function buildImageUrl(
  image: SanityImage | null | undefined,
  options: {
    width: number
    height?: number
    fit?: 'crop' | 'clip' | 'max' | 'fill'
    quality?: number
  },
): string | null {
  const builder = urlFor(image)
  if (!builder) return null

  let pipeline = builder
    .width(options.width)
    .auto('format')
    .quality(options.quality ?? 85)

  if (options.height) {
    pipeline = pipeline.height(options.height)
  }

  if (options.fit) {
    pipeline = pipeline.fit(options.fit)
  }

  return pipeline.url()
}
