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
    <LegalDraft title="Impresszum" fields={impresszumFields} showMissingSummary={false}>
      <section>
        <h2 className="font-display text-2xl font-bold">Tervezett szolgáltató</h2>
        <p className="mt-4 text-muted-ink">A nyilvántartási adatok a tervezett szolgáltatóra vonatkoznak. A tényleges szolgáltatói szerep megerősítése folyamatban van.</p>
        <LegalDetailList
          items={[
            { label: 'Szolgáltató neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Vállalkozási forma', value: 'Egyéni vállalkozó' },
            {
              label: 'Székhely vagy telephely, ezek hiányában lakcím',
              value: detailOr(company.seat, labels.seat),
            },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
            { label: 'Adószám (áfaalany esetén)', value: detailOr(company.taxNumber, labels.taxNumber) },
          ]}
        />
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold">Nyilvántartás (ha alkalmazandó)</h2>
        <LegalDetailList
          items={[
            { label: 'Nyilvántartó hatóság', value: detailOr(company.registryAuthority, labels.registryAuthority) },
            { label: 'Egyéni vállalkozói nyilvántartási szám', value: detailOr(company.registryNumber, labels.registryNumber) },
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
        <h2 className="font-display text-2xl font-bold">Hatóság, engedély és szakmai szabályok</h2>
        <p className="mt-4 text-muted-ink">
Engedélyköteles tevékenység esetén közzé kell tenni az engedélyező hatóság nevét és elérhetőségét, valamint az engedély számát. Szabályozott szakma esetén az alkalmazandó adatok közé tartozik a szakmai érdekképviseleti szerv neve, a természetes személy szolgáltató képesítése és a tagállam, ahol megszerezte, valamint a letelepedés szerinti szakmai szabályokra és az elérésük módjára való hivatkozás.
        </p>
      </section>
    </LegalDraft>
  )
}

