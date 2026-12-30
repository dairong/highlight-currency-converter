# it

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Evidenzia un prezzo, fai clic destro e vedi la conversione in una piccola scheda. Imposta le valute predefinite una volta.

## Description

Prenoti un hotel in dollari canadesi, un biglietto del treno in euro o un volo in yen? Evidenzia il prezzo, fai clic destro e vedilo nella tua valuta in una piccola scheda accanto alla selezione.

Niente ricaricamento della pagina. Niente cambio di valuta sul sito che ti fa perdere il posto nel flusso di prenotazione. Niente scheda di convertitore da aprire e numero da ridigitare.

Come funziona:

- Evidenzia qualsiasi prezzo e fai clic destro. La prima voce del menu converte con un clic nella tua valuta di destinazione predefinita, rilevando la valuta del prezzo quando è indicata.
- I sottomenu offrono altre valute in entrambe le direzioni, e la scheda stessa ha menu a discesa per l'elenco completo, quindi cambiare valuta non richiede mai un secondo clic destro.
- Imposta una volta le tue valute predefinite di partenza e di arrivo, nella finestra della barra degli strumenti o dalla scheda. Governano il menu e la scorciatoia da tastiera Ctrl+Shift+Y (modificabile nelle Impostazioni).
- Se il prezzo indica la sua valuta, come C$450 o €525, viene usata automaticamente. Un semplice $450 usa la tua valuta predefinita, perché su un sito canadese significa dollari canadesi.
- Funziona anche evidenziare solo il numero: un indicatore di valuta a contatto con la selezione, anche con spazi in mezzo, viene rilevato e l'evidenziazione si allarga per includerlo.
- Evidenzia un intero blocco di prezzo, come "$120 a notte, $840 in totale", e ogni cifra viene convertita.
- Copia il risultato o scambia la coppia senza lasciare la pagina.

I tassi sono tassi di riferimento giornalieri delle banche centrali tramite Frankfurter (frankfurter.dev), mostrati con la loro data su ogni scheda. Sono ideali per confrontare i prezzi mentre prenoti. Il tasso dell'emittente della tua carta differirà un po'.

Privacy prima di tutto: l'importo evidenziato viene convertito sul tuo computer e non viene mai inviato da nessuna parte. Non c'è nessun account, nessuna analisi e nessuna raccolta di dati. L'estensione non chiede accesso permanente ai siti; può disegnare la sua scheda su una pagina solo quando la invochi lì.

- Il popup della barra degli strumenti converte anche un importo digitato e lo precompila dalla selezione corrente, se presente. Le Impostazioni mostrano la scorciatoia assegnata da Chrome e Cambia scorciatoia consente di modificarla o cancellarla.

- Supporta 30 valute e legge i formati numerici nordamericani ed europei. L’interfaccia è in 54 lingue, inclusi arabo, persiano ed ebraico da destra a sinistra, e segue la modalità chiara o scura. Funziona negli iframe; nelle pagine in cui le estensioni non possono disegnare, la conversione si apre in una piccola finestra.

- I tassi sono memorizzati per 20 ore. Se l’aggiornamento fallisce, viene usata l’ultima tabella salvata e la scheda indica che è datata. Nelle Impostazioni puoi impostare un server dei tassi personalizzato facoltativo, con Frankfurter come riserva. Copia diagnostica nel popup aiuta nelle segnalazioni e non contiene testo selezionato né importi.

Gratuita e open source con licenza MIT. Il codice sorgente completo è su GitHub all'indirizzo https://github.com/dairong/highlight-currency-converter, dove puoi leggere esattamente cosa fa l'estensione, segnalare un problema o suggerire un miglioramento.

Una nota sull'avviso di installazione di Chrome: se usi la protezione avanzata, Chrome potrebbe dire che questa estensione non è considerata attendibile da Enhanced Safe Browsing. È l'avviso standard di Google per un nuovo sviluppatore del Chrome Web Store e Google afferma che la fiducia richiede in genere alcuni mesi per consolidarsi. Non si tratta di una rilevazione di malware o di una violazione delle norme.
