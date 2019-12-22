In diesem Modul arbeitest du mit JavaScript (P5js) und bekommst einen Einblick in Creative Coding. Dieses aktuelle Gebiet schlägt eine Brücke zwischen Gestaltung und Code und beinhaltet das Erzeugen von Bildern durch Algorithmen. Der Reiz der Arbeit besteht im Wechsel zwischen visueller Erscheinung und regelhafter Beschreibung. 
Die Arbeitsumgebung P5js wurde mit dem Ziel entwickelt, Gestaltenden zu ermöglichen, Code als Gestaltungsinstrument zu nutzen.<br/>
Processing ist ein Dialekt einer Programmiersprache namens Java; die Sprachsyntax ist fast identisch, aber Processing fügt benutzerdefinierte Funktionen in Bezug auf Grafik und Interaktion hinzu. Processing läuft auf Windows, Mac und Linux, allerdings muss dein Code bei jeder Änderung kompiliert werden.<br/>
P5js (sprich processing; js für javascript) verwendet Javascript, womit nun ein Arbeiten innerhalb des Web-Browsers möglich ist. Falls ihr bereits Erfahrung mit Processing hattet, dann ist dieser [Transition Guide](https://github.com/processing/p5.js/wiki/Processing-transition) recht praktisch.
## Inspiration
Die Szene zeichnet sich durch Experimentierfreudigkeit aus, kombiniert mit den Open Source und Sharing Gedanken. Auf dem Netz finden sich viele Tutorials und Beispielcode. [Open Processing](https://www.openprocessing.org)
[[images/screenshot_proj.png]]

## p5js Live Editor 

Mit dem Live-Editor kann man eigene Programme (aka Sketches) direkt im Browser ausführen lassen. Erstellt einen Account auf [p5js Editor] (https://editor.p5js.org/) und loggt euch ein. Sobald ihr einen sogenannten Sketch (=Zeichnung) erstellt, so seht ihr zwei Blöcke Code. Der erste Block heisst `setup()` und der zweite `draw()`. In Programmiersprache nennt man solche Blöcke Funktionen. Ihr werdet diese zwei Funktionen für alle eure Sketches brauchen. `setup()` wird einmal aufgerufen und ausgeführt, nämlich dann, wenn man das Programm startet. `draw()` dagegen wird Standardmässig 60 Mal in der Sekunde aufgerufen. In `setup()` gehören Grundeinstellungen wie die Grösse der canvas (=Zeichenfenster). Innerhalb `draw()` wird gezeichnet. 

# Zeichnen
## Punkte

Zuerst zeichnen wir einen einfachen Punkt, der eine Fläche von 1px abdeckt. Wir werden daher die Funktion `point()` verwenden. Der Nullpunkt unseres Koordinatensystems liegt in der linken oberen Ecke.
Zeichnen eines Punktes bei horizontalen 320px (gemessen von oben links) und bei vertikalen 240px Punkten.

`point(310,230);`

Wir können dies entweder in die `setup()` oder die `draw()` Funktion einfügen. Der Unterschied besteht darin, dass die Zeile innerhalb der `setup()` Funktion nur einmal beim Start ausgeführt wird. 
[Beispiel 1](https://editor.p5js.org/hzuellig/sketches/qX9W3eZDc)
