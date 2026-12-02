import { ChevronDown } from 'lucide-react'
import { businessConfig } from '@/lib/config/business'

export function FaqSection() {
  const { serviceAreas, hoursText, priceNote } = businessConfig.service

  const faqs = [
    {
      question: 'Mennyibe kerül a kiszállás?',
      answer:
        priceNote || 'A kiszállási díjat a telefonos egyeztetésen mondjuk meg. Ezen az oldalon még nincs közzétett díjlista.',
    },
    {
      question: 'Melyik településen dolgoznak?',
      answer:
        serviceAreas.length > 0
          ? `Jelenleg ezeken a településeken dolgozunk: ${serviceAreas.join(', ')}.`
          : 'A kiszolgált települések listáját a véglegesítés után tesszük közzé. Addig a település megadása segít az egyeztetésben.',
    },
    {
      question: 'Mikor érhetők el?',
      answer: hoursText || 'Az elérhetőségi időt a telefonos beállítás után közöljük.',
    },
    {
      question: 'Mi történik a hívásban?',
      answer:
        'Megkérdezzük a települést, a helyiséget és a tünetet, majd egyeztetjük a várható díjat és a lehetséges időpontot.',
    },
    {
      question: 'Mit jelent, ha több lefolyó egyszerre dugul el?',
      answer:
        'Ha több lefolyó egyszerre lassul vagy dugul el, a probléma lehet a közös csőszakaszban is. Ezt telefonon nem tudjuk megállapítani; a helyszínen lehet ellenőrizni.',
    },
    {
      question: 'Rögzítik a hívást?',
      answer: 'Nem. A telefonhívásokat nem rögzítjük.',
    },
    businessConfig.fallbackPhoneE164
      ? {
          question: 'Mi történik a hívás gombra kattintva?',
          answer:
            'A gomb a telefonos egyeztetési számot hívja. A hívást nem rögzítjük; a települést és a tünetet a beszélgetésben kérdezzük meg.',
        }
      : {
          question: 'Mit jelent a „Hívás még nem elérhető” felirat?',
          answer: 'A telefonos elérhetőség még nincs beállítva, ezért most nem lehet hívni.',
        },
  ]

  return (
    <section id="gyik" aria-labelledby="faq-title" className="scroll-mt-20 border-b border-line bg-canvas">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <h2 id="faq-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Gyakori kérdések
        </h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-ink">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
