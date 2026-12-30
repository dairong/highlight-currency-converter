# fi

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Korosta hinta, napsauta oikealla ja näe muunnos pienessä kortissa. Valitse oletusvaluutat kerran, vaihda milloin tahansa.

## Description

Varaatko hotellia, jonka hinnat ovat Kanadan dollareina, junalippua euroina tai lentolippua jeneinä? Korosta hinta, napsauta hiiren kakkospainikkeella ja näe se omassa valuutassasi pienessä kortissa aivan valintasi vieressä.

Sivua ei tarvitse ladata uudelleen. Sivun valuutta-asetusta ei tarvitse vaihtaa ja menettää paikkaasi varausvaiheissa. Muunninvälilehteä ei tarvitse avata ja kirjoittaa lukua uudelleen.

Näin se toimii:

- Korosta mikä tahansa hinta ja napsauta hiiren kakkospainikkeella. Ensimmäinen valikkokohta muuntaa yhdellä napsautuksella oletuskohdevaluuttaasi ja tunnistaa hinnan valuutan, kun se on ilmoitettu.
- Alivalikot tarjoavat muita valuuttoja molempiin suuntiin, ja itse kortissa on pudotusvalikot koko luettelolle, joten valuutan vaihtaminen ei koskaan vaadi toista kakkospainikkeen napsautusta.
- Valitse kerran oletusvaluuttasi muunnokselle mistä ja mihin, työkalupalkin ponnahdusikkunassa tai kortista. Ne ohjaavat valikkoa ja näppäimistön pikanäppäintä Ctrl+Shift+Y (voidaan muuttaa Asetuksissa).
- Jos hinta ilmoittaa valuuttansa, kuten C$450 tai €525, sitä käytetään automaattisesti. Pelkkä $450 käyttää oletustasi, koska kanadalaisella sivustolla se tarkoittaa Kanadan dollareita.
- Pelkän luvun korostaminenkin toimii: valintaa koskettava valuuttamerkki, välilyönnitkin sallien, poimitaan mukaan ja korostus laajenee kattamaan sen.
- Korosta kokonainen hintalohko, kuten "$120 per yö, $840 yhteensä", niin jokainen luku muunnetaan.
- Kopioi tulos tai vaihda pari keskenään poistumatta sivulta.

Kurssit ovat keskuspankkien päivittäisiä viitekursseja Frankfurter-palvelun (frankfurter.dev) kautta, ja ne näytetään päivämäärineen jokaisessa kortissa. Ne sopivat erinomaisesti hintojen vertailuun varausta tehdessäsi. Kortinmyöntäjäsi kurssi poikkeaa niistä hieman.

Yksityisyys ensin: korostamasi summa muunnetaan omalla tietokoneellasi eikä sitä lähetetä minnekään. Ei tiliä, ei analytiikkaa eikä tiedonkeruuta. Laajennus ei pyydä pysyvää pääsyä verkkosivustoille; se voi piirtää korttinsa sivulle vain, kun kutsut sen siellä.

- Työkalurivin ponnahdusikkuna muuntaa myös kirjoittamasi summan ja täyttää sen etukäteen nykyisestä valinnastasi, jos sellainen on. Asetukset näyttävät Chromen määrittämän pikanäppäimen, ja Vaihda pikanäppäin antaa muokata tai tyhjentää sen.

- Tukee 30 valuuttaa ja lukee pohjoisamerikkalaisia ja eurooppalaisia lukumuotoja. Käyttöliittymä on 54 kielellä, mukaan lukien oikealta vasemmalle arabia, persia ja heprea, ja seuraa vaaleaa tai tummaa tilaa. Toimii iframeissa; sivuilla, joilla laajennukset eivät voi piirtää, muunnos avautuu pieneen ponnahdusikkunaan.

- Kurssit välimuistitetaan 20 tunniksi. Jos päivitys epäonnistuu, käytetään viimeksi tallennettua taulukkoa ja kortti kertoo sen olevan vanhentunut. Asetuksissa voit määrittää valinnaisen oman kurssipalvelimen, varalla Frankfurter. Kopioi diagnostiikka ponnahdusikkunassa auttaa virheraporteissa eikä sisällä valittua tekstiä tai summia.

Ilmainen ja avoimen lähdekoodin MIT-lisenssillä. Koko lähdekoodi on GitHub-palvelussa osoitteessa https://github.com/dairong/highlight-currency-converter, jossa voit lukea tarkasti, mitä laajennus tekee, ilmoittaa ongelmasta tai ehdottaa parannusta.

Huomautus Chromen asennusvaroituksesta: jos käytät tehostettua suojausta, Chrome voi sanoa, ettei Enhanced Safe Browsing luota tähän laajennukseen. Tämä on Googlen tavallinen ilmoitus uudesta Chrome Web Store -kehittäjästä, ja Googlen mukaan luottamuksen syntyminen kestää yleensä muutaman kuukauden. Kyse ei ole haittaohjelma- tai käytäntölöydöksestä.
