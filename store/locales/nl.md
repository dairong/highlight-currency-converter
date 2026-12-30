# nl

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Markeer een prijs, klik rechts en zie de omrekening in een kleine kaart. Stel uw standaardvaluta's een keer in.

## Description

Boekt u een hotel in Canadese dollars, een treinkaartje in euro's of een vlucht in yen? Markeer de prijs, klik met de rechtermuisknop en zie hem in uw eigen valuta in een kleine kaart naast uw selectie.

Geen pagina vernieuwen. Geen valutainstelling van de site wijzigen en uw plek in het boekingsproces kwijtraken. Geen omrekentabblad openen en het getal opnieuw typen.

Zo werkt het:

- Markeer een willekeurige prijs en klik met de rechtermuisknop. Het eerste menu-item rekent met één klik om naar uw standaarddoelvaluta en herkent de valuta van de prijs als die wordt vermeld.
- Submenu's bieden andere valuta's in beide richtingen, en de kaart zelf heeft keuzelijsten voor de volledige lijst, dus van valuta wisselen vraagt nooit een tweede rechterklik.
- Stel uw standaardvaluta's voor van en naar een keer in, in het werkbalkvenster of via de kaart. Ze sturen het menu en de sneltoets Ctrl+Shift+Y aan (te wijzigen in Instellingen).
- Als de prijs zijn valuta noemt, zoals C$450 of €525, wordt die automatisch gebruikt. Een kaal $450 gebruikt uw standaard, want op een Canadese site betekent het Canadese dollars.
- Alleen het getal markeren werkt ook: een valutateken tegen de selectie aan, spaties ertussen mogen, wordt opgepikt en de markering groeit om het te omvatten.
- Markeer een heel prijsblok, zoals "$120 per nacht, $840 totaal", en elk bedrag wordt omgerekend.
- Kopieer het resultaat of wissel het paar zonder de pagina te verlaten.

De koersen zijn dagelijkse referentiekoersen van centrale banken via Frankfurter (frankfurter.dev), op elke kaart getoond met hun datum. Ze zijn ideaal om prijzen te vergelijken tijdens het boeken. De koers van uw kaartuitgever zal iets afwijken.

Privacy eerst: het bedrag dat u markeert wordt op uw eigen computer omgerekend en nooit ergens naartoe gestuurd. Er is geen account, geen analyse en geen gegevensverzameling. De extensie vraagt geen permanente toegang tot websites; ze kan haar kaart alleen op een pagina tekenen wanneer u haar daar oproept.

- De werkbalkpopup rekent ook een ingetypt bedrag om en vult het vooraf in vanuit je huidige selectie als die er is. Instellingen toont de door Chrome toegewezen sneltoets, en Sneltoets wijzigen laat je die bewerken of wissen.

- Ondersteunt 30 valuta’s en leest Noord-Amerikaanse en Europese getalformaten. De interface is er in 54 talen, waaronder rechts-naar-links Arabisch, Perzisch en Hebreeuws, en volgt de lichte of donkere modus. Werkt in iframes; op pagina’s waar extensies niet kunnen tekenen, opent de omrekening in een klein popupvenster.

- Koersen worden 20 uur in cache bewaard. Als vernieuwen mislukt, wordt de laatst opgeslagen tabel gebruikt en zegt de kaart dat die verouderd is. In Instellingen kun je een optionele eigen koersserver instellen, met Frankfurter als terugval. Diagnostiek kopiëren in de popup helpt bij foutrapporten en bevat geen gemarkeerde tekst of bedragen.

Gratis en open source onder de MIT-licentie. De volledige broncode staat op GitHub op https://github.com/dairong/highlight-currency-converter, waar u precies kunt lezen wat de extensie doet, een probleem kunt melden of een verbetering kunt voorstellen.

Een opmerking over de installatiewaarschuwing van Chrome: als u verbeterde beveiliging gebruikt, kan Chrome zeggen dat deze extensie niet wordt vertrouwd door Enhanced Safe Browsing. Dat is de standaardmelding van Google voor een nieuwe ontwikkelaar in de Chrome Web Store, en Google zegt dat het opbouwen van vertrouwen meestal enkele maanden duurt. Het is geen bevinding over malware of beleid.
