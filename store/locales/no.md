# no

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Marker en pris, høyreklikk og se den omregnet i et lite kort. Velg standardvalutaer én gang, endre dem når som helst.

## Description

Bestiller du et hotell med priser i canadiske dollar, en togbillett i euro eller en flybillett i yen? Marker prisen, høyreklikk og se den i din egen valuta i et lite kort rett ved siden av markeringen din.

Ingen omlasting av siden. Ingen endring av sidens valutainnstilling, så du mister plassen din i bestillingen. Ingen omregnerfane der du må skrive tallet på nytt.

Slik fungerer det:

- Marker en pris, og høyreklikk. Det første menypunktet regner om til standardmålvalutaen din med ett klikk og gjenkjenner prisens valuta når den er oppgitt.
- Undermenyer tilbyr andre valutaer i begge retninger, og selve kortet har rullegardinmenyer med alle valutaer, så du aldri trenger å høyreklikke igjen for å bytte valuta.
- Velg én gang standardvalutaene dine for omregning fra og til, i verktøylinjens popup eller fra kortet. De styrer menyen og tastatursnarveien Ctrl+Shift+Y (kan endres i Innstillinger).
- Hvis prisen oppgir valutaen sin, som C$450 eller €525, brukes den automatisk. Et enkelt $450 bruker standarden din, fordi det på en canadisk side betyr canadiske dollar.
- Det fungerer også å markere bare tallet: et valutamerke inntil markeringen, selv med mellomrom imellom, fanges opp, og markeringen utvides til å omfatte det.
- Marker en hel prisblokk, som "$120 per natt, $840 totalt", så blir alle beløp regnet om.
- Kopier resultatet, eller bytt om paret, uten å forlate siden.

Kursene er daglige referansekurser fra sentralbanker via Frankfurter (frankfurter.dev) og vises med dato på hvert kort. De er ideelle til å sammenligne priser mens du bestiller. Kortutstederens kurs vil avvike litt.

Personvern først: beløpet du markerer, regnes om på din egen datamaskin og sendes aldri noe sted. Det er ingen konto, ingen analyse og ingen datainnsamling. Utvidelsen ber ikke om permanent tilgang til nettsteder; den kan bare tegne kortet sitt på en side når du aktiverer den der.

- Verktøylinjens popup konverterer også et beløp du skriver, og fyller det på forhånd fra det gjeldende utvalget hvis det finnes. Innstillinger viser snarveien Chrome har tildelt, og Endre snarvei lar deg redigere eller fjerne den.

- Støtter 30 valutaer og leser nordamerikanske og europeiske tallformater. Grensesnittet finnes på 54 språk, inkludert høyre-til-venstre arabisk, persisk og hebraisk, og følger lys eller mørk modus. Fungerer i iframes; på sider der utvidelser ikke kan tegne, åpnes konverteringen i et lite popupvindu.

- Kurser hurtigbufres i 20 timer. Hvis oppdatering mislykkes, brukes den sist lagrede tabellen, og kortet sier at den er utdatert. I Innstillinger kan du angi en valgfri tilpasset kursserver, med Frankfurter som reserve. Kopier diagnostikk i popupen hjelper ved feilrapporter og inneholder ingen merket tekst eller beløp.

Gratis og åpen kildekode under MIT-lisensen. Hele kildekoden ligger på GitHub på https://github.com/dairong/highlight-currency-converter, der du kan lese nøyaktig hva utvidelsen gjør, rapportere et problem eller foreslå en forbedring.

En merknad om Chromes installasjonsadvarsel: Hvis du bruker forbedret beskyttelse, kan Chrome si at denne utvidelsen ikke er klarert av Enhanced Safe Browsing. Det er Googles standardvarsel for en ny utvikler i Chrome Nettmarked, og Google sier at det vanligvis tar noen måneder å bygge tillit. Det er ikke en konklusjon om skadelig programvare eller retningslinjer.
