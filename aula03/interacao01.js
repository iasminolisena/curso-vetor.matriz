class Bola {
  constructor(x, y, diametro, cor) {
    this.x = x;
    this.y = y;
    this.diametro = diametro;
    this.cor = cor;
  }
  
  mover(){
    this.y += 2;
  }

  desenhar() {
    fill(this.cor);
    noStroke();
    circle(this.x, this.y, this.diametro);
  }
}

let bolas = [];

function setup() {
  createCanvas(400, 400);
  
  for(let i = 0; i < 10; i++){
    let x = random(width);
    let y = random(height);
    let diametro = random(20,60);
    let cor = color(random(255),random(255),random(255));
    
    let b = new Bola(x, y, diametro, cor);
    bolas.push(b);
  }
}

function draw() {
  background(220);

  for(i = 0; i < bolas.length; i++){
    bolas[i].mover();
    bolas[i].desenhar();
  }
}

function mousePressed() {
  let b = new Bola(mouseX, mouseY, random(20,60), color(random(255),random(255),random(255)));
  bolas.push(b);
  console.log(bolas);
}
