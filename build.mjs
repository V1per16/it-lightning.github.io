// Baut die Website: node build.mjs
// AGB: inhalt/agb.md (ohne diese Datei gibt es weder Seite noch Link)
// Kontaktdaten: inhalt/daten.json   Preise: inhalt/preise.json   Projekte: inhalt/projekte.json   Ergebnis: public/
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { schritte, linie } from './zeichnungen.mjs';
import { zeichen, schriftzug } from './zeichen.mjs';
const lies = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const d = Object.fromEntries(Object.entries(lies('inhalt/daten.json')).map(([k, v]) => [k, typeof v === 'string' ? esc(v) : v]));
const gibt = b => existsSync(new URL(`public/bilder/${b}.jpg`, import.meta.url));
const projekte = lies('inhalt/projekte.json');
const P = lies('inhalt/preise.json');
const agbDatei = new URL('inhalt/agb.md', import.meta.url);
const agb = existsSync(agbDatei) ? readFileSync(agbDatei, 'utf8') : '';
// Einfaches Markdown: # und ## Titel, - Listen, **fett**, Leerzeile = neuer Absatz.
const md = t => t.trim().split(/\n\s*\n/).flatMap(b => b.split(/\n(?=#)|(?<=^#.*)\n/m)).map(b => {
  const f = x => esc(x).replace(/CHF (?=\d)/g, 'CHF&#160;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  if (b.startsWith('## ')) return `<h2>${f(b.slice(3))}</h2>`;
  if (b.startsWith('# ')) return `<h1>${f(b.slice(2))}</h1>`;
  if (/^- /.test(b)) return `<ul>${b.split(/\n(?=- )/).map(x => `<li>${f(x.slice(2))}</li>`).join('')}</ul>`;
  return `<p>${f(b)}</p>`;
}).join('\n');
const chf = n => 'CHF&#160;' + String(n).replace(/\B(?=(\d{3})+$)/g, '’');
const tel = '+41' + d.telefon.replace(/\D/g, '').replace(/^0/, '');

const S = [
  ['Telefonat', 'Wir telefonieren', 'Ich frage, was Ihr Betrieb macht und was Ihre Kundschaft online finden soll. Das dauert ein paar Minuten.'],
  ['Entwurf', 'Sie bekommen einen Entwurf', 'Ich gestalte eine erste Seite für Ihren Betrieb und schicke Ihnen den Link. Gefällt sie Ihnen nicht, lösche ich sie.'],
  ['Gespräch', 'Wir besprechen, was Sie brauchen', 'Welche Seiten soll es geben? Haben Sie schon eine Internetadresse? Wer ändert später die Preise, Sie oder ich? Das klären wir am Telefon oder per Zoom, auf Wunsch auch bei Ihnen vor Ort.'],
  ['Offerte', 'Sie erhalten eine schriftliche Offerte', 'Darin steht, was Sie bekommen, bis wann und zu welchem Fixpreis. Laufende Kosten wie Domain und Hosting sind einzeln aufgeführt.'],
  ['Vertrag', 'Wir halten alles im Vertrag fest', 'So haben Sie schriftlich, was ich für Sie baue. Die Hälfte des Preises zahlen Sie jetzt an. Sobald sie da ist, fange ich an.'],
  ['Inhalte', 'Ich schreibe Ihre Texte', 'Stichworte von Ihnen genügen. Dazu brauche ich Preise, Öffnungszeiten, Logo und Fotos. Je früher alles da ist, desto früher ist die Website fertig.'],
  ['Umsetzung', 'Ihre Website entsteht', 'Sie sehen sie über einen privaten Link und sagen mir, was anders sein soll. Zwei Korrekturrunden sind dabei. Online geht sie erst, wenn Sie schriftlich zugestimmt haben.'],
  ['Online', 'Ihre Website geht online', 'Ich schalte sie unter Ihrer Adresse auf und prüfe sie auf Handy und Computer. Sie bekommen alle Dateien und Zugänge. Die zweite Hälfte des Preises zahlen Sie kurz vorher.'],
];
const FRAGEN = [
  ['Und wenn mir der Entwurf nicht gefällt?', 'Dann sagen Sie es mir. Ich lösche ihn, und Sie zahlen nichts.'],
  ['Was kostet es nachher?', 'Eine Website braucht eine Internetadresse (Domain) und einen Platz im Netz (Hosting). Beides kostet jedes Jahr etwas. Die Beträge stehen in der Offerte. Änderungen zahlen Sie nach Aufwand oder über die freiwillige Betreuung.'],
  ['Was passiert, wenn Sie aufhören?', 'Ihre Website läuft weiter. Sie haben alle Dateien und Zugänge und können mit jemand anderem weitermachen. Ist die Website noch nicht fertig und kann ich sie auch 30 Tage nach der vereinbarten Lieferzeit nicht liefern, dürfen Sie zurücktreten und bekommen Ihre Anzahlung ganz zurück.'],
  ['Wie lange dauert es?', '3 bis 4 Wochen, sobald Ihre Anzahlung und alle Texte und Fotos bei mir sind. Bei einer Website mit 6 bis 10 Seiten sind es eher 6 bis 8 Wochen.'],
  ['Kann ich das nicht selber machen?', 'Doch, mit einem Baukasten wie Wix geht das. Es braucht einfach Ihre Zeit, am Anfang und bei jeder Änderung. Bei mir schicken Sie nur Stichworte und Fotos und sagen, was anders sein soll.'],
];

// Für die Linkvorschau in WhatsApp, LinkedIn usw. braucht es die volle Adresse. Vorlage des Bildes: vorschaubild.html
const SEITE = 'https://it-lightning.ch';
const huelle = (datei, titel, beschrieb, inhalt, verborgen = !d.oeffentlich) => {
  const nav = [['index.html', 'Home', 'index.html'], ['ablauf.html', 'Ablauf', 'ablauf.html'], ['preise.html', 'Preise', 'preise.html'], ['projekte.html', 'Projekte', 'projekte.html'], ['kontakt.html', 'Kontakt', 'kontakt.html']];
  writeFileSync(new URL('public/' + datei, import.meta.url), `<!DOCTYPE html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel}</title>
<meta name="description" content="${beschrieb}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${d.name}">
<meta property="og:locale" content="de_CH">
<meta property="og:title" content="${titel}">
<meta property="og:description" content="${beschrieb}">
<meta property="og:url" content="${SEITE}/${datei.replace(/(index)?\.html$/, '')}">
<meta property="og:image" content="${SEITE}/bilder/vorschau.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${d.name}: Wer Sie sucht, soll Sie auch finden.">
<meta name="twitter:card" content="summary_large_image">
${verborgen ? '<meta name="robots" content="noindex">\n' : ''}<link rel="preload" href="schrift/schibsted.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="stil.css">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<div class="kopfraum"><header class="kopf"><a class="marke" href="index.html" aria-label="${d.name}">${zeichen('#6590da')}${schriftzug}</a>
<nav aria-label="Hauptnavigation">${nav.map(([h, t, f]) => `<a href="${h}"${f === datei ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header></div>
<main id="inhalt">
${inhalt}
</main>
<footer class="fuss"><p><strong>${d.name}</strong><br>${d.person} ${d.nachname}<br>${d.ort}</p><p><a href="tel:${tel}">${d.telefon}</a><br><a href="mailto:${d.email}">${d.email}</a></p><p>${agb ? '<a href="agb.html">AGB</a><br>' : ''}<a href="impressum.html">Impressum und Datenschutz</a></p></footer>
<script>
// Wie auf der alten Website: Beim Scrollen wird die Leiste oben zu einer schwebenden Pille.
const kopf = document.querySelector('.kopf');
const schritte = [...document.querySelectorAll('.schritte > li')], sprungLinks = document.querySelectorAll('.sprungliste a');
const pruefen = () => {
  kopf.classList.toggle('schwebt', scrollY > 40);
  if (!schritte.length) return;
  // Markiert in der Seitenleiste den Schritt, der gerade oben im Fenster steht.
  const grenze = Math.min(innerHeight * .4, 300);
  const jetzt = Math.max(0, schritte.filter(li => li.getBoundingClientRect().top < grenze).length - 1);
  sprungLinks[0].parentElement.style.setProperty('--jetzt', jetzt);
  sprungLinks.forEach((a, i) => i === jetzt ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
};
addEventListener('scroll', pruefen, { passive: true });
addEventListener('resize', pruefen);
pruefen();
// Seitenwechsel: Die Leiste bleibt stehen, wenn sie auf beiden Seiten gleich aussieht. Als Pille blendet sie mit dem Inhalt über.
for (const art of ['pageswap', 'pagereveal']) addEventListener(art, () => {
  pruefen();
  kopf.style.viewTransitionName = kopf.classList.contains('schwebt') ? 'none' : '';
});
addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('bereit'), 100));
// Auf der Startseite führen Logo und «Home» ganz nach oben, ohne neu zu laden.
if (document.querySelector('.held')) for (const a of kopf.querySelectorAll('.marke, nav a:first-child')) a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  scrollTo({ top: 0 });
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
});
// Das Mausrad gleitet leicht nach, statt in Stufen zu springen. Touchpad und Handy scrollen von sich aus weich.
// Hört man auf zu drehen, bleibt die Seite fast sofort stehen: höchstens 40 Pixel Auslauf.
let ziel = 0, ort = 0, zeit = 0, bild = 0, gedreht = 0;
const naeher = grenze => { ziel = ort + Math.max(-grenze, Math.min(grenze, ziel - ort)); };
const anhalten = () => { cancelAnimationFrame(bild); bild = 0; };
const gleiten = jetzt => {
  if (Math.abs(scrollY - ort) > 2) return anhalten();
  if (jetzt - gedreht > 60) naeher(40);
  ort += (ziel - ort) * (1 - Math.exp(-(zeit ? jetzt - zeit : 16) / 45));
  zeit = jetzt;
  if (Math.abs(ziel - ort) < .5) ort = ziel;
  scrollTo({ top: ort, behavior: 'instant' });
  bild = ort === ziel ? 0 : requestAnimationFrame(gleiten);
};
addEventListener('wheel', e => {
  const mausrad = e.wheelDeltaY && e.wheelDeltaY % 120 === 0;
  if (!mausrad || e.ctrlKey || e.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return anhalten();
  e.preventDefault();
  if (!bild) { ziel = ort = scrollY; zeit = 0; bild = requestAnimationFrame(gleiten); }
  const weg = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1);
  if (weg * (ziel - ort) < 0) ziel = ort;
  ziel = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, ziel + weg));
  naeher(Math.max(180, Math.abs(weg) * 1.5));
  gedreht = performance.now();
}, { passive: false });
for (const art of ['pointerdown', 'keydown']) addEventListener(art, anhalten);
</script>
</body>
</html>
`);
};
const aufruf = `<section class="aufruf"><h2>Sehen Sie Ihre neue Website, bevor Sie sich entscheiden</h2><p>Ich gestalte eine erste Seite für Ihren Betrieb. Der Entwurf ist kostenlos und verpflichtet Sie zu nichts.</p><p class="knoepfe"><a class="knopf" href="kontakt.html#nachricht">Kostenlosen Entwurf anfragen</a><a class="knopf hell" href="tel:${tel}">${d.telefon} anrufen</a></p></section>`;

// Desktop- und Handybild eines Projekts, für die Projektseite und die Startseite.
const schau = (p, link, extra = '') => `<a class="schau${gibt(p.bild + '-handy') ? '' : ' allein'}" href="${esc(link)}" tabindex="-1" aria-hidden="true"><img class="gross" src="bilder/${p.bild}-gross.jpg" width="1280" height="808" alt=""${extra}>${gibt(p.bild + '-handy') ? `<img class="handy" src="bilder/${p.bild}-handy.jpg" width="692" height="1497" alt=""${extra}>` : ''}</a>`;
const bilder = schritte(d);
const schritt = (s, i) => `<li id="schritt-${i + 1}"><div class="text"><span class="nr" aria-hidden="true">${i + 1}</span><h2>${s[1]}</h2><p>${s[2]}</p></div><div class="bild">${bilder[i]}</div></li>`;

// Kurzfassung für die Startseite. Ohne Nummern, damit am Telefon nur die acht Schritte auf ablauf.html eine Nummer haben.
const KURZ = [
  ['Wir telefonieren', 'Ich frage, was Ihr Betrieb macht und was Ihre Kundschaft online finden soll.'],
  ['Sie bekommen einen Entwurf', 'Ich gestalte eine erste Seite für Ihren Betrieb. Gefällt sie Ihnen nicht, lösche ich sie.'],
  ['Sie erhalten eine Offerte', 'Sie haben schriftlich, was Sie bekommen, bis wann und zu welchem Fixpreis.'],
  ['Ihre Website entsteht', 'Aus Ihren Stichworten und Fotos baue ich die fertige Website. Online geht sie erst, wenn Sie zugestimmt haben.'],
];
const H = projekte[0];
huelle('index.html', `${d.name}: Websites für Betriebe in ${d.ort}`, `Websites für kleine Betriebe in ${d.ort} und Umgebung. Zum Fixpreis, mit kostenlosem Entwurf.`, `
<script>
// Alte Links auf einen einzelnen Schritt führen auf die Ablauf-Seite.
if (/^#schritt-[1-8]$/.test(location.hash)) location.replace('ablauf.html' + location.hash);
</script>
<section class="held"><div><h1>Wer Sie sucht, soll Sie auch finden.</h1>
<p>Ich bin ${d.person} und baue Websites für kleine Betriebe in ${d.ort} und Umgebung.</p>
<p class="knoepfe"><a class="knopf" href="ablauf.html">So läuft es ab</a><a class="knopf hell" href="kontakt.html">Kontakt aufnehmen</a></p>
<p class="direkt">Oder rufen Sie an: <a href="tel:${tel}">${d.telefon}</a></p></div>
<figure><div class="schaufenster"><div class="fenster"><p>${esc(H.linktext)}</p><img src="bilder/${H.bild}-gross.jpg" width="1280" height="808" alt="Startseite der Website ${esc(H.titel)} auf dem Computer" fetchpriority="high"></div><img class="handy" src="bilder/${H.bild}-handy.jpg" width="692" height="1497" alt="Dieselbe Website auf dem Handy"></div>
<figcaption><span><strong>${esc(H.titel)}</strong><br>${esc(H.art)}</span><a href="${esc(H.link)}">Website öffnen</a></figcaption></figure></section>

<section class="kurz" id="ablauf"><h2>Starten Sie jetzt mit Ihrer Website</h2><p class="lead">So läuft es ab, in vier Schritten.</p>
<div class="weg"><p class="frist"><span class="hand">bis hierher kostenlos</span>${linie}</p>
<ol>${KURZ.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></div>
<p class="knoepfe"><a class="knopf" href="kontakt.html#nachricht">Kostenlosen Entwurf anfragen</a><a class="knopf hell" href="ablauf.html">Alle acht Schritte ansehen</a></p></section>

<section class="arbeit"><h2>Weitere Websites von mir</h2>
<div class="paar">${projekte.slice(1, 3).map(p => `<div>${schau(p, 'projekte.html#' + p.bild, ' loading="lazy"')}<h3>${esc(p.titel)}</h3><p>${esc(p.art)}. ${esc(p.text)}</p></div>`).join('')}</div>
<p class="knoepfe"><a class="knopf hell" href="projekte.html">Alle Projekte ansehen</a></p></section>

<section class="frei"><h2>Ihre Website gehört Ihnen</h2>
<dl><div><dt>Alles auf Ihren Namen</dt><dd>Domain und Hosting laufen auf Sie, nicht auf mich.</dd></div>
<div><dt>Sie bekommen alles</dt><dd>Nach der Zahlung übergebe ich Ihnen alle Dateien und Zugänge.</dd></div>
<div><dt>Keine Mindestlaufzeit</dt><dd>Die Betreuung ist freiwillig und jeden Monat kündbar.</dd></div>
<div><dt>Es geht auch ohne mich</dt><dd>Falls ich aufhöre oder lange krank bin, haben Sie alles, um mit jemand anderem weiterzumachen.</dd></div></dl></section>

<section class="weiter"><div><h2>Ihre Website zum Fixpreis</h2><p class="lead">Gestaltung, Texte und Korrekturen sind dabei. Den Preis haben Sie vorher schriftlich.</p><p class="knoepfe"><a class="knopf hell" href="preise.html">Alle Pakete ansehen</a></p></div>
<dl>${P.pakete.map(x => `<div><dt>${esc(x.name)}<span>${esc(x.fuer)}</span></dt><dd>${chf(x.preis)}</dd></div>`).join('')}</dl></section>
${aufruf}`);

huelle('ablauf.html', `Ablauf | ${d.name}`, `Vom ersten Telefonat bis zur fertigen Website: so läuft es bei ${d.name} ab, in acht Schritten.`, `
<section class="titelblock"><h1>Von unserem Telefonat bis zur fertigen Website</h1>
<p>Telefonieren wir gerade? Dann tippen Sie links auf die Nummer, die ich Ihnen nenne.</p></section>
<section class="ablauf" id="ablauf">
<nav class="sprungliste" aria-label="Schritte">${S.map((s, i) => `<a href="#schritt-${i + 1}"><b>${i + 1}</b><span>${s[0]}</span></a>`).join('')}</nav>
<ol class="schritte">${S.slice(0, 4).map(schritt).join('\n')}</ol>
<div class="gratis">${linie}<p><span class="hand">bis hierher kostenlos</span> Erst wenn wir den Vertrag unterschreiben, kostet es etwas.</p></div>
<ol class="schritte" start="5">${S.slice(4).map((s, i) => schritt(s, i + 4)).join('\n')}</ol>
<p class="erfunden">Die Velowerkstatt in den Bildern ist erfunden.</p></section>
${aufruf}`);

huelle('preise.html', `Preise | ${d.name}`, `Was Sie bei ${d.name} bekommen und was es kostet, einmal und später.`, `
<section class="titelblock"><h1>Das bekommen Sie zum Fixpreis</h1><p>Ich gestalte, schreibe und baue Ihre Website und schalte sie auf. Der Preis steht schriftlich fest, bevor ich anfange.</p></section>
<section class="preise"><fieldset class="umschalter"><legend>Paket wählen</legend>${P.pakete.map((x, i) => `<input type="radio" name="paket" id="paket-${i + 1}"${x.vorausgewaehlt ? ' checked' : ''}><label for="paket-${i + 1}">${esc(x.kurz)}</label>`).join('')}</fieldset>
<ul class="karten">${P.pakete.map((x, i) => `<li><h2>${esc(x.name)}</h2><p class="fuer">${esc(x.fuer)}</p><div class="drin"><p>Zum Beispiel mit</p><ul class="haken">${x.beispiel.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div><strong>${chf(x.preis)}</strong><p class="zeit">Fertig in ${esc(x.lieferzeit)}*</p><a class="knopf" href="kontakt.html?paket=${i + 1}#nachricht">${esc(x.name)} anfragen</a></li>`).join('')}</ul>
<p class="ab">* Die Zeit läuft, sobald Ihre Anzahlung und alle Texte und Fotos bei mir sind.<br>Domain und Hosting kommen dazu. <a href="#kosten">Zahlung und weitere Kosten</a></p>
<div class="dabei"><h2>Das ist immer dabei</h2><ul class="haken">${P.inbegriffen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
<h2 class="spaeter" id="kosten">Zahlung und weitere Kosten</h2>
<ul class="liste klein"><li><h3>Zahlung</h3><p>Die Hälfte bei Vertragsabschluss, die Hälfte, bevor die Website online geht.</p><strong>In zwei Hälften</strong></li><li><h3>Domain und Hosting</h3><p>Ihre Internetadresse und der Platz im Netz. Beides läuft auf Sie, und Sie zahlen es direkt dem Anbieter.</p><strong>Steht in der Offerte</strong></li><li><h3>Änderungen nach Aufwand</h3><p>Nur wenn Sie etwas brauchen. Den Preis nenne ich Ihnen, bevor ich anfange.</p><strong>${chf(P.stundenansatz)} pro Stunde</strong></li><li><h3>Betreuung</h3><p>Freiwillig. Bis 30 Minuten kleine Änderungen im Monat, zum Beispiel Preise, Fotos und Öffnungszeiten. Jeden Monat kündbar.</p><strong>${chf(P.betreuung)} pro Monat</strong></li></ul></section>

<section class="nachher"><h2>Und wenn sich später etwas ändert?</h2><p class="lead">Neue Preise, andere Öffnungszeiten, ein neues Foto: Sie wählen vor der Offerte, wer das macht.</p>
<div class="drei"><div><h3>Ich mache es für Sie</h3><p>Sie schicken mir eine Nachricht, ich ändere es. Sie zahlen nach Aufwand oder wählen die Betreuung.</p></div>
<div><h3>Sie ändern Kleines selbst</h3><p>Sie bekommen eine einfache Seite, auf der Sie zum Beispiel Preise und Öffnungszeiten anpassen. Den Rest mache ich. Das kostet einmalig ${chf(P.selbst)}.</p></div>
<div><h3>Sie machen alles selbst</h3><p>Dann baue ich die Website mit einem Baukasten wie Wix oder mit WordPress, und Sie verwalten sie danach allein. Den Preis dafür nenne ich in der Offerte.</p></div></div></section>

<section class="fragen"><h2>Häufige Fragen</h2><div>${FRAGEN.map(([f, a]) => `<details><summary>${f}</summary><p>${a}</p></details>`).join('\n')}</div></section>
${aufruf}`);

huelle('projekte.html', `Projekte | ${d.name}`, `Websites, die ${d.person} von ${d.name} gebaut hat.`, `
<section class="titelblock"><h1>Websites, die ich gebaut habe</h1><p>Diese Websites sind online. Öffnen Sie sie und schauen Sie sich um.</p>
<nav class="projektliste" aria-label="Projekte">${projekte.map(p => `<a href="#${p.bild}">${esc(p.titel)}</a>`).join('')}</nav></section>
<div class="projekte">${projekte.map(p => `<section class="projekt" id="${p.bild}"><div class="projektkopf"><h2>${esc(p.titel)}</h2><p>${esc(p.art)}</p></div>
${schau(p, p.link)}
<div class="angaben"><p>${esc(p.text)}</p><p><span class="ziel">${esc(p.linktext)}</span><a class="knopf" href="${esc(p.link)}">Website öffnen</a></p></div></section>`).join('\n')}</div>
${aufruf}`);

const adresse = d.adresse.map(esc).join('<br>');
huelle('kontakt.html', `Kontakt | ${d.name}`, `${d.person} von ${d.name} erreichen: ${d.telefon}, ${d.email}.`, `
<section class="kontakt"><h1>Rufen Sie mich an oder schreiben Sie mir</h1>
<p>Sie erreichen direkt mich, ${d.person} ${d.nachname}.</p>
<dl><div><dt>Telefon</dt><dd><a href="tel:${tel}">${d.telefon}</a></dd></div><div><dt>E-Mail</dt><dd><a href="mailto:${d.email}">${d.email.replace('@', '<wbr>@')}</a></dd></div></dl>
<a class="pfeil" href="#nachricht" aria-label="Zum Formular"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7"/></svg></a></section>
<section class="nachricht" id="nachricht"><div><h2>Schreiben Sie mir gleich hier</h2><p class="lead">Möchten Sie einen kostenlosen Entwurf, schreiben Sie mir den Namen und Ort Ihres Betriebs dazu.</p></div>
<form name="website-nachricht" method="POST" action="/danke" data-netlify="true" netlify-honeypot="webseite" data-netlify-recaptcha="true">
<input type="hidden" name="subject" value="Neue Nachricht über die Website">
<p class="falle"><label>Bitte leer lassen <input name="webseite" tabindex="-1" autocomplete="off"></label></p>
<p><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></p>
<p><label for="f-email">E-Mail</label><input id="f-email" name="email" type="email" autocomplete="email" required></p>
<p><label for="f-telefon">Telefon (optional)</label><input id="f-telefon" name="telefon" type="tel" autocomplete="tel"></p>
<p><label for="f-nachricht">Nachricht</label><textarea id="f-nachricht" name="nachricht" rows="6" required></textarea></p>
<div data-netlify-recaptcha="true"></div>
<p class="hinweis" role="alert" hidden>Bitte setzen Sie zuerst das Häkchen beim Captcha. Sehen Sie keines, rufen Sie mich an oder schreiben Sie mir eine E-Mail.</p>
<p class="senden"><button class="knopf">Nachricht senden</button><span>Was mit Ihren Angaben geschieht, steht unter <a href="impressum.html#datenschutz">Datenschutz</a>.</span></p></form></section>
<script>
// Kommt jemand über einen Knopf auf der Preisseite, steht das Paket schon in der Nachricht.
const paket = ${JSON.stringify(P.pakete.map(x => x.name))}[new URLSearchParams(location.search).get('paket') - 1];
const nachricht = document.querySelector('#f-nachricht');
if (paket && !nachricht.value) nachricht.value = 'Guten Tag\\n\\nIch interessiere mich für das Paket «' + paket + '».\\n\\nBetrieb und Ort: ';
document.querySelector('.nachricht form').addEventListener('submit', e => {
  // Ohne gelöstes Captcha lehnt Netlify die Nachricht ab, und der Text wäre weg.
  const fehlt = !!document.querySelector('.g-recaptcha') && !e.target.elements['g-recaptcha-response']?.value;
  document.querySelector('.hinweis').hidden = !fehlt;
  if (fehlt) e.preventDefault();
});
</script>`);

// Hierhin führt Netlify nach dem Absenden des Formulars.
huelle('danke.html', `Danke | ${d.name}`, 'Ihre Nachricht ist angekommen.', `
<section class="titelblock danke"><h1>Danke, Ihre Nachricht ist angekommen</h1><p>Ich melde mich bei Ihnen. Wenn es eilt, rufen Sie mich an:<br><a href="tel:${tel}">${d.telefon}</a></p>
<p class="knoepfe"><a class="knopf" href="index.html">Zur Startseite</a></p></section>`, true);

// Netlify zeigt diese Seite bei falschen Adressen, auch in Unterordnern. Darum beginnen hier alle Pfade mit /.
huelle('404.html', `Seite nicht gefunden | ${d.name}`, 'Diese Seite gibt es nicht.', `
<section class="titelblock danke"><h1>Diese Seite gibt es nicht</h1><p>Vielleicht ist der Link alt oder die Adresse falsch geschrieben.</p>
<p class="knoepfe"><a class="knopf" href="index.html">Zur Startseite</a></p></section>`, true);
const fehlerseite = new URL('public/404.html', import.meta.url);
writeFileSync(fehlerseite, readFileSync(fehlerseite, 'utf8').replace(/(href|src)="(?!#|\/|[a-z]+:)/g, '$1="/'));

huelle('impressum.html', `Impressum und Datenschutz | ${d.name}`, `Impressum und Datenschutz von ${d.name}.`, `
<section class="recht"><h1>Impressum und Datenschutz</h1><h2>Impressum</h2><p>${d.person} ${d.nachname} (${d.name})<br>${adresse}</p><p><a href="tel:${tel}">${d.telefon}</a><br><a href="mailto:${d.email}">${d.email}</a></p>
<h2 id="datenschutz">Datenschutz</h2><p>Diese Website misst nicht, wer sie besucht. Cookies gibt es nur beim Captcha auf der Kontaktseite. Schriften und Bilder liegen auf demselben Server wie die Website.</p><p>Beim Aufruf einer Seite speichert der Hosting-Anbieter Netlify (USA) technische Angaben wie IP-Adresse und Uhrzeit, damit die Website sicher läuft.</p><p>Auch das Kontaktformular läuft über Netlify. Der Anbieter speichert Ihren Namen, Ihre E-Mail-Adresse, Ihre Nachricht und, falls Sie sie angeben, Ihre Telefonnummer in den USA, lässt sie vom Dienst Akismet auf Spam prüfen und schickt sie mir per E-Mail. Möchten Sie das nicht, rufen Sie mich an oder schreiben Sie mir direkt.</p><p>Gegen automatische Nachrichten schützt auf der Kontaktseite das Captcha reCAPTCHA von Google (USA). Sobald Sie die Seite öffnen, erhält Google Angaben wie Ihre IP-Adresse, Ihren Browser und Ihr Verhalten auf der Seite und setzt ein Cookie. So wird geprüft, ob ein Mensch das Formular ausfüllt.</p><p>Wenn Sie anrufen oder schreiben, brauche ich Ihre Angaben nur, um Ihnen zu antworten und einen Auftrag auszuführen. Sie können jederzeit fragen, was ich gespeichert habe, und verlangen, dass ich es lösche.</p></section>`);
if (agb) huelle('agb.html', `AGB | ${d.name}`, `Allgemeine Geschäftsbedingungen von ${d.name}.`, `<section class="recht">${md(agb)}</section>`);
writeFileSync(new URL('public/logo.svg', import.meta.url), zeichen('#6590da'));
console.log('Fertig: public/');
