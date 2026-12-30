# sr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Označite cenu, kliknite desnim tasterom i vidite je pretvorenu na maloj kartici. Podrazumevane valute postavite jednom.

## Description

Rezervišete hotel sa cenom u kanadskim dolarima, voznu kartu u evrima ili let u jenima? Označite cenu, kliknite desnim tasterom i vidite je u svojoj valuti na maloj kartici odmah pored izbora.

Bez osvežavanja stranice. Bez menjanja podešavanja valute na sajtu i gubitka mesta u procesu rezervacije. Bez otvaranja kartice pretvarača i ponovnog kucanja broja.

Kako radi:

- Označite cenu i kliknite desnim tasterom. Prva stavka menija jednim klikom pretvara u vašu podrazumevanu ciljnu valutu, otkrivajući valutu cene kada je cena navodi.
- Podmeniji nude druge valute u oba smera, a kartica ima padajuće liste za celu listu, pa za promenu valuta nikada ne treba drugi desni klik.
- Podrazumevane valute za pretvaranje iz i u postavite jednom, u iskačućem prozoru trake sa alatkama ili sa kartice. One upravljaju menijem i prečicom Ctrl+Shift+Y (може се променити у Подешавањима).
- Ako cena navodi valutu, na primer C$450 ili €525, ona se koristi automatski. Sam $450 koristi vašu podrazumevanu valutu jer na kanadskom sajtu znači kanadske dolare.
- Radi i ako označite samo broj: oznaka valute koja dodiruje izbor, razmaci su dozvoljeni, preuzima se, a označavanje se širi da je uključi.
- Označite ceo blok sa cenom, na primer "$120 po noći, ukupno $840", i svaki iznos će biti pretvoren.
- Kopirajte rezultat ili zamenite par bez napuštanja stranice.

Kursevi su dnevni referentni kursevi centralnih banaka putem Frankfurter (frankfurter.dev) i na svakoj kartici prikazani su sa datumom. Idealni su za poređenje cena tokom rezervacije. Kurs izdavaoca vaše kartice malo će se razlikovati.

Privatnost je na prvom mestu: označeni iznos pretvara se na vašem računaru i nikada se nigde ne šalje. Nema naloga, analitike ni prikupljanja podataka. Ekstenzija ne traži stalan pristup sajtovima; karticu na stranici može da prikaže samo kada je tamo pozovete.

- Искачући прозор траке са алаткама претвара и износ који унесете и унапред га попуњава из тренутног избора, ако постоји. Подешавања показују пречицу коју је доделио Chrome, а Промени пречицу омогућава уређивање или брисање.

- Подржава 30 валута и чита северноамеричке и европске формате бројева. Интерфејс је на 54 језика, укључујући арапски, персијски и хебрејски здесна налево, и прати светли или тамни режим. Ради у iframe; на страницама где проширења не могу да цртају, претварање се отвара у малом искачућем прозору.

- Курсеви се кеширају 20 сати. Ако освежавање не успе, користи се последња сачувана табела и картица каже да је застарела. У Подешавањима можете поставити необавезни прилагођени сервер курсева, са Frankfurter као резервом. Копирај дијагностику у прозору помаже у пријавама грешака и не садржи изабрани текст ни износе.

Besplatno i otvorenog koda pod licencom MIT. Ceo izvorni kod je na GitHub na https://github.com/dairong/highlight-currency-converter, gde možete da pročitate šta ekstenzija radi, prijavite problem ili predložite poboljšanje.

Napomena o Chrome upozorenju pri instalaciji: ako koristite poboljšanu zaštitu, Chrome može da kaže da Enhanced Safe Browsing ne veruje ovom proširenju. To je uobičajeno Google obaveštenje za novog programera u Chrome veb prodavnici, a Google kaže da je za sticanje poverenja obično potrebno nekoliko meseci. To nije nalaz o zlonamernom softveru ili pravilima.
