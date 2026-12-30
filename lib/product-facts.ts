import type { Product } from '../data/products/types';

export interface ProductFact {
  label?: string;
  value: string;
}

const MAX_FACTS = 4;
const MAX_VALUE_LENGTH = 32;

/**
 * Datos para destacar en la ficha: las primeras especificaciones con valor
 * corto (sin aclaraciones entre paréntesis) o, si no alcanzan, los highlights.
 */
export function getKeyFacts(product: Product): ProductFact[] {
  const fromSpecs = (product.specs ?? [])
    .map(({ label, value }) => ({
      label,
      value: value.replace(/\s*\([^)]*\)/g, '').trim(),
    }))
    .filter(({ value }) => value && value.length <= MAX_VALUE_LENGTH)
    .slice(0, MAX_FACTS);
  if (fromSpecs.length > 1) return fromSpecs;
  return (product.highlights ?? [])
    .slice(0, MAX_FACTS)
    .map(value => ({ value }));
}
