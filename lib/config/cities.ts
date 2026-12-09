export type CityFaq = {
  question: string
  answer: string
}

export type CityConfig = {
  slug: string
  name: string
  /** Illative form used in sentences, e.g. "Győrben". */
  location: string
  /** City-specific H1, e.g. "Duguláselhárítás Győrben". */
  localHeading: string
  serviceConfirmed: boolean
  neighborhoods: string[]
  localIntro: string
  faqs: CityFaq[]
}

function confirmedCity(slug: string, name: string, location: string): CityConfig {
  return {
    slug,
    name,
    location,
    localHeading: `Duguláselhárítás ${location}`,
    serviceConfirmed: true,
    neighborhoods: [],
    localIntro: `Duguláselhárítást vállalunk ${location}. WC-, mosogató- vagy lefolyódugulás esetén telefonon egyeztetjük a kiszállást és a várható díjat.`,
    faqs: [
      {
        question: `Mennyi a kiszállási díj ${location}?`,
        answer:
          'A kiszállási díj településtől függ, a pontos összegéről telefonon adunk tájékoztatást. A szolgáltatási és kiszállási díjon felül nincs további díj.',
      },
      {
        question: 'Mikor tudnak jönni?',
        answer:
          'A hívásban egyeztetjük a lehetséges időpontot a helyszín és az elérhetőség alapján. Telefonon a nap 24 órájában elérhetők vagyunk, hétvégén is.',
      },
      {
        question: 'Milyen dugulást hárítanak el?',
        answer:
          'WC-, mosogató-, kád-, zuhanyzó-, csap- és padlóösszefolyó-dugulást, valamint strangcső- és fővezeték-dugulást hárítunk el. A szükséges munkát a dugulás típusa alapján telefonon egyeztetjük.',
      },
      {
        question: 'Mennyibe kerül a munka?',
        answer:
          'Az induló árakat a weboldalon látja. A végösszeg a dugulás típusától és összetettségétől függ. A végösszeget a munka megkezdése előtt egyeztetjük.',
      },
      {
        question: 'Kapok számlát?',
        answer: 'Igen, a szolgáltatás számlaképes.',
      },
      {
        question: 'Mit kérdeznek a hívásban?',
        answer:
          'A települést, a helyiséget és a tünetet, valamint hogy mikor kezdődött a probléma. Ez alapján meg tudjuk mondani a várható díjat és a lehetséges időpontot.',
      },
    ],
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
