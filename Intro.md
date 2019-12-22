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
[[images/Koordinatensystem.jpg]]
Zeichnen eines Punktes bei horizontalen 310px (gemessen von oben links) und bei vertikalen 310px Punkten.

`point(310,310);`

Wir können dies entweder in die `setup()` oder die `draw()` Funktion einfügen. Der Unterschied besteht darin, dass die Zeile innerhalb der `setup()` Funktion nur einmal beim Start ausgeführt wird. 
[Beispiel 1](https://editor.p5js.org/hzuellig/sketches/qX9W3eZDc)

### Uebung 1

Versucht ein Programm zu schreiben, das einen Punkt mit 10 Pixeln Randabstand in jede der vier Ecken setzt. Welches sind die Koordinaten der übrigen drei Eckpunkte?

## Linien

Wir können geometrische Formen mit Code zeichnen, indem wir Funktionen wie `line()`, `ellipse()`, `triangle()`, `rect()`, `arc()` verwenden. Die Funktionen stellt euch p5js zur Verfügung. Jede braucht spezielle Angaben, sogenannte Argumente.
`line()` zum Beispiel benötigt, die x- und die y- Koordinate vom Anfangs- und vom Endpunkt. Das macht vier Argumente die der Funktion `line()` übergeben werden müssen und zwar in dieser Reihenfolge: x1,y1,x2,y2. 

Auf der Referenz Website von p5js findet ihr alle Befehle dokumentiert, die euch das Programm zur Verfügung stellt. 
[Befehl line()](https://p5js.org/reference/#/p5/line)

Um eine Linie zwischen den Koordinaten (0, 0) und (320, 240) zu zeichnen, versucht folgendes:

`line(0, 0, 320, 240);`

### Uebung 2
Versucht ein Kreuz auf den Bildschirm zu zeichnen, indem ihr eine zweite Linie zeichnet. 


## Kreise

Die Ellipsenfunktion zeichnet eine, wie wir es erwarten können, Ellipse auf den Bildschirm. Jede Funktion erwartet ihre Argumente auf eine etwas andere Art und Weise. Im Falle der Ellipse ist der erste Parameter die x-Koordinate der Ellipse, der zweite Parameter ist die y-Koordinate, der dritte Parameter ist die Breite der Ellipse und der letzte Parameter ist die Höhe der Ellipse. Achtung, es ist also nicht der Radius, sondern der Durchmesser – falls ihr einen Kreis zeichnen wollt.

Probiere dies, um eine Ellipse zu zeichnen:
`ellipse(50, 50, 100, 60);`

Zeichne einen Kreis. Kannst du die Argumente identifizieren?

Im Zweifelsfall ist die Online-Referenz eine Hilfe, um weitere Erklärungen zur Syntax zu erhalten.
[Befehl ellipse()](https://p5js.org/reference/#/p5/ellipse)

### Übung 3
Zeichnet einen grossen Kreis in die Mitte der canvas und zwei weitere kleine Kreise, die halb so gross sind.<br/>
[[images/kreise.png \| height=300px]]

### Übung 4
Zu zweit: Lest den Befehl für ein Rechteck rect() und ein Dreieck triangle() nach.
(https://p5js.org/reference/#/p5/rect|rect())
(https://p5js.org/reference/#/p5/triangle|triangle())
Welches sind die Parameter? In welcher Reihenfolge?
Zeichnet einen schwarz/weiss Sketch, indem ihr eine Form auswählt (Linie/Ellipse/Rechteck) und wiederholt und dabei Grössen sowie Position variiert.
Alle Zeichenbefehle gehören übrigens in die `draw` Funktion.
Wechselt die Reihenfolge der Zeichnungsbefehle. Was passiert und was könnt ihr daraus schliessen?
Welche Stile haben die Formen (Farbe der Füllung und Umrandung)?
(http://processing.internauta.ch/index.html#tag1)

