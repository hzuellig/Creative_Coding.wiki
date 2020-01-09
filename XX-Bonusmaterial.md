# Bonusmaterial

### Scope (Sichtbarkeit) der Variablen
**Exkurs**
Variablen haben einen globalen oder funktionalen „Scope“ (Sichtbarkeit). Beispielsweise dürfen Variablen, die entweder innerhalb der Funktionen setup() oder draw() deklariert wurden, nur in diesen Funktionen verwendet werden. Ansonsten bekommt ihr folgenden Fehler (unter der Annahme ihr verwendet die Variable x ohne sie deklariert zu haben):
`Uncaught ReferenceError: x is not defined`
Globale Variablen, Variablen, die ausserhalb von setup() und draw() deklariert wurden, können überall innerhalb des Programms verwendet werden. Als Faustregel zum Anfangen empfehle ich euch, eure Variablen global sichtbar zu machen. 
Das heisst, zuoberst im Code, ausserhalb von setup und draw zu deklarieren. Die Beispiele, die ich euch abgebe, sind so aufgebaut. 

Mehr Informationen zum Variablen Scoping. https://p5js.org/examples/data-variable-scope.html

