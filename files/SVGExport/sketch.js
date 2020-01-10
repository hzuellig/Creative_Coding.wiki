let tile;
let tileSize=30;
let angle=4;

function setup() {
    createCanvas(600, 600,SVG);
    tile=width/tileSize;
    strokeWeight(2);
    stroke('#ED225D');
    noFill();
    noLoop();
}


function draw() {
    background(255);
    angle=4;
    for(let n=0;n<tile;n++){
        for(let m=0;m<tile;m++){
            push();
            translate(n*tileSize + tileSize/2, m*tileSize + tileSize/2);
            rotate(radians(angle));
            drawElement(tileSize);
            pop();

        }
        angle+=1;
    }

    save("export.svg");

}

function drawElement(laenge){
    for(let n=laenge;n>5;n-=5){
        rect(-n/2,-n/2,n,n);
    }
}

