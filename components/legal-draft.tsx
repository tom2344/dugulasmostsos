import { businessConfig, companyFieldLabels, missingCompanyFieldLabels, type CompanyDetails } from '@/lib/config/business'

export type LegalDetailItem = {
  label: string
  value: string
}

export function detailOr(value: string, label: string): string {
  return value.trim() || `[hiányzik: ${label}]`
}

export function LegalDetailList({ items }: { items: LegalDetailItem[] }) {
  return (
    <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[12rem_minmax(0,1fr)]">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="font-semibold">{item.label}</dt>
          <dd className="break-words text-muted-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function LegalDraft({
  title,
  children,
  draft = true,
  fields,
  showMissingSummary = true,
}: {
  title: string
  children: React.ReactNode
  draft?: boolean
  fields?: (keyof CompanyDetails)[]
  showMissingSummary?: boolean
}) {
  const missingLabels = showMissingSummary
    ? missingCompanyFieldLabels(businessConfig.company, fields)
    : []

  return (
    <article className="mx-auto w-full max-w-[760px] px-5 py-14 md:px-8 md:py-20">
      {draft && <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-ink">Jogi tervezet</p>}
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
      {draft && <div role="note" className="mt-8 border-l-4 border-ink bg-line/40 p-5 text-sm leading-relaxed">
        <p className="font-semibold">Ez tervezet, nem végleges jogi szöveg.</p>
        {showMissingSummary &&
          (missingLabels.length > 0 ? (
            <>
              <p className="mt-2">Közzététel előtt pótolandó adatok:</p>
              <ul className="mt-2 list-disc pl-5">
                {missingLabels.map((label) => (
                  <li key={label}>{label.charAt(0).toUpperCase() + label.slice(1)}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2">Minden szolgáltatói adat kitöltve. A szöveget jogi szakemberrel is át kell nézetni.</p>
          ))}
      </div>}
      <div className="mt-10 space-y-10 leading-relaxed">{children}</div>
    </article>
  )
}

export { companyFieldLabels }
