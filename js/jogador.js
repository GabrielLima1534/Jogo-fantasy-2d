const jogador = {
  x: 100,
  y: 300,
  largura:30,
  altura: 120,
  velocidade: 5,
  cor: "#3333FF",
  direcao: 1 // 1 = direita, -1 = esquerda
};

function atualizarJogador(larguraTela) {
  if (teclas["ArrowRight"] || teclas["KeyD"]) {
    jogador.x += jogador.velocidade;
    jogador.direcao = 1;
  }
  if (teclas["ArrowLeft"] || teclas["KeyA"]) {
    jogador.x -= jogador.velocidade;
    jogador.direcao = -1;
  }

  // Impede de sair pelas bordas laterais
  if (jogador.x < 0) jogador.x = 0;
  if (jogador.x + jogador.largura > larguraTela) {
    jogador.x = larguraTela - jogador.largura;
  }
}

function desenharJogador(ctx) {
  ctx.fillStyle = jogador.cor;
  ctx.fillRect(jogador.x, jogador.y, jogador.largura, jogador.altura);
}

function jogadorAtirar() {
  const centroX = jogador.x + (jogador.largura / 2);
  const centroY = jogador.y + (jogador.altura / 2);
  criarBola(centroX, centroY, jogador.direcao);
}