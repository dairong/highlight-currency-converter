# sk

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Zvýraznite cenu, kliknite pravým tlačidlom a uvidíte prepočet na malej karte. Predvolené meny nastavte raz, meňte ich kedykoľvek.

## Description

Rezervujete hotel s cenami v kanadských dolároch, cestovný lístok na vlak v eurách alebo letenku v jenoch? Zvýraznite cenu, kliknite pravým tlačidlom a uvidíte ju vo svojej mene na malej karte hneď vedľa výberu.

Žiadne obnovenie stránky. Žiadna zmena nastavenia meny na webe a strata miesta v rezervačnom procese. Žiadne otváranie karty prevodníka a opätovné zadávanie čísla.

Ako to funguje:

- Zvýraznite ľubovoľnú cenu a kliknite pravým tlačidlom. Prvá položka ponuky jedným kliknutím prepočíta na vašu predvolenú cieľovú menu a zistí menu ceny, ak ju cena uvádza.
- Podponuky ponúkajú iné meny v oboch smeroch a samotná karta má rozbaľovacie zoznamy s úplnou ponukou, takže zmena meny nikdy nevyžaduje druhé kliknutie pravým tlačidlom.
- Raz nastavte predvolené meny pre prepočet z a na, vo vyskakovacom okne panela nástrojov alebo na karte. Riadi ponuku aj klávesovú skratku Ctrl+Shift+Y (možno zmeniť v Nastaveniach).
- Ak cena uvádza svoju menu, napríklad C$450 alebo €525, použije sa automaticky. Samotné $450 použije vaše predvolené nastavenie, pretože na kanadskom webe znamená kanadské doláre.
- Funguje aj zvýraznenie len čísla: značka meny dotýkajúca sa výberu, medzery sú povolené, sa prevezme a zvýraznenie sa rozšíri tak, aby ju zahrnulo.
- Zvýraznite celý cenový blok, napríklad "$120 za noc, $840 celkom", a každá suma sa prepočíta.
- Skopírujte výsledok alebo vymeňte pár bez opustenia stránky.

Kurzy sú denné referenčné kurzy centrálnych bánk získavané prostredníctvom služby Frankfurter (frankfurter.dev) a na každej karte sa zobrazujú s dátumom. Sú ideálne na porovnávanie cien pri rezervácii. Kurz vydavateľa vašej karty sa bude trochu líšiť.

Súkromie na prvom mieste: zvýraznená suma sa prepočítava na vašom počítači a nikdy sa nikam neodosiela. Žiadny účet, žiadna analytika a žiadne zhromažďovanie údajov. Rozšírenie nežiada o trvalý prístup k webom; svoju kartu môže na stránke vykresliť len vtedy, keď ho tam vyvoláte.

- Vyskakovacie okno na paneli nástrojov prevedie aj zadanú sumu a predvyplní ju z aktuálneho výberu, ak existuje. Nastavenia ukazujú skratku priradenú Chromom a Zmeniť skratku umožňuje ju upraviť alebo vymazať.

- Podporuje 30 mien a číta severoamerické aj európske formáty čísel. Rozhranie je v 54 jazykoch, vrátane arabčiny, perzštiny a hebrejčiny sprava doľava, a sleduje svetlý alebo tmavý režim. Funguje v iframe; na stránkach, kde rozšírenia nemôžu kresliť, sa prevod otvorí v malom vyskakovacom okne.

- Kurzy sa ukladajú do vyrovnávacej pamäte na 20 hodín. Ak obnovenie zlyhá, použije sa posledná uložená tabuľka a karta označí, že je zastaraná. V Nastaveniach možno zadať voliteľný vlastný server kurzov, so zálohou Frankfurter. Kopírovať diagnostiku v okne pomáha pri hlásení chýb a neobsahuje vybraný text ani sumy.

Zadarmo a s otvoreným zdrojovým kódom pod licenciou MIT. Úplný zdrojový kód je na GitHube na adrese https://github.com/dairong/highlight-currency-converter, kde si môžete presne prečítať, čo rozšírenie robí, nahlásiť problém alebo navrhnúť vylepšenie.

Poznámka k upozorneniu Chromu pri inštalácii: ak používate rozšírenú ochranu, Chrome môže uviesť, že toto rozšírenie nie je dôveryhodné pre Enhanced Safe Browsing. Ide o štandardné oznámenie Googlu pre nového vývojára v Internetovom obchode Chrome a Google uvádza, že vybudovanie dôvery zvyčajne trvá niekoľko mesiacov. Nejde o zistenie malvéru ani porušenia pravidiel.
