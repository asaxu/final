
let art;

function setup() {
  createCanvas(500, 800);
  angleMode(DEGREES);
  noStroke();
  art = new AbstractArt();
}

function draw() {
  background(15); 
  art.display();
}


//  CLASS
class AbstractArt {
  constructor() {
    this.noiseOffset = 0; 
  }

  display() {
    this.drawMainShapes();
    this.drawStripes();
    this.drawDiagonalNoiseLines();
  }




  drawMainShapes() {
    
    drawRect(color(220, 40, 40), 150, 400, 175, 200);

    // drawing still shapes in the painting
    push();
    fill(240);
    translate(250, 140);
    rotate(-20);
    rect(0, 0, 250, 180);
    pop();

    
    drawCircle(color(245), 130, 330, 350);

    
    fill(20, 20, 40);
    arc(330, 350, 260, 260, -90, 90);

   
    drawCircle(color(25), 25, 270, 140);

    
    for (let i = 0; i < 3; i++) {
      fill(240);
      rect(320 + i * 15, 160 + i * 5, 80, 8);
    }
  }


  drawStripes() {
    fill(240);
    for (let i = 0; i < 6; i++) {
      rect(120 + i * 20, 600, 10, 100);
    }
    for (let i = 0; i < 9; i++) {
      rect(120 + i * 18, 700, 12, 8);
    }
  }

//moving lines
  drawDiagonalNoiseLines() {
    stroke(240);
    strokeWeight(2);

    for (let i = 0; i < 6; i++) {
      let x1 = noise(this.noiseOffset + i) * width;
      let y1 = noise(this.noiseOffset + i + 10) * height;
      let x2 = noise(this.noiseOffset + i + 20) * width;
      let y2 = noise(this.noiseOffset + i + 30) * height;

      line(x1, y1, x2, y2);
    }

    this.noiseOffset += 0.005; 
    noStroke();
  }
}


//FUNCTIONS


function drawRect(fillColor, w, h, x, y) {
  fill(fillColor);
  rect(x, y, w, h);
}


function drawCircle(fillColor, r, x, y) {
  fill(fillColor);
  circle(x, y, r * 2);
}