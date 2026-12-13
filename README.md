# AI-Track Plus

Responsives Dashboard mit Übersicht, Essen, Training und Kalender.

## Funktionen
- Mobile Bottom-Navigation und Desktop-Seitenleiste
- Übersicht mit Aktivitätskarten, den nächsten zwei Terminen und Trainingsdiagramm
- Mahlzeiten per Text eintragen oder Foto mit OpenAI analysieren
- Barcode-Produktsuche über Open Food Facts
- Trainingspläne mit Übungen, Sätzen, Wiederholungen, Checkboxen und Leistungsdiagramm
- Kalender mit eigenen Kategorien/Farben sowie .ics-Import und -Export
- Browser-Speicherung via localStorage

## Lokal starten
1. Node.js 20.11+ installieren.
2. Im Projektordner `npm install` ausführen.
3. `.env.example` nach `.env` kopieren und `OPENAI_API_KEY` eintragen.
4. `npm run dev` ausführen und `http://localhost:3000` öffnen.

Ohne API-Schlüssel funktionieren Kalender, Training, manuelle Mahlzeiten und Barcode-Suche. Die Fotoanalyse benötigt einen OpenAI-API-Schlüssel; API-Nutzung kann zusätzliche Kosten verursachen.

## Railway
Die Dateien `package.json`, `server.js` und `public/` müssen direkt im Repository-Hauptverzeichnis liegen. In Railway `OPENAI_API_KEY` und optional `OPENAI_MODEL` als Variablen setzen. Startbefehl: `npm start`.

## Hinweise
- Daten liegen derzeit nur im Browser auf dem jeweiligen Gerät; es gibt noch keine Benutzerkonten oder Synchronisierung zwischen Geräten.
- Apple-Kalender wird über .ics importiert/exportiert. Direkte iCloud-Synchronisierung ist nicht enthalten.
- Barcode-Informationen von Open Food Facts können unvollständig sein; Verpackungsangaben prüfen.
- KI-Fotoanalysen sind Schätzungen, keine medizinische Beratung.
- Es gibt bewusst keine Kalorien- oder Gewichtsziele.
- Vor öffentlichem Einsatz Datenschutz, Zugriffsschutz, Kostenlimits und Datensicherung ergänzen und prüfen.
