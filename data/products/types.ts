// Modelo de datos tipado del catálogo industrial de Fluid Soluciones Dinámicas.

export interface ProductSpec {
  /** Nombre de la característica, p. ej. "Norma de diseño". */
  label: string;
  /** Valor de la característica, p. ej. "API 609". */
  value: string;
}

export interface ProductDoc {
  /** Etiqueta del documento, p. ej. "Catálogo técnico". */
  label: string;
  /** Ruta local en /docs/... o URL del recurso PDF. */
  url: string;
}

export interface Product {
  /** Identificador único global, p. ej. "valvulas-mariposa-vxs". */
  id: string;
  /** Slug para la URL dentro de su subcategoría, p. ej. "vxs". */
  slug: string;
  /** Nombre comercial para mostrar. */
  name: string;
  /** Ruta web de la imagen (servida desde /public). */
  image: string;
  /** Categoría principal a la que pertenece (id). */
  categoryId: string;
  /** Subcategoría a la que pertenece (id). */
  subcategoryId: string;
  /** Descripción breve verificada. */
  description?: string;
  /** Frase corta para la tarjeta; si falta, se resume `description`. */
  cardText?: string;
  /** Descripción técnica extendida para la vista de detalle. */
  longDescription?: string;
  /** Marca o fabricante oficial (Bray, Valvtronic, Weisz, Warom, Greatork, FLUID). */
  brand?: string;
  /** Variantes, estilos o conexiones disponibles (mostradas en la vista de detalle). */
  variants?: string[];
  /** Hasta 2 datos técnicos cortos destacados para la card compacta (ej. ["API 609", "2\"–24\""]). */
  highlights?: string[];
  /** Tabla de especificaciones técnicas verificadas. */
  specs?: ProductSpec[];
  /** Características constructivas y operativas destacadas. */
  features?: string[];
  /** Documentos técnicos descargables (catálogos, manuales, certificaciones). */
  docs?: ProductDoc[];
  /** Si true, renderiza card compacta (ideal para bridas y accesorios de piping). */
  compact?: boolean;
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  description?: string;
  /** Si todos sus ítems son accesorios simples, usa grilla compacta. */
  compact?: boolean;
  products: Product[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** Descripción breve de la categoría. */
  description?: string;
  /** Frase corta para la tarjeta; si falta, se resume `description`. */
  cardText?: string;
  /** Marcas principales representadas en la categoría. */
  brands?: string[];
  /** Imagen de portada de la categoría (servida desde /public). */
  image?: string;
  /** La misma imagen sin fondo, para mostrar sobre azul. */
  cutout?: string;
  subcategories: Subcategory[];
}
