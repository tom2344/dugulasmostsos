import { CallButton } from '@/components/call-button'
import { PriceList } from '@/components/price-list'
import { businessConfig } from '@/lib/config/business'
import type { CityConfig } from '@/lib/config/cities'

export function CityContent({ city }: { city: CityConfig }) {
  return (
    <article>
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-[1160px] px-5 py-14 md:px-8 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-ink">
            Lefolyó-dugulás · {city.name}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Duguláselhárítás – {city.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-ink">{city.localIntro}</p>
          <p className="mt-4 text-sm text-muted-ink">{businessConfig.service.hoursText}</p>
          <div className="mt-10">
            <CallButton placement={`city-${city.slug}`} />
          </div>
        </div>
      </section>

      <PriceList />

      {city.neighborhoods.length > 0 && (
        <section aria-labelledby="city-neighborhoods" className="border-b border-line">
          <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8">
            <h2 id="city-neighborhoods" className="font-display text-3xl font-semibold tracking-tight">
              Kiszolgált városrészek
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {city.neighborhoods.map((neighborhood) => (
                <li key={neighborhood} className="rounded-md border border-line px-3 py-1.5 text-sm font-medium">
                  {neighborhood}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {city.faqs.length > 0 && (
        <section aria-labelledby="city-faq" className="border-b border-line">
          <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8">
            <h2 id="city-faq" className="font-display text-3xl font-semibold tracking-tight">
              Kérdések {city.name} településen
            </h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {city.faqs.map((faq) => (
                <details key={faq.question} className="py-5">
                  <summary className="cursor-pointer text-lg font-semibold">{faq.question}</summary>
                  <p className="mt-4 max-w-3xl leading-relaxed text-muted-ink">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
