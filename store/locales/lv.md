# lv

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Iezīmējiet cenu, noklikšķiniet ar labo pogu un skatiet pārrēķinu mazā kartītē. Izvēlieties noklusējuma valūtas, mainiet jebkad.

## Description

Vai rezervējat viesnīcu, kuras cenas ir Kanādas dolāros, vilciena biļeti eiro vai lidmašīnas biļeti jenās? Iezīmējiet cenu, noklikšķiniet ar labo pogu un skatiet to savā valūtā mazā kartītē tieši blakus iezīmējumam.

Lapa nav jāielādē no jauna. Nav jāmaina vietnes valūtas iestatījums un jāzaudē vieta rezervēšanas procesā. Nav jāatver pārrēķinātāja cilne un skaitlis jāievada vēlreiz.

Kā tas darbojas:

- Iezīmējiet jebkuru cenu un noklikšķiniet ar labo pogu. Pirmais izvēlnes vienums ar vienu klikšķi pārrēķina uz jūsu noklusējuma mērķa valūtu, atpazīstot cenas valūtu, ja tā ir norādīta.
- Apakšizvēlnes piedāvā citas valūtas abos virzienos, un pašā kartītē ir nolaižamie saraksti ar visām valūtām, tāpēc valūtas maiņai nekad nav vajadzīgs otrs labās pogas klikšķis.
- Vienreiz izvēlieties noklusējuma valūtas, no kuras un uz kuru pārrēķināt, rīkjoslas uznirstošajā logā vai kartītē. Tās nosaka izvēlni un tastatūras īsinājumtaustiņu Ctrl+Shift+Y (var mainīt Iestatījumos).
- Ja cenā ir norādīta tās valūta, piemēram, C$450 vai €525, tā tiek izmantota automātiski. Vienkāršs $450 izmanto jūsu noklusējumu, jo Kanādas vietnē tas nozīmē Kanādas dolārus.
- Darbojas arī tikai skaitļa iezīmēšana: valūtas apzīmējums blakus atlasei, arī ar atstarpēm starpā, tiek atpazīts, un iezīmējums paplašinās, lai to iekļautu.
- Iezīmējiet visu cenas bloku, piemēram, "$120 par nakti, $840 kopā", un katrs skaitlis tiks pārrēķināts.
- Nokopējiet rezultātu vai apmainiet pāri, nepametot lapu.

Kursi ir centrālo banku ikdienas atsauces kursi, kas iegūti, izmantojot Frankfurter (frankfurter.dev), un katrā kartītē tie tiek rādīti ar datumu. Tie ir ideāli piemēroti cenu salīdzināšanai rezervēšanas laikā. Jūsu kartes izdevēja kurss nedaudz atšķirsies.

Privātums pirmajā vietā: iezīmētā summa tiek pārrēķināta jūsu datorā un nekad netiek nekur nosūtīta. Nav konta, analītikas un datu vākšanas. Paplašinājums neprasa pastāvīgu piekļuvi vietnēm; tas var uzzīmēt savu kartīti lapā tikai tad, kad to tur izsaucat.

- Rīkjoslas uznirstošais logs konvertē arī ievadītu summu un iepriekš aizpilda to no pašreizējās atlases, ja tāda ir. Iestatījumi rāda Chrome piešķirto īsinājumtaustiņu, un Mainīt īsinājumtaustiņu ļauj to rediģēt vai notīrīt.

- Atbalsta 30 valūtas un lasa Ziemeļamerikas un Eiropas skaitļu formātus. Saskarne ir 54 valodās, tostarp arābu, persiešu un ivritā no labās uz kreiso, un atbilst gaišajam vai tumšajam režīmam. Darbojas iframe; lapās, kur paplašinājumi nevar zīmēt, konvertēšana atveras mazā uznirstošā logā.

- Kursi tiek kešoti 20 stundas. Ja atsvaidzināšana neizdodas, tiek izmantota pēdējā saglabātā tabula un karte norāda, ka tā ir novecojusi. Iestatījumos var norādīt neobligātu pielāgotu kursu serveri, ar Frankfurter kā rezerves variantu. Kopēt diagnostiku logā palīdz kļūdu ziņojumos un nesatur atlasītu tekstu vai summas.

Bezmaksas un ar atvērtu pirmkodu saskaņā ar MIT licenci. Viss pirmkods ir pieejams GitHub vietnē https://github.com/dairong/highlight-currency-converter, kur varat precīzi izlasīt, ko paplašinājums dara, ziņot par problēmu vai ierosināt uzlabojumu.

Piezīme par Chrome instalēšanas brīdinājumu: ja izmantojat uzlabotu aizsardzību, Chrome var pateikt, ka Enhanced Safe Browsing neuzticas šim paplašinājumam. Tas ir Google parastais paziņojums par jaunu Chrome interneta veikala izstrādātāju, un Google norāda, ka uzticības izveide parasti prasa dažus mēnešus. Tas nav konstatējums par ļaunprogrammatūru vai noteikumu pārkāpumu.
