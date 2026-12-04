# Dugulás Most

Bemutató oldal (preview) lefolyó-dugulás szolgáltatáshoz. Next.js App Router, TypeScript, Tailwind CSS v4, lucide-react. Adatbázis és bejelentkezés nincs.

## Konfiguráció

Minden üzleti adat központi helyen van.

- `lib/config/business.ts`
  - `previewMode`: alapértelmezetten `true`. Amíg igaz, a teljes oldal `noindex, nofollow`, és a robots.txt mindent tilt. A hívógombok ettől függetlenül élnek, ha van `fallbackPhoneE164`.
  - `siteUrl`: éles domain (`https://…`). Csak élesben használjuk a canonical-hoz és a sitemap-hez.
  - `fallbackPhoneE164`: közvetlen telefonszám E.164 formátumban. Jelenleg `+36303722894`, a hívógombok ezt hívják, ha nincs Google-válasz szám. A szám a gombokon és a `tel:` linkekben egyezik. Üresen hagyva a hívógombok letiltva maradnak.
  - `company`: szolgáltatói adatok (cégnév, székhely, cégjegyzékszám, adószám, nyilvántartó hatóság, képviselő, kapcsolattartó, adatvédelmi kapcsolattartó, tárhely-szolgáltató, címzettek, megőrzési idő).
  - `service`: kiszolgált települések, elérhetőségi idő, díjmegjegyzés. Üresen hagyva az oldal nem állít szolgáltatási adatot.
- `lib/config/cities.ts`: település-konfiguráció. Alapból üres. Csak a `serviceConfirmed: true` bejegyzések kapnak oldalt a `/dugulaselharitas/[city]` útvonalon; minden más slug 404.
- `lib/config/tracking.ts`
  - `googleAdsId`: az AW-azonosító. Alapból üres.
  - `callConversion.label`: a Google Ads webhelyről indított hívások konverziós műveletének címkéje.
  - `callConversion.enabled`: alapból false. A címke csak jóváhagyott élesítés után, az engedélyezett domainen és hirdetési hozzájárulással működhet. A hívógomb kattintása nem küld konverziót.

## Indítás

```bash
pnpm install
pnpm dev        # fejlesztői szerver
pnpm build      # éles build; config-hibánál leáll
pnpm start      # build utáni indítás
```

Élesítés előtt állítsa `previewMode: false`-ra csak akkor, ha a `siteUrl`, a `fallbackPhoneE164` és a szolgáltatói adatok ki vannak töltve. A `lib/config/launch.ts` ellenőrzi őket, és hiány esetén a build hibával leáll.

## Tesztelés

- `pnpm build`: típus- és fordítási ellenőrzés, az összes útvonal előrenderelése.
- Kézi ellenőrzés:
  - Főoldal, mobil (375px) és asztali nézet: a sticky hívósáv és a safe area látszik.
  - Preview alatt a hívógombok `tel:` linkek a `fallbackPhoneE164` számra. Szám nélkül „Hívás még nem elérhető” felirattal letiltva.
  - Árlista üres állapota: „Az árlista egyeztetés alatt áll.” és a díjjal kapcsolatos útmutató.
  - `/dugulaselharitas/valami`: 404, amíg nincs jóváhagyott település.
  - `/impresszum`, `/adatkezeles`: tervezet-jelzés és a hiányzó adatok listája.
  - Válasz fejléce preview alatt tartalmazza az `X-Robots-Tag: noindex, nofollow` értéket.
- Ellenőrizze a beleegyezés, az elutasítás és a visszavonás útját. Kikapcsolt mérésnél egyik esetben sem töltődik be Google Ads-címke.

## Hibajelentés

Jelentésben adja meg: az oldal útvonalát, a viewport méretét, a böngészőt, a lépéseket és a konzol hibáját. A telefonszám soha ne kerüljön a jelentésbe.

## Árlista

- `lib/config/prices.ts`: típusos árlista (`servicePrices`) és felárak, kivételek, helyi megjegyzések (`priceNotes`). Csak `approved: true` és megadott összeg esetén jelenik meg szám.
- A látogatóknak szóló árlista jóváhagyott induló árakat jelenít meg.

## Települések

- `lib/config/cities.ts`: a hét tervezett település (Székesfehérvár, Csákvár, Vértesboglár, Tatabánya, Győr, Cegléd, Pápa) `serviceConfirmed: false`. Nincs oldaluk, sitemap-bejegyzésük vagy navigációs linkjük, amíg a szolgáltatási terület nincs megerősítve.
- Budapest térsége és a nyolcadik település: egyeztetés alatt, nincs bejegyzés.

## Márkajavaslat

- Márka: Dugulás Most. Végleges domain: dugulasmostsos.hu. Az indexelési védelem aktív.

## Mérés és költségkeret (nincs aktiválva)

- A megosztott közvetlen szám fallback hívása nem rendelhető egyetlen hirdetéshez sem; általános hívásszámként értelmezhető.
- Hirdetési hívások méréséhez a jogosult hirdetésekre dedikált továbbító számok kellenek, külön beállítással.
- Költségkeret: napi összesen 10 000 Ft (célkitűzés).
- Cél: napi 2–3 valódi hívás (célkitűzés, nem mért adat).
- Nincs kampány indítva, nincs fizetett eszköz beállítva, a Google Ads-azonosító üres.

## Élesítés előtti minősítések

