# lt

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Pažymėkite kainą, spustelėkite dešiniuoju mygtuku ir matykite ją mažoje kortelėje. Numatytąsias valiutas keiskite bet kada.

## Description

Ar rezervuojate viešbutį, kurio kainos nurodytos Kanados doleriais, traukinio bilietą eurais ar lėktuvo bilietą jenomis? Pažymėkite kainą, spustelėkite dešinįjį pelės mygtuką ir matykite ją savo valiuta mažoje kortelėje visai šalia pažymėjimo.

Puslapio nereikia įkelti iš naujo. Nereikia keisti svetainės valiutos nustatymo ir prarasti vietos rezervavimo procese. Nereikia atidaryti konvertavimo skirtuko ir iš naujo įvesti skaičiaus.

Kaip tai veikia:

- Pažymėkite bet kurią kainą ir spustelėkite dešinįjį pelės mygtuką. Pirmasis meniu punktas vienu spustelėjimu konvertuoja į jūsų numatytąją tikslinę valiutą, atpažindamas kainos valiutą, kai ji nurodyta.
- Submeniu siūlo kitas valiutas abiem kryptimis, o pačioje kortelėje yra viso sąrašo išskleidžiamieji meniu, todėl keičiant valiutą niekada nereikia antro dešiniojo mygtuko spustelėjimo.
- Vieną kartą pasirinkite numatytąsias valiutas, iš kurios ir į kurią konvertuoti, įrankių juostos iškylančiajame lange arba kortelėje. Jos valdo meniu ir klaviatūros spartųjį klavišą Ctrl+Shift+Y (galima keisti Nustatymuose).
- Jei kaina nurodo savo valiutą, pavyzdžiui, C$450 arba €525, ji naudojama automatiškai. Paprastas $450 naudoja jūsų numatytąją valiutą, nes Kanados svetainėje tai reiškia Kanados dolerius.
- Veikia ir pažymėjus tik skaičių: prie pasirinkimo esantis valiutos ženklas, net ir su tarpais tarp jų, atpažįstamas, o pažymėjimas išplečiamas, kad jį apimtų.
- Pažymėkite visą kainos bloką, pavyzdžiui, "$120 už naktį, $840 iš viso", ir kiekvienas skaičius bus konvertuotas.
- Nukopijuokite rezultatą arba sukeiskite porą nepalikdami puslapio.

Kursai yra kasdieniai centrinių bankų orientaciniai kursai, gaunami per Frankfurter (frankfurter.dev), ir kiekvienoje kortelėje rodomi su data. Jie puikiai tinka kainoms palyginti rezervuojant. Jūsų kortelės išdavėjo kursas šiek tiek skirsis.

Privatumas svarbiausia: pažymėta suma konvertuojama jūsų kompiuteryje ir niekada niekur nesiunčiama. Nėra paskyros, analizės ir duomenų rinkimo. Plėtinys neprašo nuolatinės prieigos prie svetainių; savo kortelę puslapyje jis gali nupiešti tik tada, kai jį ten iškviečiate.

- Įrankių juostos iškylantysis langas taip pat konvertuoja įvestą sumą ir iš anksto užpildo ją iš dabartinio pasirinkimo, jei toks yra. Nustatymai rodo Chrome priskirtą spartųjį klavišą, o Keisti spartųjį klavišą leidžia jį redaguoti arba išvalyti.

- Palaiko 30 valiutų ir skaito Šiaurės Amerikos bei Europos skaičių formatus. Sąsaja yra 54 kalbomis, įskaitant arabų, persų ir hebrajų iš dešinės į kairę, ir atitinka šviesų arba tamsų režimą. Veikia iframe; puslapiuose, kuriuose plėtiniai negali piešti, konvertavimas atidaromas mažame iškylančiame lange.

- Kursai talpinami 20 valandų. Jei atnaujinimas nepavyksta, naudojama paskutinė išsaugota lentelė, o kortelė nurodo, kad ji pasenusi. Nustatymuose galima nurodyti pasirenkamą pasirinktinį kursų serverį, atsarginis yra Frankfurter. Kopijuoti diagnostiką lange padeda pranešant apie klaidas ir joje nėra pasirinkto teksto ar sumų.

Nemokama ir atvirojo kodo pagal MIT licenciją. Visas šaltinio kodas yra GitHub adresu https://github.com/dairong/highlight-currency-converter, kur galite tiksliai perskaityti, ką plėtinys daro, pranešti apie problemą ar pasiūlyti patobulinimą.

Pastaba apie „Chrome“ diegimo įspėjimą: jei naudojate sustiprintą apsaugą, „Chrome“ gali pranešti, kad „Enhanced Safe Browsing“ nepasitiki šiuo plėtiniu. Tai įprastas „Google“ pranešimas apie naują „Chrome“ internetinės parduotuvės kūrėją, o „Google“ teigia, kad pasitikėjimui susiformuoti paprastai prireikia kelių mėnesių. Tai nėra kenkėjiškos programinės įrangos ar taisyklių pažeidimo nustatymas.
