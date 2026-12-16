# Reederei Manager

Browser-Spiel: Entwirf Kreuzfahrtschiffe in 3D Deck für Deck, plane Routen durch Europa und führe deine eigene Reederei.

**Im Browser spielen:** https://kevinspillmann2-arch.github.io/reederei-manager/

**Desktop-App für Windows und Mac:** https://github.com/kevinspillmann2-arch/reederei-manager/releases/latest

## Spielstände in der Desktop-App
Sie liegen als Dateien im App-Datenordner (Windows: `%APPDATA%\Reederei Manager\Spielstaende`, Mac: `~/Library/Application Support/Reederei Manager/Spielstaende`), jeweils mit Sicherungskopie. Gelöscht werden sie nur im Spiel nach Eingabe von LÖSCHEN oder unter Windows durch die Deinstallation.

## Aufbau
- `src/` Quellcode, neu bauen mit `cd src && python3 build.py`
- `desktop/` Desktop-App (Electron), gebaut durch `.github/workflows/desktop.yml`
- `three.min.js` 3D-Bibliothek three.js (MIT-Lizenz), `fonts/` Schriften (SIL Open Font License)
