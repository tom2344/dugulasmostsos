export type CityFaq = {
  question: string
  answer: string
}

export type CityConfig = {
  slug: string
  name: string
  serviceConfirmed: boolean
  neighborhoods: string[]
  localIntro: string
  faqs: CityFaq[]
}

// Keep empty until a city's service area is confirmed. Only entries with serviceConfirmed: true
// get a page, a canonical URL in production, and a sitemap entry.
export const cityConfigs: CityConfig[] = []

export function getApprovedCities(): CityConfig[] {
  return cityConfigs.filter((city) => city.serviceConfirmed)
}

export function getApprovedCity(slug: string): CityConfig | undefined {
  return getApprovedCities().find((city) => city.slug === slug)
}
