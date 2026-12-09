import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CityContent } from '@/components/city-content'
import { businessConfig } from '@/lib/config/business'
import { getApprovedCities, getApprovedCity } from '@/lib/config/cities'

export const dynamicParams = false

type CityPageProps = {
  params: Promise<{ city: string }>
}

export function generateStaticParams() {
  const cities = getApprovedCities().map((city) => ({ city: city.slug }))
  // Static export requires a parameter even when all city pages are inactive.
  return process.env.CF_PAGES === '1' && cities.length === 0 ? [{ city: '_unavailable' }] : cities
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params
  const city = getApprovedCity(slug)
  if (!city) notFound()

  const isIndexable = !businessConfig.previewMode && businessConfig.siteUrl !== ''
  const description = city.localIntro + ' ' + businessConfig.service.hoursText
  const url = '/dugulaselharitas/' + city.slug
  return {
    title: `Duguláselhárítás – ${city.name}`,
    description,
    openGraph: {
      type: 'website',
      locale: 'hu_HU',
      siteName: businessConfig.brandName,
      title: 'Duguláselhárítás – ' + city.name,
      description,
      url,
      images: [{ url: '/images/chrome-drain.webp', alt: 'Króm lefolyórács' }],
    },
    keywords: [`WC-dugulás ${city.name}`, `mosogatódugulás ${city.name}`, `eldugult lefolyó ${city.name}`],
    alternates: { canonical: `/dugulaselharitas/${city.slug}` },
    robots: { index: isIndexable, follow: isIndexable },
  }
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params
  const city = getApprovedCity(slug)
  if (!city) notFound()

  const origin = businessConfig.siteUrl.replace(/\/$/, '')
  const pageUrl = `${origin}/dugulaselharitas/${city.slug}`
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: `Duguláselhárítás ${city.location}`,
    areaServed: { '@type': 'City', name: city.name },
    url: pageUrl,
    provider: {
      '@type': 'Organization',
      name: businessConfig.brandName,
      url: origin,
      telephone: businessConfig.fallbackPhoneE164,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: businessConfig.fallbackPhoneE164,
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: businessConfig.service.opens,
          closes: businessConfig.service.closes,
        },
      },
    },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Főoldal', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: city.name, item: pageUrl },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([service, breadcrumb]).replace(/</g, '\\u003c') }}
      />
      <CityContent city={city} />
    </>
  )
}
