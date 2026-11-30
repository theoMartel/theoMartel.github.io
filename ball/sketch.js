// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


class Ball {
  constructor(x,y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5,5);
    this.dy = random(-5,5);
    this.radius = random(40,60);
    this.r = random(255);
    this.b = random(255);
    this.g = random(255);
  }
  display() {
    noStroke();
    fill(this.r,this.g,this.b);
    circle(this.x,this.y,this.radius*2);
  }
  move() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x > width + this.radius) {
      this.x = 0 - this.radius;
    }
    if (this.y > height + this.radius) {
      this.y = 0 - this.radius;
    }
    if (this.x < 0 - this.radius) {
      this.x = width + this.radius;
    }
    if (this.y < 0 - this.radius) {
      this.y = height + this.radius;
    }
  }
  bounce(otherBall) {
    let radiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x,this.y,otherBall.x,otherBall.y);

    if (radiSum >= distanceApart) {

      let tempX = this.dx;
      let tempY = this.dy;

      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;
    }
  }
}

let ballArray = [];




async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let ball of ballArray) {
    ball.move();
    for (let otherBall of ballArray) {
      if (ball !== otherBall) {
        ball.bounce(otherBall); 

      }
    }
    ball.display();
  }
}


function mousePressed() {
  let newBall = new Ball(mouseX,mouseY);
  ballArray.push(newBall);
}