# Persönliche Funktionen, Auftrag 005

## Umfang

- **Favoriten:** Stern auf jeder Liedkarte sowie in der Zufallsauswahl. Der Kategorienfilter «Meine Favoriten» verwendet die aktuelle Familienauswahl und bleibt mit Suche und Interpret kombinierbar.
- **Abendliste:** Lieder über «Weitere Links» oder einen Zufallsvorschlag aufnehmen. In «Meine Abendliste» erscheinen sie in eigener Reihenfolge, mit Hoch-/Runter- und Entfernen-Aktionen. Zum Sortieren innerhalb der Abendliste muss eine etwaige Titelsuche zurückgesetzt werden. Keine Duplikate.
- **Meine Angaben:** eigene Tonart, persönliche Notiz und bevorzugter Akkordlink. Der eigene valide HTTP(S)-Link erscheint als erster Akkordzugang; die ursprünglichen Quellen bleiben weiterhin aufrufbar. Eigene Notizen sind in der Suche auffindbar.
- **Sicherung:** JSON-Datei herunterladen und auf dem gleichen oder einem anderen Gerät hinzufügen. Beim Import werden Favoriten und Abendliste vereinigt; bestehende Angaben und die bestehende Reihenfolge werden nicht überschrieben. Datenformat ist versioniert und validiert, ungültige oder zu grosse Dateien werden zurückgewiesen.
- **Speicherung:** alles lokal im Browser des jeweiligen Geräts, ohne Account, ohne Änderungen in Google Sheets und ohne neue Cloud-Synchronisierung. Beim Löschen der Browserdaten können persönliche Daten verloren gehen. Wenn Speicherung fehlschlägt, wird das angezeigt; in der laufenden Sitzung sind die Angaben noch verwendbar. Falls ein gespeichertes Lied zeitweise nicht mehr in der sichtbaren Repertoireliste existiert, bleibt seine Referenz in der persönlichen Sicherung erhalten. Die eigene Schriftgrösse ist separat lokal gespeichert.

## Tests und Freigabe

Prüfungen für Neuladen, Favoriten, Reihenfolge, Löschen, persönliche Angaben, Linkvalidierung, HTML-Escaping, Importzusammenführung und Speicherfehler. Die ursprüngliche gemeinsame Datenbasis mit 1'934 Einträgen und etablierter Familienansicht mit 1'603 sichtbaren Titeln bleibt unverändert. Alle Änderungsvorgänge erfolgen nur im Entwicklungsbranch. Die tatsächliche iPhone-Abnahme und Veröffentlichung sind separat vorgesehen.

Eine Spotify-Playlist ist als möglicher abschliessender Auftrag vorgemerkt. Noch keine Playlist angelegt oder geändert.
