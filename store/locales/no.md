# no

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

Marker en pris, høyreklikk og se den omregnet i et lite kort. Velg standardvalutaer én gang, endre dem når som helst.

## Description

Bestiller du et hotell med priser i canadiske dollar, en togbillett i euro eller en flybillett i yen? Marker prisen, høyreklikk og se den i din egen valuta i et lite kort rett ved siden av markeringen din.

Ingen omlasting av siden. Ingen endring av sidens valutainnstilling, så du mister plassen din i bestillingen. Ingen omregnerfane der du må skrive tallet på nytt.

Slik fungerer det:

- Marker en pris, og høyreklikk. Det første menypunktet regner om med standardvalutaene dine, for eksempel CAD til USD, med ett klikk.
- Undermenyer tilbyr andre valutaer i begge retninger, og selve kortet har rullegardinmenyer med alle valutaer, så du aldri trenger å høyreklikke igjen for å bytte valuta.
- Velg én gang standardvalutaene dine for omregning fra og til, i verktøylinjens popup eller fra kortet. De styrer menyen og tastatursnarveien Ctrl+Shift+Y.
- Hvis prisen oppgir valutaen sin, som C$450 eller €525, brukes den automatisk. Et enkelt $450 bruker standarden din, fordi det på en canadisk side betyr canadiske dollar.
- Marker en hel prisblokk, som "$120 per natt, $840 totalt", så blir alle beløp regnet om.
- Kopier resultatet, eller bytt om paret, uten å forlate siden.

Kursene er daglige referansekurser fra sentralbanker via Frankfurter (frankfurter.dev) og vises med dato på hvert kort. De er ideelle til å sammenligne priser mens du bestiller. Kortutstederens kurs vil avvike litt.

Personvern først: beløpet du markerer, regnes om på din egen datamaskin og sendes aldri noe sted. Det er ingen konto, ingen analyse og ingen datainnsamling. Utvidelsen ber ikke om permanent tilgang til nettsteder; den kan bare tegne kortet sitt på en side når du aktiverer den der.

Gratis og åpen kildekode under MIT-lisensen. Hele kildekoden ligger på GitHub på https://github.com/dairong/highlight-currency-converter, der du kan lese nøyaktig hva utvidelsen gjør, rapportere et problem eller foreslå en forbedring.
