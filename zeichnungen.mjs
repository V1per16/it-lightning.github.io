// Alle Zeichnungen der Website. Die Velowerkstatt «Speichenwerk» ist erfunden.
const velo = (x, y, s, c = '#000') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<circle cx="35" cy="75" r="30"/><circle cx="145" cy="75" r="30"/><path d="M35 75 62 27h60L82 75zM82 75 57 17M145 75 118 15M46 17h22M118 15h14q9 0 9 9"/><circle cx="82" cy="75" r="7" fill="${c}"/></g>`;

const rot = 'fill="none" stroke="#d8230d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="stift" pathLength="1"';
const notiz = (x, y, t, g = 25, d = -4) => `<text x="${x}" y="${y}" class="hand" font-size="${g}" transform="rotate(${d} ${x} ${y})">${t}</text>`;

// Eine kleine Website. fertig: mit Farbe, Bild, Logo und Mietvelos (Notizen aus Schritt 3), sonst als Entwurf.
// korrigiert: grösserer Knopf und neue Samstagszeit (Notizen aus Schritt 7).
const seite = ({ fertig = false, korrigiert = false, adresse = 'Entwurf', zeiten = true } = {}) => {
  const g = fertig ? '#ffd23f' : '#fff', l = '#b9b9b9';
  return `<rect x="1" y="1" width="398" height="278" rx="7" fill="${g}" stroke="#000" stroke-width="2"/>
<path d="M1 24V8a7 7 0 0 1 7-7h384a7 7 0 0 1 7 7v16z" fill="#000"/><text x="14" y="17" font-size="11" fill="#fff">${adresse}</text>
${fertig ? '<g fill="none" stroke="#000" stroke-width="1.8"><circle cx="29" cy="45" r="8.5"/><path d="M29 36.5v17M20.5 45h17M23 39l12 12M35 39 23 51" stroke-width="1.2"/></g>' : ''}<text x="${fertig ? 43 : 20}" y="50" font-size="14" font-weight="700">Speichenwerk</text>
<text x="380" y="50" font-size="10.5" text-anchor="end">Preise&#160;&#160;&#160;Öffnungszeiten&#160;&#160;&#160;Kontakt</text>
<g class="titel" font-size="31"><text x="19" y="104">Ihr Velo</text><text x="19" y="135">läuft wieder.</text></g>
${korrigiert ? '<rect x="20" y="151" width="164" height="45" rx="4"/><text x="102" y="180" font-size="20" font-weight="600" text-anchor="middle" fill="#fff">Jetzt anrufen</text>' : `<rect x="20" y="152" width="98" height="27" rx="3" fill="${fertig ? '#000' : '#fff'}" stroke="#000" stroke-width="1.5"/><text x="69" y="170" font-size="12" text-anchor="middle" fill="${fertig ? '#fff' : '#000'}">Jetzt anrufen</text>`}
${fertig ? `<rect x="212" y="70" width="168" height="124" fill="#fff"/>${velo(226, 88, .78)}` : `<rect x="212" y="70" width="168" height="124" fill="#f1f1f1" stroke="${l}" stroke-dasharray="4 4"/><path d="M212 70l168 124M380 70 212 194" stroke="${l}"/><rect x="262" y="121" width="68" height="22" fill="#f1f1f1"/><text x="296" y="136" font-size="12" text-anchor="middle" fill="#555">Foto</text>`}
<path d="M20 214h360" stroke="${fertig ? '#000' : l}"/>
${zeiten ? `<g font-size="11.5"><text x="20" y="234" font-weight="700">Öffnungszeiten</text><text x="20" y="250">Di bis Fr, 8 bis 18 Uhr</text><text x="20" y="265">Sa, 9 bis ${korrigiert ? 17 : 16} Uhr</text><text x="212" y="234" font-weight="700">Werkstatt</text><text x="212" y="250">Reparaturen und Service</text><text x="212" y="265">ohne Termin${fertig ? ', auch Mietvelos' : ''}</text></g>` : `<g fill="#ddd"><rect x="20" y="226" width="90" height="9"/><rect x="20" y="242" width="140" height="7"/><rect x="20" y="256" width="110" height="7"/><rect x="212" y="226" width="70" height="9"/><rect x="212" y="242" width="150" height="7"/><rect x="212" y="256" width="96" height="7"/></g>`}`;
};
const svg = (inhalt, alt, vb = '-14 -14 428 308') => `<svg viewBox="${vb}" role="img" aria-label="${alt}">${inhalt}</svg>`;

export const held = svg(`${seite({ adresse: 'Entwurf für Speichenwerk' })}
<path ${rot} d="M206 132C202 88 236 60 300 62c62 2 90 30 88 72-2 44-38 68-96 66-58-2-84-28-84-74"/>
${notiz(186, -2, 'hier ein Foto vom Laden', 27, -2)}<path ${rot} d="M200 5c-9 24-5 46 15 66m-14-2 15 3 0-15"/>
<path ${rot} d="M10 142c36 8 90-6 176 2M24 149c40-3 80-4 130-1"/>
${notiz(40, 206, 'gut so!', 30, -5)}
<path ${rot} d="M209 270c20 3 42 2 70 0"/>${notiz(288, 270, 'stimmt das?', 26, -2)}`,
  'Entwurf einer Website für eine erfundene Velowerkstatt, mit rotem Stift kommentiert: hier ein Foto vom Laden, gut so, stimmt das?', '-14 -32 428 330');

const blatt = (x, y, w, h, r, inh) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#000" stroke-width="2"/>${inh}</g>`;

