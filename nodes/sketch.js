// connected nodes OOP demo

let nodes = [];

class MovingPoint {
  constructor(x,y) {
    this.x = x;
    this.y = y;
    this.radius = 15;
    this.xTime = random(1000);
    this.yTime = random(10000);
    this.deltaTime = 0.05;
    this.speed = 5;
    this.colour = color(random(255),random(255),random(255));
  }

  display() {
    noStroke();
    fill(this.colour);
    circle(this.x,this.y,this.radius*2);
  }
}
async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let node of nodes) {
    node.display();
  }
}

function mousePressed() {
  let newPoint = new MovingPoint(mouseX,mouseY);
  nodes.push(newPoint);
}