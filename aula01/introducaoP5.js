class Bola {
  constructor(x, y, diametro, cor) {
    this.x = x;                // posição horizontal
    this.y = y;                // posição vertical
    this.diametro = diametro;  // tamanho do circulo
    this.cor = cor;            // cor da bola
  }

  desenhar() {
    fill(this.cor);
    noStroke();
    circle(this.x, this.y, this.diametro);
  }
}

let bola;

function setup() {
  createCanvas(400, 400);

  // criando um objeto da classe Bola
  bola = new Bola(200, 200, 200, "blue");
}

function draw() {
  background(220);

  // chamando o método da classe
  bola.desenhar();
}
