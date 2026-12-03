import type { MetadataRoute } from 'next'
import { businessConfig, getSiteOrigin } from '@/lib/config/business'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (businessConfig.previewMode || businessConfig.siteUrl === '') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${getSiteOrigin()}/sitemap.xml`,
  }
}
