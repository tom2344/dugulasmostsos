import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import {
  businessConfig,
  companyFieldLabels as labels,
  type CompanyDetails,
} from '@/lib/config/business'

export const metadata: Metadata = {
  title: 'Impresszum',
  description: 'A szolgáltató adatai. Tervezet, a közzététel előtt pótlandó.',
}

const impresszumFields: (keyof CompanyDetails)[] = [
  'legalName',
  'seat',
  'contactEmail',
  'taxNumber',
  'registryAuthority',
  'registryNumber',
  'hostingProvider',
  'hostingAddress',
  'hostingContact',
]

export default function ImpresszumPage() {
  const { company } = businessConfig

  return (
    <LegalDraft title="Impresszum" fields={impresszumFields}>
      <section>
        <h2 className="font-display text-2xl font-bold">Szolgáltató</h2>
        <LegalDetailList
          items={[
            { label: 'Szolgáltató neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Székhely vagy telephely', value: detailOr(company.seat, labels.seat) },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
            { label: 'Adószám (ha van)', value: detailOr(company.taxNumber, labels.taxNumber) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Nyilvántartás (ha alkalmazandó)</h2>
        <LegalDetailList
          items={[
            { label: 'Nyilvántartó hatóság', value: detailOr(company.registryAuthority, labels.registryAuthority) },
            { label: 'Nyilvántartási szám', value: detailOr(company.registryNumber, labels.registryNumber) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Tárhely-szolgáltató</h2>
        <p className="mt-4 text-muted-ink">
          Az adatokat az Ektv. 4. §-ának h) pontja szerinti kivétel alkalmazhatóságától függően kell megadni. Jogi
          ellenőrzés szükséges.
        </p>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.hostingProvider, labels.hostingProvider) },
            { label: 'Címe', value: detailOr(company.hostingAddress, labels.hostingAddress) },
            { label: 'Elérhetősége', value: detailOr(company.hostingContact, labels.hostingContact) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Engedély és telefonos elérhetőség</h2>
        <p className="mt-4 text-muted-ink">
          Engedélyköteles tevékenység vagy szabályozott szakma esetén az engedély adatait ide kell írni. Ha nem
          alkalmazandó, ez a rész törölhető.
        </p>
        <p className="mt-4 text-muted-ink">
          A telefonszámot ezen az oldalon nem tesszük közzé. Ha a 45/2014. Korm. rendelet 11. §-a alkalmazandó, a
          dedikált üzleti telefonos elérhetőséget a szerződéskötést megelőző tájékoztatás keretében adjuk meg.
        </p>
      </section>
    </LegalDraft>
  )
}
