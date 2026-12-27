# Projektauftrag für Kurierschicht

## Spielidee und Umsetzung

2. Ride a bike through New York

Build me a 3D browser game where I ride a bike through New York in the evening.
What I do: I speed up, brake and lean into the bends. I ride between cars and I must not touch them.
The view: my own eyes. I see two gloves on the handlebars and a small screen with my speed.
The moment: I leave the wide street with the big light screens and turn into an old narrow street with stones on the ground.
The world: brown and grey houses with many lit windows and rooms behind them, yellow taxis, parked cars, traffic lights that work, people who wait at the crossing. Make up the shops and signs, use no real brands.
The road: cracks, old paint, some wet places that show the lights.
The goal: bring a parcel to the other end of the city before the time is over. Going close past a car gives extra time.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Die Zustellung mit der meisten Restzeit gewinnt. Wer vorzeitig anhält, wird nach zurückgelegter Strecke gewertet.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Kurve wird einmal entlang der Fahrbahn integriert. Kamera, Autos und die zweite Radfigur greifen auf dieselbe Entfernung und Querlage zurück. Die Ampeln und Spuren bestimmen den Verkehr, ein freies Navigationsnetz wäre hier unnötig.

- Das Kopfsteinpflaster verschwand in den Schatten. Der Scheinwerfer und das kühlere Umgebungslicht zeichnen jetzt jede Fuge nach.
- Die Häuser in der Ferne bildeten eine orange Wand. Die Luft ist jetzt violetter und weniger dicht.
- Die Auslagen waren leere Flächen. Beleuchtete Regale, Pendellampen und Spiegelungen geben ihnen Tiefe.
- Die Reflexe auf der Fahrbahn wirkten wie rechteckige Flecken. Sie laufen zu den Rändern aus.
- Die Schräglage ließ die Straße wegkippen. Die Kamera neigt sich jetzt schwächer als das Rad.

**Sichtung 1**

- Alle Läden wirkten gleich. Unterschiedliche Auslagen und Leuchtschriften markieren die Blöcke.
- Die Gehwege hatten keine Fugen. Betonplatten und Gebrauchsspuren machen den Maßstab sichtbar.
- Schrauben ragten vor den Tacho. Die Halter sitzen tiefer und der Rahmen spiegelt weniger.

**Sichtung 2**

- Die Gehwege blieben leer. Hydranten und Metallkörbe gliedern die Straßenecken.
- Die Wartenden wirkten steif. Sie verteilen ihr Gewicht neu und drehen den Kopf.
- Die Pflastersteine glänzten über die ganze Breite. Die Fugen sind matter und nur die nassen Stellen spiegeln die Lichter stärker.

**Sichtung 3**

- Der Abzweig war erst mitten in der Kurve zu erkennen. Über der Ecke weist ein gelber Pfeil nach rechts.
- Das aktive Ampellicht verschwand vor den Fenstern. Ein kleiner Lichtsaum hebt es hervor.
- Die Rückseiten der Autos blieben leer. Rücklichter und Markierungen an den Schildern geben ihnen mehr Kontur.

## Erneute Abnahme

Der Browser hat eine Lieferung mit fünf knappen Pässen und 8,7 Sekunden Restzeit abgeschlossen. Ein zweiter Versuch endete am Auto, ein dritter durch Zeitablauf. Pause und Neustart sind ebenfalls geprüft. Beim Abbiegen endet der breite Boulevard. Der Tacho zeigt 57 km/h und die schmale Gasse beginnt direkt vor dem Vorderrad. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Strecke interpretiert New York frei. Es gibt keine echte Stadtkarte. Das Fahrrad folgt dem Straßenzug, die Autos halten ihre Spuren und reagieren auf Ampelphasen. Die Fahrt lässt sich am besten im Querformat überblicken.

## Auftrag für die Überarbeitung nach Passregen

Übertrage die Erkenntnisse zur vorausschauenden Kamera, lesbaren Fahrhinweisen und ruckelfreien Bedienung auf Kurierschicht. Die Fahrregeln, Strecken, Tasten, Geschwindigkeiten, Bestleistungen und das Online-Duell bleiben erhalten. Die Hilfe darf keine Eingabe übernehmen.

Eine kurze Ansage am Rand hilft in einer hellen Straße mehr als ein weiteres Schild im Bild. Aus der gleichen Kurvenliste Straße und Ansage ableiten. Bei der Anfahrt aufs Ziel muss die Übergabe Vorrang haben.

Pflege die [Technikentscheidung](docs/ARCHITEKTUR.md) und den [neuen Bildvergleich](docs/RENNTEST.md). Halte denselben Moment vor und nach den Änderungen fest. Prüfe mit mindestens zwei getrennten Browserprofilen und teste mehrere Bildschirmgrößen sowie reduzierte Bewegung. Die Messung der Bildrate braucht eine echte Uhr.

## Grafik und Steuerung · 26. Dezember 2026

Bring Paket 08 vom Boulevard durch die Altstadt. Wähle die Lücke im Verkehr und bremse vor engen Stellen. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

↑ – Treten · ← → – Lenken · ↓ / Leertaste – Bremsen · Maus ziehen – Steuern und beschleunigen

Links nach oben ziehen zum Treten, seitlich zum Lenken. Rechts bremsen.

### Was sich im Spiel gezeigt hat

Zum Anfahren braucht das Rad einen Tritt. Der Starthinweis nennt die Bewegung nach oben und trennt sie vom Bremsen.

Das Pflaster wirft schmalere Reflexe. Leuchtschriften strahlen weniger stark auf die Straße. Durch den feineren Dunst bleibt die nächste Gasse sichtbar.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Am Boulevard antreten, die Bremse lösen und durch die Altstadt bis zur Zustellung fahren. Bei gedrückter Lenkung eine zweite Eingabe ausprobieren.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 6 von 12, Spielschritt 509 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Kurierschicht vor der Änderung](bilder/steuerung-vorher.jpg) | ![Kurierschicht nach der Änderung](bilder/steuerung-nachher.jpg) |

## Echte Oberflächen · 27. Dezember 2026

Ersetze Pflaster und Gehweg durch CC0-Vorlagen von Poly Haven: [Kopfsteinpflaster](https://polyhaven.com/a/cobblestone_floor_07) und [Gehweg](https://polyhaven.com/a/brick_pavement_03). Der gezeichnete Asphalt bleibt. Die Asphaltfotos wirkten im Abendlicht zu dunkel und zu glatt. Verkleinere die Vorlagen mit einem Skript im Projekt und bette sie in die HTML-Datei ein. Regeln, Strecke, Steuerung und Online-Modus bleiben unverändert. Vergleiche denselben Spielschritt und übernimm nur, was besser aussieht.
