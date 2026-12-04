import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import {
  businessConfig,
  companyFieldLabels as labels,
  type CompanyDetails,
} from '@/lib/config/business'

export const metadata: Metadata = {
  alternates: { canonical: "/impresszum" },
  title: 'Impresszum',
  description: 'A Dugulás Most szolgáltatói, nyilvántartási és tárhelyadatai.',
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
  const { company, service } = businessConfig

  return (
    <LegalDraft title="Impresszum" draft={false} fields={impresszumFields} showMissingSummary={false}>
      <section>
        <h2 className="font-display text-2xl font-bold">Szolgáltató</h2>
        <p className="mt-4 text-muted-ink">A szolgáltatást Dobos János e.v. neve alatt végzik és számlázzák.</p>
        <LegalDetailList
          items={[
            { label: 'Szolgáltató neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Vállalkozási forma', value: 'Egyéni vállalkozó' },
            {
              label: 'Székhely',
              value: detailOr(company.seat, labels.seat),
            },
            { label: 'Telefonos elérhetőség', value: service.hoursText },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
            { label: 'Adószám', value: detailOr(company.taxNumber, labels.taxNumber) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Nyilvántartás</h2>
        <LegalDetailList
          items={[
            { label: 'Nyilvántartó hatóság', value: detailOr(company.registryAuthority, labels.registryAuthority) },
            { label: 'Egyéni vállalkozói nyilvántartási szám', value: detailOr(company.registryNumber, labels.registryNumber) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Tárhely-szolgáltató</h2>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.hostingProvider, labels.hostingProvider) },
            { label: 'Címe', value: detailOr(company.hostingAddress, labels.hostingAddress) },
            { label: 'Elérhetősége', value: detailOr(company.hostingContact, labels.hostingContact) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Ügyfélszolgálat és panaszkezelés</h2>
        <p className="mt-4 text-muted-ink">
          Panaszt a fenti üzleti e-mail-címen vagy postai úton a szolgáltató székhelyére küldhet. A munka helyszínét és részleteit telefonon is egyeztetheti.
          Fogyasztói jogvita esetén az egyeztetést követően az illetékes békéltető testülethez fordulhat.
          <a className="ml-1 underline" href="https://nkfh.gov.hu/">A Nemzeti Kereskedelmi és Fogyasztóvédelmi Hatóság tájékoztatói</a>
        </p>
      </section>
    </LegalDraft>
  )
}

