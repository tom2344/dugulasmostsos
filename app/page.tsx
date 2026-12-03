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
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, '\\u003c') }} />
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
