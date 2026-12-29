import { cacheLife, cacheTag } from 'next/cache'
import { defineQuery } from 'next-sanity'

import { isSanityConfigured } from '../env'
import { client } from './client'
import type { Profile, Project } from './types'

const imageProjection = /* groq */ `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions {
        width,
        height,
        aspectRatio
      }
    }
  },
  hotspot,
  crop,
  alt
`

const projectCardProjection = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  category,
  affiliation,
  status,
  year,
  location,
  areaSqm,
  style,
  role,
  clientLabel,
  award,
  attributionNote,
  coverImage {
    ${imageProjection}
  },
  brief,
  deliverables,
  externalUrl,
  featured,
  displayOrder
`

const projectDetailProjection = /* groq */ `
  ${projectCardProjection},
  gallery[] {
    _key,
    caption,
    ${imageProjection}
  },
  concept
`

export const FEATURED_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && featured == true && defined(slug.current)]
    | order(coalesce(displayOrder, 9999) asc, year desc, _createdAt desc) {
      ${projectCardProjection}
    }
`)

export const ALL_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)]
    | order(coalesce(displayOrder, 9999) asc, year desc, _createdAt desc) {
      ${projectCardProjection}
    }
`)

export const PROJECT_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && slug.current == $slug][0] {
    ${projectDetailProjection}
  }
`)

export const ALL_PROJECT_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)] {
    "slug": slug.current
  }
`)

export const PROFILE_QUERY = defineQuery(/* groq */ `
  *[_type == "profile"] | order(select(_id == "profile" => 0, 1) asc)[0] {
    _id,
    fullName,
    headline,
    shortBio,
    fullBio,
    portrait {
      ${imageProjection}
    },
    experience[] {
      _key,
      company,
      role,
      period,
      description,
      attributionNote
    },
    services,
    tools,
    resumePdf {
      asset->{
        _id,
        url,
        originalFilename
      }
    },
    contact {
      email,
      phone,
      linkedinUrl,
      instagramUrl,
      location
    }
  }
`)

export async function getFeaturedProjects(): Promise<Project[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('projects', 'project')

  if (!isSanityConfigured) return []
  try {
    const result = await client.fetch<Project[]>(FEATURED_PROJECTS_QUERY)
    return Array.isArray(result) ? result : []
  } catch {
    return []
  }
}

export async function getAllProjects(): Promise<Project[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('projects', 'project')

  if (!isSanityConfigured) return []
  try {
    const result = await client.fetch<Project[]>(ALL_PROJECTS_QUERY)
    return Array.isArray(result) ? result : []
  } catch {
    return []
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  'use cache'
  cacheLife('hours')

  if (!slug) return null
  cacheTag('project', `project:${slug}`)

  if (!isSanityConfigured) return null
  try {
    const result = await client.fetch<Project | null>(PROJECT_BY_SLUG_QUERY, {
      slug,
    })
    return result ?? null
  } catch {
    return null
  }
}

export async function getAllProjectSlugs(): Promise<string[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('projects', 'project')

  if (!isSanityConfigured) return []
  try {
    const result = await client
      .withConfig({ useCdn: false })
      .fetch<Array<{ slug?: string | null }>>(ALL_PROJECT_SLUGS_QUERY)
    if (!Array.isArray(result)) return []
    return result
      .map((item) => item?.slug)
      .filter((slug): slug is string => typeof slug === 'string' && slug.length > 0)
  } catch {
    return []
  }
}

export async function getProfile(): Promise<Profile | null> {
  'use cache'
  cacheLife('hours')
  cacheTag('profile')

  if (!isSanityConfigured) return null
  try {
    const result = await client.fetch<Profile | null>(PROFILE_QUERY)
    return result ?? null
  } catch {
    return null
  }
}
