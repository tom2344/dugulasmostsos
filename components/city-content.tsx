import Link from 'next/link'
import { ChevronDown, Clock, ReceiptText, Wallet } from 'lucide-react'
import { CallButton } from '@/components/call-button'
import { FinalCta } from '@/components/final-cta'
import { PriceList } from '@/components/price-list'
import { ProcessSection } from '@/components/process-section'
import { businessConfig } from '@/lib/config/business'
import { getApprovedCities, type CityConfig } from '@/lib/config/cities'

export function CityContent({ city }: { city: CityConfig }) {
  const otherCities = getApprovedCities().filter((item) => item.slug !== city.slug)

  const trustItems = [
    { Icon: Clock, text: businessConfig.service.hoursText },
    { Icon: ReceiptText, text: 'Számlaképes szolgáltatás' },
    { Icon: Wallet, text: 'A végösszeget a munka előtt egyeztetjük' },
  ]

  return (
    <article>
      <section aria-labelledby="city-title" className="bg-petrol text-ivory">
        <div className="mx-auto w-full max-w-[1160px] px-5 py-12 md:px-8 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mint">
            Lefolyó-dugulás · {city.name}
          </p>
          <h1
            id="city-title"
            className="mt-4 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl"
          >
            {city.localHeading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85 md:text-xl">
            Eldugult a WC, a mosogató vagy a lefolyó? Hívjon, és telefonon egyeztetjük a kiszállást,
            a várható időpontot és a díjat.
          </p>
          <ul className="mt-6 space-y-2 text-sm font-semibold text-mint sm:text-base">
            {trustItems.map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-2">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton placement={`city-hero-${city.slug}`} className="sm:min-w-64" />
            <a
              href="#arak"
              className="text-base font-medium text-ivory underline underline-offset-4"
            >
              Induló árak
            </a>
          </div>
        </div>
      </section>

      <PriceList />

      <ProcessSection />

      {city.faqs.length > 0 && (
        <section aria-labelledby="city-faq" className="border-b border-line bg-canvas">
          <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
            <h2 id="city-faq" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              Kérdések {city.name} településen
            </h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {city.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 max-w-3xl leading-relaxed text-muted-ink">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {otherCities.length > 0 && (
        <section aria-labelledby="other-cities" className="border-b border-line bg-canvas">
          <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8">
            <h2 id="other-cities" className="font-display text-3xl font-semibold tracking-tight">
              További kiszolgált települések
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {otherCities.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/dugulaselharitas/${item.slug}`}
                    className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm font-medium hover:bg-mint/30"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCta />
    </article>
  )
}
