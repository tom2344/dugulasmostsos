# Dugulás Most – adatkezelési és indulási jegyzet

## Ellenőrzött működés

- Az EVNY 2026. december 4-i lekérdezése szerint Dobos János e.v. működő, szünetelés kezdete nincs megadva. Az azonosítók és a székhely egyeznek. Főtevékenység 370001, bejegyzett egyéb tevékenység többek között 432203.
- Az ügyfél megerősítése szerint a vállalkozás nevében eljáró meghatalmazott kezeli a levelezést, hívásadatokat, számlákat, üzleti iratokat és érintetti kérelmeket. Külön ügyféladatbázis nincs. Az ügynökség részére a weboldal nem küld egyedi érdeklődői adatot.
- A Cloudflare Pages statikus oldal. A látogatói kérések a Cloudflare hálózatán haladnak át. A Cloudflare önkiszolgáló szolgáltatási szerződése hivatkozással beemeli a DPA-t. Az egyező fiók/szerződő fél és a hozzáférések dokumentálása szükséges. A Cloudflare saját célú adatkezelése és ügyfél nevében végzett adatfeldolgozása külön vizsgálandó.
- A fogyasztói Gmail külön szolgáltatói adatfolyam. A Google kifejezetten közli, hogy ennél a szolgáltatásnál nem jár el adatfeldolgozóként és nem ad DPA-t. A Gmail-cím megtartható nyilvános, rendszeresen figyelt elérhetőségként. Korlátozott levelezésnél a vállalkozás a megkeresés céljának megfelelő jogalapot alkalmazza, megnevezi a Google-t címzettként, és a szükséges legkevesebb adatot kezeli. A tényleges szerep az adott művelettől függ. A GDPR 28. cikke a vállalkozás nevében végzett adatfeldolgozásra vonatkozik. A fogyasztói fiókot ne használják olyan művelethez, amelyhez az adatkezelő nevében eljáró, szerződött adatfeldolgozóra van szükség.
- A számlaadatoknál az Art. 78. § (3) szerinti elévülési kritérium és az adott adózási mód külön előírása irányadó. A fogyasztói panaszokra és érdemi válaszokra az Fgytv. 17/A. § (7) szerinti három év alkalmazandó. E-mail és készülékes híváslista esetében meg kell állapítani a tényleges törlési pontot és dokumentálni az eltérő jogi megőrzési célra kiválasztott rekordokat.

## Képesítés és szerepek

Az ügyfél megerősítette, hogy a szolgáltatást végző meghatalmazott rendelkezik a szükséges szakmai képesítéssel. A képesítési adat és az okirat száma nem kerül a weboldalra. A megerősítés nem hatósági okirat-ellenőrzés. A weboldal és a Google Ads kezelését az ügynökség végzi, a riportolás aggregált. A riportok tartalma és a platform-hozzáférés terjedelme külön kérdés.

## Bevezetésre előkészített megőrzési és hozzáférési rend

| Adat | Törlési vagy felülvizsgálati esemény | Hozzáférés |
|---|---|---|
| Érdeklődői e-mail, készülékes híváslista | Az ügy lezárásakor és a szükséges visszahívás után törlendő. A lezáratlan ügyeket havi felülvizsgálatkor kell átnézni. A panaszhoz, jogvitához vagy adózáshoz szükséges tételeket külön célhoz kell rendelni. | A vállalkozás meghatalmazottja |
| Megrendelési és teljesítési adatok | Teljesítés és elszámolás után csak a fennmaradó adóügyi, panaszkezelési vagy konkrét jogi igényhez szükséges tételek maradnak. Jogvita esetén a végleges lezárás és a vonatkozó elévülés után törlendők. | A vállalkozás meghatalmazottja, a jogszerűen kijelölt közreműködő szükség szerint |
| Adóügyi és fogyasztói panasz iratok | Az irányadó adójogi megőrzés végén, illetve a panasz és érdemi válasz esetén három év után, eltérő jogszerű megőrzési kötelezettség hiányában. | Meghatalmazott és az igazolt feladatához szükséges címzett |
| Tárhelynapló | A szolgáltató beállítása szerint. Üzemeltetési hibához vagy incidenshez kimentett adat az ügy lezárásakor törlendő, ha további jogszerű cél nincs. Rendszeres egyedi naplóexport ne készüljön. | Csak feladat szerint jóváhagyott hozzáférés |
| Hirdetési és hívásriport | Kizárólag összesített kimutatás kerüljön az ügynökséghez. Hívószámot, hívóazonosítót és egyedi hívásnaplót nem exportálunk. A fiók egyedi hívásadataihoz való hozzáférést a mérés előtt ellenőrizni kell. | Ügynökség: összesített riport. Egyedi fiókadat: csak kijelölt, jogosult személy |

A meghatalmazott vezeti be a törlési rendet a postafiókban és a telefonon. A felülvizsgálatról elegendő a dátum, a művelet és az esetleges megőrzési ok, a törölt ügyféladatokat nem kell a nyilvántartásban megismételni. Incidens vagy jogvita miatti zárolás legyen korlátozott, indokolt és felülvizsgált.

