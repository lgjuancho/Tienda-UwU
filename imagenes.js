/* ==========================================================
   SECTOR 1 · IMÁGENES
   ----------------------------------------------------------
   Aquí defines SOLO los nombres de los archivos de imagen.
   Sube las imágenes junto a los demás archivos, con
   exactamente el mismo nombre que escribas aquí.

   - Si un archivo no existe, la página muestra automáticamente
     un recuadro "imagen pendiente", así nunca se ve roto.
   - También puedes usar una URL completa (https://...).
   ========================================================== */

const IMAGENES = {
  // Vacío = las imágenes están junto a los demás archivos
  carpeta: "",

  // ---------- LOGO DE LA MARCA ----------
  // Se muestra en el encabezado. Recomendado: PNG cuadrado con fondo transparente.
  logo: "logo.png",

  // ---------- IMÁGENES GENERALES ----------
  hero: "hero.jpg",         // Imagen grande de la portada
  nosotros: "nosotros.jpg", // Imagen de la sección "Nosotros"

  // ---------- IMÁGENES DE PRODUCTOS ----------
  // La clave (ej. "producto-1") debe ser la misma en
  // precios.js e informacion.js
  productos: {
    "producto-1": "producto-1.jpg",
    "producto-2": "producto-2.jpg",
    "producto-3": "producto-3.jpg",
    "producto-4": "producto-4.jpg",
    "producto-5": "producto-5.jpg",
    "producto-6": "producto-6.jpg"
  }
};
