# ca

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Ressalta un preu, fes clic dret i veu la conversió en una targeta petita. Defineix les monedes per defecte una vegada.

## Description

Reserves un hotel en dòlars canadencs, un bitllet de tren en euros o un vol en iens? Ressalta el preu, fes clic dret i veu-lo en la teva moneda en una targeta petita al costat de la selecció.

Sense recarregar la pàgina. Sense canviar la moneda del lloc i perdre el lloc en el procés de reserva. Sense obrir una pestanya de conversor i tornar a escriure el número.

Com funciona:

- Ressalta qualsevol preu i fes clic dret. La primera opció del menú converteix amb un clic a la teva moneda de destí per defecte, detectant la moneda del preu quan l'indica.
- Els submenús ofereixen altres monedes en ambdues direccions, i la targeta té desplegables amb la llista completa, de manera que canviar de moneda mai exigeix un segon clic dret.
- Defineix una vegada les teves monedes per defecte d'origen i destí, a la finestra de la barra d'eines o des de la targeta. Controlen el menú i la drecera de teclat Ctrl+Shift+Y (es pot canviar a Configuració).
- Si el preu indica la moneda, com C$450 o €525, s'usa automàticament. Un $450 sense més usa la teva moneda per defecte, perquè en un lloc canadenc significa dòlars canadencs.
- Ressaltar només el número també funciona: un símbol de moneda que toca la selecció, encara que hi hagi espais, es detecta i el ressaltat s'amplia per incloure'l.
- Ressalta un bloc de preu sencer, com «$120 per nit, $840 en total», i es converteix cada xifra.
- Copia el resultat o intercanvia la parella sense sortir de la pàgina.

Els tipus són tipus de referència diaris de bancs centrals a través de Frankfurter (frankfurter.dev), mostrats amb la data a cada targeta. Són ideals per comparar preus mentre reserves. El tipus de l'emissor de la teva targeta diferirà una mica.

Privadesa primer: l'import que ressaltes es converteix al teu ordinador i mai s'envia enlloc. No hi ha compte, ni analítica, ni recollida de dades. L'extensió no demana accés permanent als llocs; només pot dibuixar la seva targeta en una pàgina quan la invoques allà.

- La finestra de la barra d’eines també converteix una quantitat que escriviu i l’omple prèviament des de la selecció actual si n’hi ha. Configuració mostra la drecera assignada per Chrome, i Canvia la drecera permet editar-la o esborrar-la.

- Admet 30 monedes i llegeix formats numèrics nord-americans i europeus. La interfície és en 54 idiomes, inclosos àrab, persa i hebreu de dreta a esquerra, i segueix el mode clar o fosc. Funciona en iframes; en pàgines on les extensions no poden dibuixar, la conversió s’obre en una finestra petita.

- Els tipus es desen a la memòria cau 20 hores. Si l’actualització falla, s’usa l’última taula desada i la targeta indica que és antiga. A Configuració podeu definir un servidor de tipus personalitzat opcional, amb Frankfurter com a reserva. Copia els diagnòstics a la finestra ajuda en informes d’errors i no conté text seleccionat ni quantitats.

Gratuïta i de codi obert amb llicència MIT. El codi font complet és a GitHub a https://github.com/dairong/highlight-currency-converter, on pots llegir exactament què fa l'extensió, informar d'un problema o suggerir una millora.

Nota sobre l'avís d'instal·lació de Chrome: si utilitzeu la protecció millorada, Chrome pot dir que Enhanced Safe Browsing no confia en aquesta extensió. És l'avís habitual de Google per a un desenvolupador nou de Chrome Web Store, i Google diu que la confiança sol trigar uns quants mesos a establir-se. No és una detecció de programari maliciós ni de polítiques.
