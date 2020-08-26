_Themen: Trigonometrie, Sinus und Cosinus_
***
# Sinus, Cosinus
Bislang haben wir sehr oft lineare Bewegungen verwendet, indem wir z. B. eine Variable inkrementiert haben, um einen Farbverlauf oder eine Bewegung eines Objekts auszuführen. Lineare Bewegungen sehen oft etwas stockend und „unnatürlich“ aus. Trigonometrische Funktionen geben uns die Möglichkeiten, fluidere Bewegungen zu schaffen. <br/>

Klammerbemerkung: Vielleicht hattet ihr bereits im Zusammenhang mit CSS Animationen damit zu tun gehabt. Mit der CSS Property animation-timing-function gebt ihr die mathematische Definition der Bewegung an. Siehe https://easings.net<br/>
<br/>
Im p5js schreibt ihr diese Funktionen selber. Dazu gibt es zunächst die Funktionen sin() und cos(). Aber was war der Sinus und Cosinus schon wieder?
<br/>
[[images/sin_cos.jpeg \| width=400px]]<br/>
Hier sind zwei von Videosequenzen verlinkt, die Aspekte von Sinus und Cosinus erklären.<br/>
[Erklärung, wieso Seitenverhältnisse im rechtwinkligen Dreieck vom Winkel abhängen](https://www.youtube.com/watch?v=M58ALUa_s4g)<br/>
[Erklärung Einheitskreis](https://www.youtube.com/watch?v=qJOIoWTLkGY&list=PL63A6385F43C725CC&index=6)<br/>
Diese [Animation](https://en.wikipedia.org/wiki/Sine#/media/File:Circle_cos_sin.gif) zeigt die Beziehung zwischen Sinus und Kosinus. Nehmen wir an, wir haben einen Kreis und wollen die exakte Position eines Punktes entlang der Kreislinie bestimmen. Die Cosinus-Funktion gibt uns die x (= horizontale) Position eines beliebigen Punktes zurück. Bei 0 Grad gibt die Cosinus-Funktion beispielsweise 1 zurück. Wenn wir den Punkt nach oben bewegen wollen wird seine Position durch die Sinus und Cosinus definiert. Die Sinusfunktion liefert uns den vertikalen Abstand zum Mittelpunkt des Kreises und die Cosinusfunktion den horizontalen Abstand zurück. Eine detailliertere Erklärung der Beziehung zwischen diesen Funktionen könnt ihr im Wikipedia-Eintrag nachlesen.<br/>
Wir haben nun gelernt, dass die y Koordinate mittels Sinus und die x Koordinate mittels Cosinus berechnet wird. Nun möchten wir das anwenden. Wir zeichnen ein Rechteck, das sich einem Kreis entlang bewegt, seine Ausrichtung selber aber nicht rotiert (siehe Bild unten). Das können wir mit den bisher gelerntem Konzept von translate und rotate nicht bewerkstelligen! Wir müssen die x,y Koordinate berechnen. Wir bauen nun gemeinsam [dieses Beispiel](https://editor.p5js.org/hzuellig/sketches/whfmKLswO) um. <br/>[[images/VorlageCosSin.png \| width=400px]]<br/>
[Lösung](https://editor.p5js.org/hzuellig/sketches/u0ewdPTQi)<br/>

***
# Übung 5 Experimente für Projektarbeit (***)
Versucht nun, mit dem Gelernten zu spielen. Was wäre, wenn sich der Radius laufend verändern würde? Oder was, wenn ihr den Radius mittels noise() verändern würdet? Siehe dazu auch die Arbeiten von Matt Pearson. http://zenbullets.com <br/>

***
### Aufgaben auf 24. September:<br/>
* Experimente für Projektarbeit beginnen und ins Repo pushen<br/>
* Repetition der Konzepte individuell nach Bedarf (Videos schauen, Online-Referenz Lesen, Beispiele in diesem Wiki durcharbeiten)
* [Video Sinus und Cosinus (Achtung Bsp. in Processing)](https://www.youtube.com/watch?v=znOBmOrtz_M)
* [harmonische Bewegung mit Sinus und Cosinus](https://www.youtube.com/watch?v=GvwPwIUSYqE)
***
