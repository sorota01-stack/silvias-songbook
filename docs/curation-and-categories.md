# Familienauswahl und Kategorien (Feedback vom 20.12.2026)

## Auswahl

Die ursprünglichen 1'934 Einträge bleiben in Google Sheets und songs.json erhalten. In der Familienansicht sind 1'603 Titel sichtbar. 331 Einträge sind über eine explizite, versionierte Archivliste ausgeblendet (278 persönliche Pop-Titel und 53 Einträge aus der deutschsprachigen persönlichen Auswahl). Kein Löschen von Tabellenzeilen, keine pauschale Sperre zukünftiger Interpreten. Das Archiv gehört zur Datensicherung, nicht zur sichtbaren Benutzeroberfläche. Es ist keine private Speicherung und ändert die bereits öffentliche Verfügbarkeit der vorhandenen Quelldaten nicht.

Die Mitgliedschaft in Mamis oder Papas Playlist hat Vorrang. Der Familienbestand behält somit alle 60 Mami- und 122 Papa-Titel sowie die vorhandenen Film-/Musical-Einträge. 58 ältere Pop-Klassiker werden explizit beibehalten, darunter Leona Lewis, Kelly Clarkson, Adele, Alicia Keys und ausgewählte frühere Hits von Rihanna, Beyoncé und Christina Aguilera. Dies ist eine redaktionelle Auswahl anhand Sophies Feedback und keine vollständige Jahreszahlprüfung. Zusätzlich bleiben die ausdrücklich familiär zugeordneten Titel erhalten. Die explizite Zuordnung steht in repertoire.js und ist reversibel.

## Kategorien

Die sichtbare Auswahl lässt sich über einen Kategorienfilter durchsuchen: Mamis Playlist, Papas Playlist, Pop & Rock, Balladen & Piano, Soul & Gospel, Country/Folk/Singer-Songwriter, Musical & Film, Party & Mitsingen, Duette, Weihnachten, Schweizer & Familienmusik sowie Weitere Lieder. Die Gruppen beruhen auf vorhandenen Genres, Kategorien, Playlist-Markierungen und der gezielten Auswahl, nicht auf einer erfundenen Genrezuordnung. 350 Titel ohne geeignete verfügbare Zuordnung erscheinen unter Weitere Lieder. Kategorien überlappen absichtlich; z.B. kann ein Duett zugleich Weihnachtslied sein.

Titel, Interpret, Kategorie und Zufallsauswahl können kombiniert werden. Der Zurücksetzen-Knopf setzt alle Filter zurück. Die angezeigten Kategorien zählen ausschliesslich aktuell sichtbare Titel. Suchergebnisse und Zufallsvorschläge enthalten keine archivierten Titel. Die externe Akkordlink-Zuordnung und der Backup-Mechanismus bleiben bestehen.

## Abnahme

Nur Entwicklungsbranch, keine Änderungen in main oder Google Sheets. 21 direkte Regressionstests bestanden. Die Browser-Abnahme läuft über CI.
