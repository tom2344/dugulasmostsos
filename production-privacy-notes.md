# Dugulás Most – adatkezelési és indulási jegyzet

## Ellenőrzött működés

- Az EVNY 2026. december 4-i lekérdezése szerint Dobos János e.v. működő, szünetelés kezdete nincs megadva. Az azonosítók és a székhely egyeznek. Főtevékenység 370001, bejegyzett egyéb tevékenység többek között 432203.
- Az ügyfél megerősítése szerint a vállalkozás nevében eljáró meghatalmazott kezeli a levelezést, hívásadatokat, számlákat, üzleti iratokat és érintetti kérelmeket. Külön ügyféladatbázis nincs. Az ügynökség részére a weboldal nem küld egyedi érdeklődői adatot.
- A Cloudflare Pages statikus oldal. A látogatói kérések a Cloudflare hálózatán haladnak át. A Cloudflare önkiszolgáló szolgáltatási szerződése hivatkozással beemeli a DPA-t. Az egyező fiók/szerződő fél és a hozzáférések dokumentálása szükséges. A Cloudflare saját célú adatkezelése és ügyfél nevében végzett adatfeldolgozása külön vizsgálandó.
- A fogyasztói Gmail külön szolgáltatói adatfolyam. A Google a fogyasztói Gmailhez nem biztosít DPA-t. Dokumentálni kell a konkrét szerepet és adattovábbítást. Ha a levelező az ügyfél nevében adatfeldolgozóként működik, GDPR 28. cikk szerinti feltételeket nyújtó üzleti szolgáltatás kell.
- A számlaadatoknál az Art. 78. § (3) szerinti elévülési kritérium és az adott adózási mód külön előírása irányadó. A fogyasztói panaszokra és érdemi válaszokra az Fgytv. 17/A. § (7) szerinti három év alkalmazandó. E-mail és készülékes híváslista esetében meg kell állapítani a tényleges törlési pontot és dokumentálni az eltérő jogi megőrzési célra kiválasztott rekordokat.

## Ténylegesen fennmaradó ellenőrzések

1. A 432203 alá sorolt épületen belüli lefolyótisztítást végző személy előírt képesítése és a foglalkoztatási/felügyeleti feltétel, ha alkalmazandó. Az EVNY a tevékenység bejegyzését igazolja.
2. Az ügyfél fiókjaiban ellenőrizendő a számlázó és az esetleges könyvelő/SaaS címzetti szerepe, a telefonos és levelezési törlési szabály, a tárhely naplóhozzáférése, továbbá az adatfeldolgozói szerződések és EGT-n kívüli továbbítás.
3. Ügynökség: a forráskód kezelése és a statikus telepítés önmagában nem igazol ügyféladat-hozzáférést. Az Ads- és Cloudflare-jogosultságokat a fiókban ellenőrizni kell. Az ügynökség aggregált kimutatást kapjon. Ha az ügyfél utasítására személyes adatot érhet el vagy kezelhet, az adatkezelés kezdete előtt rögzítendő a szerződés tárgya, időtartama, célja, adatkategóriái, az utasítások, titoktartás, hozzáférés, alvállalkozók, incidensjelzés, érintetti segítség, törlés és audit a GDPR 28. cikke szerint.
4. A Google Ads webes hívásmérés ki van kapcsolva. A 60 másodperces konverzió a Google Ads fiókbeállítása. Jóváhagyás után ellenőrizendő a Google-termék adott funkciójára irányadó feltétel, címzettek, sütik, hívásadatok, megőrzés és adattovábbítás, továbbá a Tag Assistant, a tényleges számcsere és próbahívás. A Google hívásriportja egyes esetekben hívószámot is mutathat. Az elszámoláshoz csak aggregált adat adható át, a tényleges lefedettséget mérni kell.

## Hivatalos források

- [NAV EVNY](https://evny.nav.gov.hu/portal/)
- [Fogyasztóvédelmi határozat a 370001 és 432203 elhatárolásáról](https://cdn.nkfh.gov.hu/static/uploads/GY_49_00287_10_2026_58c21ddb2d.pdf#page=9)
- [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Cloudflare adatfeldolgozási kiegészítés](https://www.cloudflare.com/cloudflare-customer-dpa/)
- [Google fogyasztói fiók és adatfeldolgozási feltételek](https://support.google.com/policies/answer/9581826)
- [Google Ads adatvédelmi szolgáltatási besorolás](https://business.safety.google/adsservices/)
- [Google Ads hívásadatok](https://support.google.com/google-ads/answer/9099302)
