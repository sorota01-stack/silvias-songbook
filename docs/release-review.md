# Auftrag 006: Freigabeprüfung Silvias Songbook 1.0

## Offline und Aktualisierung
- Unveränderte GitHub-Pages-URL und vorhandenes 180×180 Apple-Touch-Icon.
- Der Service Worker speichert ausschliesslich neun eigene, versionierte App-Dateien, einschliesslich songs.json. Kein externes HTML, keine Formularantworten, keine persönlichen Daten im Service-Worker-Cache.
- Der Dateiinhalts-Hash wird aus sämtlichen gepackten Dateien und der Worker-Logik generiert. Ein neues Paket wird erst vollständig installiert, dann aktiviert. Ein misslungener Abruf lässt das aktive Paket bestehen. Auf Updates wird mit «Version laden» hingewiesen; nach Aktivierung wird die Seite neu geladen. Alte Songbook-Caches werden beim Aktivieren entfernt, nicht localStorage.
- Der aktuelle Live-Repertoireabruf bleibt unabhängig und unverändert. Offline nutzt die App den zuletzt erfolgreich geladenen lokalen Bestand oder die mitgelieferte Sicherung. Es werden keine Liedtexte, externen Akkordseiten oder Streams heruntergeladen. Beim ersten Start sind Internet und ein geeigneter Browser erforderlich; Browser können Offline-Dateien oder lokale Daten entfernen. Eine persönliche JSON-Sicherung ist weiterhin empfohlen.
- Manifest verwendet die vorhandene Apple-Touch-Grafik. Home-Screen-Verhalten muss auf dem iPhone geprüft werden; keine Zusage für einen Android-Installationsdialog.

## Test und Abnahme
- Alle direkten Tests sowie der Chromium-Browser-Testlauf auf dem tatsächlichen Unterpfad /silvias-songbook/.
- Drei zusätzliche Browsertests: kompletter Offline-Neustart mit persönlichen Daten, Update mit erhaltener Sammlung, fehlgeschlagenes Update mit erhaltener Vorgängerversion.
- Manuelle Abnahme am tatsächlichen iPhone nach technischer Freigabe: QR scannen, Safari öffnen, Mamis Playlist (60 Titel) auswählen, High suchen, Akkordlink öffnen, zu Songbook zurückkehren. Einen Favoriten anlegen und die Sicherung aufrufen. Home-Screen-Verknüpfung hinzufügen, öffnen, danach Flugmodus aktivieren und erneut öffnen. Suche, Favorit und Offline-Meldung prüfen. Flugmodus danach deaktivieren, aktualisieren. Keine produktive Test-Formularantwort absenden.
- Prüfen, dass die Live-URL weiterhin dieselbe ist. Keine Veränderung des Google-Formulars oder dessen Berechtigungen. Die echte iPhone-Abnahme bleibt offen, bis sie tatsächlich ausgeführt wurde.

## Freigabe und Rückfall
1. Auf Branch mit dem Release-Commit alle Checks grün; main unverändert lassen, bis Freigabe erfolgt.
2. Pull Request übernehmen, GitHub-Pages-Deployment abwarten und öffentliche URL überprüfen.
3. iPhone-Abnahme; bei Fehlern die vorherige passende Fassung als neuen, vollständigen Release bereitstellen, mit neuem Service-Worker-Hash. Ein simples Zurücksetzen auf main vor Einführung des Workers würde bestehende Offline-Installationen nicht zuverlässig aktualisieren. Nur die Songbook-eigenen Caches verwalten und persönliche Daten nicht löschen.
4. Spotify-Playlist erst nach der Freigabe als Abschlussauftrag; unbekannte Interpretin/unbekannter Interpret bei «Franziska» bleibt offen.
