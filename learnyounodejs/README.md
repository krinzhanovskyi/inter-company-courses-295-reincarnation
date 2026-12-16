# Aufgabe 1.2: Learn You The Node

Modul 295 · Acht Übungen, einzeln mit `learnyounode verify` geprüft.

| Übung | Datei | Erkenntnis |
| --- | --- | --- |
| Baby Steps | `baby-steps.js` | Die eigentlichen Argumente beginnen bei `process.argv[2]` und müssen vor der Addition in Zahlen umgewandelt werden. |
| My First I/O | `my-first-io.js` | `readFileSync` wartet auf den Dateiinhalt; die Anzahl der Zeilenumbrüche ist `split('\n').length - 1`. |
| My First Async I/O | `my-first-async-io.js` | `readFile` liefert das Ergebnis später im Callback, der zuerst auf einen Fehler geprüft wird. |
| Filtered LS | `filtered-ls.js` | `readdir` liefert die Einträge asynchron, und `path.extname` hilft beim Filtern nach der Dateiendung. |
| HTTP Client | `http-client.js` | Ein HTTP-Stream kann mehrere `data`-Events liefern, deren Texte einzeln ausgegeben werden. |
| HTTP Collect | `http-collect.js` | Erst beim `end`-Event steht der ganze Antworttext für die Ausgabe und die Längenberechnung bereit. |
| Juggling Async | `juggling-async.js` | Die Antworten werden am Index der URL gespeichert, damit die Ausgabe trotz paralleler Anfragen in der richtigen Reihenfolge bleibt. |
| Time Server | `time-server.js` | Ein TCP-Server kann die lokale Zeit als Textzeile senden und danach die Verbindung schliessen. |

## Reflexion

Die Reihenfolge der HTTP-Antworten war der wichtigste Knackpunkt. Die Anfragen laufen gleichzeitig, aber die Ausgabe startet erst, wenn alle Antworten fertig sind. Beim Zeitserver sind führende Nullen und der abschliessende Zeilenumbruch wichtig. Im Git-Repository hat nur dieser Workshop-Ordner eine eigene CommonJS-Konfiguration, damit die übrigen ES-Module unverändert bleiben.

## Prüfung

Die passende Übung zuerst mit `learnyounode select "NAME DER ÜBUNG"` auswählen und danach `learnyounode verify datei.js` ausführen. Für die ZIP-Abgabe den Inhalt in einen eigenständigen Ordner ohne übergeordnetes ES-Modul-Projekt entpacken.
