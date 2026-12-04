import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import { businessConfig, companyFieldLabels as labels } from '@/lib/config/business'

export const metadata: Metadata = {
  alternates: { canonical: "/adatkezeles" },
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
            A szolgáltatást Dobos János e.v. neve alatt végzik és számlázzák. A tájékoztató az adatkezelő és a közreműködők szerepének véglegesítéséig tervezet.
          </p>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Székhely', value: detailOr(company.seat, labels.seat) },
            { label: 'Kapcsolattartó e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
          ]}
        />
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Kezelt adatok</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-ink">
          <li>Telefonhíváskor: a hívó telefonszáma és az Ön által megadott település, helyiség és tünet.</li>
          <li>Webhely-látogatáskor a tárhelyszolgáltató ({company.hostingProvider}) technikai naplókat kezelhet. A naplók pontos adattartalma és megőrzési ideje egyeztetés alatt van.</li>
          <li>E-mailes megkereséskor: a feladó e-mail-címe és az üzenetben megadott adatok.</li>
        </ul>
        <p className="mt-4 text-muted-ink">A beérkező ügyfélmegkereséseket egy kijelölt személy kezeli. Külön ügyféladatbázist nem használnak. A postafiókban, a híváslistában és a számlázás során keletkező adatok ettől külön kezelendők.</p>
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
        <p className="mt-4 text-muted-ink">Hangfelvétel és leirat nem készül. A telefonkészülék híváslistájára és a számlázási adatokra külön megőrzési szabályok vonatkozhatnak.</p>
      </section>

      {company.hostingProvider === 'Cloudflare, Inc.' && (
        <section>
          <h2 className="font-display text-2xl font-semibold">Tárhely és nemzetközi adattovábbítás</h2>
          <p className="mt-4 text-muted-ink">
            A webhely tárhelyszolgáltatója a Cloudflare, Inc. (Egyesült Államok). A webhely kiszolgálásához
            technikai adatokat, például IP-címet kezelhet. Az alkalmazandó adattovábbítási garanciák és a
            tényleges megőrzési idők ellenőrzése folyamatban van.
          </p>
        </section>
      )}

      {company.hostingProvider === 'Netlify, Inc.' && (
        <section>
          <h2 className="font-display text-2xl font-semibold">Tárhely és nemzetközi adattovábbítás</h2>
          <p className="mt-4 text-muted-ink">
            A webhely tárhelyszolgáltatója a Netlify, Inc. (Egyesült Államok). A szolgáltatás nyújtása során a Netlify
            technikai adatokat, például IP-címet kezelhet. A Netlify adatfeldolgozási megállapodása az alkalmazandó
            esetekben uniós általános szerződési feltételeket tartalmaz. A konkrét adattovábbítási útvonalak,
            garanciák és megőrzési idők ellenőrzése folyamatban van.
          </p>
          <p className="mt-3 text-muted-ink">
            <a className="underline" href="https://www.netlify.com/pdf/netlify-dpa.pdf">A Netlify adatfeldolgozási feltételei</a>
          </p>
        </section>
      )}

      <section id="sutik">
          <h2 className="font-display text-2xl font-semibold">Sütik, hozzájárulás és hirdetési mérés</h2>
          <p className="mt-4 text-muted-ink">
            A sütibeállításoknál bármikor elfogadhatja, elutasíthatja vagy módosíthatja a hirdetési mérésre vonatkozó választását. A beállításokat a láblécből is megnyithatja. A telefonos kapcsolatfelvételhez nincs szükség hozzájárulásra.
          </p>
          <p className="mt-3 text-muted-ink">
            Az lfs_consent_v2 nevű, saját beállítási süti kizárólag az elfogadást vagy elutasítást jegyzi meg 180 napig. A működéshez szükséges beállítási adatot nem használjuk látogatói azonosításra.
          </p>
          <p className="mt-3 text-muted-ink">
            A Google Ads-mérés és a híváskövetés jelenleg ki van kapcsolva. Éles bekötés esetén a Google Ads konverziómérési címke csak hozzájárulás után töltődik be. A telefonos gomb megnyomása és a tényleges bejövő hívás külön esemény. Hirdetési személyre szabást nem kérünk.
          </p>
          <p className="mt-3 text-muted-ink">
            A mérés bekapcsolása előtt itt adjuk meg a tényleges mérési sütiket és időtartamukat, a címzetteket, a megőrzési időket és az esetleges EGT-n kívüli továbbítás jogalapját és garanciáit.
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