export const schritte = d => [
  svg(`<rect x="122" y="-6" width="156" height="292" rx="22" fill="#000"/><rect x="130" y="2" width="140" height="276" rx="15" fill="#9fd3f7"/>
<text x="200" y="66" font-size="13" text-anchor="middle">Eingehender Anruf</text><text x="200" y="98" class="titel" font-size="23" text-anchor="middle">${d.name}</text><text x="200" y="121" class="titel" font-size="15" text-anchor="middle">${d.telefon}</text>
<circle cx="164" cy="226" r="22" fill="#fff" stroke="#000" stroke-width="2"/><path d="m157 219 14 14m0-14-14 14" stroke="#000" stroke-width="3"/><circle cx="236" cy="226" r="22" fill="#000"/><path d="m226 226 8 8 13-15" fill="none" stroke="#fff" stroke-width="3.5"/>`, `Handy mit einem Anruf von ${d.name}, ${d.telefon}`),
  svg(seite({ zeiten: false }), 'Erster Entwurf der Website, noch ohne Foto und Texte'),
  svg(`${seite()}<path ${rot} d="M192 244C191 220 206 217 280 217c68 0 106 6 106 30 0 23-38 29-104 29-76 0-91-8-90-36"/>${notiz(226, 186, 'auch Mietvelos?', 30, -3)}<path ${rot} d="M14 56c30 4 62 2 98 0"/>${notiz(118, 55, 'unser Logo', 26, -3)}`, 'Der Entwurf mit Notizen aus dem Gespräch: unser Logo, auch Mietvelos?'),
  svg(blatt(88, -4, 224, 288, -2, `<text x="108" y="34" class="titel" font-size="25">Offerte</text><g font-size="13"><text x="108" y="72">Website</text><text x="292" y="72" text-anchor="end">Fixpreis</text><path d="M108 82h184M108 110h184M108 138h184M108 166h184" stroke="#bbb"/><text x="108" y="100">Korrekturen</text><text x="292" y="100" text-anchor="end">Anzahl Runden</text><text x="108" y="128">Domain, Hosting</text><text x="292" y="128" text-anchor="end">pro Jahr</text><text x="108" y="156">Fertig am</text><text x="292" y="156" text-anchor="end">Datum</text></g>${notiz(112, 212, 'in Ruhe anschauen', 27, -3)}<path ${rot} d="M116 222c40-7 84-9 142-12"/>`), 'Offerte mit Fixpreis, Korrekturrunden, Kosten für Domain und Hosting und Termin'),
  svg(blatt(88, -4, 224, 288, 1.5, `<text x="108" y="34" class="titel" font-size="25">Vertrag</text><g fill="#ddd"><rect x="108" y="54" width="180" height="7"/><rect x="108" y="70" width="164" height="7"/><rect x="108" y="86" width="184" height="7"/><rect x="108" y="102" width="120" height="7"/></g><rect x="108" y="130" width="15" height="15" fill="none" stroke="#000" stroke-width="1.6"/><path d="m111 137 5 6 11-17" ${rot}/><text x="134" y="142" font-size="13">Anzahlung bezahlt</text><path d="M108 236h78M212 236h80" stroke="#000"/><text x="108" y="252" font-size="12">Sie</text><text x="212" y="252" font-size="12">${d.person}</text><g fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"><path d="M112 226c8-26 16-28 14-8s8 0 14-6 2 14 12 4 14-4 26-6"/><path d="M216 222c18-20 22-8 8-2s6 14 18 0 6 8 14 2 10 4 28-4"/></g>`), 'Vertrag mit zwei Unterschriften, die Anzahlung ist abgehakt'),
  svg(`${blatt(30, 20, 150, 196, -6, `<text x="46" y="50" class="titel" font-size="19">Preise</text><g font-size="13"><text x="46" y="80">Kleiner Service</text><text x="46" y="104">Grosser Service</text><text x="46" y="128">Platten flicken</text><text x="46" y="152">Bremsen</text><text x="46" y="176">Mietvelo</text></g>`)}${blatt(166, 60, 204, 158, 4, `<rect x="176" y="70" width="184" height="118" fill="#ffd23f"/>${velo(196, 86, .82)}`)}${blatt(92, 200, 190, 66, -2, `<text x="106" y="226" font-size="13">Di bis Fr, 8 bis 18 Uhr</text><text x="106" y="246" font-size="13">Sa, 9 bis 16 Uhr</text>`)}`, 'Preisliste, Foto und Öffnungszeiten, die Sie mir schicken'),
  svg(`${seite({ fertig: true, adresse: 'Vorschau, nur für Sie' })}<path ${rot} d="M14 262c30 5 58 2 96 0"/>${notiz(118, 267, 'bis 17 Uhr', 24, -2)}<path ${rot} d="M12 164c4-22 60-22 96-18 28 4 26 34-2 40-40 8-96 2-94-20"/>${notiz(130, 196, 'grösser', 30, -6)}`, 'Fast fertige Website mit zwei Korrekturen: grösser, bis 17 Uhr'),
  svg(seite({ fertig: true, korrigiert: true, adresse: 'www.ihr-betrieb.ch' }), 'Die fertige Website unter der eigenen Adresse, mit grösserem Knopf und neuer Samstagszeit'),
];

export const linie = `<svg class="linie" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C160 4 300 20 480 12s330-6 460 1 180 1 256-4" fill="none" stroke="#d8230d" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
