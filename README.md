# Website von IT-Lightning

- Name, Telefon, E-Mail und Adresse: `inhalt/daten.json`
- Preise: `inhalt/preise.json`. `"vorausgewaehlt": true` bestimmt, welches Paket auf dem Handy zuerst zu sehen ist. `kurz` steht im Umschalter auf dem Handy. `beispiel` sind die Häkchen auf der Karte, `basis` der Satz darüber. Die Pakete bauen aufeinander auf: nur aufführen, was dazukommt. `inbegriffen` muss zu AGB und Offerte passen.
- AGB: `inhalt/agb.md`. `#` ist der Haupttitel, `##` ein Abschnitt, `- ` ein Listenpunkt, eine Leerzeile trennt Absätze.
- Projekte: `inhalt/projekte.json`. Kopiere einen Block und lege zwei Bilder in `public/bilder/` ab: `NAME-gross.jpg` (1280 x 808) und `NAME-handy.jpg` (692 x 1497). Setze dann `"bild": "NAME"`. Das Handybild ist freiwillig.
- Startseite: gross oben steht das erste Projekt aus `inhalt/projekte.json`, weiter unten das zweite und dritte. Die Kurzfassung des Ablaufs (`KURZ`) und die acht Schritte (`S`) stehen in `build.mjs`.
- Texte: `build.mjs`. Zeichnungen: `zeichnungen.mjs`. Aussehen: `public/stil.css`.
- Nach jeder Änderung: `node build.mjs` ausführen (es braucht keine Pakete). Netlify macht das nach jedem Commit auf `main` selbst (siehe `netlify.toml`) und veröffentlicht nur `public/`.
- Logo: `zeichen.mjs` (Form), der Build schreibt daraus `public/logo.svg` in Blau und setzt es in die Leiste oben
- Kontaktformular: Netlify empfängt es unter dem Namen `website-nachricht`. Dafür muss in Netlify unter «Forms» die Formularerkennung eingeschaltet sein, und unter «Submission notifications» die E-Mail-Benachrichtigung. Das Feld muss `email` heissen, damit eine Antwort auf die Benachrichtigung direkt an den Absender geht. Nach dem Absenden erscheint `danke.html`. Gegen Bots gibt es ein verstecktes Feld und das reCAPTCHA von Netlify. Netlify setzt es erst beim Veröffentlichen ein, lokal fehlt es.
- Google: `"oeffentlich": true` in `inhalt/daten.json` erlaubt Google, die Website anzuzeigen. Mit `false` wird sie wieder versteckt.
- Alte Adressen wie `/webdev`: `netlify.toml` leitet sie auf die neuen Seiten weiter.

Schriften (SIL Open Font License): Schibsted Grotesk, Reenie Beanie. Das Wort «IT-Lightning» im Logo ist eine Zeichnung nach Familjen Grotesk.
