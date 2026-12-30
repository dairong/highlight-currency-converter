# da

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Markér en pris, højreklik, og se den omregnet i et lille kort. Vælg standardvalutaer én gang, skift dem når som helst.

## Description

Bestiller du et hotel med priser i canadiske dollar, en togbillet i euro eller en flybillet i yen? Markér prisen, højreklik, og se den i din egen valuta i et lille kort lige ved siden af din markering.

Ingen genindlæsning af siden. Ingen ændring af sidens valutaindstilling, så du mister din plads i bestillingen. Ingen åbning af en omregnerfane, hvor du skal skrive tallet igen.

Sådan virker det:

- Markér en pris, og højreklik. Det første menupunkt omregner med ét klik til din standardmålvaluta og registrerer prisens valuta, når den er angivet.
- Undermenuer tilbyder andre valutaer i begge retninger, og selve kortet har rullelister med alle valutaer, så du aldrig behøver at højreklikke igen for at skifte valuta.
- Vælg én gang dine standardvalutaer for omregning fra og til, i værktøjslinjens popup eller fra kortet. De styrer menuen og tastaturgenvejen Ctrl+Shift+Y (kan ændres i Indstillinger).
- Hvis prisen angiver sin valuta, som C$450 eller €525, bruges den automatisk. Et enkelt $450 bruger din standard, fordi det på en canadisk side betyder canadiske dollar.
- Det virker også kun at markere tallet: et valutategn, der rører ved markeringen, også med mellemrum imellem, bliver samlet op, og markeringen udvides til at omfatte det.
- Markér en hel prisblok, som "$120 per nat, $840 i alt", og alle beløb bliver omregnet.
- Kopiér resultatet, eller byt parret om, uden at forlade siden.

Kurserne er daglige referencekurser fra centralbanker via Frankfurter (frankfurter.dev) og vises med deres dato på hvert kort. De er ideelle til at sammenligne priser, mens du bestiller. Din kortudsteders kurs vil afvige en smule.

Privatliv først: beløbet, du markerer, omregnes på din egen computer og sendes aldrig nogen steder. Der er ingen konto, ingen analyse og ingen dataindsamling. Udvidelsen beder ikke om permanent adgang til websteder; den kan kun tegne sit kort på en side, når du aktiverer den der.

- Værktøjslinjens popup konverterer også et beløb, du skriver, og udfylder det på forhånd fra din aktuelle markering, hvis der er en. Indstillinger viser genvejen, Chrome har tildelt, og Skift genvej lader dig redigere eller rydde den.

- Understøtter 30 valutaer og læser nordamerikanske og europæiske talformater. Grænsefladen findes på 54 sprog, herunder højre-til-venstre arabisk, persisk og hebraisk, og følger lys eller mørk tilstand. Virker i iframes; på sider, hvor udvidelser ikke kan tegne, åbner konverteringen i et lille popupvindue.

- Kurser caches i 20 timer. Hvis opdatering mislykkes, bruges den senest gemte tabel, og kortet siger, at den er forældet. I Indstillinger kan du angive en valgfri tilpasset kursserver med Frankfurter som reserve. Kopiér diagnostik i popuppen hjælper ved fejlrapporter og indeholder ingen markeret tekst eller beløb.

Gratis og open source under MIT-licensen. Hele kildekoden ligger på GitHub på https://github.com/dairong/highlight-currency-converter, hvor du kan læse præcis, hvad udvidelsen gør, rapportere et problem eller foreslå en forbedring.

En bemærkning om Chromes installationsadvarsel: Hvis du bruger forbedret beskyttelse, kan Chrome sige, at denne udvidelse ikke er betroet af Enhanced Safe Browsing. Det er Googles standardmeddelelse for en ny Chrome Web Store-udvikler, og Google siger, at det generelt tager et par måneder at opbygge tillid. Det er ikke en malware- eller politikafgørelse.
