/* ==========================================================
   SECTOR 3 · INFORMACIÓN
   ----------------------------------------------------------
   Todos los textos de la página: nombre de la marca, portada,
   beneficios, descripción de cada producto, contacto, etc.
   Edita solo lo que está entre comillas.
   ========================================================== */

const INFORMACION = {

  // ---------- MARCA ----------
  marca: {
    nombre: "[sin nombre]",   // ← cámbialo cuando tengas el nombre
    eslogan: "Tu tienda en línea de confianza"
  },

  // ---------- BARRA SUPERIOR (déjala vacía "" para ocultarla) ----------
  anuncio: "Haz tu pedido en línea y finalízalo directo por WhatsApp",

  // ---------- MENÚ / PÁGINAS ----------
  // "ruta" es el nombre de cada página. No lo cambies si no agregas páginas nuevas.
  navegacion: [
    { texto: "Inicio",    ruta: "inicio" },
    { texto: "Productos", ruta: "productos" },
    { texto: "Precios",   ruta: "precios" },
    { texto: "Nosotros",  ruta: "nosotros" },
    { texto: "Contacto",  ruta: "contacto" }
  ],

  // ---------- PÁGINA DE INICIO ----------
  inicio: {
    destacados: {
      etiqueta: "Destacados",
      titulo: "Lo más buscado",
      subtitulo: "Una selección de nuestros productos para que empieces por aquí.",
      boton: "Ver todos los productos"
    },
    cta: {
      titulo: "¿Listo para hacer tu pedido?",
      texto: "Elige tus productos, revisa el total y finaliza por WhatsApp en segundos.",
      botonPrincipal: "Ir a productos",
      botonSecundario: "Hablar con un asesor"
    }
  },

  // ---------- PORTADA ----------
  hero: {
    etiqueta: "Tienda en línea",
    titulo: "Productos de calidad,",
    tituloResaltado: "directo a tu puerta",
    texto: "Descubre nuestra selección de productos pensados para ti. Compra de forma simple, segura y con atención personalizada.",
    botonPrincipal: "Ver productos",
    botonSecundario: "Conocer más",
    chips: ["Compra segura", "Atención directa"],
    estadisticas: [
      { valor: 500, sufijo: "+", texto: "Clientes felices" },
      { valor: 100, sufijo: "%", texto: "Compra segura" },
      { valor: 24,  sufijo: "h", texto: "Respuesta rápida" }
    ]
  },

  // ---------- BENEFICIOS ----------
  // iconos disponibles: camion, escudo, soporte, etiqueta
  beneficios: {
    etiqueta: "Por qué elegirnos",
    titulo: "Una experiencia de compra sin complicaciones",
    items: [
      { icono: "camion",   titulo: "Envíos rápidos",     texto: "Coordinamos la entrega para que recibas tu pedido a tiempo." },
      { icono: "escudo",   titulo: "Compra segura",      texto: "Tus datos y tu pedido siempre protegidos y confirmados." },
      { icono: "soporte",  titulo: "Atención cercana",   texto: "Resolvemos tus dudas antes y después de tu compra." },
      { icono: "etiqueta", titulo: "Precios claros",     texto: "Sin costos ocultos: ves el total antes de confirmar." }
    ]
  },

  // ---------- SECCIÓN PRODUCTOS ----------
  productosSeccion: {
    etiqueta: "Catálogo",
    titulo: "Nuestros productos",
    subtitulo: "Agrega al carrito lo que te guste y revisa el total al instante."
  },

  // ---------- SECCIÓN LISTA DE PRECIOS ----------
  preciosSeccion: {
    etiqueta: "Lista de precios",
    titulo: "Precios claros, producto por producto",
    subtitulo: "Cada producto con su precio. Añádelo al carrito con un clic."
  },

  // ---------- NOSOTROS ----------
  nosotros: {
    etiqueta: "Nosotros",
    titulo: "Cuéntale al mundo quién eres",
    parrafos: [
      "Aquí va la historia de tu marca: cómo empezó, qué la hace especial y qué valores la guían.",
      "Edita este texto en informacion.js para que hable de tu negocio."
    ],
    puntos: [
      "Productos seleccionados con cuidado",
      "Atención personalizada en cada pedido",
      "Compromiso con la calidad"
    ]
  },

  // ---------- CONTACTO ----------
  contacto: {
    etiqueta: "Contacto",
    titulo: "¿Hablamos?",
    subtitulo: "Escríbenos y te respondemos lo antes posible.",
    correo: "correo@ejemplo.com",
    telefono: "+51 000 000 000",
    direccion: "Ciudad, País",
    horario: "Lun - Sáb · 9:00 a 18:00",

    // Código de país que se agrega a números de 9 dígitos (Perú = 51)
    codigoPais: "51",

    // ---------- VENDEDORES QUE RECIBEN LOS PEDIDOS ----------
    // Al finalizar el pedido, el cliente elige con quién hablar y se
    // abre su WhatsApp con el pedido listo hacia ese número.
    // Puedes escribir el número con o sin espacios.
    vendedores: [
      { nombre: "Salomon",   whatsapp: "914 757 749" },
      { nombre: "Sebastian", whatsapp: "973 759 860" },
      { nombre: "Fabricio",  whatsapp: "944 384 240" }
    ]
  },

  // ---------- PIE DE PÁGINA ----------
  footer: {
    texto: "Todos los derechos reservados."
  },

  // ---------- INFORMACIÓN DE CADA PRODUCTO ----------
  // La clave debe coincidir con la de imagenes.js y precios.js
  productos: {

    // ============ SECTOR · PRODUCTO 1 ============
    "producto-1": {
      nombre: "Producto 1",
      etiqueta: "Nuevo",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    },

    // ============ SECTOR · PRODUCTO 2 ============
    "producto-2": {
      nombre: "Producto 2",
      etiqueta: "",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    },

    // ============ SECTOR · PRODUCTO 3 ============
    "producto-3": {
      nombre: "Producto 3",
      etiqueta: "Más vendido",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    },

    // ============ SECTOR · PRODUCTO 4 ============
    "producto-4": {
      nombre: "Producto 4",
      etiqueta: "",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    },

    // ============ SECTOR · PRODUCTO 5 ============
    "producto-5": {
      nombre: "Producto 5",
      etiqueta: "Oferta",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    },

    // ============ SECTOR · PRODUCTO 6 ============
    "producto-6": {
      nombre: "Producto 6",
      etiqueta: "",
      descripcionCorta: "Descripción breve del producto en una o dos líneas.",
      descripcionLarga: "Aquí va la descripción completa del producto: materiales, usos, medidas y todo lo que el cliente necesita saber antes de comprar.",
      caracteristicas: ["Característica destacada 1", "Característica destacada 2", "Característica destacada 3"]
    }
  }
};
