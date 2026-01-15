let tabuleiro = [
  [0, 1, 2, 0, 1],
  [2, 0, 1, 2, 0],
  [1, 2, 0, 1, 2],
  [0, 1, 2, 0, 1],
  [2, 0, 1, 2, 0]
];

let tamanho = 60;

let linhaAtual = 0;
let colunaAtual = 0;

function setup() {
  createCanvas(300, 300);
}

function draw() {
  background(220);

  for (let linha = 0; linha < tabuleiro.length; linha++) {
    for (let coluna = 0; coluna < tabuleiro[linha].length; coluna++) {

      let valor = tabuleiro[linha][coluna];

      if (valor === 0) fill("yellow");
      if (valor === 1) fill("pink");
      if (valor === 2) fill("lightblue");
      if (valor === 3) fill("red");

      stroke(0);
      rect(coluna * tamanho, linha * tamanho, tamanho, tamanho);
    }
  }

  noFill();
  stroke("red");
  strokeWeight(3);
  rect(colunaAtual * tamanho, linhaAtual * tamanho, tamanho, tamanho);
}

function keyPressed() {

  if (keyCode === LEFT_ARROW) colunaAtual--;
  if (keyCode === RIGHT_ARROW) colunaAtual++;
  if (keyCode === UP_ARROW) linhaAtual--;
  if (keyCode === DOWN_ARROW) linhaAtual++;


  linhaAtual = constrain(linhaAtual, 0, tabuleiro.length - 1);
  colunaAtual = constrain(colunaAtual, 0, tabuleiro[0].length - 1);

  if (keyCode === ENTER || key === " ") {
    tabuleiro[linhaAtual][colunaAtual] =
      (tabuleiro[linhaAtual][colunaAtual] + 1) % 3;
  }

  if (key === 'r' || key === 'R') {

    tabuleiro[linhaAtual].splice(colunaAtual, 1, 3);

    console.log(
      "Linha após splice:", tabuleiro[linhaAtual]);
  }
}

function mousePressed() {
  let colunaMouse = floor(mouseX / tamanho);
  let linhaMouse = floor(mouseY / tamanho);

  if ( linhaMouse >= 0 && linhaMouse < tabuleiro.length && colunaMouse >= 0 && colunaMouse < tabuleiro[0].length) {

    linhaAtual = linhaMouse;
    colunaAtual = colunaMouse;

  }
}
