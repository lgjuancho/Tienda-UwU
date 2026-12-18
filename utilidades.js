/* ==========================================================
   UTILIDADES COMPARTIDAS
   ----------------------------------------------------------
   Funciones pequeñas que usan el carrito y el constructor:
   formato de precios, íconos, imágenes con respaldo, avisos.
   Normalmente no necesitas editar este archivo.
   ========================================================== */

/* ---------- Seguridad: escapar texto antes de ponerlo en HTML ---------- */
function escaparHTML(texto) {
  return String(texto == null ? "" : texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- Precios ---------- */
const formateadorNumero = new Intl.NumberFormat("es-PE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function formatearPrecio(valor) {
  return PRECIOS.moneda.simbolo + " " + formateadorNumero.format(Number(valor) || 0);
}

/* ---------- Productos: une imágenes + precios + información ---------- */
function obtenerProducto(id) {
  const info = (INFORMACION.productos && INFORMACION.productos[id]) || {};
  const precio = (PRECIOS.productos && PRECIOS.productos[id]) || {};
  const imagen = (IMAGENES.productos && IMAGENES.productos[id]) || "";
  const actual = Number(precio.precio) || 0;
  const anterior = Number(precio.precioAnterior) || 0;

  return {
    id: id,
    nombre: info.nombre || id,
    etiqueta: info.etiqueta || "",
    descripcionCorta: info.descripcionCorta || "",
    descripcionLarga: info.descripcionLarga || info.descripcionCorta || "",
    caracteristicas: info.caracteristicas || [],
    imagen: imagen,
    precio: actual,
    precioAnterior: anterior > actual ? anterior : 0,
    descuento: anterior > actual ? Math.round((1 - actual / anterior) * 100) : 0
  };
}

function listarProductos() {
  return Object.keys(PRECIOS.productos).map(obtenerProducto);
}

function precioHTML(p) {
  return (
    '<span class="precio">' + formatearPrecio(p.precio) + "</span>" +
    (p.precioAnterior ? '<span class="precio-anterior">' + formatearPrecio(p.precioAnterior) + "</span>" : "")
  );
}

/* ---------- Íconos (SVG en línea) ---------- */
const ICONOS = {
  carrito:  '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  bolsa:    '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  camion:   '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  escudo:   '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  soporte:  '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  etiqueta: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  mas:      '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  menos:    '<line x1="5" y1="12" x2="19" y2="12"/>',
  cerrar:   '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  basura:   '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  correo:   '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  telefono: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
  ubicacion:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  reloj:    '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  check:    '<polyline points="20 6 9 17 4 12"/>',
  buscar:   '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  chat:     '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  flecha:   '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
};

function icono(nombre) {
  return (
    '<svg class="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONOS[nombre] || "") +
    "</svg>"
  );
}

/* ---------- Imágenes con respaldo automático ---------- */
function rutaImagen(archivo) {
  if (!archivo) return "";
  if (/^(https?:)?\/\//i.test(archivo) || archivo.indexOf("data:") === 0) return archivo;
  return IMAGENES.carpeta + archivo;
}

function placeholderSVG(texto, modo) {
  let svg;
  if (modo === "logo") {
    svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">' +
      '<rect width="120" height="120" rx="24" fill="#14141f"/>' +
      '<rect x="8" y="8" width="104" height="104" rx="18" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="8 7"/>' +
      '<text x="60" y="68" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#2ee67a">LOGO</text>' +
      "</svg>";
  } else {
    svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1030"/><stop offset="1" stop-color="#0a2016"/></linearGradient></defs>' +
      '<rect width="600" height="600" fill="url(#g)"/>' +
      '<rect x="40" y="40" width="520" height="520" rx="28" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="14 12"/>' +
      '<text x="300" y="292" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="34" fill="#c4b5fd">' + escaparHTML(texto) + "</text>" +
      '<text x="300" y="340" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#2ee67a">imagen pendiente</text>' +
      "</svg>";
  }
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function imagenHTML(archivo, alt, etiqueta, clase, modo) {
  const ruta = rutaImagen(archivo) || placeholderSVG(etiqueta, modo);
  return (
    '<img class="' + escaparHTML(clase || "") + '" src="' + escaparHTML(ruta) + '" alt="' + escaparHTML(alt) + '"' +
    ' data-fallback="' + escaparHTML(etiqueta) + '"' +
    (modo ? ' data-modo="' + escaparHTML(modo) + '"' : "") +
    ' loading="lazy" decoding="async">'
  );
}

// Si una imagen no carga (archivo inexistente), se reemplaza por un recuadro.
function activarImagenes(raiz) {
  (raiz || document).querySelectorAll("img[data-fallback]").forEach(function (img) {
    img.addEventListener("error", function () {
      img.src = placeholderSVG(img.dataset.fallback, img.dataset.modo);
    }, { once: true });
  });
}

/* ---------- Avisos (toasts) ---------- */
function mostrarToast(mensaje) {
  const cont = document.getElementById("toasts");
  if (!cont) return;
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = icono("check") + "<span>" + escaparHTML(mensaje) + "</span>";
  cont.appendChild(t);
  setTimeout(function () {
    t.classList.add("saliendo");
    setTimeout(function () { t.remove(); }, 350);
  }, 2400);
}

/* ---------- WhatsApp: deja solo dígitos y agrega el código de país ---------- */
function numeroWhatsApp(valor) {
  const digitos = String(valor || "").replace(/\D/g, "");
  if (digitos.length === 9) return String(INFORMACION.contacto.codigoPais || "") + digitos;
  return digitos;
}

/* ---------- Bloqueo de scroll cuando hay paneles abiertos ---------- */
function sincronizarScroll() {
  const hayPanel = document.querySelector(".carrito-panel.abierto, .modal.abierto, .nav.abierto");
  document.body.classList.toggle("sin-scroll", !!hayPanel);
}
