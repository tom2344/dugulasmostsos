import { FaqSection } from '@/components/faq-section'
import { FinalCta } from '@/components/final-cta'
import { Hero } from '@/components/hero'
import { ProblemsSection } from '@/components/problems-section'
import { ProcessSection } from '@/components/process-section'
import { ServiceSection } from '@/components/service-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemsSection />
      <ServiceSection />
      <ProcessSection />
      <FaqSection />
      <FinalCta />
    </>
  )
}
