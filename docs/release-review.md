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

## Abschlussprotokoll, 20.12.2026

- Release 1.0 wurde über [PR #1](https://github.com/sorota01-stack/silvias-songbook/pull/1) nach main übernommen. Die Live-Adresse bleibt https://sorota01-stack.github.io/silvias-songbook/.
- 27/27 direkte Tests und 25/25 Chromium-Browsertests bestanden ([Release-CI](https://github.com/sorota01-stack/silvias-songbook/actions/runs/50632275787)); die Regressionstests auf main waren ebenfalls erfolgreich ([CI main](https://github.com/sorota01-stack/silvias-songbook/actions/runs/50632577012)). Ein erneuter lokaler Kontrolllauf bestätigte alle 27 direkten Tests und den Offline-Hash 52ae31a2f3247f3952ab.
- Ein erfolgreicher Start am iPhone wurde zurückgemeldet. Die vollständige Einzelabnahme (insbesondere Offline-Start und Wiederherstellung) ist nicht separat protokolliert. Der Live-CSV-Abgleich im Entwicklungscontainer konnte wegen Netzwerk-Timeout nicht erneut vollständig verifiziert werden. Die vorhandene geprüfte Sicherung blieb unverändert; kein Testeintrag in die produktive Tabelle.
- 1’934 gesicherte Einträge, davon 1’603 in der Familienansicht. 331 archiviert, nicht aus der Quelle gelöscht. Die fehlende Interpretenangabe bei «Franziska» bleibt bewusst offen.
- Spotify-Wiedergabelisten sind ein optionaler Zusatz ausserhalb des Release-Umfangs; der Betrieb des Songbooks hängt nicht von ihnen ab.

## Wartungscheckliste

1. Nach Änderungen der Google-Listen: Live-Ansicht prüfen und `npm run backup:check` ausführen. Bei einer gestörten Quelle keinesfalls die funktionierende Sicherung überschreiben.
2. Nach erfolgreichem Abgleich und geprüftem Daten-Diff: Sicherung, Offline-Version und Tests kontrollieren; Änderung in einem Entwicklungsbranch veröffentlichen.
3. Persönliche Favoriten, Abendliste und Notizen regelmässig über «Sicherung» als JSON exportieren. Sie sind gerätebezogen und nicht in Google Sheets gespeichert.
4. Externe Akkord- und Suchlinks bei gemeldeten Fehlern einzeln korrigieren. Sie können sich unabhängig von der App ändern und benötigen Internet.
5. Bei künftigen Freigaben: QR-Link, Handysuche, Favorit, Offline-Start und Aktualisierung erneut kontrollieren. Keine privaten Informationen im öffentlich zugänglichen Repertoire oder Formular hinterlegen.
