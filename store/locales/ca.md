# ca

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

Ressalta un preu, fes clic dret i veu la conversió en una targeta petita. Defineix les monedes per defecte una vegada.

## Description

Reserves un hotel en dòlars canadencs, un bitllet de tren en euros o un vol en iens? Ressalta el preu, fes clic dret i veu-lo en la teva moneda en una targeta petita al costat de la selecció.

Sense recarregar la pàgina. Sense canviar la moneda del lloc i perdre el lloc en el procés de reserva. Sense obrir una pestanya de conversor i tornar a escriure el número.

Com funciona:

- Ressalta qualsevol preu i fes clic dret. La primera opció del menú converteix amb les teves monedes per defecte, per exemple CAD a USD, amb un clic.
- Els submenús ofereixen altres monedes en ambdues direccions, i la targeta té desplegables amb la llista completa, de manera que canviar de moneda mai exigeix un segon clic dret.
- Defineix una vegada les teves monedes per defecte d'origen i destí, a la finestra de la barra d'eines o des de la targeta. Controlen el menú i la drecera de teclat Ctrl+Shift+Y.
- Si el preu indica la moneda, com C$450 o €525, s'usa automàticament. Un $450 sense més usa la teva moneda per defecte, perquè en un lloc canadenc significa dòlars canadencs.
- Ressalta un bloc de preu sencer, com «$120 per nit, $840 en total», i es converteix cada xifra.
- Copia el resultat o intercanvia la parella sense sortir de la pàgina.

Els tipus són tipus de referència diaris de bancs centrals a través de Frankfurter (frankfurter.dev), mostrats amb la data a cada targeta. Són ideals per comparar preus mentre reserves. El tipus de l'emissor de la teva targeta diferirà una mica.

Privadesa primer: l'import que ressaltes es converteix al teu ordinador i mai s'envia enlloc. No hi ha compte, ni analítica, ni recollida de dades. L'extensió no demana accés permanent als llocs; només pot dibuixar la seva targeta en una pàgina quan la invoques allà.

Gratuïta i de codi obert amb llicència MIT. El codi font complet és a GitHub a https://github.com/dairong/highlight-currency-converter, on pots llegir exactament què fa l'extensió, informar d'un problema o suggerir una millora.
