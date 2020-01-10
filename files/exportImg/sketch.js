function setup() {
    createCanvas(400, 250);
    background(255);
}

function draw() {
    rect(0,0,300,100);
    if (keyIsPressed && key=='s') {
        console.log('s pressed');
        //mit save könnt ihr einen Export der Canvas machen
        //wichtig, hinterher noLoop, ansonsten gibt es endlos Exporte
        save('myCanvas.jpg');
        noLoop();
    }

}