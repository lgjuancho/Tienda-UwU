/* ==========================================================
   ARRANQUE Y NAVEGACIÓN ENTRE PÁGINAS
   ----------------------------------------------------------
   - Construye la tienda y el carrito.
   - Router: muestra una página a la vez (Inicio, Productos,
     Precios, Nosotros, Contacto) con una transición animada.
   - Conecta los clics (botones con data-accion).
   ========================================================== */

const Router = {
  rutas: [],
  actual: null,
  destino: null,
  ocupado: false,

  iniciar: function () {
    const self = this;
    this.rutas = INFORMACION.navegacion.map(function (n) { return n.ruta; });
    window.addEventListener("hashchange", function () { self.ir(self.leer()); });
    this.mostrar(this.leer());
  },

  // Lee la página pedida en la dirección (#/productos, #/contacto, ...)
  leer: function () {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("?")[0];
    return this.rutas.indexOf(h) !== -1 ? h : this.rutas[0];
  },

  // Cambia de página con la cortina animada
  ir: function (ruta) {
    if (ruta === this.actual && !this.ocupado) return;

    const cortina = document.getElementById("cortina");
    const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cortina || reducido) {
      this.mostrar(ruta);
      window.scrollTo(0, 0);
      return;
    }

    this.destino = ruta;
    if (this.ocupado) return; // la transición en curso usará el último destino

    const self = this;
    this.ocupado = true;
    cortina.classList.remove("saliendo");
    cortina.classList.add("entrando");

    setTimeout(function () {
      // La pantalla está cubierta: se cambia la página sin que se note
      self.mostrar(self.destino);
      window.scrollTo(0, 0);
      cortina.classList.remove("entrando");
      cortina.classList.add("saliendo");

      setTimeout(function () {
        cortina.classList.remove("saliendo");
        self.ocupado = false;
        if (self.leer() !== self.actual) self.ir(self.leer());
      }, 700);
    }, 650);
  },

  mostrar: function (ruta) {
    document.querySelectorAll(".vista").forEach(function (v) {
      v.classList.toggle("activa", v.dataset.ruta === ruta);
    });
    document.querySelectorAll(".nav-enlace").forEach(function (a) {
      const activa = a.dataset.ruta === ruta;
      a.classList.toggle("activo", activa);
      if (activa) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    this.actual = ruta;
    const nav = INFORMACION.navegacion.filter(function (n) { return n.ruta === ruta; })[0];
    document.title = INFORMACION.marca.nombre + " | " +
      (ruta === this.rutas[0] ? INFORMACION.marca.eslogan : (nav ? nav.texto : ""));

    Constructor.reiniciarRevelado(document.getElementById("vista-" + ruta));
    alHacerScroll();
  }
};

document.addEventListener("DOMContentLoaded", function () {
  Constructor.construir();
  Carrito.iniciar();
  Router.iniciar();

  document.addEventListener("click", manejarClick);
  document.addEventListener("input", function (e) {
    if (e.target.id === "buscador") Constructor.pintarCatalogo();
  });
  document.addEventListener("change", function (e) {
    if (e.target.id === "orden") Constructor.pintarCatalogo();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      Carrito.cerrar();
      Constructor.cerrarDetalle();
      cerrarMenu();
    }
  });
  window.addEventListener("scroll", alHacerScroll, { passive: true });
  alHacerScroll();
});

/* ---------- Clics ---------- */
function manejarClick(e) {
  // Cierra el menú móvil al elegir un enlace
  if (e.target.closest(".nav-enlace")) cerrarMenu();

  const el = e.target.closest("[data-accion]");
  if (!el) return;

  const accion = el.dataset.accion;
  const id = el.dataset.id;

  switch (accion) {
    case "agregar":
      Carrito.agregar(id);
      el.classList.add("agregado");
      setTimeout(function () { el.classList.remove("agregado"); }, 600);
      break;
    case "agregar-cerrar":
      Carrito.agregar(id);
      Constructor.cerrarDetalle();
      break;
    case "detalle":         Constructor.abrirDetalle(id); break;
    case "cerrar-modal":    Constructor.cerrarDetalle(); break;
    case "abrir-carrito":   Carrito.abrir(); break;
    case "cerrar-carrito":  Carrito.cerrar(); break;
    case "mas":             Carrito.cambiarCantidad(id, 1); break;
    case "menos":           Carrito.cambiarCantidad(id, -1); break;
    case "quitar":          Carrito.quitar(id); break;
    case "vaciar":          Carrito.vaciar(); break;
    case "finalizar":       Carrito.finalizar(); break;
    case "elegir-vendedor":
      Carrito.enviarA(Number(el.dataset.indice));
      Constructor.cerrarDetalle();
      break;
    case "menu":            alternarMenu(); break;
  }
}

/* ---------- Menú móvil ---------- */
function alternarMenu() {
  const nav = document.getElementById("nav");
  const abierto = nav.classList.toggle("abierto");
  const boton = document.querySelector(".btn-menu");
  boton.classList.toggle("activo", abierto);
  boton.setAttribute("aria-expanded", abierto ? "true" : "false");
  sincronizarScroll();
}

function cerrarMenu() {
  const nav = document.getElementById("nav");
  if (!nav || !nav.classList.contains("abierto")) return;
  alternarMenu();
}

/* ---------- Scroll: barra de progreso y encabezado ---------- */
function alHacerScroll() {
  const cabecera = document.getElementById("cabecera");
  const progreso = document.getElementById("progreso");
  const alto = document.documentElement.scrollHeight - window.innerHeight;
  const porcentaje = alto > 0 ? (window.scrollY / alto) * 100 : 0;

  if (progreso) progreso.style.width = porcentaje + "%";
  if (cabecera) cabecera.classList.toggle("scrolled", window.scrollY > 24);
}
