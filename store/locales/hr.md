# hr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Označite cijenu, kliknite desnom tipkom i vidite je pretvorenu na maloj kartici. Zadane valute postavite jednom.

## Description

Rezervirate hotel s cijenom u kanadskim dolarima, kartu za vlak u eurima ili let u jenima? Označite cijenu, kliknite desnom tipkom i vidite je u svojoj valuti na maloj kartici odmah pokraj odabira.

Bez osvježavanja stranice. Bez mijenjanja postavke valute na web-mjestu i gubitka mjesta u postupku rezervacije. Bez otvaranja kartice pretvarača i ponovnog upisivanja broja.

Kako radi:

- Označite bilo koju cijenu i kliknite desnom tipkom. Prva stavka izbornika jednim klikom pretvara u vašu zadanu ciljnu valutu, prepoznajući valutu cijene kad je navedena.
- Podizbornici nude druge valute u oba smjera, a kartica ima padajuće popise za cijeli popis, pa za promjenu valuta nikada ne treba drugi desni klik.
- Zadane valute za pretvaranje iz i u postavite jednom, u skočnom prozoru alatne trake ili s kartice. One upravljaju izbornikom i prečacem Ctrl+Shift+Y.
- Ako cijena navodi valutu, na primjer C$450 ili €525, ona se koristi automatski. Sam $450 koristi vašu zadanu valutu jer na kanadskom web-mjestu znači kanadske dolare.
- Radi i označavanje samo broja: oznaka valute uz odabir, čak i s razmacima između, prepoznaje se, a označeni se dio proširuje da je obuhvati.
- Označite cijeli blok s cijenom, na primjer "$120 po noćenju, ukupno $840", i svaki će se iznos pretvoriti.
- Kopirajte rezultat ili zamijenite par bez napuštanja stranice.

Tečajevi su dnevni referentni tečajevi središnjih banaka putem Frankfurter (frankfurter.dev) i na svakoj su kartici prikazani s datumom. Idealni su za usporedbu cijena tijekom rezervacije. Tečaj izdavatelja vaše kartice malo će se razlikovati.

Privatnost je na prvom mjestu: označeni iznos pretvara se na vašem računalu i nikada se nigdje ne šalje. Nema računa, analitike ni prikupljanja podataka. Proširenje ne traži stalan pristup web-mjestima; karticu na stranici može prikazati samo kada ga ondje pozovete.

Besplatno i otvorenog koda pod licencom MIT. Cijeli izvorni kod je na GitHub na https://github.com/dairong/highlight-currency-converter, gdje možete pročitati što proširenje radi, prijaviti problem ili predložiti poboljšanje.
