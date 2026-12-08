const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");

configurarControles(jogadorAtirar);

function atualizar() {
  atualizarJogador(canvas.width);
  atualizarBolas(canvas.width);
}

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Chama a função que está em js/cenario.js
  desenharCenario(ctx, canvas.width, canvas.height);
  desenharJogador(ctx);
  desenharBolas(ctx);
}

function gameLoop() {
  atualizar();
  desenhar();
  requestAnimationFrame(gameLoop);
}

gameLoop();