import { CallButton } from '@/components/call-button'
import { formatPriceAmount, getVisiblePriceNotes, getVisibleServicePrices } from '@/lib/config/prices'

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
          A feltüntetett összegek indulóárak. A végösszeg a dugulás típusától és összetettségétől függ. A munka megkezdése előtt egyeztetjük.
        </p>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-ink">
          A kiszállási díj településtől függ, pontos összegéről telefonon adunk tájékoztatást. A szolgáltatási és kiszállási díjon felül nincs további díj.
        </p>

        <div className="mt-10 overflow-x-auto border-y border-line">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-4 pr-4 text-sm font-bold">
                  Szolgáltatás
                </th>
                <th scope="col" className="py-4 text-right text-sm font-bold">
                  Ár
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {prices.map((price) => (
                <tr key={price.name}>
                  <td className="py-4 pr-4 leading-snug">{price.name}</td>
                  <td className="whitespace-nowrap py-4 text-right">
                    <strong className="font-display text-xl font-extrabold tabular-nums">
                      {formatPriceAmount(price.amount)}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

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
