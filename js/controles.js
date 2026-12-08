const teclas = {};

function configurarControles(aoAtirar) {
  window.addEventListener("keydown", (e) => {
    teclas[e.code] = true;

    if (e.code === "Space") {
      aoAtirar();
    }
  });

  window.addEventListener("keyup", (e) => {
    teclas[e.code] = false;
  });
}