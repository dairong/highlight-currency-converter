# ro

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Selectați un preț, faceți clic dreapta și vedeți-l convertit într-un card mic. Setați valutele implicite o dată.

## Description

Rezervați un hotel cu preț în dolari canadieni, un bilet de tren în euro sau un zbor în yeni? Selectați prețul, faceți clic dreapta și vedeți-l în valuta dvs. într-un card mic chiar lângă selecție.

Fără reîncărcarea paginii. Fără schimbarea setării de valută a site-ului și pierderea locului în procesul de rezervare. Fără deschiderea unei file cu convertor și tastarea din nou a numărului.

Cum funcționează:

- Selectați un preț și faceți clic dreapta. Primul element din meniu convertește într-un singur clic în valuta dvs. țintă implicită, detectând valuta prețului atunci când acesta o numește.
- Submeniurile oferă alte valute în ambele direcții, iar cardul are liste derulante pentru lista completă, astfel încât schimbarea valutelor nu necesită niciodată un al doilea clic dreapta.
- Setați o dată valutele implicite din care și în care convertiți, în fereastra pop-up a barei de instrumente sau din card. Ele controlează meniul și scurtătura Ctrl+Shift+Y (poate fi schimbată în Setări).
- Dacă prețul își numește valuta, cum ar fi C$450 sau €525, aceasta este folosită automat. Un simplu $450 folosește valuta implicită, deoarece pe un site canadian înseamnă dolari canadieni.
- Funcționează și dacă selectați doar numărul: un marcaj de valută lipit de selecție, spații permise, este preluat, iar selecția se extinde pentru a-l include.
- Selectați un întreg bloc de preț, cum ar fi "$120 pe noapte, $840 total", și fiecare sumă este convertită.
- Copiați rezultatul sau inversați perechea fără a părăsi pagina.

Cursurile sunt cursuri zilnice de referință de la bănci centrale prin Frankfurter (frankfurter.dev), afișate cu data lor pe fiecare card. Sunt ideale pentru compararea prețurilor în timpul rezervării. Cursul emitentului cardului dvs. va diferi puțin.

Confidențialitatea pe primul loc: suma selectată este convertită pe computerul dvs. și nu este trimisă niciodată nicăieri. Nu există cont, analiză sau colectare de date. Extensia nu cere acces permanent la site-uri; își poate afișa cardul pe o pagină doar când o invocați acolo.

- Fereastra pop-up din bara de instrumente convertește și o sumă tastată și o completează în prealabil din selecția curentă, dacă există. Setările arată comanda rapidă atribuită de Chrome, iar Schimbă comanda rapidă permite editarea sau ștergerea ei.

- Acceptă 30 de monede și citește formate numerice nord-americane și europene. Interfața este în 54 de limbi, inclusiv arabă, persană și ebraică de la dreapta la stânga, și urmează modul luminos sau întunecat. Funcționează în iframe; pe paginile unde extensiile nu pot desena, conversia se deschide într-o fereastră pop-up mică.

- Ratele sunt stocate în cache 20 de ore. Dacă actualizarea eșuează, se folosește ultimul tabel salvat, iar cardul spune că este învechit. În Setări puteți seta un server de rate personalizat opțional, cu Frankfurter ca rezervă. Copiază diagnosticul în fereastră ajută la raportarea erorilor și nu conține text selectat sau sume.

Gratuit și cu sursă deschisă sub licența MIT. Codul sursă complet este pe GitHub la https://github.com/dairong/highlight-currency-converter, unde puteți citi exact ce face extensia, raporta o problemă sau sugera o îmbunătățire.

O notă despre avertismentul de instalare din Chrome: dacă utilizați protecția îmbunătățită, Chrome poate spune că această extensie nu este considerată de încredere de Enhanced Safe Browsing. Acesta este anunțul obișnuit al Google pentru un dezvoltator nou în Chrome Web Store, iar Google spune că încrederea se stabilește, în general, în câteva luni. Nu este o constatare privind programe malware sau politici.
