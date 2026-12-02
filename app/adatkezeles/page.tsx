import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import { businessConfig, companyFieldLabels as labels } from '@/lib/config/business'

export const metadata: Metadata = {
  title: 'Adatkezelés',
  description: 'Tájékoztató a személyes adatok kezeléséről. Tervezet, a közzététel előtt pótlandó.',
}

export default function AdatkezelesPage() {
  const { company } = businessConfig

  return (
    <LegalDraft title="Adatkezelési tájékoztató">
      <section>
        <h2 className="font-display text-2xl font-semibold">Szolgáltató és adatkezelői szerep</h2>
          <p className="mt-3 text-muted-ink">
            A szolgáltató adatai az alábbiak. A weboldal üzemeltetéséhez, a hirdetési mérésekhez és a híváskövetéshez kapcsolódó adatkezelői és adatfeldolgozói szerepeket az élesítés előtt véglegesítjük.
          </p>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Székhely', value: detailOr(company.seat, labels.seat) },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
            {
              label: 'Adatvédelmi kapcsolattartó',
              value: detailOr(company.dataProtectionContact, labels.dataProtectionContact),
            },
          ]}
        />
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Kezelt adatok</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-ink">
          <li>Telefonhíváskor: a hívó telefonszáma és az Ön által megadott település, helyiség és tünet.</li>
          <li>Webhely-látogatáskor: a tárhely-szolgáltató technikai naplói.</li>
          <li>Hozzájárulás esetén: a hirdetési és mérési követés adatai (lásd lent).</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Célok és jogalapok</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-ink">
          <li>
            Telefonos egyeztetés, kiszállás és várható díj egyeztetése: GDPR 6. cikk (1) bekezdés b) pont, a szerződéskötést megelőző lépések.
          </li>
          <li>
            Hirdetési és mérési követés (Google Ads, Consent Mode v2): GDPR 6. cikk (1) bekezdés a) pont, az Ön hozzájárulása.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Címzettek és megőrzési idő</h2>
        <LegalDetailList
          items={[
            { label: 'Címzettek', value: detailOr(company.dataRecipients, labels.dataRecipients) },
            { label: 'Megőrzési idő', value: detailOr(company.retentionPeriod, labels.retentionPeriod) },
          ]}
        />
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Hívásrögzítés</h2>
        <p className="mt-4 text-muted-ink">A telefonhívásokat nem rögzítjük.</p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Hirdetési és mérési követés</h2>
        <p className="mt-4 text-muted-ink">
          Követőszkriptet alapértelmezetten nem töltünk be. Ha a Google-hirdetési azonosító be van állítva, a szkriptet
          csak az Ön hozzájárulásával indítjuk. A döntést a lfs_consent nevű, 180 napig érvényes süti tárolja, és bármikor
          módosítható. Hozzájárulás nélkül nem írunk azonosítót. Az UTM-paraméterek közül csak a utm_source, utm_medium és
          utm_campaign értékei kerülnek a hozzájárulással küldött eseménybe.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Az Ön jogai</h2>
        <p className="mt-4 text-muted-ink">
          Kérheti személyes adatainak hozzáférését, helyesbítését, törlését, kezelésének korlátozását, és tiltakozhat az
          adatkezelés ellen. Hozzájáruláson alapuló kezelés esetén a hozzájárulását bármikor visszavonhatja, ez a korábbi
          kezelés jogszerűségét nem érinti. Adathordozhatóság a GDPR 20. cikke szerint kérhető.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Panasz</h2>
        <p className="mt-4 text-muted-ink">
          Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, 1055 Budapest, Falk Miksa utca 9–11.,
          naih.hu) fordulhat.
        </p>
      </section>
    </LegalDraft>
  )
}
