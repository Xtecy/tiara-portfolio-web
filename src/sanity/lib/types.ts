import type { PortableTextBlock } from 'sanity'

export type ProjectCategory =
  | 'residential'
  | 'retail'
  | 'office'
  | 'hospitality'
  | 'competition'
  | 'furniture'

export type ProjectAffiliation =
  | 'dekoruma'
  | 'bobos-design'
  | 'freelance'
  | 'binus-university'
  | 'competition'
  | 'personal'

export type ProjectStatus = 'completed' | 'ongoing' | 'conceptual'

export interface SanityImageDimensions {
  width: number
  height: number
  aspectRatio: number
}

export interface SanityImageAsset {
  _id: string
  url: string
  metadata?: {
    lqip?: string | null
    dimensions?: SanityImageDimensions | null
  } | null
}

export interface SanityImageHotspot {
  x: number
  y: number
  height: number
  width: number
}

export interface SanityImageCrop {
  top: number
  bottom: number
  left: number
  right: number
}

export interface SanityImage {
  asset: SanityImageAsset | null
  hotspot?: SanityImageHotspot | null
  crop?: SanityImageCrop | null
  alt?: string | null
}

export interface GalleryImage extends SanityImage {
  _key: string
  caption?: string | null
}

export interface SanityFileAsset {
  _id: string
  url: string
  originalFilename?: string | null
}

export interface SanityFile {
  asset: SanityFileAsset | null
}

export interface Project {
  _id: string
  title: string
  slug: string
  category: ProjectCategory
  affiliation: ProjectAffiliation
  status: ProjectStatus
  year?: number | null
  location?: string | null
  areaSqm?: number | null
  style?: string | null
  role?: string | null
  clientLabel?: string | null
  award?: string | null
  attributionNote?: string | null
  coverImage?: SanityImage | null
  gallery?: GalleryImage[] | null
  brief?: string | null
  concept?: PortableTextBlock[] | null
  deliverables?: string[] | null
  externalUrl?: string | null
  featured?: boolean | null
  displayOrder?: number | null
}

export interface ProfileExperience {
  _key: string
  company: string
  role: string
  period?: string | null
  description?: string | null
  attributionNote?: string | null
}

export interface ProfileContact {
  email?: string | null
  phone?: string | null
  linkedinUrl?: string | null
  instagramUrl?: string | null
  location?: string | null
}

export interface Profile {
  _id: string
  fullName: string
  headline?: string | null
  shortBio?: string | null
  fullBio?: PortableTextBlock[] | null
  portrait?: SanityImage | null
  experience?: ProfileExperience[] | null
  services?: string[] | null
  tools?: string[] | null
  resumePdf?: SanityFile | null
  contact?: ProfileContact | null
}
