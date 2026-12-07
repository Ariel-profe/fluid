import { normalizeSearchText } from "../../lib/utils";
import {
  categoryPath,
  productPath,
  routes,
  subcategoryPath,
} from "../../lib/routes";
import type { Category, Product, Subcategory } from "./types";
import { valvulas } from "./valvulas";
import { actuadores } from "./actuadores";
import { piping } from "./piping";
import { instrumentacion } from "./instrumentacion";
import { areasClasificadas } from "./areas-clasificadas";

export type {
  Category,
  Subcategory,
  Product,
  ProductSpec,
  ProductDoc,
} from "./types";

/** Las 5 categorías principales del catálogo industrial de FLUID. */
export const categories: Category[] = [
  valvulas,
  actuadores,
  piping,
  instrumentacion,
  areasClasificadas,
];

export const NAVIGABLE_CATEGORY_IDS = new Set(categories.map((c) => c.id));

export function isCategoryNavigable(categoryId: string): boolean {
  return NAVIGABLE_CATEGORY_IDS.has(categoryId);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  if (!slug) return undefined;
  return categories.find((cat) => cat.slug.trim() === slug.trim());
}

export function getAllProducts(): Product[] {
  return categories.flatMap((c) =>
    c.subcategories.flatMap((s) => s.products),
  );
}

export function getProductById(id: string): Product | undefined {
  return getAllProducts().find((p) => p.id === id);
}

export function getProductBySlugs(
  categorySlug: string,
  subcategorySlug: string,
  productSlug: string,
): Product | undefined {
  const category = getCategoryBySlug(categorySlug);
  const subcategory = category?.subcategories.find(
    (s) => s.slug === subcategorySlug,
  );
  return subcategory?.products.find((p) => p.slug === productSlug);
}

export function getCategoryHref(category: Category): string {
  return categoryPath(category.slug);
}

export function getSubcategoryHref(
  category: Category,
  subcategory: Subcategory,
): string {
  return subcategoryPath(category.slug, subcategory.slug);
}

/** Public product URL: /productos/<categoria>/<subcategoria>/<producto>. */
export function getProductHref(product: Product): string {
  const category = categories.find((c) => c.id === product.categoryId);
  const subcategory = category?.subcategories.find(
    (s) => s.id === product.subcategoryId,
  );
  if (!category || !subcategory) return routes.products;
  return productPath(category.slug, subcategory.slug, product.slug);
}

export function getSubcategoryName(product: Product): string {
  const category = categories.find((c) => c.id === product.categoryId);
  const subcategory = category?.subcategories.find(
    (s) => s.id === product.subcategoryId,
  );
  return subcategory?.name ?? "";
}

/** Cover image for a family card (common photo or first product). */
export function getSubcategoryCover(subcategory: Subcategory): string {
  const covers: Record<string, string> = {
    mariposa: "/common/valvula-mariposa.jpg",
    esfericas: "/common/valvula-esferica.jpg",
    retencion: "/common/valvula-de-retencion.jpg",
    "guillotina-y-compuertas": "/common/valvula-guillotina.jpg",
    esclusas: "/common/valvula-esclusa.jpg",
    aire: "/common/valvula-de-aire.webp",
  };
  return covers[subcategory.slug] ?? subcategory.products[0]?.image ?? "";
}

export function searchProducts(query: string): Product[] {
  const q = normalizeSearchText(query.trim());
  if (!q) return [];
  return getAllProducts().filter((p) => {
    const haystack = normalizeSearchText(
      [
        p.name,
        p.description ?? "",
        p.longDescription ?? "",
        p.brand ?? "",
        ...(p.variants ?? []),
        ...(p.highlights ?? []),
        ...(p.features ?? []),
        ...(p.specs?.map((s) => `${s.label} ${s.value}`) ?? []),
      ].join(" "),
    );
    return haystack.includes(q);
  });
}
