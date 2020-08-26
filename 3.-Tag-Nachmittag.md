_Themen: Datenstrukturen (Arrays), Arrays und Schleifen, Random_
***

# Arrays
Viele verschiedene Variablen in einem Sketch zu verwalten wird schnell unübersichtlich. Betrachte den Code in diesem Beispiel: <br/> https://editor.p5js.org/hzuellig/sketches/D8JJrHjhF <br/> 
Ein Array ist dazu da, inhaltlich zusammen gehörenden Variablen gemeinsam zu verwalten. <br/> 
Definition:   eine bestimmte Anzahl Daten-Elemente, welche unter dem gleichen Namen abgespeichert sind.  z.Bsp.<br/> 
> Gebäude der Bahnhofstrasse     <br/> 
> Bahnhofstrasse = Name des Arrays  <br/> 
> Gebäude = Daten-Elemente im Array   <br/> 
> Sprüngli <br/> 
> Credit Suisse <br/> 
 > Globus <br/> 
  > Um die Gebäude zu finden, braucht es eine Nummerierung (Index)  <br/> 
> Die Indexe eines Arrays beginnen bei 0. Über Arrayname und Indexnummer in eckiger Klammer wird ein Element initialisiert:<br/> 
  > `Bahnhofstrasse [0] = Sprüngli ` <br/> 
> `Bahnhofstrasse [1] = Credit Suisse`<br/> 
> etc.<br/> 
> Über Arrayname und Indexnummer kann auf diesen Wert wieder zugegriffen werden.<br/> 
  > `Bahnhofstrasse [0]`<br/> 
> enthält den Wert 'Sprüngli'. <br/> 

## Beispiel Arrays
Jeder Eintrag, welcher in einem Array gespeichert ist, wird typischerweise als Element bezeichnet und hat einen Index, der seine Position definiert. Das erste Element innerhalb eines Arrays hat den Index 0, das zweite hat den Index 1 und so weiter; das letzte Element hat den Index gleich der Anzahl aller Elemente minus 1. Wir können beispielsweise eine Farbpalette innerhalb eines Arrays speichern:<br/> 
`let colors = [ "#FF0000", "#FFC000", "#E0FF00", "#7EFF00", "#21FF00" ];`<br/> 
Ein Array kann in jedem Eintrag Zahlen, Strings (=Buchstaben), oder auch ein weiteres Array enthalten.<br/> 
Um die Anzahl der Element in einem Array herauszufinden, gibt es die Eigenschaft `length`, welches die Länge des Arrays als Zahl zurückgibt. Probiert mal: `console.log(colors.length);` auszugeben. 
## Durch ein Array "loopen"
Sobald man die Länge eines Arrays kennt, kann man mit einer for Schleife alle Elemente einer Liste mit nur wenigen Zeilen Code auslesen. <br/> 
[Beispiel](https://editor.p5js.org/hzuellig/sketches/oUWHXXH1_)

## Übung 
> Versucht, innerhalb der for Schleife Elemente zu kreieren, so dass die Farben unterschiedlich eingesetzt werden.
> Erstellt selber ein zweites Array und füllt es, z.Bsp. mit Zahlen für Positionen oder Grössenangaben. Benutzt das zweite Array ebenfalls in der Schleife.

# Random
Beim Programmieren gibt es keinen richtigen Zufall, aber eine Funktion, die Zufall auf Basis der Zeit simuliert. [Referenz auf p5js](https://p5js.org/reference/#/p5/random) <br/>
Studiere die Beispiele auf dem Link oben. <br/>
`let rnd = random(5);` <br/>
Achtung `rnd` ist eine Fliesskommazahl – keine Ganzzahl. In [diesem Beispiel](https://editor.p5js.org/hzuellig/sketches/fken9vMoj) seht ihr, wie Random benutzt wird, um einen zufälligen Eintrag aus einem Array zu ziehen. Die Fliesskommazahl wird mit `int()` in eine Ganzzahl 'abgerundet'. Es handelt sich dabei nicht um eine mathematischen Rundung. Die Zahlen hinter dem Komma werden einfach abgeschnitten. 

### Random Inspiration
[[images/annie_albers.jpg]]<br/>
Betrachtet einmal dieses Muster von Annie Albers. https://en.wikipedia.org/wiki/Anni_Albers <br/>
Die Lebendigkeit und Schönheit des Musters entsteht durch ein einfaches Prinzip. Die Dreiecke sind im Raster einmal von der linken oberen Ecke des Rapports und einmal von der unteren rechten Ecke her gezeichnet. Die Abfolge erscheint jedoch nicht regelmässig. Hier findet ihr weitere Beispiele, die mit Random arbeiten: http://www.generative-gestaltung.de/2/sketches/?01_P/P_2_1_1_01, http://www.generative-gestaltung.de/2/sketches/?01_P/P_2_1_1_02

## Übung 
> Nimm einen deiner Entwürfe, mache eine Kopie und versuche etwas 'randomness' zu integrieren. Sei es die Position, die Farbe, die Drehung ... ergänze den Entwurf mit einem Grad an Zufall. Teste, wieviel Zufall interessant ist und wo die Gestaltung chaotisch und ungeordnet erscheint.
***
### Aufgaben auf 3. Oktober:<br/>
* Übung 4 entwerfen und ins Repo pushen<br/>
* Repetition der Konzepte individuell nach Bedarf (Videos schauen, Online-Referenz Lesen, Beispiele in diesem Wiki durcharbeiten)
* Video zur Repetition Array: https://www.youtube.com/watch?v=VIQoUghHSxU
* Video zur Repetition Translate, Rotate, Scale: https://www.youtube.com/watch?v=o9sgjuh-CBM&t=11s
***