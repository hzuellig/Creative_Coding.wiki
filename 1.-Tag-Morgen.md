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

## Stile
Die Objekte, die wir bisher gezeichnet haben, besitzen meist eine Konturlinie und sind weiss gefüllt. Beide Voreinstellungen können verändert werden.
### Konturlinien

`strokeWeight(10);`

Möchtest du, dass das Objekt gar keine Konturlinie hat, kannst du das so angeben:

`noStroke();`

Alle Angaben zu Objektstil  müssen ausgeführt werden, bevor das Objekt auf den Canvas gezeichnet wird!
Diese Stilangaben sind so lange gültig, bis du sie durch neue Definitionen ersetzt, d.h. überschreibst.

Die Befehle zur Definition der Stile findest du auf der Referenz in der Sektion Color:
(https://p5js.org/reference/)

### Übung 5
Verändere deine Zeichnung aus Übung 4 und gib jeder Form eine andere Konturlinie. 

## Füllung
### Grauwerte
Bisher war der Hintergrund immer hellgrau, die Striche immer schwarz und die Füllung immer weiss. Um das zu ändern, können wir die Funktionen `background()`, `fill()` und `stroke()` verwenden. Die Werte der Argumente liegen im Bereich von 0 bis 255, wobei 255 weiss, 128 mittelgrau und 0 schwarz ist.

Zeichnen wir drei Ellipsen mit unterschiedlichen Grautönen. Beachtet auch hier, derjenige Wert, der VOR dem Zeichnen definiert wurde, bestimmt das Aussehen der Form.

`background(255);`<br/>
`fill(205); // Light grey`<br/>
`ellipse(150, 150, 100, 60);`<br/>
`fill(153); // Medium gray`<br/>
`ellipse(200, -40, 320, 320);`<br/>
`fill(102); // Dark gray`<br/>
`ellipse(350, 90, 200, 200);`<br/>

### Farben
Um Farben zu erzeugen können wir mit drei Argumenten die roten, grünen und blauen Anteile einer Farbe angeben. Die Farben beziehen sich auf RGB. Die drei Zahlen sind für die Werte von rot, grün und blau. Sie reichen von 0 bis 255. Versuchen wir es mit einer türkisfarbenen Farbe:


`fill(0, 128, 128);`

### Transparenz
Wir können sogar einen vierten Parameter hinzufügen, der die Transparenz steuert. Der Alpha-Wert reicht von 0 bis 255. 

`fill(0, 128, 128, 100);`

**Hier noch einmal zusammenfassend erklärt:**
* `fill(0)`  Mit einem Argument ergibt sich ein Wert zwischen schwarz und weiss
* `fill(255,0,0)` Mit drei Argumenten bezieht sich die erste Angabe auf den Rotwert, die zweite auf den Grünwert, die dritte auf den Blauwert
* `fill(255,0,0, 100)` Mit vier Argumenten bezieht sich die erste Angabe auf den Rotwert, die zweite auf den Grünwert, die dritte auf den Blauwert und die vierte auf die Transparenz.

Analog zu `fill(0)` funktionieren auch `background(0)` oder `stroke(0)`. 
* `fill(0)` definiert die Füllung einer Form
* `background(0)` definiert die Farbe des ganzen Hintergrunds und zeichnet den Hintergrund
* `stroke(0)` definiert die Farbe einer Konturlinie

### Übung 6
Benutze die gelernten Befehle, um dieselbe Form drei Mal mit unterschiedlichen Stilen zu zeichnen. 
Zum Beispiel einmal weiss ohne Konturlinie, einmal farbig mit dicker Kontur und einmal transparent.

# Tangram
Du kennst nun bereits Befehle zum Zeichnen von verschiedenen Formen und zum Erzeugen von verschiedenen Farbstilen. 
Am Anfang braucht man ein bisschen Übung, um sich im Koordinatensystem zurecht zu finden. Wir praktizieren das anhand von Tangram. Es hilft, sich die Formen zuerst auf Papier aufzuzeichnen! 
Tangram ist ein altes chinesiches Legespiel. Das Spiel besteht aus sieben Grundformen, aus denen eine unendliche Anzahl von Legefiguren konstruiert werden können. Die sieben Steine und Beispiele von Legeformen:
[[images/img_5011.jpg\| height=400px]]
[[images/Tangram1.png\| height=400px]]
[[images/06_tangram-p6.jpg]]
### Übung 7
  * Zeichnet eine der Tangram Formationen aus den Abbildungen oben. Überlege dir zuerst, wo die Koordinaten liegen, wenn du von einem Quadrat von 600*600 ausgehst.  Zeichne die Formation aus den sieben Grundformen des Tangram Spiels, nicht aus Linien. **Zeichne die Formation zuerst auf ein Papier mit Gitternetz und schreibe dir die Koordinaten auf.**
   Die für die schwarzen Formen benötigten Befehle sind `triangle()`, `rect()`, `quad()`.
	Du findest alle in der Referenz beschrieben. https://p5js.org/reference/ Alternativ kannst du auch online nach Tangram Formen suchen und deine Wahl mit Code zeichnen. 
  * Zusatz Challenge 1: ersetze die fixen Koordinaten mit Angaben in Abhängigkeit der Variablen width und height. Verändere die Canvas Grösse um zu testen, ob dein Code funktioniert.
  * Zusatz Challenge 2: die Shapes ohne Linien zeichnen – auf mouseClick die Linien anzeigen.

# Videos zur Repetition
Schaue die folgenden beiden Videos als Repetition:
* Formen: https://tinyurl.com/yxvzdm89
* Farben: https://tinyurl.com/yxk34t94