/* ==========================================================
   SECTOR 2 · PRECIOS
   ----------------------------------------------------------
   Cada producto tiene SU PROPIO bloque de precio.
   Para cambiar un precio, edita solo el bloque de ese producto.

   - precio:         precio actual de venta (número, sin símbolo)
   - precioAnterior: (opcional) precio tachado para mostrar oferta.
                     Si no hay oferta, bórralo o ponlo en null.

   Los precios de abajo son DE EJEMPLO.
   ========================================================== */

const PRECIOS = {
  // ---------- MONEDA ----------
  moneda: {
    simbolo: "S/.",  // Ej.: "S/.", "$", "€"
    codigo: "PEN"
  },

  // ---------- ENVÍO (opcional) ----------
  // activo: false  → el carrito no muestra línea de envío.
  // activo: true   → suma "costo" al total, salvo que la compra
  //                  llegue a "gratisDesde" (0 = nunca gratis).
  envio: {
    activo: false,
    costo: 10,
    gratisDesde: 150
  },

  // ---------- PRECIO DE CADA PRODUCTO ----------
  productos: {

    // ============ SECTOR · PRODUCTO 1 ============
    "producto-1": {
      precio: 49.90,
      precioAnterior: 69.90
    },

    // ============ SECTOR · PRODUCTO 2 ============
    "producto-2": {
      precio: 89.90,
      precioAnterior: null
    },

    // ============ SECTOR · PRODUCTO 3 ============
    "producto-3": {
      precio: 129.90,
      precioAnterior: 159.90
    },

    // ============ SECTOR · PRODUCTO 4 ============
    "producto-4": {
      precio: 39.90,
      precioAnterior: null
    },

    // ============ SECTOR · PRODUCTO 5 ============
    "producto-5": {
      precio: 159.90,
      precioAnterior: 189.90
    },

    // ============ SECTOR · PRODUCTO 6 ============
    "producto-6": {
      precio: 69.90,
      precioAnterior: null
    }

    // Para agregar otro producto, copia un bloque, cambia el nombre
    // ("producto-7") y repite ese mismo nombre en imagenes.js e informacion.js
  }
};
