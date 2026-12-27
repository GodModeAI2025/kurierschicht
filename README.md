# Kurierschicht

[**Spielen**](https://godmodeai2025.github.io/kurierschicht/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Paket 08 muss in 26 Sekunden ans andere Ende der Schichtstrecke. Auf 354 Metern führt die Route vom Boulevard ins Kopfsteinpflaster. Ein knapper Pass bringt 1,2 Sekunden. Wer ein Auto berührt, muss neu starten.

## Start und Steuerung

„Losfahren“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Pflaster und Gehweg stammen von Poly Haven und stecken verkleinert in der Datei. Alles andere entsteht im Browser.

- Oben oder W zum Treten. Unten, S oder die Leertaste bremst.
- Links und rechts oder A und D zum Lehnen. Die Kamera folgt der Straße. In einer engen Kurve drückt es dich nach außen.
- Mit gedrückter Maus nach oben beschleunigen und seitlich steuern. Auf dem Handy links den Steuerkreis verschieben und rechts bremsen.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Die Zustellung mit der meisten Restzeit gewinnt. Wer vorzeitig anhält, wird nach zurückgelegter Strecke gewertet.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Fahrhinweise und Kameraführung

Die Route sagt den Richtungswechsel vor den leuchtenden Wegweisern an. Der Blick geht mit dem Tempo weiter in die Kurve. Auf der Zielgeraden erscheint Paket 08 als Zielhinweis.

Bei reduzierter Bewegung in den Systemeinstellungen bleibt der Horizont waagerecht. Die Einstellung wird beim Laden gelesen. [Fahrvergleich und Prüfung](docs/RENNTEST.md)

| Vorher | Jetzt |
| --- | --- |
| ![Kurierschicht, frühere Fahrt](bilder/fahrt-alt.jpg) | ![Kurierschicht, optimierte Fahrt](bilder/fahrt-neu.jpg) |

253 m vor der Übergabe an der ersten engen Rechtskurve, jeweils bei Spielschritt 437.

## Echte Oberflächen · 27. Dezember 2026

Pflaster und Gehweg beruhen jetzt auf fotografierten Vorlagen von Poly Haven: [Kopfsteinpflaster](https://polyhaven.com/a/cobblestone_floor_07) und [Gehweg](https://polyhaven.com/a/brick_pavement_03). Sie stehen unter [CC0](https://polyhaven.com/license). Der gezeichnete Asphalt bleibt. Die Asphaltfotos wirkten im Abendlicht zu dunkel und zu glatt. Regeln, Strecke und Fahrverhalten sind gleich geblieben.

| Vorher | Jetzt |
| --- | --- |
| ![Gezeichnete Oberflächen](bilder/polyhaven-vorher.jpg) | ![Oberflächen aus Vorlagen](bilder/polyhaven-nachher.jpg) |

188 m vor dem Ziel, jeweils Spielschritt 686. Die Datei wächst von 0,65 auf 1,08 MB. Abwechselnd gemessen, in Chrome auf einem ausgelasteten Mac mit M5 Max bei 1600 × 900 und ohne Bildbegrenzung: vorher 378 und 273 Bilder pro Sekunde, jetzt 347 und 354. Der Start dauert bis zu 130 ms länger.

Geprüft in Chrome mit Spielablauf, Touchgrößen, axe-core und einer Runde zu zweit über eine nachgebildete Vermittlung. Firefox und Safari liefen mit dieser Fassung noch nicht.

`node werkzeug/bilder.cjs <Ordner mit den Vorlagen>` rechnet die Bilder neu.

## Erster Bildvergleich

Beim Abbiegen endet der breite Boulevard. Der Tacho zeigt 57 km/h und die schmale Gasse beginnt direkt vor dem Vorderrad. Beide Aufnahmen zeigen denselben Spielschritt 552 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Das Kopfsteinpflaster verschwand in den Schatten. Der Scheinwerfer und das kühlere Umgebungslicht zeichnen jetzt jede Fuge nach.
2. Die Häuser in der Ferne bildeten eine orange Wand. Die Luft ist jetzt violetter und weniger dicht.
3. Die Auslagen waren leere Flächen. Beleuchtete Regale, Pendellampen und Spiegelungen geben ihnen Tiefe.
4. Die Reflexe auf der Fahrbahn wirkten wie rechteckige Flecken. Sie laufen zu den Rändern aus.
5. Die Schräglage ließ die Straße wegkippen. Die Kamera neigt sich jetzt schwächer als das Rad.

### Drei weitere Durchgänge

**Runde 1**

- Alle Läden wirkten gleich. Unterschiedliche Auslagen und Leuchtschriften markieren die Blöcke.
- Die Gehwege hatten keine Fugen. Betonplatten und Gebrauchsspuren machen den Maßstab sichtbar.
- Schrauben ragten vor den Tacho. Die Halter sitzen tiefer und der Rahmen spiegelt weniger.

**Runde 2**

- Die Gehwege blieben leer. Hydranten und Metallkörbe gliedern die Straßenecken.
- Die Wartenden wirkten steif. Sie verteilen ihr Gewicht neu und drehen den Kopf.
- Die Pflastersteine glänzten über die ganze Breite. Die Fugen sind matter und nur die nassen Stellen spiegeln die Lichter stärker.

**Runde 3**

- Der Abzweig war erst mitten in der Kurve zu erkennen. Über der Ecke weist ein gelber Pfeil nach rechts.
- Das aktive Ampellicht verschwand vor den Fenstern. Ein kleiner Lichtsaum hebt es hervor.
- Die Rückseiten der Autos blieben leer. Rücklichter und Markierungen an den Schildern geben ihnen mehr Kontur.

## Prüfung und Grenzen

Der Browser hat eine Lieferung mit fünf knappen Pässen und 8,7 Sekunden Restzeit abgeschlossen. Ein zweiter Versuch endete am Auto, ein dritter durch Zeitablauf. Pause und Neustart sind ebenfalls geprüft. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs kurierschicht-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Fenster und Spiegelungen verwenden gezeichnete Texturen. Starre Gebäudeteile teilen sich die Zeichenaufrufe.

Die Strecke interpretiert New York frei. Es gibt keine echte Stadtkarte. Das Fahrrad folgt dem Straßenzug, die Autos halten ihre Spuren und reagieren auf Ampelphasen. Die Fahrt lässt sich am besten im Querformat überblicken.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung ersetzt die Vermittlung durch eine Nachbildung, `ECHT=1` nimmt PeerJS Cloud. Zwei getrennte Chrome-Prozesse öffnen einen Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
