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
    openGraph: { type: 'website', locale: 'hu_HU', siteName: businessConfig.brandName, title: 'Duguláselhárítás – ' + city.name, description, url },
    keywords: [`WC-dugulás ${city.name}`, `mosogatódugulás ${city.name}`, `eldugult lefolyó ${city.name}`],
    alternates: { canonical: `/dugulaselharitas/${city.slug}` },
    robots: { index: isIndexable, follow: isIndexable },
  }
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params
  const city = getApprovedCity(slug)
  if (!city) notFound()

  return <CityContent city={city} />
}
