# Tschau Sepp

Schweizer Kartenspiel als Web-App, live auf https://tschausepp.ch

- `src/index.html`: das ganze Spiel (Regeln, Gegner, Oberfläche, Startseite, Bestenliste)
- `build.js`: baut daraus die Web-App in `public/` (Vollbild, Offline-Modus, Version)
- `public/`: das, was Cloudflare ausliefert, `public/karten/`: Kartenbilder, `public/bild/`: Tapeten, Titelbuchstaben, Rahmen, Bildchen
- `worker/index.js`: Online-Bestenliste (`/api/`), gespeichert in einem Durable Object mit SQLite
- `test/sim.js`: spielt 20'000 Runden durch, `test/lint.js`: prüft auf Kompatibilität mit iOS 12, `test/worker.mjs`: prüft die Bestenliste

Jeder Push auf `main` geht über Cloudflare Workers Builds direkt live.

## Kartenbilder

Schweizer Blatt, um 1850, Spielkartenfabrik Hasle bei Burgdorf. Quelle: gallica.bnf.fr / Bibliothèque nationale de France
(PET FOL-KH-218 (9), https://gallica.bnf.fr/ark:/12148/btv1b105232979), über Wikimedia Commons
(https://commons.wikimedia.org/wiki/Category:Swiss_card_deck_-_1850), dort als gemeinfrei ausgewiesen.
Ausgerichtet, aufgehellt und vom Bibliotheksstempel befreit.

## Tapeten und Bordüren (`public/bild/`)

Alle aus der Sammlung von Cooper Hewitt, Smithsonian Design Museum, New York, dort als CC0 ausgewiesen
(https://www.si.edu/object/chndm_<Nummer>). Zu nahtlosen Kacheln verarbeitet.

| Datei | Inventarnummer | Datierung laut Museum |
| --- | --- | --- |
| tapete-spalier.jpg | 1998-75-209 | 1850–70 |
| tapete-lilien.jpg | 1953-141-2-a,b | um 1850, Frankreich |
| tapete-streu.jpg | 2010-31-351 | 1800–1850 |
| tapete-streifen.jpg | 2000-31-15 | um 1850 |
| tapete-schloss.jpg | 1938-62-7 | 1850–60, USA |
| spitze.png | 1959-160-43-a,b | um 1850, Frankreich |
| leiste.jpg | 1959-160-59 | um 1850, Frankreich |
| gruenband.jpg | 1959-160-42 | um 1850, Frankreich |

## Titelbuchstaben, Rahmen, Hände, Bildchen, Papier

«Proben der Haas'schen Giesserei in Basel», Druck von Otto Stuckert, Basel 1860. Universitätsbibliothek Basel, UBH AN VI 129,
https://doi.org/10.3931/e-rara-94070, Public Domain Mark. Buchstaben einzeln ausgeschnitten und auf getöntes Papier gesetzt.

## Schriften

Über Google Fonts (Open Font License): Besley (nach der Clarendon von 1845), Abril Fatface, UnifrakturMaguntia.
