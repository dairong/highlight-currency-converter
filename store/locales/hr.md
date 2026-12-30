# hr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Označite cijenu, kliknite desnom tipkom i vidite je pretvorenu na maloj kartici. Zadane valute postavite jednom.

## Description

Rezervirate hotel s cijenom u kanadskim dolarima, kartu za vlak u eurima ili let u jenima? Označite cijenu, kliknite desnom tipkom i vidite je u svojoj valuti na maloj kartici odmah pokraj odabira.

Bez osvježavanja stranice. Bez mijenjanja postavke valute na web-mjestu i gubitka mjesta u postupku rezervacije. Bez otvaranja kartice pretvarača i ponovnog upisivanja broja.

Kako radi:

- Označite bilo koju cijenu i kliknite desnom tipkom. Prva stavka izbornika jednim klikom pretvara u vašu zadanu ciljnu valutu, prepoznajući valutu cijene kad je navedena.
- Podizbornici nude druge valute u oba smjera, a kartica ima padajuće popise za cijeli popis, pa za promjenu valuta nikada ne treba drugi desni klik.
- Zadane valute za pretvaranje iz i u postavite jednom, u skočnom prozoru alatne trake ili s kartice. One upravljaju izbornikom i prečacem Ctrl+Shift+Y (može se promijeniti u Postavkama).
- Ako cijena navodi valutu, na primjer C$450 ili €525, ona se koristi automatski. Sam $450 koristi vašu zadanu valutu jer na kanadskom web-mjestu znači kanadske dolare.
- Radi i označavanje samo broja: oznaka valute uz odabir, čak i s razmacima između, prepoznaje se, a označeni se dio proširuje da je obuhvati.
- Označite cijeli blok s cijenom, na primjer "$120 po noćenju, ukupno $840", i svaki će se iznos pretvoriti.
- Kopirajte rezultat ili zamijenite par bez napuštanja stranice.

Tečajevi su dnevni referentni tečajevi središnjih banaka putem Frankfurter (frankfurter.dev) i na svakoj su kartici prikazani s datumom. Idealni su za usporedbu cijena tijekom rezervacije. Tečaj izdavatelja vaše kartice malo će se razlikovati.

Privatnost je na prvom mjestu: označeni iznos pretvara se na vašem računalu i nikada se nigdje ne šalje. Nema računa, analitike ni prikupljanja podataka. Proširenje ne traži stalan pristup web-mjestima; karticu na stranici može prikazati samo kada ga ondje pozovete.

- Skočni prozor alatne trake pretvara i iznos koji upišete i unaprijed ga popunjava iz trenutačnog odabira, ako postoji. Postavke pokazuju prečac koji je dodijelio Chrome, a Promijeni prečac omogućuje uređivanje ili brisanje.

- Podržava 30 valuta i čita sjevernoameričke i europske formate brojeva. Sučelje je na 54 jezika, uključujući arapski, perzijski i hebrejski zdesna nalijevo, i prati svijetli ili tamni način. Radi u iframeovima; na stranicama gdje proširenja ne mogu crtati, pretvaranje se otvara u malom skočnom prozoru.

- Tečajevi se predmemoriraju 20 sati. Ako osvježavanje ne uspije, koristi se zadnja spremljena tablica i kartica kaže da je zastarjela. U Postavkama možete postaviti neobavezni prilagođeni poslužitelj tečajeva, s Frankfurterom kao rezervom. Kopiraj dijagnostiku u prozoru pomaže u prijavama pogrešaka i ne sadrži odabrani tekst ni iznose.

Besplatno i otvorenog koda pod licencom MIT. Cijeli izvorni kod je na GitHub na https://github.com/dairong/highlight-currency-converter, gdje možete pročitati što proširenje radi, prijaviti problem ili predložiti poboljšanje.

Napomena o Chromeovu upozorenju pri instalaciji: ako upotrebljavate pojačanu zaštitu, Chrome može reći da Enhanced Safe Browsing ne vjeruje ovom proširenju. To je uobičajena Googleova obavijest za novog razvojnog programera u Chrome Web Storeu, a Google kaže da uspostava povjerenja općenito traje nekoliko mjeseci. To nije nalaz o zlonamjernom softveru ili pravilima.
