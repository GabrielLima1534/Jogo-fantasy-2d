let bolas = [];

function criarBola(x, y, direcao) {
  bolas.push({
    x: x,
    y: y,
    raio: 3,
    velocidade: 14 * direcao,
    cor: "#FF0000"
  });
}

function atualizarBolas(larguraTela) {
  for (let i = 0; i < bolas.length; i++) {
    bolas[i].x += bolas[i].velocidade;

    // Remove da memória se sair da tela
    if (bolas[i].x < 0 || bolas[i].x > larguraTela) {
      bolas.splice(i, 1);
      i--;
    }
  }
}

function desenharBolas(ctx) {
  for (let bola of bolas) {
    ctx.beginPath();
    ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
    ctx.fillStyle = bola.cor;
    ctx.fill();
    ctx.closePath();
  }
}