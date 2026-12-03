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
    this.reach = 300;
    this.maxRadius = 50;
    this.minRadius = 15;
  }

  display() {
    noStroke();
    fill(this.colour);
    circle(this.x,this.y,this.radius*2);
  }

  update() {
    this.move();
    this.wrapAround();
    this.changeSize();
  }

  move() {
    let dx = noise(this.xTime);
    let dy = noise(this.yTime);

    dx = map(dx,0,1,-this.speed,this.speed);
    dy = map(dy,0,1,-this.speed,this.speed);

    this.x += dx;
    this.y += dy;

    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;
  }

  wrapAround() {
    if (this.x < 0) {
      this.x += width;
    }
    if (this.x > width) {
      this.x -= width;
    }
    if (this.y < 0) {
      this.y += height;
    }
    if (this.y > height) {
      this.y -= height;
    }
  }
  
  connectTo(nodesArray) {
    for (let otherNode of nodesArray) {
      if (this !== otherNode) {
        let distance = dist(this.x, this.y,otherNode.x,otherNode.y);
        if (distance <= this.reach) {
          stroke(this.colour);
          line(this.x,this.y,otherNode.x,otherNode.y);
        }
      }
    }
  }

  changeSize() {
    let mouseDistance = dist(mouseX,mouseY,this.x,this.y);
    if (mouseDistance < this.reach) {
      let theSize = map(mouseDistance,0,this.reach,this.maxRadius,this.minRadius);
      this.radius = theSize;
    }
    else {
      this.radius = 15;
    }
  }
}
async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  for (let node of nodes) {
    node.update();
    node.connectTo(nodes);
  }
  for (let node of nodes) {
    node.display();
  }
}

function mousePressed() {
  let newPoint = new MovingPoint(mouseX,mouseY);
  nodes.push(newPoint);
}