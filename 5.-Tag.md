# Projektarbeit
Individuelle Inputs und Unterstützung

## Integration von GUI Elementen 

***
Selbstudium, Freiwillig:
## JSON und weatherstack API

***
## JSON Objekt
Ein JSON Objekt ist ein sehr flexibles Datenformat. Dabei kann eine Eigenschaft einen Wert, ein weiteres Objekt, oder ein Array enthalten. Schauen wir uns ein Beispiel an, bei dem eine Eigenschaft ein weiteres Objekt enthält und ein Array enthält.<br/>
`let person={` <br/>
  `name:"Olympia",` <br/>
  `age:3,` <br/>
  `height:96.5,` <br/>
  `state:"giggling",` <br/>
  `brother:{` <br/>
    `name:"Elias",` <br/>
    `age:6` <br/>
  `},` <br/>
  `favoriteColors:["purple","blue","pink"]` <br/>
`}`<br/>
Wenn ihr hier auf einen Wert zugreifen möchtet, so müsst ihr auf jeder Ebene unterscheiden, ob ihr euch in einem Objekt oder Array befindet. Die Objektnotation folgt der Punktlogik, falls das Objekt aber ein Array enthält, müsst ihr es über eckige Klammern und Schlüssel ansprechen:<br/>
`person.brother.age;//6`<br/>
`person.favoriteColors[1]; //blue`<br/>

Wir haben hier Beispiele angesehen, die über zwei Hierachiestufen geschachtelt sind. Ein JSON Format kann aber über beliebige Ebenen geschachtelt werden. Etwas komplexere Beispiele findet ihr hier: https://shiffman.net/a2z/data-apis/. Wir werden im Folgenden Wetterdaten laden und sehen, dass auch hier das JSON Format mehrfach geschachtelt ist.
## Weatherstack API

Daten können auch von anderen Resourcen geladen werden. In den meisten Fällen müsst ihr mit einer API Schnittstelle kommunizieren, um Daten von einem Dienst/Service zu erhalten. Eine API (englisch application programming interface, wörtlich Anwendungs­programmier­schnittstelle) ist ein Programmteil, der von einem Softwaresystem anderen Programmen zur Anbindung an das System zur Verfügung gestellt wird. In unserem Fall laden wir das aktuelle Wetter von einem Wetter Server, welcher uns die Antwort in Form eines JSON (Abk. JavaScript Object Notation) Objekts liefert. Wir verwenden zunächst die Funktion loadJSON von p5js. Lest mehr dazu hier<br/>
Dokumentation der API von weatherstack: https://weatherstack.com/documentation<br/>

Erweiterung Chrome JSON Formater: https://chrome.google.com/webstore/detail/json-formatter/bcjindcccaagfpapjjmafapmmgkkhgoa oder Firefox benutzen. → Formatierte Ausgabe von JSON Dateien

## Wind
Das Beispiel1 setzt die Windstärke in Rotation um.<br/><br/>
> [Beispiel1](https://editor.p5js.org/hzuellig/sketches/7-TFB7Dfn) <br/> Achtung Code auf localhost laufen lassen. Gratis key von weatherstack unterstützt SSL nicht und läuft bloss auf localhost

Das Beispiel2 setzt die Windrichtung und Windstärke in eine Bewegungsrichtung um und bewegt eine Linie in die Windrichtung. Es benutzt dafür folgende Konzepte. 
> [Beispiel2](https://editor.p5js.org/hzuellig/sketches/X7tu691d9) <br/> Achtung Code auf localhost laufen lassen. Gratis key von weatherstack unterstützt SSL nicht und läuft bloss auf localhost

* API Zugriff
* Speicherung der x,y Position in einem Objekt
* Aus einem Winkel (Windrichtung) und einer Länge (Windstärke) mittels Sinus und Cosinus y-Bewegung und x-Bewegung rechnen.
* Übersetzung in eine Bewegung, Update der Position in jedem Frame
* Ränder abfragen und Position neu setzen, wenn Linie aus dem Bild wandert