import type { Metadata } from 'next'
import { FaqSection } from '@/components/faq-section'
import { FinalCta } from '@/components/final-cta'
import { Hero } from '@/components/hero'
import { PriceList } from '@/components/price-list'
import { ProblemsSection } from '@/components/problems-section'
import { ProcessSection } from '@/components/process-section'
import { ServiceSection } from '@/components/service-section'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  return (
    <>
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
