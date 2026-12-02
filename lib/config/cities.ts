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

function draftCity(slug: string, name: string): CityConfig {
  return { slug, name, serviceConfirmed: false, neighborhoods: [], localIntro: '', faqs: [] }
}

// Draft entries stay unapproved (serviceConfirmed: false): no page, 404, sitemap entry, or navigation link
// until the service area is confirmed. The Budapest area and an eighth city are pending and have no entry yet.
export const cityConfigs: CityConfig[] = [
  draftCity('szekesfehervar', 'Székesfehérvár'),
  draftCity('csakvar', 'Csákvár'),
  draftCity('vertesboglar', 'Vértesboglár'),
  draftCity('tatabanya', 'Tatabánya'),
  draftCity('gyor', 'Győr'),
  draftCity('cegled', 'Cegléd'),
  draftCity('siofok', 'Siófok'),
]

export function getApprovedCities(): CityConfig[] {
  return cityConfigs.filter((city) => city.serviceConfirmed)
}

export function getApprovedCity(slug: string): CityConfig | undefined {
  return getApprovedCities().find((city) => city.slug === slug)
}
