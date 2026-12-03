import type { MetadataRoute } from 'next'
import { businessConfig, getSiteOrigin } from '@/lib/config/business'
import { getApprovedCities } from '@/lib/config/cities'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (businessConfig.previewMode || businessConfig.siteUrl === '') {
    return []
  }
  const origin = getSiteOrigin()
  return [
    { url: `${origin}/` },
    ...getApprovedCities().map((city) => ({ url: `${origin}/dugulaselharitas/${city.slug}` })),
  ]
}
