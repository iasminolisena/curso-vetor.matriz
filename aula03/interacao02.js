class Bola {
  constructor(x, y, diametro, cor) {
    this.x = x;                // posição horizontal
    this.y = y;                // posição vertical
    this.diametro = diametro;  // tamanho do circulo
    this.cor = cor;            // cor da bola
  }
  
  mover(){
    this.y += 0.5;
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

  for(let i = 0 ; i < 10; i++){
    let x = random(width);
    let y = random(height);
    let diametro = random(20,60);
    let cor = color(random(255), random(255), random(255));
    
    let b = new Bola(x, y, diametro, cor);
    bolas.push(b);
  }
}

function draw() {
  background(220);

  for(i = bolas.length - 1; i >=0; i--){
    bolas[i].desenhar();
    bolas[i].mover();
    
    if(bolas[i].y - bolas[i].diametro/2 > height){
       bolas.splice(i,1);
    }
  }
  console.log(bolas);
}

function mousePressed(){
  let b = new Bola(mouseX, mouseY, random(20,60),color(random(255), random(255), random(255)));
  bolas.push(b);
}