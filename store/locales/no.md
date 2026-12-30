# no

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Marker en pris, høyreklikk og se den omregnet i et lite kort. Velg standardvalutaer én gang, endre dem når som helst.

## Description

Bestiller du et hotell med priser i canadiske dollar, en togbillett i euro eller en flybillett i yen? Marker prisen, høyreklikk og se den i din egen valuta i et lite kort rett ved siden av markeringen din.

Ingen omlasting av siden. Ingen endring av sidens valutainnstilling, så du mister plassen din i bestillingen. Ingen omregnerfane der du må skrive tallet på nytt.

Slik fungerer det:

- Marker en pris, og høyreklikk. Det første menypunktet regner om til standardmålvalutaen din med ett klikk og gjenkjenner prisens valuta når den er oppgitt.
- Undermenyer tilbyr andre valutaer i begge retninger, og selve kortet har rullegardinmenyer med alle valutaer, så du aldri trenger å høyreklikke igjen for å bytte valuta.
- Velg én gang standardvalutaene dine for omregning fra og til, i verktøylinjens popup eller fra kortet. De styrer menyen og tastatursnarveien Ctrl+Shift+Y.
- Hvis prisen oppgir valutaen sin, som C$450 eller €525, brukes den automatisk. Et enkelt $450 bruker standarden din, fordi det på en canadisk side betyr canadiske dollar.
- Det fungerer også å markere bare tallet: et valutamerke inntil markeringen, selv med mellomrom imellom, fanges opp, og markeringen utvides til å omfatte det.
- Marker en hel prisblokk, som "$120 per natt, $840 totalt", så blir alle beløp regnet om.
- Kopier resultatet, eller bytt om paret, uten å forlate siden.

Kursene er daglige referansekurser fra sentralbanker via Frankfurter (frankfurter.dev) og vises med dato på hvert kort. De er ideelle til å sammenligne priser mens du bestiller. Kortutstederens kurs vil avvike litt.

Personvern først: beløpet du markerer, regnes om på din egen datamaskin og sendes aldri noe sted. Det er ingen konto, ingen analyse og ingen datainnsamling. Utvidelsen ber ikke om permanent tilgang til nettsteder; den kan bare tegne kortet sitt på en side når du aktiverer den der.

Gratis og åpen kildekode under MIT-lisensen. Hele kildekoden ligger på GitHub på https://github.com/dairong/highlight-currency-converter, der du kan lese nøyaktig hva utvidelsen gjør, rapportere et problem eller foreslå en forbedring.
