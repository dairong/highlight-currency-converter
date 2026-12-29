# hu

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

Jelöljön ki egy árat, kattintson jobb gombbal, és nézze meg átváltva egy kis kártyán. Állítsa be egyszer a pénznemeket.

## Description

Kanadai dollárban árazott szállodát, euróban árazott vonatjegyet vagy jenben árazott repülőjegyet foglal? Jelölje ki az árat, kattintson jobb gombbal, és nézze meg saját pénznemében egy kis kártyán, közvetlenül a kijelölés mellett.

Nincs oldalfrissítés. Nem kell megváltoztatnia a webhely pénznembeállítását, és nem veszíti el a helyét a foglalási folyamatban. Nem kell átváltó lapot nyitnia és újra beírnia a számot.

Így működik:

- Jelöljön ki egy árat, és kattintson jobb gombbal. A menü első eleme egy kattintással átvált az alapértelmezett pénznemekkel, például CAD-ről USD-re.
- Az almenük más pénznemeket kínálnak mindkét irányban, magán a kártyán pedig legördülő listák vannak a teljes listához, így a pénznemváltáshoz soha nincs szükség második jobb kattintásra.
- Állítsa be egyszer az alapértelmezett forrás- és célpénznemet az eszköztár előugró ablakában vagy a kártyáról. Ezek vezérlik a menüt és a Ctrl+Shift+Y gyorsbillentyűt.
- Ha az ár megnevezi a pénznemét, például C$450 vagy €525, az automatikusan használatba kerül. A puszta $450 az alapértelmezett pénznemet használja, mert egy kanadai webhelyen kanadai dollárt jelent.
- Jelöljön ki egy teljes árblokkot, például "$120 éjszakánként, összesen $840", és minden összeg átváltódik.
- Másolja az eredményt, vagy cserélje fel a párt anélkül, hogy elhagyná az oldalt.

Az árfolyamok központi bankok napi referenciaárfolyamai a Frankfurter (frankfurter.dev) szolgáltatáson keresztül, minden kártyán a dátumukkal együtt. Ideálisak az árak összehasonlításához foglalás közben. A kártyakibocsátó árfolyama kissé eltér majd.

Az adatvédelem az első: a kijelölt összeg a saját számítógépén váltódik át, és soha nem küldjük el sehová. Nincs fiók, nincs elemzés és nincs adatgyűjtés. A bővítmény nem kér állandó hozzáférést a webhelyekhez; csak akkor tudja megjeleníteni a kártyáját egy oldalon, amikor ott meghívja.

Ingyenes és nyílt forráskódú az MIT licenc alatt. A teljes forráskód a GitHub oldalon található: https://github.com/dairong/highlight-currency-converter, ahol elolvashatja, pontosan mit csinál a bővítmény, problémát jelenthet, vagy fejlesztést javasolhat.
