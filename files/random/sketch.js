function setup() {
    createCanvas(400, 40);
    background(0,0,255);
}

function draw() {
    fill(255,0,0);
    noStroke();
    randomSeed(5);//Mittels randomSeed wird sicher gestellt, dass bei jedem Loop die gleichen Werte gewürfelt werden

    for(let i=0;i<width;i+=40){

        let wuerfel = parseInt(random(2));
        /*random 2 gibt Bruchzahlen Werte zwischen 0 und  2 zurück, mit 0 aber ohne 2
        d.h. 0, 0.1, 0.2 bis maximal 1.99
        wir brauchen in diesem Beispiel aber bloss zwei Werte 0 oder 1 (-> Dreieck gedreht oder nicht)
        deshalb runden wir die Bruchzahlen zu einer ganzen Zahl  0.1 gibt 0 und 1.99 gibt 1

         */

        if(wuerfel == 0){
            triangle(i,0,i+40,0, i+40,40);
        }else{
            triangle(i+40,0, i+40,40, i, 40);
        }

    }

}