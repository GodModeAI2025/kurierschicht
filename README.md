# Kurierschicht

[**Spielen**](https://godmodeai2025.github.io/kurierschicht/)

Paket 08 muss in 26 Sekunden ans andere Ende der Schichtstrecke. Auf 354 Metern führt die Route vom Boulevard ins Kopfsteinpflaster. Ein knapper Pass bringt 1,2 Sekunden. Wer ein Auto berührt, muss neu starten.

## Start und Steuerung

„Losfahren“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Beim Öffnen lädt der Browser Three.js 0.180.0 von jsDelivr. Modelle, Texturen und Ton entstehen im Browser.

- Oben oder W zum Treten. Unten, S oder die Leertaste bremst.
- Links und rechts oder A und D zum Lehnen. Die Kamera folgt der Straße. In einer engen Kurve drückt es dich nach außen.
- Mit gedrückter Maus nach oben beschleunigen und seitlich steuern. Auf dem Handy links den Steuerkreis verschieben und rechts bremsen.
- Mit P oder Escape pausieren oder weiterspielen. Der Lautsprecher schaltet den Ton um.

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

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
npm install --no-save --package-lock=false playwright
node test.cjs /tmp/kurierschicht-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Fenster und Spiegelungen verwenden gezeichnete Texturen. Starre Gebäudeteile teilen sich die Zeichenaufrufe.

Die Strecke interpretiert New York frei. Es gibt keine echte Stadtkarte. Das Fahrrad folgt dem Straßenzug, die Autos halten ihre Spuren und reagieren auf Ampelphasen. Die Fahrt lässt sich am besten im Querformat überblicken.
