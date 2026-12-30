# pl

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Zaznacz cenę, kliknij prawym przyciskiem i zobacz przeliczenie na karcie. Ustaw waluty domyślne raz, zmieniaj w każdej chwili.

## Description

Rezerwujesz hotel z cenami w dolarach kanadyjskich, bilet kolejowy w euro albo bilet lotniczy w jenach? Zaznacz cenę, kliknij prawym przyciskiem i zobacz ją w swojej walucie na małej karcie tuż obok zaznaczenia.

Bez odświeżania strony. Bez zmiany ustawienia waluty w witrynie i utraty miejsca w procesie rezerwacji. Bez otwierania karty konwertera i ponownego wpisywania liczby.

Jak to działa:

- Zaznacz dowolną cenę i kliknij prawym przyciskiem. Pierwsza pozycja menu jednym kliknięciem przelicza na Twoją domyślną walutę docelową, rozpoznając walutę ceny, gdy jest podana.
- Podmenu oferują inne waluty w obu kierunkach, a sama karta ma listy rozwijane z pełną listą, więc zmiana waluty nigdy nie wymaga drugiego kliknięcia prawym przyciskiem.
- Raz ustaw domyślne waluty przeliczania z i na, w wyskakującym oknie paska narzędzi lub na karcie. Sterują one menu i skrótem klawiaturowym Ctrl+Shift+Y.
- Jeśli cena podaje swoją walutę, na przykład C$450 lub €525, jest ona używana automatycznie. Samo $450 używa ustawienia domyślnego, ponieważ w kanadyjskiej witrynie oznacza dolary kanadyjskie.
- Działa też zaznaczenie samej liczby: oznaczenie waluty stykające się z zaznaczeniem, także z odstępami, jest wykrywane, a zaznaczenie rozszerza się, aby je objąć.
- Zaznacz cały blok cenowy, na przykład "$120 za noc, $840 łącznie", a każda kwota zostanie przeliczona.
- Kopiuj wynik lub zamień parę bez opuszczania strony.

Kursy to dzienne kursy referencyjne banków centralnych pobierane za pośrednictwem Frankfurter (frankfurter.dev), pokazywane z datą na każdej karcie. Są idealne do porównywania cen podczas rezerwacji. Kurs wystawcy Twojej karty będzie się nieco różnić.

Prywatność przede wszystkim: zaznaczona kwota jest przeliczana na Twoim komputerze i nigdy nigdzie nie jest wysyłana. Nie ma konta, analityki ani zbierania danych. Rozszerzenie nie prosi o stały dostęp do witryn; może narysować swoją kartę na stronie tylko wtedy, gdy je tam wywołasz.

Bezpłatne i otwarte oprogramowanie na licencji MIT. Pełny kod źródłowy jest dostępny w serwisie GitHub pod adresem https://github.com/dairong/highlight-currency-converter, gdzie możesz dokładnie przeczytać, co robi rozszerzenie, zgłosić problem lub zaproponować ulepszenie.
