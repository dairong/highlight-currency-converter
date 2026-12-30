# de

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Preis markieren, rechtsklicken, Umrechnung in kleiner Karte sehen. Standardwährungen einmal festlegen, jederzeit ändern.

## Description

Sie buchen ein Hotel in kanadischen Dollar, eine Zugfahrkarte in Euro oder einen Flug in Yen? Markieren Sie den Preis, klicken Sie mit der rechten Maustaste und sehen Sie ihn in Ihrer eigenen Währung in einer kleinen Karte direkt neben Ihrer Auswahl.

Kein Neuladen der Seite. Kein Umschalten der Währungseinstellung der Website, bei dem Sie Ihre Stelle im Buchungsablauf verlieren. Kein Öffnen eines Umrechner-Tabs und erneutes Eintippen der Zahl.

So funktioniert es:

- Markieren Sie einen beliebigen Preis und klicken Sie mit der rechten Maustaste. Der erste Menüpunkt rechnet mit einem Klick in Ihre Standardzielwährung um und erkennt die Währung des Preises, wenn sie angegeben ist.
- Untermenüs bieten andere Währungen in beiden Richtungen, und die Karte selbst hat Dropdowns für die vollständige Liste, sodass ein Währungswechsel nie einen zweiten Rechtsklick braucht.
- Legen Sie Ihre Standardwährungen für Von und Nach einmal fest, im Toolbar-Popup oder auf der Karte. Sie steuern das Menü und die Tastenkombination Ctrl+Shift+Y (in den Einstellungen änderbar).
- Wenn der Preis seine Währung nennt, wie C$450 oder €525, wird sie automatisch verwendet. Ein bloßes $450 nutzt Ihren Standard, denn auf einer kanadischen Website bedeutet es kanadische Dollar.
- Es genügt auch, nur die Zahl zu markieren: Ein Währungszeichen, das die Markierung berührt, Leerzeichen dazwischen sind erlaubt, wird aufgegriffen, und die Markierung erweitert sich, um es einzuschließen.
- Markieren Sie einen ganzen Preisblock, wie "$120 pro Nacht, $840 gesamt", und jeder Betrag wird umgerechnet.
- Kopieren Sie das Ergebnis oder tauschen Sie das Paar, ohne die Seite zu verlassen.

Die Kurse sind tägliche Referenzkurse von Zentralbanken über Frankfurter (frankfurter.dev) und werden auf jeder Karte mit ihrem Datum angezeigt. Sie eignen sich ideal zum Preisvergleich beim Buchen. Der Kurs Ihres Kartenanbieters wird etwas abweichen.

Datenschutz zuerst: Der markierte Betrag wird auf Ihrem eigenen Computer umgerechnet und nie irgendwohin gesendet. Es gibt kein Konto, keine Analytik und keine Datenerfassung. Die Erweiterung verlangt keinen dauerhaften Zugriff auf Websites; sie kann ihre Karte auf einer Seite nur zeichnen, wenn Sie sie dort aufrufen.

- Das Toolbar-Popup rechnet auch einen eingetippten Betrag um und übernimmt ihn aus der aktuellen Auswahl, falls vorhanden. Die Einstellungen zeigen die von Chrome zugewiesene Tastenkombination, und über „Tastenkombination ändern“ können Sie sie bearbeiten oder löschen.

- Unterstützt 30 Währungen und liest nordamerikanische und europäische Zahlenformate. Die Oberfläche ist in 54 Sprachen verfügbar, einschließlich Rechts-nach-links für Arabisch, Persisch und Hebräisch, und folgt dem hellen oder dunklen Modus. Funktioniert in iFrames; auf Seiten, auf denen Erweiterungen nichts zeichnen dürfen, öffnet sich die Umrechnung in einem kleinen Popup-Fenster.

- Kurse werden 20 Stunden zwischengespeichert. Schlägt eine Aktualisierung fehl, wird die zuletzt gespeicherte Tabelle verwendet und die Karte kennzeichnet sie als veraltet. Ein optionaler eigener Kursserver kann in den Einstellungen festgelegt werden, mit Frankfurter als Rückfall. „Diagnose kopieren“ im Popup hilft bei Fehlerberichten und enthält keinen markierten Text und keine Beträge.

Kostenlos und quelloffen unter der MIT-Lizenz. Der vollständige Quellcode steht auf GitHub unter https://github.com/dairong/highlight-currency-converter, wo Sie genau lesen können, was die Erweiterung tut, ein Problem melden oder eine Verbesserung vorschlagen können.

Ein Hinweis zur Installationswarnung von Chrome: Wenn Sie den erweiterten Schutz verwenden, kann Chrome sagen, dass diese Erweiterung von Enhanced Safe Browsing nicht als vertrauenswürdig eingestuft wird. Das ist Googles üblicher Hinweis für einen neuen Entwickler im Chrome Web Store, und Google sagt, dass der Aufbau von Vertrauen in der Regel einige Monate dauert. Es handelt sich nicht um einen Malware- oder Richtlinienbefund.
