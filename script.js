let seccionActiva = null;

function iniciarPagina() {
  const audio = document.getElementById("musica");
  const pantalla = document.getElementById("pantalla-inicio");
  audio.play().catch(() => console.log("Permiso de audio requerido"));
  pantalla.style.opacity = "0";
  setTimeout(() => { pantalla.style.display = "none"; }, 800);
}

function mostrarSeccion(id) {
  const menu = document.getElementById("menu");
  const detalle = document.getElementById(id);
  seccionActiva = detalle;
  menu.style.opacity = "0";
  setTimeout(() => {
    menu.style.display = "none";
    detalle.style.display = "block";
    setTimeout(() => { detalle.style.opacity = "1"; }, 50);
  }, 500);
}

function volverMenu() {
  const menu = document.getElementById("menu");
  if (seccionActiva) {
    seccionActiva.style.opacity = "0";
    setTimeout(() => {
      seccionActiva.style.display = "none";
      menu.style.display = "block";
      setTimeout(() => { menu.style.opacity = "1"; }, 50);
      seccionActiva = null;
    }, 500);
  }
}