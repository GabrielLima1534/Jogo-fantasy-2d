// Desenha o cenário do jogo (céu, chão e detalhes fixos).
function desenharCenario(ctx, larguraTela, alturaTela) {
  // Fundo do céu (opcional, caso queira mudar de cor no código em vez de só no CSS)
  ctx.fillStyle = "#87CEEB";
  ctx.fillRect(0, 0, larguraTela, alturaTela);

  // Altura da faixa do chão
  const alturaChao = 40;
  const yChao = alturaTela - alturaChao;

  // Chão verde
  ctx.fillStyle = "#2E8B57";
  ctx.fillRect(0, yChao, larguraTela, alturaChao);

  // Linha de grama/borda no topo do chão para dar acabamento
  ctx.fillStyle = "#3CB371";
  ctx.fillRect(0, yChao, larguraTela, 6);
}