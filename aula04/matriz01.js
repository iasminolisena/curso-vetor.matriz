// MATRIZ DO TABULEIRO (3 CORES)
// 0 = amarelo
// 1 = rosa
// 2 = azul

let tabuleiro = [
  [0, 1, 2, 0, 1],
  [2, 0, 1, 2, 0],
  [1, 2, 0, 1, 2],
  [0, 1, 2, 0, 1],
  [2, 0, 1, 2, 0]
];

let tamanho = 60; // tamanho de cada quadrado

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

      stroke(0);
      rect(coluna * tamanho, linha * tamanho, tamanho, tamanho);
    }
  }
}