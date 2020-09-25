# Transformationen
### Rotate

Drehen geschieht in p5js indem ich nicht ein einzelnes Objekt, sondern das ganze Koordinatensystem drehe. Zuerst tönt das kompliziert, aber es hat Vorteile. Man kann so ganze Formationen gemeinsam drehen.Standardmässig passiert die Rotation des Koordinatensystems um den Nullpunkt links oben. Das bedeutet aber, dass das Objekt aus dem sichtbaren Bereich gedreht wird!
[[images/rotation.png]]<br/>
[Beispiel](https://editor.p5js.org/hzuellig/sketches/66-AR__gD)
<br/>
Standardmässig erwartet p5js die Winkelangaben im Bogenmass (Radians). Die Winkelangaben sind entsprechend anzugeben, ein voller Kreis entspricht 2π. [Detailerklärungen](https://at.bettermarks.com/mathe-portal/mathebuch/winkel-im-bogenmass.html). Um mit Grad zu arbeiten, könnt den Modus entweder umstellen:<br/>

`angleMode(DEGREES);`<br/>
Oder ihr lässt euch die Gradangaben mit der Funktion radians in Radians umrechnen:<br/>

`let angabenInRadians=radians(angabenInGrad);`<br/>

###  Translate
Wenn ich hingegen ein Objekt um sein Zentrum drehen möchte, muss ich zuerst den Nullpunkt des Koordinatensystems verschieben. Das macht man mit dem Befehl `translate(x,y);`<br/>
[[images/translate.png]]<br/>
###  Übung
> Um wieviele Pixel müsst ihr das Koordinatensystem schieben, damit es um sein Zentrum dreht?<br/>
> [Vorlage](https://editor.p5js.org/hzuellig/sketches/d6AISSJuI)

###  push, pop

Wenn ich das Koordinatensystem verschoben und gedreht habe, dann bleibt es so. Alle weiteren Formen werden verschoben und gedreht gezeichnet. Manchmal möchte man aber etwas drehen und dann etwas darüber zeichnen, das nicht gedreht ist. Dann speicherst du zuerst die alte Position des Koordinatensystems ab. Das machst du mit der Funktion `push();` Dann machst du deine Transformationen und zeichnest die Objekte. Um das Koordinatensystem wieder zurück auf die alte Position zu bringen, rufst du den Befehl `pop();` auf. Alle Schritte im Überblick in diesem Beispiel: <br/> https://editor.p5js.org/hzuellig/sketches/sGR3lj3o_

###  Übung
> Betrachte diesen [Sketch zur Rotation](https://editor.p5js.org/hzuellig/sketches/kYj5kA-IN) und mache dir eine Kopie. Deine Aufgabe ist nun, das Quadrat ebenfalls rotieren zu lassen. Visuell wird das dann so wie unten aussehen. Tipp: Quadrat erst zeichnen, nachdem die Transformation und Rotation erfolgt ist.<br/>
> [[images/rotation_uebg.png \| height=400px]]<br/>

### Scale
Wie ihr vermuten werdet, scale() skaliert das Koordinatensystem. Der angegebene Wert ist in Prozenten, d.h. wenn wir 1.2 übergeben, skaliert das Koordinaten-System um 120%, übergibt man 2, ist es gleich 200% grösser (doppelte Grösse), etc.

***
# Übung 4 (***)
> Go crazy, kombiniere einige der Konzepte, die du gelernt hast. 
