# Bonusmaterial

### Scope (Sichtbarkeit) der Variablen
**Exkurs**
Variablen haben einen globalen oder funktionalen „Scope“ (Sichtbarkeit). Beispielsweise dürfen Variablen, die entweder innerhalb der Funktionen setup() oder draw() deklariert wurden, nur in diesen Funktionen verwendet werden. Ansonsten bekommt ihr folgenden Fehler (unter der Annahme ihr verwendet die Variable x ohne sie deklariert zu haben):
`Uncaught ReferenceError: x is not defined`
Globale Variablen, Variablen, die ausserhalb von setup() und draw() deklariert wurden, können überall innerhalb des Programms verwendet werden. Als Faustregel zum Anfangen empfehle ich euch, eure Variablen global sichtbar zu machen. 
Das heisst, zuoberst im Code, ausserhalb von setup und draw zu deklarieren. Die Beispiele, die ich euch abgebe, sind so aufgebaut. <br/><br/>

Mehr Informationen zum Variablen Scoping. https://p5js.org/examples/data-variable-scope.html

### Bedingungen kombinieren
Manchmal ist es sinnvoll, mehrere Bedingungen auf einmal zu überprüfen. `if`-Anweisungen können verkettet werden, indem mit `else if` noch ein weitere Bedingung überprüft wird. Zwei Bedingungen können mit dem Zeichen && kombiniert werden. Beide Bedingungen innerhalb der Klammer (erster && zweiter) müssen wahr sein, um diesen Block auszuführen. Andernfalls geht es zum nächsten if und prüft, ob es wahr ist. Wenn ja, wird der Hintergrund grün. Wenn sich der Wert von mouseX ausserhalb des ersten und zweiten abgefragten Werte-Bereichs befindet, erst dann wird der Code-Block in der else Anweisung ausgeführt. Was passiert im oben gezeigten Sketch? Warum wird es im 3. Drittel nicht blau?<br/>
[Beispiel](https://editor.p5js.org/hzuellig/sketches/t2pIELklE)

### Export als Pixelbild .jpg oder .png
[download](files/exportImg.zip)

### Export als SVG
Die SVG Library https://github.com/zenozeng/p5.js-svg bietet die Möglichkeit, eine vektorbasierte Datei zu exportieren. Hier findet ihr ein gezipptes Beispiel. Wichtig, zusätzlich zu p5.js müsst ihr im .html File auch noch p5.svg.js einbinden.
[download](files/SVGExport.zip)

### Random
[[images/annie_albers.jpg]]<br/>
Betrachtet einmal dieses Muster von Annie Albers. https://en.wikipedia.org/wiki/Anni_Albers <br/>
Die Lebendigkeit und Schönheit des Musters entsteht durch ein einfaches Prinzip. Die Dreiecke sind im Raster einmal von der linken oberen Ecke des Rapports und einmal von der unteren rechten Ecke her gezeichnet. Die Abfolge erscheint jedoch nicht regelmässig. Beim Programmieren gibt es keinen richtigen Zufall, aber eine Funktion, die Zufall auf Basis der Zeit simuliert. https://p5js.org/reference/#/p5/random <br/>
Hier findet ihr ein Beispiel, das mit simuliertem Zufall arbeitet. <br/>
[download](files/random.zip)


### Doppelte Schleifen
Video: https://www.youtube.com/watch?v=1c1_TMdf8b8&list=PLRqwX-V7Uu6Zy51Q-x9tMWIv9cueOFTFA&t=0s<br/><br/>
Ein Vorteil von Schleifen ist, dass man eine Schleife in eine andere einbetten kann. Wir schauen uns hier die x/y Koordinaten in einem Raster aus Zeilen und Spalten an. Der Einfachheit halber ist die Breite und Höhe eines Rasterelements auf 1 gesetzt. <br/>
[[images/doppelteSchlaufe.png]]<br/>
In einem Flussdiagramm sieht eine verschachtelte Schleife so aus: 
[[images/doppelteSchlaufe2.png]]<br/>
Schaut euch nochmals dieses Beispiel an: https://editor.p5js.org/hzuellig/sketches/K3_1_a3L_
Wir haben hier eine einfache Schleife. Die Laufzeitvariable wird für die y-Position benutzt. Damit sich das Muster auch in der x-Richtung wiederholt, wird der Befehl in der Schleife wiederholt. Das könnte man einfacher lösen! 
Man kann Schleifen ineinander verschachteln und das möchten wir hier tun. <br/>
Hier ein Beispiel einer doppelte Schleife. [download](files/doppelteSchleife.zip)
<br/>
Schaffst du es, das erste Beispiel so umzuschreiben, dass du eine doppelte Schleife benutzt?<br/>


### Transformationen
#### Rotate

Drehen geschieht in p5js indem ich nicht ein einzelnes Objekt, sondern das ganze Koordinatensystem drehe. Zuerst tönt das kompliziert, aber es hat Vorteile. Man kann so ganze Formationen gemeinsam drehen.Standardmässig passiert die Rotation des Koordinatensystems um den Nullpunkt links oben. Das bedeutet aber, dass das Objekt aus dem sichtbaren Bereich gedreht wird!
[[images/rotation.png]]<br/>
[Beispiel](https://editor.p5js.org/hzuellig/sketches/66-AR__gD)
<br/>
Standardmässig erwartet p5js die Winkelangaben im Bogenmass (Radians). Die Winkelangaben sind entsprechend anzugeben, ein voller Kreis entspricht 2π. [Detailerklärungen](https://at.bettermarks.com/mathe-portal/mathebuch/winkel-im-bogenmass.html). Um mit Grad zu arbeiten, könnt den Modus entweder umstellen:<br/>

`angleMode(DEGREES);`<br/>
Oder ihr lässt euch die Gradangaben mit der Funktion radians in Radians umrechnen:<br/>

`let angabenInRadians=radians(angabenInGrad);`<br/>

####  Translate
Wenn ich hingegen ein Objekt um sein Zentrum drehen möchte, muss ich zuerst den Nullpunkt des Koordinatensystems verschieben. Das macht man mit dem Befehl `translate(x,y);`<br/>
[[images/translate.png]]<br/>
####  Übung
Um wieviele Pixel müsst ihr das Koordinatensystem schieben, damit es um sein Zentrum dreht?
[Vorlage](https://editor.p5js.org/hzuellig/sketches/d6AISSJuI)

####  push, pop

Wenn ich das Koordinatensystem verschoben und gedreht habe, dann bleibt es so. Alle weiteren Formen werden verschoben und gedreht gezeichnet. Manchmal möchte man aber etwas drehen und dann etwas darüber zeichnen, das nicht gedreht ist. Dann speicherst du zuerst die alte Position des Koordinatensystems ab. Das machst du mit der Funktion `push();` Dann machst du deine Transformationen und zeichnest die Objekte. Um das Koordinatensystem wieder zurück auf die alte Position zu bringen, rufst du den Befehl `pop();` auf. Alle Schritte im Überblick in diesem Beispiel: https://editor.p5js.org/hzuellig/sketches/sGR3lj3o_