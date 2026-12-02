import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import { businessConfig, companyFieldLabels as labels } from '@/lib/config/business'

export const metadata: Metadata = {
  title: 'Impresszum',
  description: 'A szolgáltató adatai. Tervezet, a közzététel előtt pótlandó.',
}

export default function ImpresszumPage() {
  const { company, fallbackPhoneE164 } = businessConfig

  return (
    <LegalDraft title="Impresszum">
      <section>
        <h2 className="font-display text-2xl font-semibold">Szolgáltató</h2>
        <LegalDetailList
          items={[
            { label: 'Szolgáltató neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Székhely', value: detailOr(company.seat, labels.seat) },
            { label: 'Cégjegyzékszám', value: detailOr(company.registryNumber, labels.registryNumber) },
            { label: 'Adószám', value: detailOr(company.taxNumber, labels.taxNumber) },
            { label: 'Nyilvántartó hatóság', value: detailOr(company.registryAuthority, labels.registryAuthority) },
            { label: 'Képviselő', value: detailOr(company.representative, labels.representative) },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
            { label: 'Telefon', value: fallbackPhoneE164 || '[hiányzik: telefonszám]' },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold">Tárhely-szolgáltató</h2>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.hostingProvider, labels.hostingProvider) },
            { label: 'Címe', value: detailOr(company.hostingAddress, labels.hostingAddress) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold">Adatkezelés</h2>
        <p className="mt-4 text-muted-ink">
          A személyes adatok kezelésére vonatkozó tájékoztatót az adatkezelési oldalon találja.
        </p>
      </section>
    </LegalDraft>
  )
}
