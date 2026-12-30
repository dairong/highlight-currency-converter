# cs

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Zvýrazněte cenu, klikněte pravým tlačítkem a uvidíte přepočet na malé kartě. Výchozí měny nastavte jednou, měňte je kdykoli.

## Description

Rezervujete hotel s cenami v kanadských dolarech, jízdenku na vlak v eurech nebo letenku v jenech? Zvýrazněte cenu, klikněte pravým tlačítkem a uvidíte ji ve své měně na malé kartě hned vedle výběru.

Žádné obnovování stránky. Žádná změna nastavení měny na webu a ztráta místa v rezervačním procesu. Žádné otevírání karty převodníku a opětovné zadávání čísla.

Jak to funguje:

- Zvýrazněte libovolnou cenu a klikněte pravým tlačítkem. První položka nabídky přepočítá jedním kliknutím na vaši výchozí cílovou měnu a měnu ceny rozpozná, pokud je uvedená.
- Podnabídky nabízejí jiné měny v obou směrech a samotná karta má rozevírací seznamy s úplnou nabídkou, takže změna měny nikdy nevyžaduje druhé kliknutí pravým tlačítkem.
- Jednou nastavte výchozí měny pro přepočet z a na, ve vyskakovacím okně panelu nástrojů nebo na kartě. Řídí nabídku i klávesovou zkratku Ctrl+Shift+Y (lze změnit v Nastavení).
- Pokud cena uvádí svou měnu, například C$450 nebo €525, použije se automaticky. Samotné $450 použije vaše výchozí nastavení, protože na kanadském webu znamená kanadské dolary.
- Funguje i zvýraznění pouze čísla: značka měny, která se výběru dotýká, klidně i s mezerami, se rozpozná a zvýraznění se rozšíří, aby ji zahrnovalo.
- Zvýrazněte celý cenový blok, například "$120 za noc, $840 celkem", a každá částka se přepočítá.
- Zkopírujte výsledek nebo prohoďte pár bez opuštění stránky.

Kurzy jsou denní referenční kurzy centrálních bank získávané prostřednictvím služby Frankfurter (frankfurter.dev) a na každé kartě se zobrazují s datem. Jsou ideální pro porovnávání cen při rezervaci. Kurz vydavatele vaší karty se bude trochu lišit.

Soukromí na prvním místě: zvýrazněná částka se přepočítává na vašem počítači a nikdy se nikam neodesílá. Žádný účet, žádná analytika a žádné shromažďování dat. Rozšíření nežádá o trvalý přístup k webům; svou kartu může na stránce vykreslit jen tehdy, když je tam vyvoláte.

- Vyskakovací okno na panelu nástrojů převede i zadanou částku a předvyplní ji z aktuálního výběru, pokud existuje. Nastavení ukazuje zkratku přiřazenou Chromem a Změnit zkratku umožňuje ji upravit nebo vymazat.

- Podporuje 30 měn a čte severoamerické i evropské formáty čísel. Rozhraní je v 54 jazycích, včetně arabštiny, perštiny a hebrejštiny zprava doleva, a sleduje světlý nebo tmavý režim. Funguje v iframe; na stránkách, kde rozšíření nemohou kreslit, se převod otevře v malém vyskakovacím okně.

- Kurzy se ukládají do mezipaměti na 20 hodin. Pokud obnovení selže, použije se poslední uložená tabulka a karta označí, že je zastaralá. V Nastavení lze zadat volitelný vlastní server kurzů, se zálohou Frankfurter. Kopírovat diagnostiku v okně pomáhá při hlášení chyb a neobsahuje vybraný text ani částky.

Zdarma a s otevřeným zdrojovým kódem pod licencí MIT. Úplný zdrojový kód je na GitHubu na adrese https://github.com/dairong/highlight-currency-converter, kde si můžete přesně přečíst, co rozšíření dělá, nahlásit problém nebo navrhnout vylepšení.

Poznámka k upozornění Chromu při instalaci: pokud používáte vylepšenou ochranu, Chrome může uvést, že toto rozšíření není důvěryhodné pro Enhanced Safe Browsing. Jde o standardní oznámení Googlu pro nového vývojáře v Chrome Web Store a Google uvádí, že vybudování důvěry obvykle trvá několik měsíců. Nejde o zjištění malwaru ani porušení zásad.
