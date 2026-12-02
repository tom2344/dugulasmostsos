import { businessConfig } from '@/lib/config/business'

const quoteQuestions = [
  'Mi a teljes ár a jóváhagyott munkára?',
  'Mennyi a kiszállási díj, és mitől függ?',
  'Mit kell jóváhagynia, mielőtt a munka elkezdődik?',
]

export function ServiceSection() {
  const { serviceAreas, priceNote } = businessConfig.service

  return (
    <section id="menet" aria-labelledby="service-title" className="scroll-mt-20 border-b border-line bg-canvas">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-[minmax(0,1fr)] gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-20 md:px-8 md:py-24">
        <div>
          <h2 id="service-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Mit kell tudnia, mielőtt hív?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-ink">
            {priceNote || 'A végösszeg a dugulás típusától és összetettségétől függ. A munka megkezdése előtt egyeztetjük.'}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-ink">
            {serviceAreas.length > 0
              ? `Kiszolgált települések: ${serviceAreas.join(', ')}.`
              : 'A kiszolgált települések véglegesítés alatt állnak. Híváskor mondja meg, melyik településen van a dugulás.'}
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold">Kérdezze meg az árajánlatnál</h3>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {quoteQuestions.map((question, index) => (
              <li key={question} className="flex gap-5 py-5">
                <span aria-hidden="true" className="font-display text-lg font-bold tabular-nums text-muted-ink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-lg font-semibold leading-snug">{question}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
