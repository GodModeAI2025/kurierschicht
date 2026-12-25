# Sichtprüfung und Fahrvergleich

Für jede Serie wurde derselbe Ablauf mit zwölf Bildern wiederholt. Die erste Fahrt zeigt den Stand vor der Überarbeitung. Die letzte zeigt, was sich bei gleichen Eingaben geändert hat.

## 1 · Ausgangslage

1. Die Handschuhe saufen im Schatten der Fassaden ab.
2. Der Lieferbogen geht im Licht ferner Schilder verloren.
3. Der Belag und die Autodächer haben einen ähnlichen Glanz.
4. Die vielen Leuchttafeln konkurrieren mit dem gelben Wegweiser.
5. Vor der einzigen scharfen Kurve bleibt sehr wenig Zeit, den Verlauf zu lesen.
## 2 · Sichtung und nächste Änderungen

1. Auf dem Wegweiser sieht man die enge Rechtskurve erst beim Einlenken.
2. Weitere Richtungswechsel brauchen denselben Vorlauf.
3. Auf der letzten Geraden geht der Übergabepunkt zwischen den Anzeigen unter.
## 3 · Sichtung und nächste Änderungen

1. Auf dem Telefon liegt die Hilfe über dem Tacho.
2. Wenn sich am Start die Ausrichtung ändert, folgt die Perspektive erst beim Anfahren.
3. Beim Bremsen über Bildschirm und Tastatur müssen beide Quellen getrennt bleiben.
## 4 · Sichtung und nächste Änderungen

1. Die Entfernung vor dem Abbiegen springt im letzten Meter zwischen Fahrbefehl und Reststrecke.
2. Die bewusste Kameraneigung ist für Menschen mit Bewegungsempfindlichkeit noch stark.
3. Beide Richtungen und die Übergabe brauchen eigene Testpunkte.

## 5 · Schlusskontrolle

Rechts wird 45 Meter vor der ersten Kurve angezeigt, links 43 Meter vor der nächsten. Nach 354 Metern ist Paket 08 mit fünf knappen Begegnungen und 8,7 Sekunden Rest zugestellt.

Die Schlussfahrt stimmt an allen zwölf Punkten bei Spielschritt, Spielphase, markiertem Moment und den bisherigen Messwerten mit der Ausgangsfahrt überein. Die zusätzliche Anzeige wird separat geprüft.

| Ausgangsfahrt | Überarbeitete Fassung |
| --- | --- |
| ![Vorher](../bilder/fahrt-alt.jpg) | ![Jetzt](../bilder/fahrt-neu.jpg) |

253 m vor der Übergabe an der ersten engen Rechtskurve, Bild 5, Schritt 437, jeweils 1152 × 648 Pixel. Der Test gibt den Browser-Takt vor und steuert die regulären Tasten. Wiederholen mit `node test.cjs bilder-test Serie-5` in einer vorbereiteten Entwicklungsumgebung. Die [Anleitung](../README.md) beschreibt den Bau.

In Chrome 159.0.8154.113 auf dem Mac mit M5 Max ergaben neun Sekunden Fahrt bei 1440 × 810 mit normalem Takt 60 Bilder pro Sekunde. 95 Prozent der Abstände lagen bei höchstens 16,7 ms. In der Stichprobe gab es keinen Abstand über 25 ms. Der gleiche Rechner erreichte bereits in der Ausgangsfahrt 60 Bilder pro Sekunde.

Ein eigener Test mit reduzierter Bewegung zählte in der ruhenden Startansicht und während einer Pause jeweils null weitere WebGL-Zeichenaufrufe über drei Browserbilder. Nach dem Wechsel von Quer- auf Hochformat und beim Fortsetzen wurde wieder gezeichnet.

Die Layoutprüfung lief auf 15 emulierten Bildschirmgrößen zwischen 320 × 568 und 1920 × 1080. Start und Fahrt blieben in diesen Stichproben ohne gemessene Überschneidungen der geprüften Anzeigen und Tasten. Chrome, Firefox und WebKit öffneten die Datei und die HTTP-Fassung. Im Online-Duell wurden Beitritt, Pause, Trennung, Wiederaufnahme, Ergebnis, Revanche und Verlassen mit zwei Chrome-Prozessen erprobt.

Die Route ist fest. Verkehr und Zeit muss man trotz Abbiegehinweis selbst einschätzen. Eine Prüfung auf zwei physischen Geräten in unabhängigen Netzen steht aus.
