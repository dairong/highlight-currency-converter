# sl

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Označite ceno, kliknite z desno tipko in jo vidite pretvorjeno na majhni kartici. Privzeti valuti nastavite enkrat.

## Description

Rezervirate hotel s ceno v kanadskih dolarjih, vozovnico za vlak v evrih ali let v jenih? Označite ceno, kliknite z desno tipko in jo vidite v svoji valuti na majhni kartici tik ob izbiri.

Brez osveževanja strani. Brez spreminjanja nastavitve valute na spletnem mestu in izgube mesta v postopku rezervacije. Brez odpiranja zavihka s pretvornikom in ponovnega vnašanja številke.

Kako deluje:

- Označite ceno in kliknite z desno tipko. Prva postavka menija z enim klikom pretvori v vašo privzeto ciljno valuto in zazna valuto cene, kadar jo cena navaja.
- Podmeniji ponujajo druge valute v obe smeri, kartica pa ima spustna seznama za celoten seznam, zato za spremembo valut nikoli ne potrebujete drugega desnega klika.
- Privzeti valuti za pretvorbo iz in v nastavite enkrat, v pojavnem oknu orodne vrstice ali s kartice. Upravljata meni in bližnjico Ctrl+Shift+Y (lahko spremenite v Nastavitvah).
- Če cena navaja valuto, na primer C$450 ali €525, se ta uporabi samodejno. Goli $450 uporabi vašo privzeto valuto, ker na kanadskem spletnem mestu pomeni kanadske dolarje.
- Deluje tudi, če označite samo številko: oznaka valute, ki se dotika izbire, presledki so dovoljeni, se prevzame in označitev se razširi, da jo vključi.
- Označite celoten blok s ceno, na primer "$120 na noč, skupaj $840", in pretvorijo se vse številke.
- Rezultat kopirajte ali par zamenjajte, ne da bi zapustili stran.

Tečaji so dnevni referenčni tečaji centralnih bank prek Frankfurter (frankfurter.dev) in so na vsaki kartici prikazani z datumom. Idealni so za primerjavo cen med rezervacijo. Tečaj izdajatelja vaše kartice se bo nekoliko razlikoval.

Zasebnost je na prvem mestu: označeni znesek se pretvori na vašem računalniku in se nikoli ne pošlje nikamor. Ni računa, ni analitike in ni zbiranja podatkov. Razširitev ne zahteva stalnega dostopa do spletnih mest; kartico lahko prikaže na strani le, ko jo tam prikličete.

- Pojavno okno orodne vrstice pretvori tudi vneseni znesek in ga vnaprej izpolni iz trenutnega izbora, če obstaja. Nastavitve pokažejo bližnjico, ki jo je dodelil Chrome, Spremeni bližnjico pa omogoča urejanje ali brisanje.

- Podpira 30 valut in bere severnoameriške ter evropske oblike števil. Vmesnik je v 54 jezikih, vključno z arabščino, perzijščino in hebrejščino z desne proti levi, ter sledi svetlemu ali temnemu načinu. Deluje v iframe; na straneh, kjer razširitve ne morejo risati, se pretvorba odpre v majhnem pojavnem oknu.

- Tečaji so v predpomnilniku 20 ur. Če osvežitev ne uspe, se uporabi zadnja shranjena tabela in kartica pove, da je zastarela. V Nastavitvah lahko nastavite neobvezni strežnik tečajev po meri, s Frankfurterjem kot rezervo. Kopiraj diagnostiko v oknu pomaga pri poročilih o napakah in ne vsebuje izbranega besedila ali zneskov.

Brezplačno in odprtokodno pod licenco MIT. Celotna izvorna koda je na GitHub na https://github.com/dairong/highlight-currency-converter, kjer lahko preberete, kaj razširitev počne, prijavite težavo ali predlagate izboljšavo.

Opomba o opozorilu Chroma ob namestitvi: če uporabljate izboljšano zaščito, lahko Chrome sporoči, da Enhanced Safe Browsing tej razširitvi ne zaupa. To je običajno Googlovo obvestilo za novega razvijalca v spletni trgovini Chrome, Google pa pravi, da vzpostavitev zaupanja običajno traja nekaj mesecev. To ni ugotovitev o zlonamerni programski opremi ali pravilnikih.
