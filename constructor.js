/* ==========================================================
   SECTOR 4 · CONSTRUCTOR DE LA PÁGINA
   ----------------------------------------------------------
   Arma toda la página uniendo los sectores de configuración:
   imágenes + precios + información.  Cada sección de la web
   es una función separada (header, hero, beneficios, ...).
   Si quieres cambiar el diseño o el orden de las secciones,
   este es el archivo.
   ========================================================== */

const Constructor = {

  /* ---------- Orden en que se arma la página ---------- */
  construir: function () {
    const app = document.getElementById("app");
    app.innerHTML = [
      this.cabecera(),
      "<main>",
      this.hero(),
      this.beneficios(),
      this.productos(),
      this.precios(),
      this.nosotros(),
      this.contacto(),
      "</main>",
      this.pie(),
      this.panelCarrito(),
      this.modalDetalle(),
      '<div class="toasts" id="toasts" aria-live="polite"></div>'
    ].join("");

    activarImagenes(app);
    this.activarRevelado();
    this.activarContadores();
  },

  /* ---------- Encabezado con logo, menú y carrito ---------- */
  cabecera: function () {
    const m = INFORMACION.marca;
    const enlaces = INFORMACION.navegacion.map(function (n) {
      return '<a class="nav-enlace" href="' + escaparHTML(n.destino) + '">' + escaparHTML(n.texto) + "</a>";
    }).join("");

    return (
      '<div class="progreso" id="progreso" aria-hidden="true"></div>' +
      '<header class="cabecera" id="cabecera">' +
        '<div class="contenedor cabecera-interior">' +
          '<a href="#inicio" class="marca" aria-label="' + escaparHTML(m.nombre) + ' - inicio">' +
            // ESPACIO DEL LOGO: se carga desde IMAGENES.logo
            '<span class="logo-marco">' + imagenHTML(IMAGENES.logo, "Logo de " + m.nombre, "LOGO", "logo-img", "logo") + "</span>" +
            '<span class="marca-nombre">' + escaparHTML(m.nombre) + "</span>" +
          "</a>" +
          '<nav class="nav" id="nav" aria-label="Principal">' + enlaces + "</nav>" +
          '<div class="cabecera-acciones">' +
            '<button class="btn-carrito" data-accion="abrir-carrito" aria-label="Abrir carrito">' +
              icono("carrito") + '<span class="contador oculto" id="carrito-contador">0</span>' +
            "</button>" +
            '<button class="btn-menu" data-accion="menu" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>' +
          "</div>" +
        "</div>" +
      "</header>"
    );
  },

  /* ---------- Portada ---------- */
  hero: function () {
    const h = INFORMACION.hero;
    const stats = (h.estadisticas || []).map(function (e) {
      const suf = escaparHTML(e.sufijo || "");
      return (
        '<div class="stat"><strong data-contador data-valor="' + (Number(e.valor) || 0) + '" data-sufijo="' + suf + '">0' + suf + "</strong>" +
        "<span>" + escaparHTML(e.texto) + "</span></div>"
      );
    }).join("");

    const chips = (h.chips || []).map(function (c, i) {
      return '<span class="hero-chip hero-chip-' + (i + 1) + '">' + icono("check") + escaparHTML(c) + "</span>";
    }).join("");

    return (
      '<section class="hero" id="inicio">' +
        '<div class="contenedor hero-rejilla">' +
          '<div class="hero-texto">' +
            '<span class="etiqueta">' + escaparHTML(h.etiqueta) + "</span>" +
            '<h1>' + escaparHTML(h.titulo) + ' <span class="degradado">' + escaparHTML(h.tituloResaltado) + "</span></h1>" +
            "<p>" + escaparHTML(h.texto) + "</p>" +
            '<div class="hero-botones">' +
              '<a href="#productos" class="btn btn-morado">' + escaparHTML(h.botonPrincipal) + " " + icono("flecha") + "</a>" +
              '<a href="#nosotros" class="btn btn-borde">' + escaparHTML(h.botonSecundario) + "</a>" +
            "</div>" +
            '<div class="stats">' + stats + "</div>" +
          "</div>" +
          '<div class="hero-visual">' +
            '<div class="hero-aro"></div>' +
            '<div class="hero-marco">' + imagenHTML(IMAGENES.hero, INFORMACION.marca.nombre, "Imagen principal", "") + "</div>" +
            chips +
          "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Beneficios ---------- */
  beneficios: function () {
    const b = INFORMACION.beneficios;
    const tarjetas = b.items.map(function (it, i) {
      return (
        '<div class="beneficio revelar" style="--i:' + i + '">' +
          '<div class="beneficio-icono">' + icono(it.icono) + "</div>" +
          "<h3>" + escaparHTML(it.titulo) + "</h3>" +
          "<p>" + escaparHTML(it.texto) + "</p>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="seccion" id="beneficios">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(b.etiqueta, b.titulo, "") +
          '<div class="beneficios-rejilla">' + tarjetas + "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Catálogo de productos ---------- */
  productos: function () {
    const s = INFORMACION.productosSeccion;
    const tarjetas = listarProductos().map(function (p, i) {
      return (
        '<article class="producto revelar" style="--i:' + (i % 3) + '" id="producto-' + escaparHTML(p.id) + '">' +
          '<div class="producto-media">' +
            (p.etiqueta ? '<span class="chip chip-morado">' + escaparHTML(p.etiqueta) + "</span>" : "") +
            (p.descuento ? '<span class="chip chip-verde chip-derecha">-' + p.descuento + "%</span>" : "") +
            imagenHTML(p.imagen, p.nombre, p.nombre, "producto-img") +
            '<button class="producto-vista" data-accion="detalle" data-id="' + escaparHTML(p.id) + '">Ver detalles</button>' +
          "</div>" +
          '<div class="producto-cuerpo">' +
            "<h3>" + escaparHTML(p.nombre) + "</h3>" +
            '<p class="producto-texto">' + escaparHTML(p.descripcionCorta) + "</p>" +
            '<div class="producto-pie">' +
              '<div class="precio-bloque">' + precioHTML(p) + "</div>" +
              '<button class="btn btn-verde btn-pequeno" data-accion="agregar" data-id="' + escaparHTML(p.id) + '">' + icono("mas") + " Añadir</button>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    return (
      '<section class="seccion" id="productos">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(s.etiqueta, s.titulo, s.subtitulo) +
          '<div class="productos-rejilla">' + tarjetas + "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Lista de precios: un sector por producto ---------- */
  precios: function () {
    const s = INFORMACION.preciosSeccion;
    const sectores = listarProductos().map(function (p, i) {
      const numero = String(i + 1).padStart(2, "0");
      return (
        '<div class="precio-sector revelar" style="--i:' + (i % 3) + '" id="precio-' + escaparHTML(p.id) + '">' +
          '<div class="precio-sector-cabecera">' +
            '<span class="precio-sector-num">' + numero + "</span>" +
            "<h3>" + escaparHTML(p.nombre) + "</h3>" +
          "</div>" +
          '<div class="precio-sector-valor">' + formatearPrecio(p.precio) + "</div>" +
          '<div class="precio-sector-extra">' +
            (p.precioAnterior
              ? '<span class="precio-anterior">' + formatearPrecio(p.precioAnterior) + '</span><span class="ahorro">Ahorras ' + formatearPrecio(p.precioAnterior - p.precio) + "</span>"
              : '<span class="sin-oferta">Precio regular</span>') +
          "</div>" +
          '<button class="btn btn-borde-verde btn-bloque" data-accion="agregar" data-id="' + escaparHTML(p.id) + '">' + icono("carrito") + " Añadir al carrito</button>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="seccion seccion-alt" id="precios">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(s.etiqueta, s.titulo, s.subtitulo) +
          '<div class="precios-rejilla">' + sectores + "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Nosotros ---------- */
  nosotros: function () {
    const n = INFORMACION.nosotros;
    const parrafos = n.parrafos.map(function (t) { return "<p>" + escaparHTML(t) + "</p>"; }).join("");
    const puntos = n.puntos.map(function (t) {
      return "<li>" + icono("check") + "<span>" + escaparHTML(t) + "</span></li>";
    }).join("");

    return (
      '<section class="seccion" id="nosotros">' +
        '<div class="contenedor nosotros-rejilla">' +
          '<div class="nosotros-imagen revelar">' + imagenHTML(IMAGENES.nosotros, "Sobre nosotros", "Sobre nosotros", "") + "</div>" +
          '<div class="nosotros-texto revelar" style="--i:1">' +
            '<span class="etiqueta">' + escaparHTML(n.etiqueta) + "</span>" +
            "<h2>" + escaparHTML(n.titulo) + "</h2>" +
            parrafos +
            '<ul class="lista-puntos">' + puntos + "</ul>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Contacto ---------- */
  contacto: function () {
    const c = INFORMACION.contacto;
    const datos = [
      { icono: "correo",    titulo: "Correo",    valor: c.correo },
      { icono: "telefono",  titulo: "Teléfono",  valor: c.telefono },
      { icono: "ubicacion", titulo: "Ubicación", valor: c.direccion },
      { icono: "reloj",     titulo: "Horario",   valor: c.horario }
    ].map(function (d, i) {
      return (
        '<div class="contacto-dato revelar" style="--i:' + i + '">' +
          '<div class="beneficio-icono">' + icono(d.icono) + "</div>" +
          "<div><strong>" + d.titulo + "</strong><span>" + escaparHTML(d.valor) + "</span></div>" +
        "</div>"
      );
    }).join("");

    const vendedores = c.vendedores || [];
    const boton = vendedores.length
      ? vendedores.map(function (v) {
          return '<a class="btn btn-verde" target="_blank" rel="noopener" href="https://wa.me/' + numeroWhatsApp(v.whatsapp) + '">' +
            "Escribir a " + escaparHTML(v.nombre) + " " + icono("flecha") + "</a>";
        }).join("")
      : '<a class="btn btn-verde" href="mailto:' + escaparHTML(c.correo) + '">Escríbenos un correo ' + icono("flecha") + "</a>";

    return (
      '<section class="seccion seccion-alt" id="contacto">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(c.etiqueta, c.titulo, c.subtitulo) +
          '<div class="contacto-rejilla">' + datos + "</div>" +
          '<div class="contacto-cta revelar">' + boton + "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* ---------- Pie de página ---------- */
  pie: function () {
    const m = INFORMACION.marca;
    const enlaces = INFORMACION.navegacion.map(function (n) {
      return '<a href="' + escaparHTML(n.destino) + '">' + escaparHTML(n.texto) + "</a>";
    }).join("");

    return (
      '<footer class="pie">' +
        '<div class="contenedor pie-interior">' +
          '<div class="pie-marca">' +
            '<span class="logo-marco logo-marco-pequeno">' + imagenHTML(IMAGENES.logo, "Logo de " + m.nombre, "LOGO", "logo-img", "logo") + "</span>" +
            "<div><strong>" + escaparHTML(m.nombre) + "</strong><span>" + escaparHTML(m.eslogan) + "</span></div>" +
          "</div>" +
          '<nav class="pie-nav" aria-label="Pie de página">' + enlaces + "</nav>" +
        "</div>" +
        '<div class="contenedor pie-copy">© ' + new Date().getFullYear() + " " + escaparHTML(m.nombre) + ". " + escaparHTML(INFORMACION.footer.texto) + "</div>" +
      "</footer>"
    );
  },

  /* ---------- Panel del carrito (lo llena carrito.js) ---------- */
  panelCarrito: function () {
    return (
      '<div class="superposicion" id="superposicion" data-accion="cerrar-carrito"></div>' +
      '<aside class="carrito-panel" id="carrito-panel" aria-hidden="true" aria-label="Carrito de compras">' +
        '<div class="carrito-cabecera">' +
          "<h2>" + icono("carrito") + " Tu carrito</h2>" +
          '<button class="icono-boton" data-accion="cerrar-carrito" aria-label="Cerrar carrito">' + icono("cerrar") + "</button>" +
        "</div>" +
        '<div class="carrito-items" id="carrito-items"></div>' +
        '<div class="carrito-pie" id="carrito-resumen"></div>' +
      "</aside>"
    );
  },

  /* ---------- Ventana de detalle del producto ---------- */
  modalDetalle: function () {
    return (
      '<div class="modal" id="modal" aria-hidden="true" role="dialog" aria-modal="true">' +
        '<div class="modal-fondo" data-accion="cerrar-modal"></div>' +
        '<div class="modal-caja">' +
          '<button class="icono-boton modal-cerrar" data-accion="cerrar-modal" aria-label="Cerrar">' + icono("cerrar") + "</button>" +
          '<div id="modal-contenido"></div>' +
        "</div>" +
      "</div>"
    );
  },

  abrirDetalle: function (id) {
    const p = obtenerProducto(id);
    const contenido = document.getElementById("modal-contenido");
    const caracteristicas = p.caracteristicas.map(function (c) {
      return "<li>" + icono("check") + "<span>" + escaparHTML(c) + "</span></li>";
    }).join("");

    contenido.innerHTML =
      '<div class="modal-rejilla">' +
        '<div class="modal-imagen">' + imagenHTML(p.imagen, p.nombre, p.nombre, "") + "</div>" +
        '<div class="modal-info">' +
          (p.etiqueta ? '<span class="chip chip-morado chip-estatico">' + escaparHTML(p.etiqueta) + "</span>" : "") +
          "<h3>" + escaparHTML(p.nombre) + "</h3>" +
          '<div class="precio-bloque precio-grande">' + precioHTML(p) + "</div>" +
          "<p>" + escaparHTML(p.descripcionLarga) + "</p>" +
          (caracteristicas ? '<ul class="lista-puntos">' + caracteristicas + "</ul>" : "") +
          '<button class="btn btn-verde btn-bloque" data-accion="agregar-cerrar" data-id="' + escaparHTML(p.id) + '">' + icono("carrito") + " Añadir al carrito</button>" +
        "</div>" +
      "</div>";

    activarImagenes(contenido);
    document.getElementById("modal").classList.add("abierto");
    document.getElementById("modal").setAttribute("aria-hidden", "false");
    sincronizarScroll();
  },

  /* ---------- Elegir con qué vendedor hacer el pedido ---------- */
  abrirVendedores: function () {
    const botones = INFORMACION.contacto.vendedores.map(function (v, i) {
      return (
        '<button class="vendedor" data-accion="elegir-vendedor" data-indice="' + i + '">' +
          '<span class="vendedor-inicial">' + escaparHTML(v.nombre.charAt(0)) + "</span>" +
          '<span class="vendedor-datos"><strong>' + escaparHTML(v.nombre) + "</strong><small>" + escaparHTML(v.whatsapp) + "</small></span>" +
          icono("flecha") +
        "</button>"
      );
    }).join("");

    document.getElementById("modal-contenido").innerHTML =
      '<div class="vendedores">' +
        "<h3>¿Con quién quieres hacer tu pedido?</h3>" +
        "<p>Se abrirá tu WhatsApp con el pedido listo para enviar.</p>" +
        '<div class="vendedores-lista">' + botones + "</div>" +
      "</div>";

    document.getElementById("modal").classList.add("abierto");
    document.getElementById("modal").setAttribute("aria-hidden", "false");
    sincronizarScroll();
  },

  cerrarDetalle: function () {
    document.getElementById("modal").classList.remove("abierto");
    document.getElementById("modal").setAttribute("aria-hidden", "true");
    sincronizarScroll();
  },

  /* ---------- Piezas reutilizables ---------- */
  encabezadoSeccion: function (etiqueta, titulo, subtitulo) {
    return (
      '<div class="seccion-cabecera revelar">' +
        '<span class="etiqueta">' + escaparHTML(etiqueta) + "</span>" +
        "<h2>" + escaparHTML(titulo) + "</h2>" +
        (subtitulo ? "<p>" + escaparHTML(subtitulo) + "</p>" : "") +
      "</div>"
    );
  },

  /* ---------- Animaciones al hacer scroll ---------- */
  activarRevelado: function () {
    const elementos = document.querySelectorAll(".revelar");
    if (!("IntersectionObserver" in window)) {
      elementos.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    const obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    elementos.forEach(function (el) { obs.observe(el); });
  },

  activarContadores: function () {
    const contadores = document.querySelectorAll("[data-contador]");
    const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function animar(el) {
      const fin = Number(el.dataset.valor) || 0;
      const sufijo = el.dataset.sufijo || "";
      if (reducido) { el.textContent = fin + sufijo; return; }
      const duracion = 1500;
      const inicio = performance.now();
      function paso(ahora) {
        const k = Math.min((ahora - inicio) / duracion, 1);
        const suave = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(fin * suave) + sufijo;
        if (k < 1) requestAnimationFrame(paso);
      }
      requestAnimationFrame(paso);
    }

    if (!("IntersectionObserver" in window)) {
      contadores.forEach(animar);
      return;
    }
    const obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { animar(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    contadores.forEach(function (el) { obs.observe(el); });
  }
};
