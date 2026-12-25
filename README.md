# Tschau Sepp

Schweizer Kartenspiel als Web-App, live auf https://tschausepp.ch

- `src/index.html`: das ganze Spiel (Regeln, Gegner, Kartengrafik, Oberfläche)
- `build.js`: baut daraus die Web-App in `public/` (Icon, Vollbild, Offline-Modus)
- `public/`: das, was Cloudflare ausliefert
- `test/sim.js`: spielt 20'000 Runden durch, `test/lint.js`: prüft auf Kompatibilität mit iOS 12

Jeder Push auf `main` geht über Cloudflare Workers Builds direkt live.
