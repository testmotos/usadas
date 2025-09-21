// --- MENÚ HAMBURGUESA ---
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  menuBtn.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (window.innerWidth <= 480) { 
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove("open");
      menuBtn.classList.remove("open");
    }
  }
});

// --- BOTÓN CAPTURA ---
const capturaBtn = document.getElementById("captura-btn");
const btnPrimaMin = document.getElementById("myBtnPriminusa");
const btnNuevaCot = document.querySelector(".btnnvacotusada");
const inputPrimaMin = document.getElementById("numero2");

// Inicialmente deshabilitado
capturaBtn.style.pointerEvents = "none";
capturaBtn.style.opacity = "0.5";

// Habilitar captura
function habilitarCaptura() {
  capturaBtn.style.pointerEvents = "auto";
  capturaBtn.style.opacity = "1";
}

// Deshabilitar captura
function deshabilitarCaptura() {
  capturaBtn.style.pointerEvents = "none";
  capturaBtn.style.opacity = "0.5";
}

// Habilitar al click del botón de Prima Mínima
btnPrimaMin.addEventListener("click", habilitarCaptura);

// Habilitar al presionar Enter en input de prima mínima
inputPrimaMin.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    habilitarCaptura();
    btnPrimaMin.click();
  }
});

// Deshabilitar al crear nueva cotización
btnNuevaCot.addEventListener("click", deshabilitarCaptura);

// --- FUNCIÓN DE CAPTURA DE PANTALLA ---
capturaBtn.addEventListener("click", () => {

  // Cerrar sidebar en móvil
  if (window.innerWidth <= 480) {
    sidebar.classList.remove("open");
    menuBtn.classList.remove("open");
  }

  // Crear contenedor virtual con ancho de escritorio
  const virtualContainer = document.createElement("div");
  virtualContainer.style.width = "360px"; // ancho de escritorio
  virtualContainer.style.background = "#fff";
  virtualContainer.style.padding = "20px";
  virtualContainer.style.position = "absolute";
  virtualContainer.style.left = "-9999px";

  // Clonar los elementos a capturar
  const lblCalPrima = document.getElementById("lblprima").parentNode.cloneNode(true);
  const tituloPago = document.querySelector(".titulo-pago").cloneNode(true);
  const tablaContainer = document.querySelector(".tabla-container").cloneNode(true);

  // Añadir al contenedor virtual
  virtualContainer.appendChild(lblCalPrima);
  virtualContainer.appendChild(tituloPago);
  virtualContainer.appendChild(tablaContainer);

  document.body.appendChild(virtualContainer);

  // Capturar con html2canvas
  html2canvas(virtualContainer, { scale: 2 }).then(canvas => {
    const link = document.createElement("a");
    link.download = "captura_cotizacion.png";
    link.href = canvas.toDataURL();
    link.click();
    document.body.removeChild(virtualContainer);
  });
});