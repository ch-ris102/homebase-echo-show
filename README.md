# Homebase Echo Show

Bildschirmfüllendes Home-Assistant-Dashboard für den Echo Show 15 im Silk-Browser. Eine einzige Karte zeigt Uhr, Wetter mit Vorhersage, Heizung, drei Kameras und die Karte [Homebase Power Flow](https://github.com/ch-ris102/homebase-power-flow). Sie skaliert sich selbst auf die vorhandene Fläche (Querformat).

## Installation

1. HACS → ⋮ → Benutzerdefinierte Repositories → dieses Repository, Typ **Dashboard** → herunterladen. **Homebase Power Flow** muss ebenfalls installiert sein.
2. Einstellungen → Dashboards → neues Dashboard von Grund auf, Ansichtstyp **Panel (einzelne Karte)**.
3. Karte hinzufügen → **Homebase Echo Show** und Sensoren im Editor auswählen.

Der Energiefluss wird automatisch aus der ersten Power-Flow-Karte in deinen Dashboards übernommen. Abweichend lässt er sich als YAML unter `power:` angeben.

## Kameras

| Feld | Inhalt |
|---|---|
| Standbild | Kamera oder Bild mit der letzten Aufnahme, bei Ring `camera.…_last_recording` |
| Livebild | Kamera mit Livestream, bei Ring `camera.…_live_view` |
| Bewegung | `binary_sensor` oder `event` für Bewegung |

Bei Bewegung wechselt die Kachel auf das Livebild und nach der eingestellten Zeit (Standard 45 s) zurück. Dauerbewegung beendet das Livebild spätestens nach etwa 3 Minuten, um Akku-Kameras zu schonen.

## Tasten rechts oben

- **Vollbild:** Vollbild und Wachhalten über eine stille, endlos laufende MP3. Grüner Punkt = aktiv, nochmals tippen beendet beides. Der Browser verlangt dafür eine Berührung, nach jedem Neuladen ist sie erneut nötig.
- **Menü:** blendet die Kopfzeile von Home Assistant ein, z. B. zum Bearbeiten.

## Entwicklung

`npm run build` erzeugt `dist/`, `npm test` prüft die Logik.
