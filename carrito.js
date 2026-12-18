/* ==========================================================
   SECTOR 5 · CARRITO DE COMPRAS
   ----------------------------------------------------------
   - Añadir, quitar y cambiar cantidades.
   - Muestra el precio de cada producto, su subtotal y el total.
   - Se guarda en el navegador (no se pierde al recargar).
   - "Finalizar pedido" envía el resumen por WhatsApp
     (número configurado en informacion.js → contacto.whatsapp).
   ========================================================== */

const Carrito = {
  clave: "tienda_carrito_v1",
  items: [], // [{ id: "producto-1", cantidad: 2 }]

  /* ---------- Inicio ---------- */
  iniciar: function () {
    this.cargar();
    this.render();
  },

  /* ---------- Almacenamiento ---------- */
  cargar: function () {
    try {
      const guardado = JSON.parse(localStorage.getItem(this.clave) || "[]");
      this.items = guardado.filter(function (it) {
        return it && PRECIOS.productos[it.id] && it.cantidad > 0;
      });
    } catch (e) {
      this.items = [];
    }
  },

  guardar: function () {
    try {
      localStorage.setItem(this.clave, JSON.stringify(this.items));
    } catch (e) { /* si el navegador bloquea el guardado, el carrito sigue funcionando */ }
  },

  /* ---------- Acciones ---------- */
  agregar: function (id) {
    if (!PRECIOS.productos[id]) return;
    const existente = this.items.find(function (it) { return it.id === id; });
    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + 1, 99);
    } else {
      this.items.push({ id: id, cantidad: 1 });
    }
    this.guardar();
    this.render();
    this.animarContador();
    mostrarToast(obtenerProducto(id).nombre + " añadido al carrito");
  },

  cambiarCantidad: function (id, delta) {
    const it = this.items.find(function (x) { return x.id === id; });
    if (!it) return;
    it.cantidad += delta;
    if (it.cantidad <= 0) return this.quitar(id);
    it.cantidad = Math.min(it.cantidad, 99);
    this.guardar();
    this.render();
  },

  quitar: function (id) {
    this.items = this.items.filter(function (x) { return x.id !== id; });
    this.guardar();
    this.render();
  },

  vaciar: function () {
    this.items = [];
    this.guardar();
    this.render();
  },

  /* ---------- Cálculos ---------- */
  cantidadTotal: function () {
    return this.items.reduce(function (suma, it) { return suma + it.cantidad; }, 0);
  },

  subtotal: function () {
    return this.items.reduce(function (suma, it) {
      return suma + obtenerProducto(it.id).precio * it.cantidad;
    }, 0);
  },

  envio: function () {
    const cfg = PRECIOS.envio;
    const sub = this.subtotal();
    if (!cfg || !cfg.activo || sub <= 0) return null; // null = no se muestra
    if (cfg.gratisDesde > 0 && sub >= cfg.gratisDesde) return 0;
    return Number(cfg.costo) || 0;
  },

  total: function () {
    return this.subtotal() + (this.envio() || 0);
  },

  /* ---------- Abrir / cerrar panel ---------- */
  abrir: function () {
    document.getElementById("carrito-panel").classList.add("abierto");
    document.getElementById("carrito-panel").setAttribute("aria-hidden", "false");
    document.getElementById("superposicion").classList.add("abierto");
    sincronizarScroll();
  },

  cerrar: function () {
    document.getElementById("carrito-panel").classList.remove("abierto");
    document.getElementById("carrito-panel").setAttribute("aria-hidden", "true");
    document.getElementById("superposicion").classList.remove("abierto");
    sincronizarScroll();
  },

  animarContador: function () {
    const badge = document.getElementById("carrito-contador");
    if (!badge) return;
    badge.classList.remove("rebote");
    void badge.offsetWidth; // reinicia la animación
    badge.classList.add("rebote");
  },

  /* ---------- Dibujar el carrito ---------- */
  render: function () {
    const contenedor = document.getElementById("carrito-items");
    const resumen = document.getElementById("carrito-resumen");
    const badge = document.getElementById("carrito-contador");
    if (!contenedor || !resumen || !badge) return;

    const cantidad = this.cantidadTotal();
    badge.textContent = cantidad;
    badge.classList.toggle("oculto", cantidad === 0);

    // ----- Carrito vacío -----
    if (this.items.length === 0) {
      contenedor.innerHTML =
        '<div class="carrito-vacio">' +
          '<div class="carrito-vacio-icono">' + icono("bolsa") + "</div>" +
          "<h3>Tu carrito está vacío</h3>" +
          "<p>Agrega productos y verás aquí sus precios y el total.</p>" +
          '<a href="#productos" class="btn btn-morado" data-accion="cerrar-carrito">Ver productos</a>' +
        "</div>";
      resumen.innerHTML = "";
      return;
    }

    // ----- Productos en el carrito -----
    contenedor.innerHTML = this.items.map(function (it) {
      const p = obtenerProducto(it.id);
      const subtotalLinea = p.precio * it.cantidad;
      return (
        '<article class="carrito-item">' +
          '<div class="carrito-item-img">' + imagenHTML(p.imagen, p.nombre, p.nombre, "") + "</div>" +
          '<div class="carrito-item-info">' +
            "<h4>" + escaparHTML(p.nombre) + "</h4>" +
            '<p class="carrito-item-unitario">' + formatearPrecio(p.precio) + " c/u</p>" +
            '<div class="cantidad">' +
              '<button data-accion="menos" data-id="' + escaparHTML(p.id) + '" aria-label="Quitar una unidad">' + icono("menos") + "</button>" +
              "<span>" + it.cantidad + "</span>" +
              '<button data-accion="mas" data-id="' + escaparHTML(p.id) + '" aria-label="Agregar una unidad">' + icono("mas") + "</button>" +
            "</div>" +
          "</div>" +
          '<div class="carrito-item-derecha">' +
            '<strong class="carrito-item-subtotal">' + formatearPrecio(subtotalLinea) + "</strong>" +
            '<button class="icono-boton peligro" data-accion="quitar" data-id="' + escaparHTML(p.id) + '" aria-label="Eliminar ' + escaparHTML(p.nombre) + '">' + icono("basura") + "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
    activarImagenes(contenedor);

    // ----- Resumen de precios -----
    const envio = this.envio();
    let lineaEnvio = "";
    if (envio !== null) {
      lineaEnvio =
        '<div class="resumen-linea"><span>Envío</span><span>' +
        (envio === 0 ? '<b class="texto-verde">Gratis</b>' : formatearPrecio(envio)) +
        "</span></div>";
    }

    resumen.innerHTML =
      '<div class="resumen-linea"><span>Subtotal (' + cantidad + (cantidad === 1 ? " producto" : " productos") + ")</span><span>" +
        formatearPrecio(this.subtotal()) + "</span></div>" +
      lineaEnvio +
      '<div class="resumen-linea resumen-total"><span>Total</span><span>' + formatearPrecio(this.total()) + "</span></div>" +
      '<button class="btn btn-verde btn-bloque" data-accion="finalizar">Finalizar pedido ' + icono("flecha") + "</button>" +
      '<button class="btn-texto" data-accion="vaciar">Vaciar carrito</button>';
  },

  /* ---------- Finalizar pedido (WhatsApp) ---------- */
  finalizar: function () {
    if (this.items.length === 0) return;
    // Formato del mensaje:
    //   Producto 1 x2 -> S/. 99.80
    //   Producto 2 x3 -> S/. 269.70
    //   total -> S/. 369.50
    const lineas = this.items.map(function (it) {
      const p = obtenerProducto(it.id);
      return p.nombre + " x" + it.cantidad + " -> " + formatearPrecio(p.precio * it.cantidad);
    });

    const envio = this.envio();
    this.mensaje =
      "Hola, quisiera hacer este pedido:\n\n" +
      lineas.join("\n") + "\n" +
      (envio !== null ? "envío -> " + (envio === 0 ? "Gratis" : formatearPrecio(envio)) + "\n" : "") +
      "\ntotal -> " + formatearPrecio(this.total());

    const vendedores = INFORMACION.contacto.vendedores || [];
    if (vendedores.length > 1) {
      Constructor.abrirVendedores();   // el cliente elige con quién pedir
    } else if (vendedores.length === 1) {
      this.enviarA(0);
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(this.mensaje), "_blank", "noopener");
    }
  },

  /* Abre WhatsApp con el pedido listo para el vendedor elegido */
  enviarA: function (indice) {
    const v = (INFORMACION.contacto.vendedores || [])[indice];
    if (!v || !this.mensaje) return;
    const url = "https://wa.me/" + numeroWhatsApp(v.whatsapp) + "?text=" + encodeURIComponent(this.mensaje);
    window.open(url, "_blank", "noopener");
  }
};
