// Datos verificados del catálogo de Fluid Soluciones Dinámicas.
import type { Category } from './types';

export const piping: Category = {
  "id": "canos-bridas-y-accesorios",
  "slug": "canos-bridas-y-accesorios",
  "name": "Caños, Bridas y Accesorios",
  "brands": [
    "FLUID Soluciones"
  ],
  "description": "Caños de acero al carbono, galvanizados, inoxidables y estructurales, bridas forjadas y accesorios para soldar.",
  "image": "/categories/brida.webp",
  "subcategories": [
    {
      "id": "piping-canos-y-tubos",
      "slug": "canos-y-tubos",
      "name": "Caños y Tubos de Acero",
      "categoryId": "canos-bridas-y-accesorios",
      "description": "Conducción industrial de fluidos, redes de incendio, vapor, gas y aplicaciones estructurales.",
      "products": [
        {
          "id": "piping-canos-y-tubos-acero-al-carbono-sch-40-80",
          "slug": "acero-al-carbono-sch-40-80",
          "name": "Caños de Acero al Carbono SCH 40 / SCH 80",
          "image": "/products/extra/cano-sch40-80.webp",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Diseñados para soportar presiones y temperaturas elevadas.",
          "variants": [
            "Con costura",
            "Sin costura"
          ],
          "highlights": [
            "IRAM 2502",
            "ASTM A53"
          ]
        },
        {
          "id": "piping-canos-y-tubos-sin-costura",
          "slug": "acero-sin-costura",
          "name": "Caños de Acero Sin Costura",
          "image": "/products/extra/cano-sin-costura.webp",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Tubería de acero sin costura para líneas de alta presión, vapor, calderas y procesos térmicos.",
          "highlights": [
            "ASTM A53 / A106",
            "Sin costura"
          ]
        },
        {
          "id": "piping-canos-y-tubos-negros-iram-2502",
          "slug": "negros-iram-2502",
          "name": "Caños Negros con Costura IRAM 2502",
          "image": "/products/extra/cano-negro-iram2502.webp",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Caños de acero al carbono bajo norma IRAM 2502 para conducción general y redes húmedas.",
          "highlights": [
            "IRAM 2502",
            "Con costura"
          ]
        },
        {
          "id": "piping-canos-y-tubos-galvanizados-iram-2502",
          "slug": "galvanizados-iram-2502",
          "name": "Caños Galvanizados IRAM 2502",
          "image": "/products/catalog/cano-galv.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Para conducción de agua, gas, vapor y aire. Aptos para redes contra incendio, climatización y estructuras metálicas.",
          "variants": [
            "Agua",
            "Gas",
            "Vapor",
            "Aire"
          ],
          "highlights": [
            "IRAM 2502"
          ]
        },
        {
          "id": "piping-canos-y-tubos-acero-inoxidable",
          "slug": "acero-inoxidable",
          "name": "Caños y Tubos de Acero Inoxidable",
          "image": "/products/catalog/cano-inox.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Alta resistencia a la corrosión y excelente acabado. Disponibles en múltiples dimensiones.",
          "variants": [
            "Alimenticia",
            "Química",
            "Farmacéutica"
          ]
        },
        {
          "id": "piping-canos-y-tubos-estructurales",
          "slug": "uso-estructural",
          "name": "Tubos de Acero para Uso Estructural",
          "image": "/products/extra/cano-estructural.webp",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-canos-y-tubos",
          "brand": "FLUID",
          "description": "Tubos redondos, cuadrados y rectangulares para soportación, racks industriales y estructuras metálicas.",
          "highlights": [
            "Redondos / Perfiles",
            "Uso estructural"
          ]
        }
      ]
    },
    {
      "id": "piping-bridas",
      "slug": "bridas",
      "name": "Bridas Industriales",
      "categoryId": "canos-bridas-y-accesorios",
      "compact": true,
      "description": "Bridas en acero al carbono e inoxidable en todas las series y diámetros normalizados.",
      "products": [
        {
          "id": "piping-bridas-brida-slip-on-so",
          "slug": "brida-slip-on-so",
          "name": "Brida Slip-On (SO)",
          "image": "/products/catalog/brida-so.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-bridas-brida-welding-neck-wn",
          "slug": "brida-welding-neck-wn",
          "name": "Brida Welding Neck (WN)",
          "image": "/products/catalog/brida-wn.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-bridas-brida-ciega-bl",
          "slug": "brida-ciega-bl",
          "name": "Brida Ciega (BL)",
          "image": "/products/catalog/brida-bl.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-bridas-brida-roscada-ro",
          "slug": "brida-roscada-ro",
          "name": "Brida Roscada (RO)",
          "image": "/products/catalog/brida-ro.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-bridas-brida-socket-weld-sw",
          "slug": "brida-socket-weld-sw",
          "name": "Brida Socket-Weld (SW)",
          "image": "/products/catalog/brida-sw.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-bridas-brida-lap-joint-lj",
          "slug": "brida-lap-joint-lj",
          "name": "Brida Lap Joint (LJ)",
          "image": "/products/catalog/brida-lj.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-bridas",
          "brand": "FLUID",
          "compact": true
        }
      ]
    },
    {
      "id": "piping-accesorios",
      "slug": "accesorios-para-soldar",
      "name": "Accesorios para Soldar",
      "categoryId": "canos-bridas-y-accesorios",
      "compact": true,
      "description": "Codos, tees, reducciones, casquetes y cruces biselados para líneas industriales.",
      "products": [
        {
          "id": "piping-accesorios-codo-90",
          "slug": "codo-90",
          "name": "Codo 90°",
          "image": "/products/catalog/codo-90.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "variants": [
            "Radio largo",
            "Radio corto"
          ],
          "compact": true
        },
        {
          "id": "piping-accesorios-codo-45",
          "slug": "codo-45",
          "name": "Codo 45°",
          "image": "/products/catalog/codo-45.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-codo-180",
          "slug": "codo-180",
          "name": "Codo 180°",
          "image": "/products/catalog/codo-180.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "variants": [
            "Radio largo",
            "Radio corto"
          ],
          "compact": true
        },
        {
          "id": "piping-accesorios-te-normal",
          "slug": "te-normal",
          "name": "Te normal",
          "image": "/products/catalog/te.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-te-de-reduccion",
          "slug": "te-de-reduccion",
          "name": "Te de reducción",
          "image": "/products/catalog/te-red.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-reduccion-concentrica",
          "slug": "reduccion-concentrica",
          "name": "Reducción concéntrica",
          "image": "/products/catalog/red-conc.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-reduccion-excentrica",
          "slug": "reduccion-excentrica",
          "name": "Reducción excéntrica",
          "image": "/products/catalog/red-exc.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-casquete",
          "slug": "casquete",
          "name": "Casquete",
          "image": "/products/catalog/casquete.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        },
        {
          "id": "piping-accesorios-cruz",
          "slug": "cruz",
          "name": "Cruz",
          "image": "/products/catalog/cruz.jpg",
          "categoryId": "canos-bridas-y-accesorios",
          "subcategoryId": "piping-accesorios",
          "brand": "FLUID",
          "compact": true
        }
      ]
    }
  ]
};
