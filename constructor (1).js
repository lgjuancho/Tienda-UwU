/* ==========================================================
   SECTOR 4 · CONSTRUCTOR DE LA PÁGINA
   ----------------------------------------------------------
   Arma la tienda uniendo los sectores de configuración:
   imágenes + precios + información.

   La tienda tiene 5 PÁGINAS (Inicio, Productos, Precios,
   Nosotros, Contacto). Cada una es una función "pagina...".
   El cambio entre páginas lo maneja main.js (Router).
   ========================================================== */

const Constructor = {

  /* ---------- Arma toda la tienda ---------- */
  construir: function () {
    const app = document.getElementById("app");
    app.innerHTML = [
      this.anuncio(),
      this.cabecera(),
      '<main id="vistas">',
        this.vista("inicio", this.paginaInicio()),
        this.vista("productos", this.paginaProductos()),
        this.vista("precios", this.paginaPrecios()),
        this.vista("nosotros", this.paginaNosotros()),
        this.vista("contacto", this.paginaContacto()),
      "</main>",
      this.pie(),
      this.panelCarrito(),
      this.modalDetalle(),
      '<div class="toasts" id="toasts" aria-live="polite"></div>',
      this.cortina()
    ].join("");

    activarImagenes(app);
    this.pintarCatalogo();
    this.activarRevelado();
    this.activarContadores();
  },

  vista: function (ruta, contenido) {
    return '<div class="vista" id="vista-' + ruta + '" data-ruta="' + ruta + '">' + contenido + "</div>";
  },

  /* =========================================================
     PIEZAS GENERALES
     ========================================================= */

  anuncio: function () {
    if (!INFORMACION.anuncio) return "";
    return '<div class="anuncio"><span class="anuncio-punto"></span>' + escaparHTML(INFORMACION.anuncio) + "</div>";
  },

  cabecera: function () {
    const m = INFORMACION.marca;
    const enlaces = INFORMACION.navegacion.map(function (n) {
      return '<a class="nav-enlace" data-ruta="' + escaparHTML(n.ruta) + '" href="#/' + escaparHTML(n.ruta) + '">' + escaparHTML(n.texto) + "</a>";
    }).join("");

    return (
      '<div class="progreso" id="progreso" aria-hidden="true"></div>' +
      '<header class="cabecera" id="cabecera">' +
        '<div class="contenedor cabecera-interior">' +
          '<a href="#/inicio" class="marca" aria-label="' + escaparHTML(m.nombre) + ' - inicio">' +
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

  /* Cortina animada que cubre la pantalla al cambiar de página */
  cortina: function () {
    return (
      '<div class="cortina" id="cortina" aria-hidden="true">' +
        "<span></span><span></span><span></span><span></span><span></span>" +
        '<div class="cortina-marca">' + escaparHTML(INFORMACION.marca.nombre) + "</div>" +
      "</div>"
    );
  },

  /* Franja de título que lleva cada página interna */
  bannerPagina: function (ruta, etiqueta, titulo, subtitulo) {
    const nav = INFORMACION.navegacion.filter(function (n) { return n.ruta === ruta; })[0];
    return (
      '<header class="pagina-cabecera">' +
        '<div class="contenedor">' +
          '<nav class="migas" aria-label="Ruta"><a href="#/inicio">Inicio</a><span>/</span><span>' + escaparHTML(nav ? nav.texto : ruta) + "</span></nav>" +
          '<span class="etiqueta">' + escaparHTML(etiqueta) + "</span>" +
          "<h1>" + escaparHTML(titulo) + "</h1>" +
          (subtitulo ? "<p>" + escaparHTML(subtitulo) + "</p>" : "") +
        "</div>" +
      "</header>"
    );
  },

  encabezadoSeccion: function (etiqueta, titulo, subtitulo) {
    return (
      '<div class="seccion-cabecera revelar">' +
        '<span class="etiqueta">' + escaparHTML(etiqueta) + "</span>" +
        "<h2>" + escaparHTML(titulo) + "</h2>" +
        (subtitulo ? "<p>" + escaparHTML(subtitulo) + "</p>" : "") +
      "</div>"
    );
  },

  /* =========================================================
     PÁGINA 1 · INICIO
     ========================================================= */
  paginaInicio: function () {
    return this.hero() + this.beneficios() + this.destacados() + this.llamado();
  },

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
      '<section class="hero">' +
        '<div class="contenedor hero-rejilla">' +
          '<div class="hero-texto">' +
            '<span class="etiqueta">' + escaparHTML(h.etiqueta) + "</span>" +
            "<h1>" + escaparHTML(h.titulo) + ' <span class="degradado">' + escaparHTML(h.tituloResaltado) + "</span></h1>" +
            "<p>" + escaparHTML(h.texto) + "</p>" +
            '<div class="hero-botones">' +
              '<a href="#/productos" class="btn btn-morado">' + escaparHTML(h.botonPrincipal) + " " + icono("flecha") + "</a>" +
              '<a href="#/nosotros" class="btn btn-borde">' + escaparHTML(h.botonSecundario) + "</a>" +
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
      '<section class="seccion">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(b.etiqueta, b.titulo, "") +
          '<div class="beneficios-rejilla">' + tarjetas + "</div>" +
        "</div>" +
      "</section>"
    );
  },

  destacados: function () {
    const d = INFORMACION.inicio.destacados;
    const self = this;
    const tarjetas = listarProductos().slice(0, 3).map(function (p, i) {
      return self.tarjetaProducto(p, i);
    }).join("");

    return (
      '<section class="seccion seccion-alt">' +
        '<div class="contenedor">' +
          this.encabezadoSeccion(d.etiqueta, d.titulo, d.subtitulo) +
          '<div class="productos-rejilla">' + tarjetas + "</div>" +
          '<div class="centrado"><a href="#/productos" class="btn btn-borde">' + escaparHTML(d.boton) + " " + icono("flecha") + "</a></div>" +
        "</div>" +
      "</section>"
    );
  },

  llamado: function () {
    const c = INFORMACION.inicio.cta;
    return (
      '<section class="seccion seccion-chica">' +
        '<div class="contenedor">' +
          '<div class="cta-banda revelar">' +
            "<div><h2>" + escaparHTML(c.titulo) + "</h2><p>" + escaparHTML(c.texto) + "</p></div>" +
            '<div class="cta-botones">' +
              '<a class="btn btn-verde" href="#/productos">' + escaparHTML(c.botonPrincipal) + " " + icono("flecha") + "</a>" +
              '<a class="btn btn-borde" href="#/contacto">' + escaparHTML(c.botonSecundario) + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* =========================================================
     PÁGINA 2 · PRODUCTOS (con buscador y orden)
     ========================================================= */
  paginaProductos: function () {
    const s = INFORMACION.productosSeccion;
    return (
      this.bannerPagina("productos", s.etiqueta, s.titulo, s.subtitulo) +
      '<section class="pagina-cuerpo">' +
        '<div class="contenedor">' +
          '<div class="herramientas">' +
            '<label class="buscador">' + icono("buscar") +
              '<input type="search" id="buscador" placeholder="Buscar productos..." autocomplete="off" aria-label="Buscar productos">' +
            "</label>" +
            '<label class="orden"><span>Ordenar por</span>' +
              '<select id="orden" aria-label="Ordenar productos">' +
                '<option value="defecto">Destacados</option>' +
                '<option value="menor">Precio: menor a mayor</option>' +
                '<option value="mayor">Precio: mayor a menor</option>' +
                '<option value="nombre">Nombre (A-Z)</option>' +
              "</select>" +
            "</label>" +
            '<span class="conteo" id="conteo"></span>' +
          "</div>" +
          '<div class="productos-rejilla" id="productos-rejilla"></div>' +
        "</div>" +
      "</section>"
    );
  },

  tarjetaProducto: function (p, i) {
    return (
      '<article class="producto aparece" style="--i:' + (i % 6) + '" id="producto-' + escaparHTML(p.id) + '">' +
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
  },

  /* Dibuja el catálogo aplicando buscador y orden */
  pintarCatalogo: function () {
    const cont = document.getElementById("productos-rejilla");
    if (!cont) return;
    const buscador = document.getElementById("buscador");
    const selector = document.getElementById("orden");
    const texto = ((buscador && buscador.value) || "").trim().toLowerCase();
    const orden = (selector && selector.value) || "defecto";
    const self = this;

    const lista = listarProductos().filter(function (p) {
      return !texto || (p.nombre + " " + p.descripcionCorta).toLowerCase().indexOf(texto) !== -1;
    });

    if (orden === "menor") lista.sort(function (a, b) { return a.precio - b.precio; });
    if (orden === "mayor") lista.sort(function (a, b) { return b.precio - a.precio; });
    if (orden === "nombre") lista.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });

    cont.innerHTML = lista.length
      ? lista.map(function (p, i) { return self.tarjetaProducto(p, i); }).join("")
      : '<div class="sin-resultados">' + icono("buscar") + "<h3>No encontramos productos</h3><p>Prueba con otra palabra.</p></div>";
    activarImagenes(cont);

    const conteo = document.getElementById("conteo");
    if (conteo) conteo.textContent = lista.length + (lista.length === 1 ? " producto" : " productos");
  },

  /* =========================================================
     PÁGINA 3 · PRECIOS (un sector por producto)
     ========================================================= */
  paginaPrecios: function () {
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
      this.bannerPagina("precios", s.etiqueta, s.titulo, s.subtitulo) +
      '<section class="pagina-cuerpo">' +
        '<div class="contenedor"><div class="precios-rejilla">' + sectores + "</div></div>" +
      "</section>"
    );
  },

  /* =========================================================
     PÁGINA 4 · NOSOTROS
     ========================================================= */
  paginaNosotros: function () {
    const n = INFORMACION.nosotros;
    const parrafos = n.parrafos.map(function (t) { return "<p>" + escaparHTML(t) + "</p>"; }).join("");
    const puntos = n.puntos.map(function (t) {
      return "<li>" + icono("check") + "<span>" + escaparHTML(t) + "</span></li>";
    }).join("");

    return (
      this.bannerPagina("nosotros", n.etiqueta, n.titulo, "") +
      '<section class="pagina-cuerpo">' +
        '<div class="contenedor nosotros-rejilla">' +
          '<div class="nosotros-imagen revelar">' + imagenHTML(IMAGENES.nosotros, "Sobre nosotros", "Sobre nosotros", "") + "</div>" +
          '<div class="nosotros-texto revelar" style="--i:1">' +
            parrafos +
            '<ul class="lista-puntos">' + puntos + "</ul>" +
            '<a href="#/productos" class="btn btn-morado nosotros-boton">Ver productos ' + icono("flecha") + "</a>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  },

  /* =========================================================
     PÁGINA 5 · CONTACTO
     ========================================================= */
  paginaContacto: function () {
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

    const vendedores = (c.vendedores || []).map(function (v, i) {
      return (
        '<div class="vendedor-tarjeta revelar" style="--i:' + i + '">' +
          '<span class="vendedor-inicial grande">' + escaparHTML(v.nombre.charAt(0)) + "</span>" +
          "<h3>" + escaparHTML(v.nombre) + "</h3>" +
          "<p>" + escaparHTML(v.whatsapp) + "</p>" +
          '<a class="btn btn-verde btn-bloque" target="_blank" rel="noopener" href="https://wa.me/' + numeroWhatsApp(v.whatsapp) + '">' +
            icono("chat") + " Escribir por WhatsApp</a>" +
        "</div>"
      );
    }).join("");

    return (
      this.bannerPagina("contacto", c.etiqueta, c.titulo, c.subtitulo) +
      '<section class="pagina-cuerpo">' +
        '<div class="contenedor">' +
          '<div class="contacto-rejilla">' + datos + "</div>" +
          (vendedores
            ? '<div class="subtitulo-bloque revelar"><h2>' + escaparHTML(c.tituloVendedores || "Habla con un asesor") + "</h2>" +
              "<p>" + escaparHTML(c.subtituloVendedores || "Elige con quién quieres conversar.") + "</p></div>" +
              '<div class="contacto-vendedores">' + vendedores + "</div>"
            : "") +
        "</div>" +
      "</section>"
    );
  },

  /* =========================================================
     PIE DE PÁGINA
     ========================================================= */
  pie: function () {
    const m = INFORMACION.marca;
    const c = INFORMACION.contacto;
    const enlaces = INFORMACION.navegacion.map(function (n) {
      return '<a href="#/' + escaparHTML(n.ruta) + '">' + escaparHTML(n.texto) + "</a>";
    }).join("");

    return (
      '<footer class="pie">' +
        '<div class="contenedor pie-rejilla">' +
          '<div class="pie-col pie-marca-col">' +
            '<div class="pie-marca">' +
              '<span class="logo-marco logo-marco-pequeno">' + imagenHTML(IMAGENES.logo, "Logo de " + m.nombre, "LOGO", "logo-img", "logo") + "</span>" +
              "<strong>" + escaparHTML(m.nombre) + "</strong>" +
            "</div>" +
            "<p>" + escaparHTML(m.eslogan) + "</p>" +
          "</div>" +
          '<div class="pie-col"><h4>Páginas</h4><nav class="pie-nav" aria-label="Pie de página">' + enlaces + "</nav></div>" +
          '<div class="pie-col"><h4>Contacto</h4>' +
            '<ul class="pie-contacto"><li>' + escaparHTML(c.correo) + "</li><li>" + escaparHTML(c.telefono) + "</li><li>" + escaparHTML(c.horario) + "</li></ul>" +
          "</div>" +
        "</div>" +
        '<div class="contenedor pie-copy">© ' + new Date().getFullYear() + " " + escaparHTML(m.nombre) + ". " + escaparHTML(INFORMACION.footer.texto) + "</div>" +
      "</footer>"
    );
  },

  /* =========================================================
     CARRITO, DETALLE Y VENDEDORES
     ========================================================= */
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

  /* =========================================================
     ANIMACIONES AL ENTRAR A UNA PÁGINA
     ========================================================= */
  _observador: null,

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
    this._observador = obs;
  },

  /* Al volver a una página, sus elementos vuelven a animarse */
  reiniciarRevelado: function (vista) {
    if (!vista || !this._observador) return;
    const obs = this._observador;
    vista.querySelectorAll(".revelar").forEach(function (el) {
      el.classList.remove("visible");
      obs.observe(el);
    });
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
