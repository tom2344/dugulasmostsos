import { CallButton } from '@/components/call-button'
import { formatPriceAmount, getVisiblePriceNotes, getVisibleServicePrices } from '@/lib/config/prices'

const pricingGuidance = [
  { label: 'Teljes ár', text: 'A munka előtt, a jóváhagyás előtt közöljük.' },
  { label: 'Kiszállási díj', text: 'Telefonon egyeztetjük a település és a helyszín alapján.' },
  { label: 'Felárak', text: 'Felárat és kivételt a munka előtt, egyeztetés után közlünk.' },
]

export function PriceList() {
  const prices = getVisibleServicePrices()
  const notes = getVisiblePriceNotes()

  return (
    <section id="arak" aria-labelledby="prices-title" className="scroll-mt-20 border-b border-line bg-canvas">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <h2 id="prices-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Duguláselhárítás árak
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-ink">
          Az árakat bruttó forintban közöljük, a kiszállási díjjal és a felárakkal együtt.
        </p>

        {prices.length > 0 ? (
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {prices.map((price) => (
              <li
                key={price.name}
                className="flex flex-col gap-3 py-6 md:flex-row md:items-start md:justify-between md:gap-10"
              >
                <div>
                  <h3 className="text-lg font-bold">{price.name}</h3>
                  {price.inclusions.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-ink">
                      {price.inclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <p className="font-display text-2xl font-extrabold tabular-nums">
                  {price.amount ? formatPriceAmount(price.amount) : null}
                  <span className="block text-sm font-medium text-muted-ink">bruttó, {price.unit}</span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 max-w-2xl">
            <p className="text-lg font-semibold">Az árlista egyeztetés alatt áll.</p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {pricingGuidance.map((item) => (
                <li key={item.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <span className="font-bold sm:w-40 sm:shrink-0">{item.label}</span>
                  <span className="leading-relaxed text-muted-ink">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {notes.length > 0 && (
          <ul className="mt-10 space-y-6">
            {notes.map((note) => (
              <li key={note.title} className="max-w-3xl">
                <h3 className="font-bold">{note.title}</h3>
                {note.localities.length > 0 && (
                  <p className="mt-1 text-sm text-muted-ink">Érvényes: {note.localities.join(', ')}</p>
                )}
                <p className="mt-1 leading-relaxed text-muted-ink">{note.text}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10">
          <CallButton placement="prices" />
        </div>
      </div>
    </section>
  )
}
