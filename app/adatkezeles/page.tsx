import type { Metadata } from 'next'
import { LegalDetailList, LegalDraft, detailOr } from '@/components/legal-draft'
import { isTrackingConfigured } from '@/lib/config/tracking'
import { businessConfig, companyFieldLabels as labels } from '@/lib/config/business'

export const metadata: Metadata = {
  alternates: { canonical: "/adatkezeles" },
  title: 'Adatkezelés',
  description: 'A Dugulás Most adatkezelési tájékoztatója a kapcsolatfelvételről, szolgáltatásról és a weboldal használatáról.',
}

export default function AdatkezelesPage() {
  const { company } = businessConfig

  return (
    <LegalDraft title="Adatkezelési tájékoztató" draft={false}>
      <section>
        <h2 className="font-display text-2xl font-semibold">Szolgáltató és adatkezelői szerep</h2>
          <p className="mt-3 text-muted-ink">
            Az ügyfélmegkeresésekkel, a szolgáltatás teljesítésével és a számlázással kapcsolatos adatkezelő Dobos János e.v. Az adatvédelmi kérelmeket a vállalkozás meghatalmazottja intézi az alábbi címen.
          </p>
        <LegalDetailList
          items={[
            { label: 'Neve', value: detailOr(company.legalName, labels.legalName) },
            { label: 'Székhely', value: detailOr(company.seat, labels.seat) },
            { label: 'Ügyfélszolgálati és adatvédelmi e-mail', value: detailOr(company.contactEmail, labels.contactEmail) },
          ]}
        />
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Kezelt adatok</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-ink">
          <li>Telefonhíváskor: a hívó telefonszáma és az Ön által megadott település, helyiség és tünet.</li>
          <li>Webhely-látogatáskor a tárhelyszolgáltató ({company.hostingProvider}) technikai naplókat kezelhet. A kiszolgálás és az oldal védelme során ilyen adat lehet az IP-cím, a kért cím és a kérés időpontja.</li>
          <li>Megrendeléskor és számlázáskor: kapcsolattartási adatok, a kiszállás címe, a szolgáltatás és a számla jogszabályban előírt adatai.</li>
          <li>E-mailes megkereséskor: a feladó e-mail-címe és az üzenetben megadott adatok.</li>
        </ul>
        <p className="mt-4 text-muted-ink">A beérkező ügyfélmegkereséseket egy kijelölt személy kezeli. Külön ügyféladatbázist nem használnak. A postafiókban, a híváslistában és a számlázás során keletkező adatok ettől külön kezelendők.</p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Célok és jogalapok</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-ink">
          <li>
            A kért árajánlat és kiszállás egyeztetése, valamint a megrendelt munka teljesítése: GDPR 6. cikk (1) bekezdés b) pont. A visszahíváshoz elérhetőség, a kiszálláshoz cím szükséges.
          </li>
          <li>
            Számlázás, adóügyi iratmegőrzés és a fogyasztói panaszok kezelése: jogi kötelezettség, GDPR 6. cikk (1) bekezdés c) pont.
          </li>
          <li>A weboldal elérhetősége és védelme, valamint a szerződéskötéshez nem kapcsolódó általános kérdések megválaszolása: a vállalkozás jogos érdeke, GDPR 6. cikk (1) bekezdés f) pont.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Címzettek és megőrzési idő</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-muted-ink">
          <li>Ügyfélszolgálat: a vállalkozás meghatalmazottja kezeli a megkereséseket. E-mailes megkeresés esetén az üzenetet a Google Gmail továbbítja és tárolja. A fogyasztói Gmailre a Google saját feltételei és adatvédelmi irányelvei vonatkoznak. A megkeresések és a híváslista megőrzésének határa az ügy lezárása és a szükséges visszahívás befejezése. Panasz, jogvita vagy jogszabályi iratmegőrzés esetén csak az adott ügyhöz szükséges adatok maradnak meg a rájuk vonatkozó határidőig.</li>
          <li>Számlázás: az alkalmazandó adójogszabály szerinti időtartamig. Az adóügyi iratok megőrzését főszabályként az adómegállapításhoz való jog elévülése határozza meg a 2017. évi CL. törvény 78. § (3) bekezdése szerint. Jogszabály alapján a NAV számlaadatokat kaphat.</li>
          <li>Fogyasztói panasz: a panasz vagy jegyzőkönyv és az érdemi válasz másolatának megőrzési ideje három év. Az ellenőrző hatóság kérésére ezeket be kell mutatni.</li>
          <li>Tárhely és forgalomvédelem: a Cloudflare technikai adatokat, például IP-címet és a kérés adatait kezeli. A technikai adatok megőrzését az oldal kiszolgálásához és védelméhez szükséges idő, valamint a szolgáltatói törlési rend határozza meg.</li>
        </ul>
        <p className="mt-4 text-muted-ink">
          Az e-mailes kapcsolatfelvételhez csak a megkeresés megválaszolásához szükséges adatokat adja meg.
          A munka helyszínét és részleteit telefonon is egyeztetheti. Adatvédelmi kérelmet postai úton is
          küldhet a vállalkozás fent megadott székhelyére. Kérjük, e-mailben ne küldjön igazolványmásolatot
          vagy bankkártyaadatot. <a className="underline" href="https://policies.google.com/privacy?hl=hu">A Google adatvédelmi irányelvei</a>
        </p>
        <p className="mt-4 text-muted-ink">A weboldalt és a hirdetéseket kezelő közreműködő riportolásra összesített statisztikát használ. A weboldal nem küld részére ügyfélmegkeresést vagy hívószámot.</p>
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
            technikai adatokat, például IP-címet kezelhet. Az Egyesült Államokba irányuló, a tanúsítás hatálya alá eső adattovábbításnál a Cloudflare az EU–USA adatvédelmi keretre támaszkodik. Más alkalmazandó esetekben a Cloudflare adatfeldolgozási kiegészítésében meghatározott szerződéses garanciák irányadók. <a className="underline" href="https://www.cloudflare.com/privacypolicy/">Cloudflare adatvédelmi tájékoztató</a>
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
          {isTrackingConfigured ? (
            <div className="mt-4 space-y-3 text-muted-ink">
              <p>A végleges webcímen a Google Ads webes hívásmérés csak az Ön hozzájárulásával indul (GDPR 6. cikk (1) bekezdés a) pont). A Google címkéje elfogadás után töltődik be. Hirdetésből érkezve a Google továbbítószáma jelenhet meg, amely a vállalkozás számához kapcsolja a hívást. Elutasításkor és a hozzájárulás visszavonása után a vállalkozás saját száma hívható.</p>
              <p>A méréshez a Google kezelheti az IP-címet, böngésző- és hirdetési azonosítókat, valamint a továbbított hívás kezdési idejét, időtartamát, fogadási állapotát és ahol elérhető, a hívó számát. A telefonos gomb megnyomását önmagában nem számoljuk be hívásként. Hangfelvétel és leirat nem készül. A közreműködő ügynökség riportolásra csak összesített adatot használ.</p>
              <p>A hozzájárulási választást az lfs_consent_v3 saját süti 180 napig tárolja. A Google a hirdetés és a hívás összekapcsolásához mérési sütiket és hasonló azonosítókat használhat. A sütik élettartama típustól függ, az aktuális időtartamokat a <a className="underline" href="https://business.safety.google/adscookies/">Google hirdetési sütitáblázata</a> ismerteti. A hívásadatokat a vállalkozás a mérés ellenőrzéséhez és az elszámolás rendezéséhez szükséges ideig használja. Egyedi hívásadatot nem exportál, a Google saját tárolására a Google szabályai vonatkoznak.</p>
              <p>A mérés címzettje az EGT-ben a Google Ireland Limited. A Google Ads szolgáltatásra a <a className="underline" href="https://business.safety.google/adsservices/">Google adatvédelmi feltételei</a> irányadók. EGT-n kívüli továbbítás esetén a Google az alkalmazandó megfelelőségi határozatra, ideértve a tanúsítás hatálya alá eső EU–USA adatvédelmi keretet, vagy megfelelő szerződéses garanciákra támaszkodhat. A garanciákról a <a className="underline" href="https://policies.google.com/privacy/frameworks?hl=hu">Google adattovábbítási tájékoztatója</a> ad tájékoztatást.</p>
              <p>A választás a lábléc Sütibeállítások gombjával bármikor módosítható és visszavonható. A méréshez nem kapcsolunk be Google Analytics-követést vagy hirdetési személyre szabást.</p>
            </div>
          ) : (
            <p className="mt-4 text-muted-ink">
              A hirdetési és analitikai mérés ki van kapcsolva. A weboldal jelenleg nem kér hozzájárulást hirdetési sütikhez.
              A telefonhíváshoz nincs szükség sütire. A láblécből megnyithatja az aktuális sütibeállításokat. A korábbi lfs_consent_v2 beállítási sütit a weboldal már nem használja. Ha még megtalálható a böngészőben, az eredeti lejáratakor törlődik.
            </p>
          )}
        </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">Az Ön jogai</h2>
        <p className="mt-4 text-muted-ink">
          Kérheti személyes adatainak hozzáférését, helyesbítését, törlését, kezelésének korlátozását, és tiltakozhat az
          adatkezelés ellen. Hozzájáruláson alapuló kezelés esetén a hozzájárulását bármikor visszavonhatja, ez a korábbi
          kezelés jogszerűségét nem érinti. Adathordozhatóság a GDPR 20. cikke szerint kérhető. A kérelem a fenti adatvédelmi e-mail-címen nyújtható be. A kérelemre főszabály szerint egy hónapon belül válaszolunk. Bírósági jogorvoslat is igénybe vehető.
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

