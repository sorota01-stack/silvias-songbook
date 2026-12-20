# Oberfläche und Bedienung, Auftrag 004

## Gestaltungsentscheidungen

- Warme, klassische Repertoire-Optik mit Creme, Tannengrün, Messingakzent und seriöser Schrift-Hierarchie. Dunkle Systemeinstellung wird berücksichtigt. Kein dekoratives Bildmaterial, damit der Fokus beim Klavierspielen auf Titel und Aktionen liegt.
- Suche steht oben und ist mit Interpret und Kategorie kombinierbar. Desktop zeigt die Kategorien als direkt wählbare Liste mit Anzahl; auf Mobilgeräten erscheint ein platzsparender nativer Kategorienwähler.
- Ein Akkordzugang pro Lied ist direkt sichtbar. Alternative Akkordquellen, Songtext, Spotify und YouTube stehen im aufklappbaren Bereich «Weitere Links». Keine Inhalte der externen Anbieter wurden übernommen.
- Die Funktion «Grosse Schrift» vergrössert Liedtitel, Interpreten und Klickflächen, wird lokal im Browser gespeichert und ändert die Daten nicht.
- Zufallsauswahl und Zurücksetzen respektieren weiterhin aktive Filter. Die Anzeige der Quellen und Ausfälle bleibt erhalten.
- Sichere Touchflächen von mindestens 44 px für Aktionen, grössere Flächen im Lesemodus, sichtbarer Tastaturfokus, responsive Layouts und Unterstützung von hellem/dunklem Farbschema.
- Keine neuen personenbezogenen Daten, kein Login und kein neuer externer Dienst. Synchronisierung und ursprüngliche Daten bleiben unverändert.

## Qualitätssicherung

Die CI führt direkte Daten-/Funktionsprüfungen und Chromium-Tests durch (u. a. Kategorienavigation, Link-Disclosure, Schriftmodus nach Reload, 320 bis 1440 px Breiten). Vier Bildschirmaufnahmen für Desktop, Mobilgerät, grosse Schrift und dunkles Farbschema werden als GitHub-Actions-Artefakt erzeugt. Tests simulieren die bekannten Google-CSV-Quellen und verändern keine Live-Daten.

Freigabestatus: Entwicklungsbranch. Die tatsächliche Abnahme auf Silvias iPhone und die Freigabe über main bleiben offen. Der Schriftmodus ist eine lokale Darstellungsoption; externe Akkordseiten haben eigene Darstellung und Nutzungsbedingungen.
