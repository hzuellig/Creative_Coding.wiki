_Themen: Random vs. Noise, Projektarbeit_
***
# Random versus Noise
Vieles in der Natur ist nicht einer strengen Regelmässigkeit unterworfen, aber die Unterschiede sind auch nicht rein zufällig. Beachtet zum Beispiel die Farben eines Herbstbaumes. Versucht man, mit der random Funktion, Farben zwischen rot und grün zu erzeugen, so ergibt sich kein natürlicher Effekt. Die Farben sind zu zufällig: [Beispiel Random Color](https://editor.p5js.org/hzuellig/sketches/rCbhy2W4f) <br/>
Ein Algorithmus namens Perlin Noise, der von Ken Perlin entwickelt wurde, berücksichtigt einen natürlicheren Zufallsgenerator. Sein Algorithmus erzeugt eine ausgeglichenere Sequenz an Zufallszahlen. [Referenz zu Noise](https://p5js.org/reference/#/p5/noise)<br/>
[Weiterführende Info auf Wikipedia](https://en.wikipedia.org/wiki/Perlin_noise#:~:text=Perlin%20noise%20is%20a%20procedural,details%20are%20the%20same%20size.)<br/>
[Beispiel zu Noise](https://editor.p5js.org/hzuellig/sketches/th0eUy1b7)<br/>
Die Skizze unten illustriert, welche Funktion der Wert hat, mit dem man die Parameter erhöht. Im zweiten Beispiel auf der Referenz ist das `let noiseScale=0.02;`<br/> Generell gilt, je höher der Wert ist, desto unregelmässiger wird der Noise. Darstellung: https://genekogan.com/code/p5js-perlin-noise/ <br/>
[[images/Noise.jpg]]<br/>
### Übung 
> Integriere `noise()` in einen deiner Sketches. Die `noise()` Funktion eignet sich gut, um natürliche Kräfte zu visualisieren – wie zum Beispiel Wind. 
Experimentiere bereits im Hinblick auf die Projektarbeit. Always Iterate.
