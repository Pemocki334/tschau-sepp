# Tschau Sepp

Schweizer Kartenspiel als Web-App, live auf https://tschausepp.ch

- `src/index.html`: das ganze Spiel (Regeln, Gegner, Oberfläche, Startseite, Bestenliste)
- `build.js`: baut daraus die Web-App in `public/` (Vollbild, Offline-Modus, Version)
- `public/`: das, was Cloudflare ausliefert, `public/karten/`: Kartenbilder
- `worker/index.js`: Online-Bestenliste (`/api/`), gespeichert in einem Durable Object mit SQLite
- `test/sim.js`: spielt 20'000 Runden durch, `test/lint.js`: prüft auf Kompatibilität mit iOS 12, `test/worker.mjs`: prüft die Bestenliste

Jeder Push auf `main` geht über Cloudflare Workers Builds direkt live.

## Kartenbilder

Schweizer Blatt, um 1850, Spielkartenfabrik Hasle bei Burgdorf. Quelle: gallica.bnf.fr / Bibliothèque nationale de France
(PET FOL-KH-218 (9), https://gallica.bnf.fr/ark:/12148/btv1b105232979), über Wikimedia Commons
(https://commons.wikimedia.org/wiki/Category:Swiss_card_deck_-_1850), dort als gemeinfrei ausgewiesen.
Ausgerichtet, aufgehellt und vom Bibliotheksstempel befreit.
