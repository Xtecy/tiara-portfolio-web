import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, isSanityConfigured, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null

export function urlFor(source: SanityImageSource | null | undefined) {
  if (!builder || !source) {
    return null
  }

  if (
    typeof source === 'object' &&
    'asset' in source &&
    !source.asset
  ) {
    return null
  }

  return builder.image(source)
}
