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

### Export als SVG

### Random

### Lokales Arbeiten, Atom Editor

### Doppelte Schlaufen

### Transformationen