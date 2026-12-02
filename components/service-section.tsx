import { businessConfig } from '@/lib/config/business'

const commonSymptoms = [
  'WC-dugulás és visszatelő WC',
  'Mosogató- és mosdólefolyó',
  'Zuhany- és padlólefolyó',
  'Lassú vagy szagos lefolyó',
]

const quoteQuestions = [
  'Mi a teljes ár a jóváhagyott munkára?',
  'Mennyi a kiszállási díj, és mitől függ?',
  'Felmerül-e extra díj, és mi alapján számolják?',
  'Mit kell jóváhagynia, mielőtt a munka elkezdődik?',
]

export function ServiceSection() {
  const { serviceAreas, priceNote } = businessConfig.service

  return (
    <section id="menet" aria-labelledby="service-title" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <h2 id="service-title" className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Mit kell tudnia, mielőtt hív?
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-xl font-semibold">Gyakori tünetek</h3>
            <p className="mt-3 leading-relaxed text-muted-ink">
              A szolgáltatási lista még nincs véglegesítve. A pontos munkát a telefonos egyeztetésen és a helyszínen
              határozzuk meg.
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {commonSymptoms.map((symptom) => (
                <li key={symptom} className="py-3">
                  {symptom}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-ink">
              {serviceAreas.length > 0
                ? `Kiszolgált települések: ${serviceAreas.join(', ')}.`
                : 'A kiszolgált települések véglegesítés alatt állnak. Hívásnál a települést is megadja.'}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Kérdezze meg az árajánlatnál</h3>
            <p className="mt-3 leading-relaxed text-muted-ink">
              {priceNote || 'Az árat a munka előtt, egyeztetés után közöljük. Ezen az oldalon nincs közzétett díjlista.'}
            </p>
            <ul className="mt-6 space-y-4">
              {quoteQuestions.map((question) => (
                <li key={question} className="border-l-2 border-ink pl-4 font-medium">
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
