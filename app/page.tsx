import type { Metadata } from 'next'
import { businessConfig } from '@/lib/config/business'
import { FaqSection } from '@/components/faq-section'
import { FinalCta } from '@/components/final-cta'
import { Hero } from '@/components/hero'
import { PriceList } from '@/components/price-list'
import { ProblemsSection } from '@/components/problems-section'
import { ProcessSection } from '@/components/process-section'
import { ServiceSection } from '@/components/service-section'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'hu_HU',
    url: '/',
    title: 'Duguláselhárítás | Dugulás Most',
    siteName: businessConfig.brandName,
    description: 'Gyors és precíz duguláselhárítás. Nézze meg az induló árakat, és egyeztessen telefonon a kiszállásról.',
    images: [{ url: '/images/chrome-drain.webp', alt: 'Króm lefolyórács' }],
  },
}

export default function HomePage() {
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: businessConfig.brandName,
    url: businessConfig.siteUrl,
    inLanguage: 'hu-HU',
  }
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Duguláselhárítás',
    areaServed: businessConfig.service.serviceAreas.map((name) => ({ '@type': 'City', name })),
    provider: {
      '@type': 'Organization',
      name: businessConfig.brandName,
      url: businessConfig.siteUrl,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: businessConfig.fallbackPhoneE164,
        email: businessConfig.company.contactEmail,
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: businessConfig.service.opens,
          closes: businessConfig.service.closes,
        },
      },
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([website, service]).replace(/</g, '\\u003c') }} />
      <Hero />
      <ProblemsSection />
      <ServiceSection />
      <PriceList />
      <ProcessSection />
      <FaqSection />
      <FinalCta />
    </>
  )
}
