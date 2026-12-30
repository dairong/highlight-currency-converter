# sv

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Markera ett pris, högerklicka och se det omräknat i ett litet kort. Välj standardvalutor en gång, ändra dem när som helst.

## Description

Bokar du ett hotell med priser i kanadensiska dollar, en tågbiljett i euro eller en flygbiljett i yen? Markera priset, högerklicka och se det i din egen valuta i ett litet kort precis bredvid din markering.

Ingen omladdning av sidan. Ingen ändring av sidans valutainställning så att du tappar din plats i bokningen. Ingen omräknarflik där du måste skriva talet igen.

Så här fungerar det:

- Markera ett pris och högerklicka. Det första menyalternativet räknar om till din standardmålvaluta med ett klick och känner igen prisets valuta när det anger en.
- Undermenyer erbjuder andra valutor i båda riktningarna, och själva kortet har rullgardinsmenyer med alla valutor, så du behöver aldrig högerklicka igen för att byta valuta.
- Välj en gång dina standardvalutor för omräkning från och till, i verktygsfältets popup eller från kortet. De styr menyn och tangentbordsgenvägen Ctrl+Shift+Y.
- Om priset anger sin valuta, som C$450 eller €525, används den automatiskt. Ett ensamt $450 använder din standard, eftersom det på en kanadensisk sida betyder kanadensiska dollar.
- Det fungerar också att markera bara talet: en valutamarkering som rör vid markeringen, mellanslag tillåtna, plockas upp och markeringen växer så att den omfattas.
- Markera ett helt prisblock, som "$120 per natt, $840 totalt", så räknas alla belopp om.
- Kopiera resultatet eller byt håll på paret utan att lämna sidan.

Kurserna är dagliga referenskurser från centralbanker via Frankfurter (frankfurter.dev) och visas med datum på varje kort. De passar utmärkt för att jämföra priser medan du bokar. Din kortutgivares kurs kommer att skilja sig lite.

Integritet först: beloppet du markerar räknas om på din egen dator och skickas aldrig någonstans. Det finns inget konto, ingen analys och ingen datainsamling. Tillägget ber inte om permanent åtkomst till webbplatser; det kan bara rita sitt kort på en sida när du aktiverar det där.

Gratis och öppen källkod under MIT-licensen. Hela källkoden finns på GitHub på https://github.com/dairong/highlight-currency-converter, där du kan läsa exakt vad tillägget gör, rapportera ett problem eller föreslå en förbättring.