- Cégadatok (cégjegyzék, adószám, nyilvántartó hatóság) és a képviselő ellenőrzése.
- Szolgáltatói engedélyek és szakmai jogosultságok ellenőrzése a végzett munkákhoz.
- Jogi szöveg átnézése jogi szakemberrel (impresszum, adatkezelés).
- Véglegesített díjlista és kiszolgált települések.
- Közvetlen telefonszám és elérhetőségi idő.
- Google Ads-azonosító, konverziós címke és a hozzájárulási folyamat tesztje, mielőtt bármilyen szkript aktiválódna.
- Hívásrögzítés nincs; ezt az állítást minden változtatásnál ellenőrizni kell.

## Google Ads webes hívásmérés és elszámolás

- Ügyfélazonosító: 373-230-1980. Ezt a Google Ads-fiók kiválasztásához használd. A címkéhez a Google által kiadott AW-azonosító és a webes híváskonverzió külön címkéje szükséges.
- Élesítés jóváhagyása után, a megfelelő konverziótulajdonos fiókban nyisd meg a Célok → Konverziók → Összegzés felületet. Hozz létre webhelylátogatásból érkező telefonhívás műveletet Google átirányítási számmal. A webhelyen megjelenő és továbbítási célként használt üzleti szám a +36303722894. A natív telefonos kódrészletből másold ki az AW-azonosítót és a konverziós címkét a lib/config/tracking.ts googleAdsId és callConversion.label mezőibe. Az alapértelmezett delivery értéke google-tag. A 373-230-1980 fiókban a művelethez megadott 60 másodperces küszöb Google Ads-beállítás. A rövid és nem fogadott hívások esetleges riportadata külön ellenőrzendő az elszámolás előtt.
- A kampányoptimalizálási hívásművelet minimális időtartama 60 másodperc. A megfelelő kampánycélhoz elsődleges műveletként add hozzá jóváhagyás után. A webes hívás és a hirdetés híváseleme külön forrás. Ha híváselemet is használsz, a jelentésben különítsd el a kettőt.
- Az elszámolási időszakban a Jelentésszerkesztő Hívásrészletek riportjában a webes hívásforrásra szűrj. Az adott fiókban külön ellenőrizd a rövid és nem fogadott teszthívások megjelenését. Az összesíthető, ténylegesen rögzített és hozzárendelhető hívásokat a hívás dátuma szerint számold, időtartamküszöb nélkül. A Konverziók oszlop a licitoptimalizálásra szolgál. Az ügynökség csak összesített darabszámot kapjon. Hangrögzítés, átírás és hívóadat-export maradjon kikapcsolva.
- Aktiválás előtt ellenőrizd a végleges HTTPS-domaint, a hozzájárulásos címkebetöltést, a Google-szám megjelenését és továbbítását, valamint a hívásrészletek és konverziók egyezését a tesztesetekkel. Próbák: hosszú fogadott hívás, rövid fogadott hívás, nem fogadott hívás és tárcsázás nélküli gombnyomás. A hozzájárulás nélkül a közvetlen számra érkező hívások nem mérhetők ezzel a webes integrációval.
- Most a callConversion.enabled értéke false, az ügyfélfiókhoz tartozó azonosító és címke ki van töltve, az előnézeti mód aktív. A konfiguráció a dugulasmostsos.pages.dev, dugulasmostsos.hu és www.dugulasmostsos.hu HTTPS-origineket engedélyezi a későbbi bekapcsoláshoz. A többi előnézeti hoston nincs mérés.

Források: [Webes telefonhívások mérése](https://support.google.com/google-ads/answer/6095883), [Hívásrészletek](https://support.google.com/google-ads/answer/9099302), [hívásszám és konverzió](https://support.google.com/google-ads/answer/7180997), [Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode).


## Cloudflare Pages hirdetési kiadás

1. Ideiglenes céloldal esetén a build környezetében állítsd a NEXT_PUBLIC_SITE_ORIGIN értékét pontosan https://dugulasmostsos.pages.dev címre, záró perjel nélkül. Ez adja a canonical és Open Graph URL-ek alapját. A végleges domain átállásakor állítsd https://dugulasmostsos.hu-ra, és frissítsd az Ads végső URL-jeit is. A www változatot a végleges alapdomainre kell irányítani.
2. Csak az ügyfél jóváhagyása után véglegesítsd az Impresszumot és az Adatkezelési tájékoztatót. Igazold a szolgáltatót és képviseletét, egyeztesd az adatkezelőt, az adatvédelmi elérhetőséget, a címzetteket, a megőrzési időket, a tényleges adattovábbítást és az alkalmazandó szakmai követelményeket. A szolgáltatási területeket és a hirdetésben használt ajánlatot egyeztesd a tényleges lefedettséggel és díjakkal.
3. A lib/config/business.ts previewMode kapcsolóját a jóváhagyott kiadáshoz állítsd false-ra. A build hiányzó címzettek vagy megőrzési adatok esetén megáll. A jogi tervezet jelölését és a nyitott tételeket csak a jogi szöveg véglegesítésekor távolítsd el. A Cloudflare public/_headers noindex szabálya önálló védelem. Ezt csak külön indexelési döntés után vedd ki. A Google AdsBot mindkét változata figyelmen kívül hagyja a robots.txt globális csillag szabályát. Az Ads-felületen végső URL-teszttel ellenőrizd a hozzáférést.
4. A Cloudflare exporthoz CF_PAGES=1 mellett futtasd a pnpm build parancsot, majd az out mappa tartalmát telepítsd. Azonosítók vagy külön aktiválási jóváhagyás hiányában az Ads-hívásmérés maradjon kikapcsolva. A mérésből történő teljes elszámolásra csak az igazolt éles hívástesztek után támaszkodj.
