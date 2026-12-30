# hu

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Jelöljön ki egy árat, kattintson jobb gombbal, és nézze meg átváltva egy kis kártyán. Állítsa be egyszer a pénznemeket.

## Description

Kanadai dollárban árazott szállodát, euróban árazott vonatjegyet vagy jenben árazott repülőjegyet foglal? Jelölje ki az árat, kattintson jobb gombbal, és nézze meg saját pénznemében egy kis kártyán, közvetlenül a kijelölés mellett.

Nincs oldalfrissítés. Nem kell megváltoztatnia a webhely pénznembeállítását, és nem veszíti el a helyét a foglalási folyamatban. Nem kell átváltó lapot nyitnia és újra beírnia a számot.

Így működik:

- Jelöljön ki egy árat, és kattintson jobb gombbal. A menü első eleme egy kattintással az alapértelmezett célpénznemre vált át, és felismeri az ár pénznemét, ha az fel van tüntetve.
- Az almenük más pénznemeket kínálnak mindkét irányban, magán a kártyán pedig legördülő listák vannak a teljes listához, így a pénznemváltáshoz soha nincs szükség második jobb kattintásra.
- Állítsa be egyszer az alapértelmezett forrás- és célpénznemet az eszköztár előugró ablakában vagy a kártyáról. Ezek vezérlik a menüt és a Ctrl+Shift+Y gyorsbillentyűt (a Beállításokban módosítható).
- Ha az ár megnevezi a pénznemét, például C$450 vagy €525, az automatikusan használatba kerül. A puszta $450 az alapértelmezett pénznemet használja, mert egy kanadai webhelyen kanadai dollárt jelent.
- Csak a szám kijelölése is működik: a kijelölés mellett álló pénznemjel, akkor is, ha szóköz van köztük, bekerül, és a kijelölés kibővül, hogy magában foglalja.
- Jelöljön ki egy teljes árblokkot, például "$120 éjszakánként, összesen $840", és minden összeg átváltódik.
- Másolja az eredményt, vagy cserélje fel a párt anélkül, hogy elhagyná az oldalt.

Az árfolyamok központi bankok napi referenciaárfolyamai a Frankfurter (frankfurter.dev) szolgáltatáson keresztül, minden kártyán a dátumukkal együtt. Ideálisak az árak összehasonlításához foglalás közben. A kártyakibocsátó árfolyama kissé eltér majd.

Az adatvédelem az első: a kijelölt összeg a saját számítógépén váltódik át, és soha nem küldjük el sehová. Nincs fiók, nincs elemzés és nincs adatgyűjtés. A bővítmény nem kér állandó hozzáférést a webhelyekhez; csak akkor tudja megjeleníteni a kártyáját egy oldalon, amikor ott meghívja.

- Az eszköztár előugró ablaka a beírt összeget is átváltja, és ha van aktuális kijelölés, előtölti belőle. A Beállítások mutatják a Chrome által kiosztott gyorsbillentyűt, a Gyorsbillentyű módosítása pedig szerkesztést vagy törlést tesz lehetővé.

- 30 pénznemet támogat, és észak-amerikai valamint európai számformátumokat olvas. A felület 54 nyelven érhető el, köztük jobbról balra arab, perzsa és héber nyelven, és követi a világos vagy sötét módot. Működik iframe-ekben; ahol a bővítmények nem rajzolhatnak, az átváltás kis előugró ablakban nyílik meg.

- Az árfolyamok 20 óráig gyorsítótárazódnak. Ha a frissítés sikertelen, az utoljára mentett táblázatot használja, és a kártya jelzi, hogy elavult. A Beállításokban opcionális egyéni árfolyamszerver adható meg, tartaléknak a Frankfurterrel. A Diagnosztika másolása az ablakban segít a hibajelentésekben, és nem tartalmaz kijelölt szöveget vagy összegeket.

Ingyenes és nyílt forráskódú az MIT licenc alatt. A teljes forráskód a GitHub oldalon található: https://github.com/dairong/highlight-currency-converter, ahol elolvashatja, pontosan mit csinál a bővítmény, problémát jelenthet, vagy fejlesztést javasolhat.

Megjegyzés a Chrome telepítési figyelmeztetéséről: ha fokozott védelmet használ, a Chrome azt mondhatja, hogy az Enhanced Safe Browsing nem tartja megbízhatónak ezt a bővítményt. Ez a Google szokásos értesítése egy új Chrome Web Store-fejlesztőről, és a Google szerint a bizalom kialakulása általában néhány hónapot vesz igénybe. Ez nem rosszindulatú szoftverre vagy szabályzatra vonatkozó megállapítás.
