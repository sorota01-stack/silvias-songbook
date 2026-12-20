# Silvias Songbook
Persönliches Familienrepertoire als mobile Web-App. Die veröffentlichte GitHub-Pages-Adresse bleibt unverändert.

## Entwicklung

- index.html und styles.css: responsive Oberfläche, Typografie und Layout
- [Designprüfung](docs/design-review.md): Navigation, Akkordaktionen und grosse Schrift
- personal.js: lokal gespeicherte Favoriten, Abendliste, persönliche Tonarten, Notizen und Links; [Funktionsprüfung](docs/personal-review.md)
- repertoire.js: gezielt geprüfte, reversible Titelkorrekturen und kuratierte Akkordlinks
- data.js: Datenvalidierung, CSV-Parser, Suche, stabile Song-IDs und Deduplizierung
- sw.js und manifest.webmanifest: vollständige Offline-Kopie und Home-Screen-Metadaten
- app.js: Browser-Logik, Filter, Zufallsauswahl, Seitennavigation und Synchronisierung
- songs.json: mitgelieferte Repertoiresicherung (unverändert im Stabilisierungsschritt)
- scripts/refresh-snapshot.cjs: kontrollierte Aktualisierung der Sicherung
- tests/: reproduzierbare Regressionstests

Node.js 22 oder neuer; statischer HTTP-Server, z.B. python3 -m http.server 8000. Die Web-App benötigt keinen Build-Schritt.

## Tests

**npm test** führt die direkten Regressionstests ohne Abhängigkeiten aus. Die Tests verwenden das echte JavaScript und die mitgelieferte Bibliothek, simulieren Google-CSV-Quellen und schreiben nie in die echten Tabellen.

Browser-Suite: npm install, npx playwright install chromium, npm run test:browser. Bei einem vorhandenen Chromium-Binary: CHROMIUM_PATH=/pfad/zum/chromium npm run test:browser. Die Browser-Suite arbeitet ausschliesslich mit einem lokalen HTTP-Server und Testdaten.

## Synchronisierung und Sicherung

Die App lädt den Hauptbestand und Formularantworten unabhängig und parallel. Je Quelle gibt es eine Zeitgrenze von sieben Sekunden. Bei Fehlern nutzt die App den letzten erfolgreich abgerufenen lokalen Stand oder die mitgelieferte Sicherung. Teilweise oder fehlgeschlagene Abrufe sind sichtbar gekennzeichnet. Eine erfolgreiche Abfrage bedeutet nicht automatisch, dass Google eine ganz neue Formularantwort bereits in der veröffentlichten CSV publiziert hat.

Ein neues Lied kann im bestehenden Google-Formular hinzugefügt werden. Anschliessend in der App aktualisieren; die Veröffentlichung in Google Sheets kann verzögert sein. Die App selbst speichert keine Formular-Zeitstempel und ändert die Google-Tabelle nicht.

- **npm run backup:check**: Abruf und Abgleich beider Live-Quellen; kein Schreibvorgang.
- **npm run backup**: lokale Sicherung nur ersetzen, wenn beide Quellen gültig sind und keine bisherigen Song-Identitäten verschwinden. Bei beabsichtigten Entfernungen bewusst node scripts/refresh-snapshot.cjs --allow-removals verwenden, nachdem der Diff geprüft wurde.
- Anschliessend die Änderung von songs.json begutachten, npm run offline:version ausführen und committen. Keine automatische Löschung von Tabellenzeilen.
- Die Sicherung wird noch nicht zeitgesteuert aktualisiert; eine regelmässige kontrollierte Aktualisierung ist vor Release notwendig.

Song-IDs beruhen auf normalisiertem Titel und Interpret (einschliesslich bekannter Aliasregeln), nicht auf der Tabellenzeile. Bewusst unterschiedliche Aufnahmen und Versionen können im Repertoire bleiben. Die Datenphase prüft ähnliche Titel separat; unklare Versionen werden bewusst nicht zusammengeführt. Ergebnisse und Quellen: [Repertoire-Audit](docs/repertoire-review.md). Die Familienansicht verwendet eine reversible Archivliste und Kategorien: [Familienauswahl und Kategorien](docs/curation-and-categories.md).

**Privatheit:** GitHub-Pages, Repertoire-CSV und das verlinkte Antwortformular sind öffentlich zugänglich. Nur bewusst öffentliche Musikdaten erfassen; keine vertraulichen Angaben. Der Formulareditor bleibt unverlinkt. Das Formular verwendet die bestehenden Berechtigungen, die nicht geändert wurden.

**Offline:** Nach einem vollständigen ersten Online-Aufruf speichert der Service Worker alle zur App gehörenden Dateien und den mitgelieferten Liederbestand. «Sicherung» zeigt den Offline-Status. Die persönlichen Angaben und die jüngsten erfolgreich geladenen CSV-Daten bleiben im lokalen Browser-Speicher. Externe Seiten, Online-Schriften und das Formular benötigen eine Internetverbindung; der Browser kann gespeicherte Daten unter Umständen entfernen. Bei einer neuen Version erscheint eine Schaltfläche zum Laden. Die Datenbank selbst aktualisiert sich unabhängig davon über «Aktualisieren».

**Wartung:** Nach jeder Änderung an App-Dateien, Manifest, Icon oder songs.json muss npm run offline:version ausgeführt werden. npm run offline:check kontrolliert die Version in CI. [Offline- und Freigabeprotokoll](docs/release-review.md).

## Freigabe

Arbeit erfolgt im Entwicklungsbranch. Erst nach bestandenen Tests und echter iPhone-Abnahme auf main übernehmen. Bei Problemen einen korrigierten Release mit neuem Service-Worker-Hash bereitstellen (kein blindes Revert auf eine Version ohne Service Worker). Der bestehende Live-Stand wird durch Änderungen am Entwicklungsbranch nicht betroffen.

Stand 20.12.2026: 27 direkte Regressionstests sowie die bisherige Chromium-Suite (22 Tests) bestanden in Auftrag 005. Auftrag 006 erweitert die Chromium-Suite um drei echte Offline- und Update-Tests; endgültiges Ergebnis siehe GitHub Actions für den Release-Commit. Eine Testantwort wurde nicht in die produktive Tabelle geschrieben. iPhone-Abnahme ist noch offen.
