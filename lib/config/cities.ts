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

function confirmedCity(slug: string, name: string, location: string): CityConfig {
  return {
    slug,
    name,
    serviceConfirmed: true,
    neighborhoods: [],
    localIntro: `Duguláselhárítást vállalunk ${location}. WC-, mosogató- vagy lefolyódugulás esetén telefonon egyeztetjük a kiszállást és a várható díjat.`,
    faqs: [],
  }
}

export const cityConfigs: CityConfig[] = [
  confirmedCity('gyor', 'Győr', 'Győrben'),
  confirmedCity('szekesfehervar', 'Székesfehérvár', 'Székesfehérváron'),
  confirmedCity('tatabanya', 'Tatabánya', 'Tatabányán'),
  confirmedCity('papa', 'Pápa', 'Pápán'),
  confirmedCity('cegled', 'Cegléd', 'Cegléden'),
  confirmedCity('csakvar', 'Csákvár', 'Csákváron'),
  confirmedCity('vertesboglar', 'Vértesboglár', 'Vértesbogláron'),
]

export function getApprovedCities(): CityConfig[] {
  return cityConfigs.filter((city) => city.serviceConfirmed)
}

export function getApprovedCity(slug: string): CityConfig | undefined {
  return getApprovedCities().find((city) => city.slug === slug)
}
