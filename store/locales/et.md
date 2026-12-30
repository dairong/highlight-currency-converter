# et

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Tõsta hind esile, tee paremklõps ja näe teisendust väikesel kaardil. Vali vaikevaluutad korra, muuda neid igal ajal.

## Description

Kas broneerid hotelli, mille hinnad on Kanada dollarites, rongipiletit eurodes või lennupiletit jeenides? Tõsta hind esile, tee paremklõps ja näe seda oma valuutas väikesel kaardil otse valiku kõrval.

Lehte ei pea uuesti laadima. Saidi valuutaseadet ei pea vahetama ja broneerimisel oma kohta kaotama. Teisendaja vahelehte ei pea avama ega arvu uuesti sisestama.

Kuidas see toimib:

- Tõsta ükskõik milline hind esile ja tee paremklõps. Esimene menüüvalik teisendab ühe klõpsuga sinu vaikimisi sihtvaluutasse, tuvastades hinna valuuta, kui see on nimetatud.
- Alammenüüd pakuvad teisi valuutasid mõlemas suunas ja kaardil endal on kogu loendi rippmenüüd, nii et valuuta vahetamiseks pole kunagi vaja teist paremklõpsu.
- Vali vaikevaluutad, millest ja millisesse teisendada, ühe korra tööriistariba hüpikaknas või kaardilt. Need juhivad menüüd ja klaviatuuri kiirklahvi Ctrl+Shift+Y (saab muuta Seadetes).
- Kui hind nimetab oma valuuta, näiteks C$450 või €525, kasutatakse seda automaatselt. Lihtne $450 kasutab sinu vaikevalikut, sest Kanada saidil tähendab see Kanada dollareid.
- Ka ainult numbri esiletõstmine toimib: valuutamärk, mis puudutab valikut, ka tühikute korral, võetakse kaasa ja esiletõst laieneb seda hõlmama.
- Tõsta esile terve hinnaplokk, näiteks "$120 öö kohta, $840 kokku", ja iga arv teisendatakse.
- Kopeeri tulemus või vaheta paar lehelt lahkumata.

Kursid on keskpankade igapäevased viitekursid teenuse Frankfurter (frankfurter.dev) kaudu ja neid näidatakse igal kaardil koos kuupäevaga. Need sobivad suurepäraselt hindade võrdlemiseks broneerimise ajal. Sinu kaardi väljastaja kurss erineb veidi.

Privaatsus ennekõike: esiletõstetud summa teisendatakse sinu enda arvutis ja seda ei saadeta kuhugi. Kontot, analüütikat ega andmekogumist ei ole. Laiendus ei küsi veebisaitidele püsivat juurdepääsu; see saab oma kaardi lehele joonistada ainult siis, kui sa selle seal käivitad.

- Tööriistariba hüpikaken teisendab ka sisestatud summa ja täidab selle eelnevalt praegusest valikust, kui see on olemas. Seaded näitavad Chrome’i määratud kiirklahvi ja Muuda kiirklahvi võimaldab seda muuta või kustutada.

- Toetab 30 valuutat ning loeb Põhja-Ameerika ja Euroopa arvuvorminguid. Liides on 54 keeles, sealhulgas paremalt vasakule araabia, pärsia ja heebrea, ning järgib heledat või tumedat režiimi. Töötab iframe’ides; lehtedel, kus laiendused ei saa joonistada, avaneb teisendus väikeses hüpikaknas.

- Kursid salvestatakse vahemällu 20 tunniks. Kui värskendamine ebaõnnestub, kasutatakse viimati salvestatud tabelit ja kaart märgib selle vananenuks. Seadetes saab määrata valikulise kohandatud kursiserveri, varuks Frankfurter. Kopeeri diagnostika hüpikaknas aitab veateadete puhul ega sisalda valitud teksti ega summasid.

Tasuta ja avatud lähtekoodiga MIT-litsentsi alusel. Kogu lähtekood on GitHubis aadressil https://github.com/dairong/highlight-currency-converter, kus saad täpselt lugeda, mida laiendus teeb, teatada probleemist või pakkuda välja täiustuse.

Märkus Chrome'i installihoiatuse kohta: kui kasutate täiustatud kaitset, võib Chrome öelda, et Enhanced Safe Browsing ei usalda seda laiendust. See on Google'i tavaline teade uue Chrome Web Store'i arendaja kohta ja Google ütleb, et usalduse kujunemine võtab tavaliselt paar kuud. See ei ole pahavara ega reeglite rikkumise tuvastamine.