## Ténylegesen fennmaradó ellenőrzések

1. Az ügyfél fiókjaiban ellenőrizendő a számlázó és az esetleges könyvelő/SaaS címzetti szerepe, a telefonos és levelezési törlési szabály, a tárhely naplóhozzáférése, továbbá az adatfeldolgozói szerződések és EGT-n kívüli továbbítás.
2. Ügynökség: a forráskód kezelése és a statikus telepítés önmagában nem igazol ügyféladat-hozzáférést. Az Ads- és Cloudflare-jogosultságokat a fiókban ellenőrizni kell. Az ügynökség aggregált kimutatást kapjon. Ha az ügyfél utasítására személyes adatot érhet el vagy kezelhet, az adatkezelés kezdete előtt rögzítendő a szerződés tárgya, időtartama, célja, adatkategóriái, az utasítások, titoktartás, hozzáférés, alvállalkozók, incidensjelzés, érintetti segítség, törlés és audit a GDPR 28. cikke szerint.
3. A Google Ads webes hívásmérés ki van kapcsolva. A 60 másodperces konverzió a Google Ads fiókbeállítása. Jóváhagyás után ellenőrizendő a Google-termék adott funkciójára irányadó feltétel, címzettek, sütik, hívásadatok, megőrzés és adattovábbítás, továbbá a Tag Assistant, a tényleges számcsere és próbahívás. A Google hívásriportja egyes esetekben hívószámot is mutathat. Az elszámoláshoz csak aggregált adat adható át, a tényleges lefedettséget mérni kell.

## Fiókellenőrzés – 2026. december 4.

Dávid jóváhagyta a megőrzési eljárást. A vállalkozás Gmail-fiókjában négy, kézi ügykezelési címke létrejött. A globális továbbítási beállításban nincs felvett cím, a POP letiltott. Üzenetek megnyitása, átcímkézése vagy törlése és telefonbeállítás nem történt. A jelenlegi, hirdetési címke nélküli webhely adatkezelési tájékoztatója véglegesíthető. Az MCC által technikailag elérhető személyes mérési adatok miatt a hívásmérés csak a GDPR 28. cikk szerinti melléklet írásbeli vagy elektronikus elfogadása és a jogosultsági hatály rögzítése után kapcsolható be.

- Cloudflare: egy aktív, közvetlen Super Admin látható, az ügyfél üzleti Google-azonosítója. A kétlépcsős azonosítás jelzése aktív. Név szerinti ügynökségi Cloudflare-tag nem látható. A tagsági lista nem azonosítja, hogy ténylegesen ki használhatja az adminmunkamenetet.
- Google Ads: a 373-230-1980 fiók közvetlen felhasználói listáján egy adminisztrátor van, az ügyfél fogyasztói Google-fiókja. A Kezelők lapon a Kiszely Marketing 606-237-9407 összekapcsolt kezelő, tulajdonosi jog nélkül. A kezelőfiók belső felhasználói táblázata és a riporthozzáférés részletessége ebből a nézetből nem igazolható. A kezelői kapcsolat nem aggregált-riportokra szorított jogosultság.
- Rackhost: az Emailek oldalon nincs e-mail-csomag. A nyilvános DNS-ben nem találtam MX rekordot. Az info@ cím még nem fogad levelet. A Google-fiók maradjon meg Ads-belépéshez. A Gmail-cím a megerősített üzleti és adatvédelmi kapcsolattartási cím.
- Ügyféldöntés: a Gmail-cím megmarad, új postafiók, előfizetés és levelezési DNS-módosítás nélkül. Általános kérdések és visszahívás egyeztetése e-mailben, részletes munkainformáció telefonon, iratküldés és érintetti kérelmek szükség szerint postán is. Fogadott többletadatot ne továbbítsanak, ne használják más célra, és a lezárási rend szerint kezeljék.
- [Dávid megőrzési útmutatója](docs/adatmegorzesi-utmutato.md) és [adatfeldolgozási melléklet tervezete](docs/adatfeldolgozasi-melleklet-tervezet.md). A jogosultságok és a DNS változatlanok.

## Hivatalos források

- [NAV EVNY](https://evny.nav.gov.hu/portal/)
- [Fogyasztóvédelmi határozat a 370001 és 432203 elhatárolásáról](https://cdn.nkfh.gov.hu/static/uploads/GY_49_00287_10_2026_58c21ddb2d.pdf#page=9)
- [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Cloudflare adatfeldolgozási kiegészítés](https://www.cloudflare.com/cloudflare-customer-dpa/)
- [Google fogyasztói fiók és adatfeldolgozási feltételek](https://support.google.com/policies/answer/9581826)
- [Google Ads adatvédelmi szolgáltatási besorolás](https://business.safety.google/adsservices/)
- [Google Ads hívásadatok](https://support.google.com/google-ads/answer/9099302)
