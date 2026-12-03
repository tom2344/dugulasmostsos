# Dugulás Most

Bemutató oldal (preview) lefolyó-dugulás szolgáltatáshoz. Next.js App Router, TypeScript, Tailwind CSS v4, lucide-react. Adatbázis és bejelentkezés nincs.

## Konfiguráció

Minden üzleti adat központi helyen van.

- `lib/config/business.ts`
  - `previewMode`: alapértelmezetten `true`. Amíg igaz, a teljes oldal `noindex, nofollow`, és a robots.txt mindent tilt. A hívógombok ettől függetlenül élnek, ha van `fallbackPhoneE164`.
  - `siteUrl`: éles domain (`https://…`). Csak élesben használjuk a canonical-hoz és a sitemap-hez.
  - `fallbackPhoneE164`: közvetlen telefonszám E.164 formátumban. Jelenleg `+36703443664`, a hívógombok ezt hívják, ha nincs Google-válasz szám. A szám a gombokon és a `tel:` linkekben egyezik. Üresen hagyva a hívógombok letiltva maradnak.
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
