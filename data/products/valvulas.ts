// Datos verificados del catálogo de Fluid Soluciones Dinámicas.
import type { Category } from './types';

export const valvulas: Category = {
  "id": "valvulas",
  "slug": "valvulas",
  "name": "Válvulas Industriales",
  "brands": [
    "Bray",
    "Valvtronic",
    "Flow-Tek",
    "Orbinox",
    "Ritepro"
  ],
  "description": "Válvulas mariposa, esféricas, cuchilla, retención, esclusas, automatizadas on/off, de control y aplicaciones especiales.",
  "image": "/categories/valvulas.webp",
  "subcategories": [
    {
      "id": "valvulas-mariposa",
      "slug": "mariposa",
      "name": "Válvulas Mariposa",
      "categoryId": "valvulas",
      "description": "Asiento resiliente, tipo cartucho, doble excentricidad McCannalok y triple excentricidad Tri Lok.",
      "products": [
        {
          "id": "valvulas-mariposa-vxs",
          "slug": "vxs",
          "name": "VXS Asiento Tipo Cartucho",
          "image": "/products/valvulas/mariposa/vxs.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Valvtronic",
          "description": "Válvula mariposa de asiento elástico tipo cartucho para bloqueo y regulación.",
          "variants": [
            "Wafer",
            "Lug (orejas roscadas)",
            "Bridada LW"
          ],
          "highlights": [
            "API 609",
            "2\" a 24\" (hasta 104\")"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 609"
            },
            {
              "label": "Diámetros",
              "value": "2\" a 24\" (mayores disponibles hasta 104\")"
            },
            {
              "label": "Clases de presión",
              "value": "50, 150 y 250 PSI (CWP)"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Lug (con orejas roscadas) y Bridadas LW"
            },
            {
              "label": "Accionamientos",
              "value": "Manuales, Neumáticos y Eléctricos"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición Nodular A536 65-45-12 / A395, Acero al Carbono A216 WCB, Inoxidable A351 CF8M"
            },
            {
              "label": "Disco",
              "value": "Inoxidable A351 CF8M / CF3M, Bronce Aluminio B954, Fundición Nodular A536"
            },
            {
              "label": "Eje",
              "value": "AISI 410 / 420"
            },
            {
              "label": "Asiento",
              "value": "BUNA N, EPDM, Vitón, HTV, HCV"
            }
          ],
          "docs": [
            {
              "label": "Catálogo VXS",
              "url": "/docs/catalogovalvulavxs.pdf"
            },
            {
              "label": "Instrucciones de operación y mantenimiento",
              "url": "/docs/instrucciones-de-operacion-y-mantenimiento-valvula-mariposa-de-asiento-elastico-tipo-cartucho-valvtronic-vxs.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-serie-20-21",
          "slug": "serie-20-21",
          "name": "Serie 20-21",
          "image": "/products/valvulas/mariposa/serie-20-21.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Válvula mariposa sanitaria y para servicios corrosivos con disco-eje revestido.",
          "variants": [
            "Wafer (S20)",
            "Lug (S21)",
            "Manual / Neumática / Eléctrica"
          ],
          "highlights": [
            "API 609",
            "2\" a 24\" · 150 PSI"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 609"
            },
            {
              "label": "Diámetros",
              "value": "2\" a 24\""
            },
            {
              "label": "Clases de presión",
              "value": "100 y 150 PSI (CWP)"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Lug (con orejas roscadas)"
            },
            {
              "label": "Accionamientos",
              "value": "Manuales, Neumáticos y Eléctricos"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición Nodular A536 / A395, Fundición Gris A126 Gr B, Inoxidable A351 CF8M"
            },
            {
              "label": "Disco-Eje",
              "value": "Acero Inoxidable 17-4 PH revestido con PTFE o EPDM, Inoxidable A351 CF8M"
            },
            {
              "label": "Asiento",
              "value": "PTFE, BUNA N, EPDM, Vitón"
            }
          ],
          "docs": [
            {
              "label": "Catálogo asiento elástico",
              "url": "/docs/catalogo-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            },
            {
              "label": "Especificaciones S20-21 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-asiento-elastico-bray-s20-21.pdf"
            },
            {
              "label": "Dimensiones de referencia",
              "url": "/docs/dimensiones-de-referencia-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            },
            {
              "label": "Manual técnico",
              "url": "/docs/manual-tecnico-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-serie-22-23",
          "slug": "serie-22-23",
          "name": "Serie 22-23",
          "image": "/products/valvulas/mariposa/serie-22-23.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Válvula mariposa con asiento de PTFE energizado para servicios químicos altamente corrosivos.",
          "variants": [
            "Wafer (S22)",
            "Lug (S23)"
          ],
          "highlights": [
            "API 609 · PTFE",
            "2\" a 24\" · 150 PSI"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 609"
            },
            {
              "label": "Diámetros",
              "value": "2\" a 24\""
            },
            {
              "label": "Clases de presión",
              "value": "50 y 150 PSI (CWP)"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Lug (orejas roscadas)"
            },
            {
              "label": "Accionamientos",
              "value": "Manuales, Neumáticos y Eléctricos"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición nodular A536, Fundición gris A126 Gr B, Inoxidable A351 CF8M"
            },
            {
              "label": "Disco-eje",
              "value": "Inoxidable 17-4PH revestido con PTFE, Inoxidable A351 CF8M"
            },
            {
              "label": "Asiento",
              "value": "PTFE virgen con energizador resiliente"
            }
          ],
          "docs": [
            {
              "label": "Catálogo asiento elástico",
              "url": "/docs/catalogo-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            },
            {
              "label": "Especificaciones S22-23 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-asiento-elastico-bray-s22-23.pdf"
            },
            {
              "label": "Manual de funcionamiento y mantenimiento",
              "url": "/docs/manual-de-funcionamiento-y-mantenimiento-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            },
            {
              "label": "Manual de seguridad",
              "url": "/docs/manual-de-seguridad-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-serie-30-31",
          "slug": "serie-30-31",
          "name": "Serie 30-31 Asiento Resiliente",
          "image": "/products/valvulas/mariposa/serie-30-31.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Asiento intercambiable que aísla el fluido del cuerpo y del eje. Conexión disco-eje interna, sin partes expuestas.",
          "longDescription": "Mariposa de asiento resiliente con conexión disco-eje interna y no mojada. El asiento aísla el fluido del cuerpo y del eje.",
          "variants": [
            "Wafer S30",
            "Lug S31",
            "Lug S31H"
          ],
          "highlights": [
            "API 609",
            "2\"–20\""
          ],
          "specs": [
            {
              "label": "Estilos",
              "value": "S30 wafer · S31 lug · S31H lug alta presión · S3A doble brida"
            },
            {
              "label": "Tamaños",
              "value": "2\" a 20\" (50 a 500 mm)"
            },
            {
              "label": "Presión",
              "value": "2\"–12\": 175 psi (12 bar) · 14\"–20\": 150 psi · S31H: 250 psi"
            },
            {
              "label": "Norma",
              "value": "API 609"
            },
            {
              "label": "Revestimiento cuerpo",
              "value": "Poliéster rojo; disco opcional con Nylon 11; Seacorr opcional"
            },
            {
              "label": "Montaje actuador",
              "value": "Brida superior ISO 5211, cuello extendido para aislación de 2\""
            }
          ],
          "features": [
            "Eje con doble D, a prueba de expulsión",
            "Asiento intercambiable en campo",
            "Palanca, reductor, actuador neumático o eléctrico"
          ],
          "docs": [
            {
              "label": "Catálogo Serie 30/31",
              "url": "/docs/catalogo-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            },
            {
              "label": "Especificaciones S30-31 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-asiento-elastico-bray-s30-31.pdf"
            },
            {
              "label": "Dimensiones de referencia",
              "url": "/docs/dimensiones-de-referencia-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            },
            {
              "label": "Certificaciones",
              "url": "/docs/certificaciones-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            },
            {
              "label": "Manual técnico",
              "url": "/docs/manual-tecnico-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-serie-32-33-35-36",
          "slug": "serie-32-33-35-36",
          "name": "Serie 32-33-35-36 Gran Diámetro",
          "image": "/products/valvulas/mariposa/serie-32-33-35-36.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Válvulas mariposa de asiento resiliente diseñadas para líneas de gran diámetro.",
          "variants": [
            "Wafer",
            "Doble brida"
          ],
          "highlights": [
            "22\" a 120\"",
            "Hasta 150 PSI"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "22\" a 120\""
            },
            {
              "label": "Clases de presión",
              "value": "Hasta 150 PSI (CWP)"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Doble brida"
            },
            {
              "label": "Accionamientos",
              "value": "Manuales, Neumáticos y Eléctricos"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición nodular, Fundición gris, Acero al carbono, Acero inoxidable"
            },
            {
              "label": "Disco",
              "value": "Fundición nodular recubierto en Nylon 11, Acero inoxidable, Aleaciones especiales"
            },
            {
              "label": "Asiento",
              "value": "Buna N, EPDM, Vitón"
            }
          ],
          "docs": [
            {
              "label": "Catálogo asiento elástico",
              "url": "/docs/catalogo-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            },
            {
              "label": "Especificaciones S32-33 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-asiento-elastico-bray-s32-33.pdf"
            },
            {
              "label": "Especificaciones S35-36 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-asiento-elastico-bray-s35-36.pdf"
            },
            {
              "label": "Manual de funcionamiento y mantenimiento",
              "url": "/docs/manual-de-funcionamiento-y-mantenimiento-valvulas-mariposa-de-asiento-elastico-bray.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-doble-excentricidad",
          "slug": "doble-excentricidad",
          "name": "Doble Excentricidad McCannalok",
          "image": "/products/valvulas/mariposa/doble-excentricidad.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Para alta presión, alta temperatura y servicio crítico. Cierre cero fuga en ambos sentidos.",
          "longDescription": "Mariposa de doble excentricidad para alta presión, alta temperatura y servicio crítico. Asiento energizado con cierre cero fuga en ambos sentidos.",
          "variants": [
            "Doble excéntrica",
            "Firesafe API 607",
            "Asiento metálico"
          ],
          "highlights": [
            "API 609",
            "2\"–48\""
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "2\" a 48\""
            },
            {
              "label": "Clases",
              "value": "ANSI 150 a 600"
            },
            {
              "label": "Estilos",
              "value": "Wafer · Lug"
            },
            {
              "label": "Norma",
              "value": "API 609"
            },
            {
              "label": "Opciones",
              "value": "Firesafe API 607 · asiento metálico · versión de control"
            },
            {
              "label": "Vida útil",
              "value": "Configuración de alto ciclado probada a 1 millón de ciclos"
            }
          ],
          "features": [
            "El disco se separa del asiento al abrir: menos desgaste",
            "Bajo torque: permite actuadores más chicos",
            "Servicio de fin de línea bidireccional",
            "Bajas emisiones fugitivas"
          ],
          "docs": [
            {
              "label": "Catálogo McCannalok",
              "url": "/docs/catalogo-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            },
            {
              "label": "Dimensiones de referencia",
              "url": "/docs/dimensiones-de-referencia-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            },
            {
              "label": "Especificaciones recomendadas (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            },
            {
              "label": "Manual técnico",
              "url": "/docs/manual-tecnico-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-funcionamiento-y-mantenimiento-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-triple-excentricidad",
          "slug": "triple-excentricidad",
          "name": "Triple Excentricidad Tri Lok®",
          "image": "/products/valvulas/mariposa/triple-excentricidad.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Válvula de aislamiento para vacío a alta presión. Sello metal-metal sin rozamiento, cierre bidireccional cero fugas con mínimo torque y certificación a prueba de fuego.",
          "longDescription": "Tri Lok® es la principal válvula de aislamiento de Bray para operación en aplicaciones de vacío a alta presión. El sello metal-metal sin rozamiento ofrece un cierre bidireccional cero fugas con un mínimo de torque y tiene certificación a prueba de fuego. Frente a válvulas de compuerta, globo o bola del mismo tamaño y clase, ahorra espacio y peso, y minimiza los costos de mantenimiento e instalación.",
          "variants": [
            "Orejada",
            "Doble brida corta / larga",
            "Buttweld",
            "Manual o automatizada"
          ],
          "highlights": [
            "NPS 3–48 | DN 80–1200",
            "ASME Clase 150–900"
          ],
          "specs": [
            {
              "label": "Rango de tamaño",
              "value": "NPS 3 a 48 | DN 80 a 1200 (mayores a pedido)"
            },
            {
              "label": "Temperatura",
              "value": "-196 °C a 450 °C (más alta a pedido)"
            },
            {
              "label": "Clases de presión",
              "value": "ASME Clase 150, 300, 600, 900 · PN10 hasta PN150"
            },
            {
              "label": "Estilo de cuerpo",
              "value": "Orejada · doble brida corta · doble brida larga (compuerta) · buttweld"
            },
            {
              "label": "Cierre",
              "value": "Cero fugas bidireccional"
            },
            {
              "label": "Cuerpo y disco",
              "value": "Acero al carbono · acero inoxidable · aleaciones (NiAB, Hastelloy C®, otras)"
            },
            {
              "label": "Asiento",
              "value": "Acero inoxidable 316 endurecido"
            },
            {
              "label": "Anillo de sello",
              "value": "Grafito/inox 318 laminado · inox 318 sólido · XM-19 · Inconel® 625"
            },
            {
              "label": "Vástago",
              "value": "17-4PH · inox 410 · XM-19 (Nitronic® 50)"
            },
            {
              "label": "Diseño",
              "value": "API 609 · ASME B16.34 · ASME VIII · API 600"
            },
            {
              "label": "Hermeticidad",
              "value": "ISO 5208 · EN 12266-1 · API 6D · API 598 · BS 6755"
            },
            {
              "label": "Emisiones fugitivas",
              "value": "API 641 · ISO 15848-1 · TA Luft"
            },
            {
              "label": "Fire test",
              "value": "API 607 · ISO 10497"
            },
            {
              "label": "Cara a cara",
              "value": "API 609 · ASME B16.10 · ISO 5752 · EN 558"
            },
            {
              "label": "Bridas",
              "value": "ASME B16.5 · ASME B16.47 · EN 1092-1 · ISO 7005"
            },
            {
              "label": "Brida superior",
              "value": "ISO 5211 · MSS SP-101"
            },
            {
              "label": "Certificaciones",
              "value": "ATEX · EAC · PED · SIL · TSG · ABS · CRN"
            }
          ],
          "features": [
            "Sistema de asiento y sellos reemplazable en campo",
            "Asiento endurecido: sin desgaste por roce, mayor resistencia a la abrasión",
            "Sellado metal-metal sin rozamiento, inherentemente a prueba de fuego",
            "Conexión estriada disco-vástago: absorbe dilataciones, minimiza la histéresis",
            "Empaquetadura del vástago ajustable, cumple normas de emisiones fugitivas",
            "Vástago anti-expulsión de una pieza según API 609",
            "Vástago de indexado con indicación visual de la posición del disco",
            "Mayor espesor de pared según API 600, mayor margen de corrosión",
            "Apta para SIL 3 y disponible en paquetes automatizados Bray",
            "Aplicaciones: vapor, química, pulpa y papel, azúcar y etanol, petróleo y gas, refinería, LNG, criogenia, energía, agua"
          ],
          "docs": [
            {
              "label": "Catálogo Tri-Lok",
              "url": "/docs/catalogo-valvula-mariposa-de-triple-excentricidad-bray-tri-lok.pdf"
            },
            {
              "label": "Especificaciones técnicas (resumen)",
              "url": "/docs/especificaciones-tecnicas-resumen-valvula-mariposa-de-triple-excentricidad-bray-tri-lok.pdf"
            },
            {
              "label": "Certificaciones Tri-Lok",
              "url": "/docs/certificaciones-valvula-mariposa-de-triple-excentricidad-bray-tri-lok.pdf"
            },
            {
              "label": "Guía de bulonería",
              "url": "/docs/guia-de-buloneria-para-instalacion-de-valvulas-mariposas-de-triple-excentricidad-bray-tri-lok.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-operacion-y-mantenimiento-valvula-mariposa-de-triple-excentricidad-bray-tri-lok.pdf"
            }
          ]
        },
        {
          "id": "valvulas-mariposa-acris-serie-24-25",
          "slug": "acris-serie-24-25",
          "name": "Mariposa Revestida PFA Acris Serie 24/25",
          "image": "/products/catalog/acris-mar.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-mariposa",
          "brand": "Bray",
          "description": "Cierre hermético bidireccional para entornos exigentes.",
          "variants": [
            "Revestimiento PFA",
            "Wafer",
            "Lug"
          ],
          "highlights": [
            "1\"–24\""
          ]
        }
      ]
    },
    {
      "id": "valvulas-esfericas",
      "slug": "esfericas",
      "name": "Válvulas Esféricas",
      "categoryId": "valvulas",
      "description": "Bridadas, 3 piezas para mantenimiento en línea, alta presión Triad, multipuerto, servicios severos y Trunnion.",
      "products": [
        {
          "id": "valvulas-esfericas-bridadas",
          "slug": "bridadas",
          "name": "Esférica Bridada Serie F15 / F30",
          "image": "/products/valvulas/esfericas/bridadas.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Bola flotante; los tamaños grandes llevan soporte tipo muñón. Cierre cero fuga bidireccional.",
          "longDescription": "Esférica bridada de 2 piezas, paso total y bola flotante. Los tamaños grandes llevan soporte tipo muñón para bajo torque.",
          "variants": [
            "F15 Clase 150",
            "F30 Clase 300",
            "Paso total o reducido"
          ],
          "highlights": [
            "ASME B16.34",
            "½\"–12\""
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "NPS ½ a 12 (DN 15 a 300)"
            },
            {
              "label": "Clases",
              "value": "F15: ASME 150 · PN 10/16 — F30: ASME 300 · PN 25/40"
            },
            {
              "label": "Materiales",
              "value": "Acero inoxidable · acero al carbono · aleaciones especiales"
            },
            {
              "label": "Normas",
              "value": "ASME B16.34 · bridas B16.5 / EN 1092-1 · cara a cara B16.10 · ensayo API 598"
            },
            {
              "label": "Cierre",
              "value": "Cero fuga bidireccional"
            },
            {
              "label": "Certificaciones",
              "value": "API 607 · ISO 15848 · API 641 · NSF 61/372 · PED · SIL · ATEX"
            },
            {
              "label": "Vapor",
              "value": "Hasta 425 psi con asiento Tek-Fil o PEEK (Clase 300)"
            }
          ],
          "features": [
            "Bola V-Control opcional para regulación",
            "Materiales NACE disponibles",
            "Servicio de cloro, vacío y limpieza especial"
          ],
          "docs": [
            {
              "label": "Catálogo Flow-Tek F15/F30",
              "url": "/docs/catalogo-flowtek-bridada-pt-f15-f30.pdf"
            },
            {
              "label": "Manual de instalación y mantenimiento",
              "url": "/docs/manual-de-instalacion-y-mantenimiento-flowtek-bridada-pt-f15-f30.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-bridada-rf15-rf30",
          "slug": "bridada-rf15-rf30",
          "name": "Esférica Bridada 1 Pieza RF15 / RF30",
          "image": "/products/catalog/esf-rf.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Esférica bridada de una pieza y paso estándar, de entrada por extremo. Cara a cara corta ASME B16.10.",
          "longDescription": "Válvula esférica bridada de cuerpo de una pieza y paso estándar, de entrada por extremo. Alternativa compacta a la F15/F30.",
          "variants": [
            "RF15 Clase 150",
            "RF30 Clase 300",
            "Paso estándar",
            "Cuerpo 1 pieza"
          ],
          "highlights": [
            "NPS 1–12 | DN25–300",
            "ASME B16.34"
          ],
          "specs": [
            {
              "label": "Cuerpo",
              "value": "1 pieza"
            },
            {
              "label": "Tamaños",
              "value": "NPS 1 a 12 (DN25 a 300), paso estándar"
            },
            {
              "label": "Clases",
              "value": "RF15: ASME Clase 150 · RF30: ASME Clase 300"
            },
            {
              "label": "Materiales",
              "value": "Acero inoxidable y acero al carbono"
            },
            {
              "label": "Normas",
              "value": "Diseño ASME B16.34 · cara a cara ASME B16.10 corta"
            },
            {
              "label": "Montaje actuador",
              "value": "Brida superior Secure Mount ISO 5211"
            },
            {
              "label": "Certificaciones",
              "value": "Fire safe API 607 (opcional) · NSF/ANSI/CAN 61 y 372 · PE(S)R UKCA"
            }
          ],
          "features": [
            "Sellos de vástago con carga viva hasta 2\"",
            "Protección antiestática",
            "Palanca con traba de seguridad",
            "Materiales especiales de cuerpo y trim a pedido"
          ]
        },
        {
          "id": "valvulas-esfericas-cuerpo-3-piezas-7000-8000",
          "slug": "cuerpo-3-piezas-7000-8000",
          "name": "Esférica 3 Piezas Serie 7000 / 8000",
          "image": "/products/valvulas/esfericas/cuerpo-3-piezas-7000-8000.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Paso total. 7000 en inoxidable y 8000 en acero al carbono. Se desarma en línea; palanca con traba de seguridad.",
          "longDescription": "Esférica de 3 piezas y paso total. Serie 7000 en acero inoxidable y Serie 8000 en acero al carbono. El cuerpo se abre en línea para mantenimiento.",
          "variants": [
            "Roscada NPT",
            "Socket weld",
            "Butt weld",
            "Bridada Cl 150"
          ],
          "highlights": [
            "¼\"–4\": 1000 psi WOG",
            "6\"–12\": 400 psi WOG"
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "¼\" a 12\""
            },
            {
              "label": "Presión",
              "value": "¼\"–4\": 1000 psi WOG · 6\"–12\": 400 psi WOG"
            },
            {
              "label": "Conexiones",
              "value": "Roscada NPT (ASME B1.20.1) · Socket weld (B16.11) · Butt weld Sch 40 · Bridada Clase 150"
            },
            {
              "label": "Asientos",
              "value": "RPTFE · TFM-1600 · Inox/PTFE 50/50 · UHMWPE · PTFE virgen · Tek-Fil · rellenos de cavidad"
            },
            {
              "label": "Diseño",
              "value": "ASME B16.34"
            },
            {
              "label": "Automatización",
              "value": "Brida superior integrada Secure Mount ISO 5211"
            }
          ],
          "features": [
            "Palanca con gatillo de seguridad que traba abierta o cerrada",
            "Doble tuerca: se cambia la palanca con la línea en presión",
            "Bolas de control o de 3 vías disponibles"
          ],
          "docs": [
            {
              "label": "Catálogo Serie 7000/8000",
              "url": "/docs/catalogo-flowtek-cuerpo-3-piezas-modelo-7000-8000.pdf"
            },
            {
              "label": "Instrucciones de operación y montaje",
              "url": "/docs/instrucciones-de-operacion-y-montaje-flowtek-cuerpo-3-piezas-modelo-7000-8000.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-cuerpo-3-piezas-triad",
          "slug": "cuerpo-3-piezas-triad",
          "name": "Esférica 3 Piezas Alta Presión TRIAD (SP / FP)",
          "image": "/products/valvulas/esfericas/cuerpo-3-piezas-triad.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Misma construcción que la SP con paso total, también disponible con bridas RF clase 600.",
          "longDescription": "Válvula esférica de 3 piezas para alta presión, versión de paso total. Misma construcción que la Triad SP, con más opciones de conexión.",
          "variants": [
            "NPT",
            "SW",
            "Bridada RF #600",
            "WCB / TFM",
            "CF8M / TFM",
            "Tek-Fil opcional"
          ],
          "highlights": [
            "¼\"–4\"",
            "2200 psi WOG"
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "NPS ¼ a 4 (DN8 a 100)"
            },
            {
              "label": "Presión",
              "value": "2200 psi WOG (151,6 bar) · hasta 425 psi en vapor saturado"
            },
            {
              "label": "Materiales",
              "value": "Cuerpo WCB o CF8M"
            },
            {
              "label": "Asientos",
              "value": "TFM estándar · Tek-Fil opcional"
            },
            {
              "label": "Conexiones",
              "value": "Roscada NPT · Socket weld · Bridada RF clase 600"
            },
            {
              "label": "Certificaciones",
              "value": "Fire safe API 607 · ASME B16.34 · PE(S)R UKCA"
            }
          ],
          "features": [
            "Brida superior Secure Mount ISO 5211",
            "Sellos de vástago con carga viva hasta 2\"",
            "Doble sello de cuerpo",
            "Palanca con traba de seguridad"
          ],
          "docs": [
            {
              "label": "Catálogo TRIAD",
              "url": "/docs/f-2300-en-triad-2015-09.pdf"
            },
            {
              "label": "Catálogo TRIAD HP",
              "url": "/docs/f-2305-en-triadhp-2010-04.pdf"
            },
            {
              "label": "Instrucciones TRIAD",
              "url": "/docs/instrucciones-de-operacion-y-montaje-flowtek-cuerpo-3-piezas-modelo-triad-hp.pdf"
            },
            {
              "label": "Instrucciones TRIAD HP",
              "url": "/docs/instrucciones-de-operacion-y-montaje-flowtek-cuerpo-3-piezas-modelo-triad-hp.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-serie-4200",
          "slug": "serie-4200",
          "name": "Esférica Forjada 3 Piezas Serie 4200",
          "image": "/products/catalog/esf-ap.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Bray",
          "description": "3 piezas forjada para alta presión, en acero al carbono A105 o inoxidable F316.",
          "longDescription": "Válvula esférica de 3 piezas forjada para alta presión.",
          "variants": [
            "NPT",
            "SW",
            "A105 / RPTFE",
            "F316 / RPTFE"
          ],
          "highlights": [
            "2000 psi WOG"
          ],
          "specs": [
            {
              "label": "Presión",
              "value": "2000 psi WOG"
            },
            {
              "label": "Materiales",
              "value": "A105 (acero al carbono forjado) o F316 (inoxidable forjado)"
            },
            {
              "label": "Asientos",
              "value": "RPTFE"
            },
            {
              "label": "Conexiones",
              "value": "Roscada NPT · Socket weld"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-servicios-severos",
          "slug": "servicios-severos",
          "name": "Esférica Servicios Severos (Severe-Tek)",
          "image": "/products/valvulas/esfericas/servicios-severos.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Válvula esférica con asientos metálicos para alta presión, abrasión y temperatura extrema.",
          "variants": [
            "Bridada",
            "Socket Weld (SW)",
            "Butt Weld (BW)"
          ],
          "highlights": [
            "½\" a 36\"",
            "ASME 150 a 4500"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "½\" a 36\""
            },
            {
              "label": "Diseño",
              "value": "ASME B16.34, ASME Sección VIII Div 1"
            },
            {
              "label": "Conexiones",
              "value": "Bridada, SW o BW"
            },
            {
              "label": "Clases de presión",
              "value": "ASME 150 / 300 / 600 / 900 / 1500 / 2500 / 4500"
            },
            {
              "label": "Cuerpo",
              "value": "Acero al carbono WCB / A105, Inoxidable CF8M / F316"
            },
            {
              "label": "Asientos",
              "value": "Metálicos endurecidos"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Severe-Tek",
              "url": "/docs/catalogo-valvula-esferica-para-servicios-severos-flowtek-severe-tek.pdf"
            },
            {
              "label": "Instrucciones de operación y montaje",
              "url": "/docs/intrucciones-de-operacion-y-montaje-valvula-esferica-para-servicios-severos-flowtek-severe-tek.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-esfera-segmentada",
          "slug": "esfera-segmentada",
          "name": "Esfera Segmentada Serie 19 / 19L",
          "image": "/products/valvulas/esfericas/esfera-segmentada.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Bray",
          "description": "Combina lo mejor de la cuchilla, el globo y la bola. Perfil en V configurable y paso continuo; corta fluidos viscosos y con fibras.",
          "longDescription": "Válvula de control 3 en 1: corta como una cuchilla, regula como un globo y deja paso libre como una esférica. Ideal para slurry, fibras y fluidos viscosos.",
          "variants": [
            "Control modulante",
            "On/off",
            "Slurry"
          ],
          "highlights": [
            "NPS 1–16 | DN 25–400",
            "ASME 150/300/600"
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "NPS 1 a 16 (DN 25 a 400)"
            },
            {
              "label": "Clases",
              "value": "ASME 150/300/600 · PN 10 a 40"
            },
            {
              "label": "Temperatura",
              "value": "-46 a 260 °C"
            },
            {
              "label": "Rangeabilidad",
              "value": "300:1, igual porcentaje"
            },
            {
              "label": "Fuga",
              "value": "Asiento resiliente Clase VI · asiento metálico Clase IV"
            },
            {
              "label": "Puertos",
              "value": "Estándar · 60° · 30° · caracterizado a pedido"
            },
            {
              "label": "Certificaciones",
              "value": "ATEX · CRN · PED · ISO 15848"
            }
          ],
          "features": [
            "Cuerpo WCB, inox 316/316L/317, LCB, LCC",
            "Recubrimientos duros para abrasivos"
          ],
          "docs": [
            {
              "label": "Catálogo Serie 19",
              "url": "/docs/catalogo-valvula-esferica-segmentada-bray-s19.pdf"
            },
            {
              "label": "Manual de instalación y mantenimiento",
              "url": "/docs/manual-de-instalacion-y-mantenimiento-valvula-esferica-segmentada-bray-s19.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-multipuerto",
          "slug": "multipuerto",
          "name": "Esférica Multipuerto 3 y 4 Vías",
          "image": "/products/valvulas/esfericas/multipuerto.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Válvulas esféricas de 3 y 4 vías para desvío o mezcla de flujo en líneas de proceso.",
          "variants": [
            "Paso total o reducido",
            "Bridada",
            "Roscada",
            "Para soldar"
          ],
          "highlights": [
            "½\" a 8\"",
            "ANSI 150/300 · 1000 psi"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "½\" a 8\""
            },
            {
              "label": "Diseño",
              "value": "ASME B16.34 Paso total y reducido"
            },
            {
              "label": "Conexiones",
              "value": "Bridadas, Roscadas y para soldar"
            },
            {
              "label": "Clases de presión",
              "value": "ANSI 150 / 300 · 800–1000 psi WOG"
            },
            {
              "label": "Cuerpo y esfera",
              "value": "Acero al carbono A216 WCB, Inoxidable A351 CF8M"
            },
            {
              "label": "Asientos y sellos",
              "value": "PTFE"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Multipuerto",
              "url": "/docs/catalogo-valvulas-multipuerto-flowek.pdf"
            },
            {
              "label": "Instrucciones de operación y montaje",
              "url": "/docs/intrucciones-de-operacion-y-montaje-valvulas-multipuerto-flowtek-1.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-trunnion",
          "slug": "trunnion",
          "name": "Esférica Trunnion (Muñón)",
          "image": "/products/valvulas/esfericas/trunnion.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Flow-Tek · Bray",
          "description": "Válvula esférica montada sobre muñón para líneas de alta presión y gran diámetro.",
          "variants": [
            "Montada sobre muñón",
            "Bridada"
          ],
          "highlights": [
            "API 6D · 2\" a 56\"",
            "ANSI 150 a 2500"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "2\" a 56\""
            },
            {
              "label": "Diseño",
              "value": "ASME B16.34, API 6D Paso total y reducido"
            },
            {
              "label": "Clases de presión",
              "value": "ANSI 150 / 300 / 600 / 900 / 1500 / 2500"
            },
            {
              "label": "Conexiones",
              "value": "Bridadas"
            },
            {
              "label": "Cuerpo",
              "value": "Acero al Carbono o Acero Inoxidable"
            },
            {
              "label": "Asientos",
              "value": "PTFE, RPTFE, Nylon, PEEK"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Trunnion Flow-Tek",
              "url": "/docs/catalogo-valvula-esferica-tipo-trunnion-flowtek.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esfericas-revestida-pfa-acris",
          "slug": "revestida-pfa-acris",
          "name": "Esférica Revestida PFA Acris",
          "image": "/products/catalog/acris-esf.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esfericas",
          "brand": "Bray",
          "description": "Para aplicaciones corrosivas y ultrapuras.",
          "variants": [
            "Asiento PTFE"
          ],
          "highlights": [
            "½\"–6\" / 1\"–4\"",
            "-45 a 204 °C"
          ]
        }
      ]
    },
    {
      "id": "valvulas-automatizadas-y-control",
      "slug": "automatizadas-y-control",
      "name": "Válvulas Automatizadas On/Off y Control",
      "categoryId": "valvulas",
      "description": "Paquetes armados y probados de válvula + actuador + accesorios para bloqueo o regulación modulante.",
      "products": [
        {
          "id": "valvulas-automatizadas-y-control-mariposa-automatizada",
          "slug": "mariposa-automatizada",
          "name": "Paquete Válvula Mariposa Automatizada",
          "image": "/products/catalog/mariposa-act.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray · Valvtronic",
          "description": "Montaje directo del actuador sobre la válvula, sin soportes ni acoples.",
          "variants": [
            "S30/31 + actuador 92/93",
            "McCannalok + S70"
          ],
          "highlights": [
            "ISO 5211",
            "Neumático o eléctrico"
          ],
          "docs": [
            {
              "label": "Catálogo Serie 30/31",
              "url": "/docs/catalogo-valvulas-mariposa-de-asiento-elastico-bray-1.pdf"
            }
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-esferica-3-piezas-automatizada",
          "slug": "esferica-3-piezas-automatizada",
          "name": "Paquete Esférica 3 Piezas Automatizada",
          "image": "/products/catalog/esf-3p-act.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray · Flow-Tek",
          "description": "Brida superior integrada Secure Mount: el actuador se retira con la línea en presión.",
          "variants": [
            "S7000/8000 + actuador"
          ],
          "highlights": [
            "¼\"–12\"",
            "ISO 5211"
          ],
          "docs": [
            {
              "label": "Catálogo Serie 7000/8000",
              "url": "/docs/catalogo-flowtek-cuerpo-3-piezas-modelo-7000-8000.pdf"
            }
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-esferica-bridada-automatizada",
          "slug": "esferica-bridada-automatizada",
          "name": "Paquete Esférica Bridada Automatizada",
          "image": "/products/catalog/esf-brid-act.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray · Flow-Tek",
          "variants": [
            "F15/F30 + actuador"
          ],
          "highlights": [
            "NPS ½–12",
            "Clase 150 / 300"
          ],
          "docs": [
            {
              "label": "Catálogo Flow-Tek F15/F30",
              "url": "/docs/catalogo-flowtek-bridada-pt-f15-f30.pdf"
            }
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-cuchilla-automatizada",
          "slug": "cuchilla-automatizada",
          "name": "Paquete Válvula Cuchilla Automatizada",
          "image": "/products/catalog/cuchilla-act.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray",
          "variants": [
            "Cilindro neumático",
            "Volante de emergencia"
          ],
          "highlights": [
            "Serie 740 · 943"
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-esferica-v-control",
          "slug": "esferica-v-control",
          "name": "Esférica de Control V-Control",
          "image": "/products/catalog/vcontrol.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray · Flow-Tek",
          "description": "Mayor caudal y respuesta más lineal que una válvula globo del mismo tamaño.",
          "variants": [
            "Bola en V"
          ],
          "highlights": [
            "NPS ½–12 | DN 15–300",
            "ASME 150/300/600"
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-mariposa-control-serie-39",
          "slug": "mariposa-control-serie-39",
          "name": "Mariposa de Control Serie 39",
          "image": "/products/catalog/mariposa-s39.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray",
          "description": "Requiere menos torque de actuador que una esférica del mismo tamaño. Probada en slurry abrasivo de minería.",
          "variants": [
            "Mariposa de control"
          ],
          "highlights": [
            "NPS 2–20 | DN 50–500",
            "Bridas ASME B16.5 Cl 150"
          ]
        },
        {
          "id": "valvulas-automatizadas-y-control-mccannalok-control",
          "slug": "mccannalok-control",
          "name": "Mariposa McCannalok de Control",
          "image": "/products/catalog/hp-control.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-automatizadas-y-control",
          "brand": "Bray",
          "description": "Versión de control de la McCannalok doble excéntrica, para alta presión y temperatura.",
          "variants": [
            "McCannalok",
            "Asiento metálico"
          ],
          "highlights": [
            "Doble excéntrica",
            "Bajo torque"
          ],
          "docs": [
            {
              "label": "Catálogo McCannalok",
              "url": "/docs/catalogo-valvula-mariposa-de-doble-excentricidad-bray-mccannalok.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "valvulas-guillotina-y-compuertas",
      "slug": "guillotina-y-compuertas",
      "name": "Válvulas Cuchilla, Guillotina y Compuertas",
      "categoryId": "valvulas",
      "description": "Aislamiento de fluidos con sólidos en suspensión, pulpa, celulosa, minería y tratamiento de efluentes.",
      "products": [
        {
          "id": "valvulas-guillotina-y-compuertas-cuchilla-bidireccional-serie-740",
          "slug": "cuchilla-bidireccional-serie-740",
          "name": "Válvula Cuchilla Bidireccional Serie 740",
          "image": "/products/catalog/cuchilla-740.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-guillotina-y-compuertas",
          "brand": "Bray",
          "description": "Asiento elastomérico reforzado con alambre, cierre hermético en ambos sentidos.",
          "longDescription": "Válvula de cuchilla de cuerpo de una pieza con asiento elastomérico reforzado con alambre. Cierre hermético en ambos sentidos.",
          "variants": [
            "Orejada"
          ],
          "highlights": [
            "2\"–36\"",
            "2\"–24\": 150 psi"
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "NPS 2 a 36 (DN 50 a 900)"
            },
            {
              "label": "Presión",
              "value": "2\"–24\": 150 psi (10 bar) · 30\"–36\": 100 psi (7 bar)"
            },
            {
              "label": "Cuerpo",
              "value": "CF8 (304) o CF8M (316), orejado"
            },
            {
              "label": "Compuerta",
              "value": "304 o 316"
            },
            {
              "label": "Asiento",
              "value": "Buna-N · EPDM"
            },
            {
              "label": "Perforación",
              "value": "ASME B16.5 / B16.47 Clase 150"
            },
            {
              "label": "Normas",
              "value": "MSS SP-81 · MSS SP-151 · AWWA C520"
            },
            {
              "label": "Certificaciones",
              "value": "CE/PED · CRN"
            }
          ],
          "features": [
            "Celulosa y papel, efluentes, química, energía, etanol"
          ]
        },
        {
          "id": "valvulas-guillotina-y-compuertas-cuchilla-unidireccional-serie-943-953",
          "slug": "cuchilla-unidireccional-serie-943-953",
          "name": "Válvula Cuchilla Unidireccional Serie 943 / 953",
          "image": "/products/catalog/cuchilla-943.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-guillotina-y-compuertas",
          "brand": "Bray",
          "description": "Asiento metal-metal para fluidos sucios, abrasivos, viscosos y de alta temperatura. Resiliente cero fuga opcional.",
          "longDescription": "Cuchilla de cuerpo de una pieza con asiento metal-metal para servicio on/off y aislamiento de fluidos limpios, sucios, corrosivos, abrasivos, viscosos y de alta temperatura.",
          "variants": [
            "943 lug",
            "953 semi lug",
            "Serie 940 / 941"
          ],
          "highlights": [
            "2\"–24\"",
            "150 psi"
          ],
          "specs": [
            {
              "label": "Tamaños",
              "value": "NPS 2 a 24 (DN 50 a 600)"
            },
            {
              "label": "Presión 943",
              "value": "150 psi (10 bar)"
            },
            {
              "label": "Cuerpo",
              "value": "943: CF8M (316) lug completo · 953: fundición semi lug"
            },
            {
              "label": "Opciones de cuerpo",
              "value": "WCB · CF8 · CF3 · CF3M · dúplex"
            },
            {
              "label": "Asiento",
              "value": "Metal integral; resiliente cero fuga opcional"
            },
            {
              "label": "Normas",
              "value": "MSS SP-81 · MSS SP-151 · bridas ASME B16.5 Cl 150"
            }
          ],
          "features": [
            "V-port opcional para regulación",
            "Empaquetadura PTFE + Quad Seal"
          ]
        },
        {
          "id": "valvulas-guillotina-y-compuertas-guillotina-y-compuertas",
          "slug": "guillotina-y-compuertas",
          "name": "Válvulas Guillotina y Compuertas Orbinox",
          "image": "/products/valvulas/guillotina-y-compuertas/guillotina-y-compuertas.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-guillotina-y-compuertas",
          "brand": "Orbinox",
          "description": "Guillotinas y compuertas murales/canales para alto contenido de sólidos, papel y obras hidráulicas.",
          "variants": [
            "Lug",
            "Wafer",
            "Compuertas murales"
          ],
          "highlights": [
            "2\" a 36\"",
            "150 PSI · Sólidos"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "2\" a 36\""
            },
            {
              "label": "Clases de presión",
              "value": "150 PSI (CWP)"
            },
            {
              "label": "Conexiones",
              "value": "Lug (con orejas roscadas), Wafer y mural"
            },
            {
              "label": "Accionamientos",
              "value": "Manuales, Neumáticos, Eléctricos e Hidráulicos"
            },
            {
              "label": "Cuerpo y compuerta",
              "value": "Acero al Carbono A216 WCB, Acero Inoxidable A351 CF8 y CF8M"
            },
            {
              "label": "Asiento",
              "value": "Buna N, EPDM, Vitón, Metálico"
            }
          ],
          "docs": [
            {
              "label": "Catálogo general Orbinox",
              "url": "/docs/catalogo-general-de-valvulas-guillotina-y-compuertas-orbinox.pdf"
            },
            {
              "label": "Catálogo técnico guillotina",
              "url": "/docs/catalogo-tecnico-de-valvulas-guillotina-orbinox.pdf"
            },
            {
              "label": "Catálogo tratamiento de agua",
              "url": "/docs/catalogo-de-valvulas-guillotina-y-compuertas-para-tratamiento-de-agua.pdf"
            },
            {
              "label": "Catálogo pulpa y papel",
              "url": "/docs/catalogo-de-valvulas-guillotina-para-la-industria-de-la-pulpa-y-el-papel.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "valvulas-retencion",
      "slug": "retencion",
      "name": "Válvulas de Retención",
      "categoryId": "valvulas",
      "description": "Clapeta simple, doble clapeta y modelos de bola/bridados para industria, agua y saneamiento.",
      "products": [
        {
          "id": "valvulas-retencion-clapeta-simple",
          "slug": "clapeta-simple",
          "name": "Retención Clapeta Simple",
          "image": "/products/valvulas/retencion/clapeta-simple.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-retencion",
          "brand": "Ritepro · Bray",
          "description": "Válvula de retención wafer y bridada de simple clapeta para líneas industriales.",
          "variants": [
            "Wafer",
            "Bridada"
          ],
          "highlights": [
            "API 594 · 2\" a 60\"",
            "ANSI 150 a 2500"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 594, Standard Rite"
            },
            {
              "label": "Diámetros",
              "value": "2\" a 60\""
            },
            {
              "label": "Clases de presión",
              "value": "ANSI 150 a 2500 · API 5000 y 10000"
            },
            {
              "label": "Conexiones",
              "value": "Wafer y Bridadas"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición Nodular A395, Acero al Carbono A216 WCB, Inoxidable A351 CF8M"
            },
            {
              "label": "Asiento",
              "value": "Metálico integral/inserto o Resiliente (BUNA N, EPDM, Vitón)"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Rite",
              "url": "/docs/catalogo-valvulas-de-retencion-rite.pdf"
            },
            {
              "label": "Flyer Rite",
              "url": "/docs/flyer-valvulas-de-retencion-rite.pdf"
            }
          ]
        },
        {
          "id": "valvulas-retencion-doble-clapeta",
          "slug": "doble-clapeta",
          "name": "Retención Doble Clapeta",
          "image": "/products/valvulas/retencion/doble-clapeta-agua-y-saneamiento.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-retencion",
          "brand": "Ritepro · Rennell",
          "description": "Válvula de retención wafer de doble clapeta diseño retainerless.",
          "variants": [
            "Wafer",
            "Bridada",
            "Solid Lug",
            "BW"
          ],
          "highlights": [
            "API 594 · 2\" a 144\"",
            "ANSI 150 a 2500"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 594"
            },
            {
              "label": "Diámetros",
              "value": "2\" a 144\""
            },
            {
              "label": "Clases de presión",
              "value": "ANSI 150 a 2500 · API 3000 a 10000"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Bridada, Solid Lug, BW, Hub End"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Doble Clapeta",
              "url": "/docs/rennell-retencion-11-de-doble-clapeta-fig-5306.pdf"
            }
          ]
        },
        {
          "id": "valvulas-retencion-bridada-agua-y-saneamiento",
          "slug": "bridada-agua-y-saneamiento",
          "name": "Retención Bridada (Agua y Saneamiento)",
          "image": "/products/valvulas/retencion/bridada-agua-y-saneamiento.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-retencion",
          "brand": "Rennell",
          "description": "Válvula de retención a clapeta de goma para redes de agua potable y saneamiento.",
          "variants": [
            "Bridada",
            "Wafer"
          ],
          "highlights": [
            "DN40 a DN600",
            "PN16 / Clase 125"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN40 a DN600"
            },
            {
              "label": "Conexiones",
              "value": "Bridadas, Wafer"
            },
            {
              "label": "Clases de presión",
              "value": "PN16, Clase 125"
            },
            {
              "label": "Cuerpo",
              "value": "Hierro fundido ASTM A126 Cl B, Fundición dúctil ASTM A536"
            },
            {
              "label": "Asiento",
              "value": "NBR, EPDM"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Fig. 5107",
              "url": "/docs/rennell-retencion-07-clapeta-de-goma-fig-5107.pdf"
            }
          ]
        },
        {
          "id": "valvulas-retencion-bola-agua-y-saneamiento",
          "slug": "bola-agua-y-saneamiento",
          "name": "Retención a Bola (Agua y Saneamiento)",
          "image": "/products/valvulas/retencion/bola-agua-y-saneamiento.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-retencion",
          "brand": "Rennell",
          "description": "Válvula de retención a bola autolimpiante para efluentes, cloacas y bombeo.",
          "variants": [
            "Bridada",
            "Wafer"
          ],
          "highlights": [
            "DN40 a DN600",
            "PN16 / Clase 125"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN40 a DN600"
            },
            {
              "label": "Conexiones",
              "value": "Bridadas, Wafer"
            },
            {
              "label": "Clases de presión",
              "value": "PN16, Clase 125"
            },
            {
              "label": "Cuerpo",
              "value": "Hierro fundido ASTM A126 Cl B, Fundición dúctil ASTM A536"
            },
            {
              "label": "Bola y asiento",
              "value": "Fundición dúctil revestida en NBR / EPDM"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Fig. 5109",
              "url": "/docs/rennell-retencion-08-a-bola-fig-5109.pdf"
            }
          ]
        },
        {
          "id": "valvulas-retencion-doble-clapeta-agua-y-saneamiento",
          "slug": "doble-clapeta-agua-y-saneamiento",
          "name": "Doble Clapeta (Agua y Saneamiento)",
          "image": "/products/valvulas/retencion/doble-clapeta-agua-y-saneamiento.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-retencion",
          "brand": "Rennell",
          "description": "Válvula de retención compacta de doble clapeta para acueductos y plantas potabilizadoras.",
          "highlights": [
            "DN40 a DN600",
            "PN16 / Clase 125"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN40 a DN600"
            },
            {
              "label": "Conexiones",
              "value": "Wafer, Bridadas"
            },
            {
              "label": "Clases de presión",
              "value": "PN16, Clase 125"
            },
            {
              "label": "Asiento",
              "value": "NBR, EPDM"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Fig. 5306",
              "url": "/docs/rennell-retencion-11-de-doble-clapeta-fig-5306.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "valvulas-esclusas",
      "slug": "esclusas",
      "name": "Válvulas Esclusas",
      "categoryId": "valvulas",
      "description": "Esclusas de cierre elástico bridadas y para tubos de PVC en obras de agua y saneamiento.",
      "products": [
        {
          "id": "valvulas-esclusas-esclusa-bridada",
          "slug": "esclusa-bridada",
          "name": "Válvula Esclusa Bridada RX",
          "image": "/products/valvulas/esclusas/esclusa-bridada.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esclusas",
          "brand": "Rennell",
          "description": "Válvula esclusa de cierre elástico en fundición dúctil con recubrimiento epoxi.",
          "variants": [
            "Cuerpo corto",
            "Cuerpo largo"
          ],
          "highlights": [
            "DN50 a DN600",
            "DIN 3352 · PN10/16"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN50 a DN600"
            },
            {
              "label": "Diseño",
              "value": "DIN 3352 parte 4"
            },
            {
              "label": "Clases de presión",
              "value": "PN10, PN16"
            },
            {
              "label": "Cuerpo y obturador",
              "value": "Fundición dúctil EN-JS1050 + EPDM vulcanizado"
            },
            {
              "label": "Recubrimiento",
              "value": "Epoxi azul electrostático horneado"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Esclusa RX",
              "url": "/docs/catalogo-valvula-esclusa-rennell-rx.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esclusas-esclusa-para-pvc",
          "slug": "esclusa-para-pvc",
          "name": "Válvula Esclusa para PVC",
          "image": "/products/valvulas/esclusas/esclusa-para-pvc.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esclusas",
          "brand": "Rennell",
          "description": "Válvula esclusa con enchufe directo para tuberías de PVC en redes de agua.",
          "highlights": [
            "DN50 a DN600",
            "DIN 3352 · PN10/16"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN50 a DN600"
            },
            {
              "label": "Diseño",
              "value": "DIN 3352 parte 4"
            },
            {
              "label": "Clases de presión",
              "value": "PN10, PN16"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición dúctil EN-JS1050 + EPDM vulcanizado"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Esclusa PVC",
              "url": "/docs/rennell-00-esclusa-rx-para-enchufe-de-pvc.pdf"
            }
          ]
        },
        {
          "id": "valvulas-esclusas-esclusa-ft-rennell",
          "slug": "esclusa-ft-rennell",
          "name": "Válvula Esclusa FT Rennell (F4 / F5)",
          "image": "/products/valvulas/esclusas/esclusa-ft-rennell.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-esclusas",
          "brand": "Rennell",
          "description": "Válvula esclusa de cierre elástico para agua y saneamiento aprobada por AySA.",
          "highlights": [
            "DN50 a DN300",
            "PN16 · Aprobada AySA"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN50 a DN300"
            },
            {
              "label": "Diseño",
              "value": "DIN 3352 parte 4"
            },
            {
              "label": "Clases de presión",
              "value": "PN16"
            },
            {
              "label": "Cuerpo",
              "value": "Fundición dúctil EN-GJS-500-7 + EPDM vulcanizado"
            }
          ],
          "docs": [
            {
              "label": "Catálogo F4 y F5",
              "url": "/docs/valvulas-de-compuerta-cierre-elastico-f4-y-f5.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "valvulas-aplicaciones-especiales",
      "slug": "aplicaciones-especiales",
      "name": "Aplicaciones Especiales",
      "categoryId": "valvulas",
      "description": "Válvulas revestidas en PFA/PTFE y válvulas con sello de fuelle para fluidos corrosivos o peligrosos.",
      "products": [
        {
          "id": "valvulas-aplicaciones-especiales-aplicaciones-corrosivas",
          "slug": "aplicaciones-corrosivas",
          "name": "Válvulas para Aplicaciones Corrosivas",
          "image": "/products/valvulas/aplicaciones-especiales/aplicaciones-corrosivas.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-aplicaciones-especiales",
          "brand": "Richter",
          "description": "Línea revestida en PFA/PTFE para ácidos, solventes y procesos químicos de alta exigencia.",
          "variants": [
            "Wafer",
            "Lug",
            "Bridada"
          ],
          "highlights": [
            "½\" a 16\"",
            "-40 a 200 °C · PFA/PTFE"
          ],
          "specs": [
            {
              "label": "Tipos",
              "value": "Esféricas, Mariposa, Retención, Globo de control, Seguridad, Visores"
            },
            {
              "label": "Diámetros",
              "value": "½\" a 16\""
            },
            {
              "label": "Presión",
              "value": "1 mbar a 16 bar (abs)"
            },
            {
              "label": "Temperatura",
              "value": "-40 °C a 200 °C"
            },
            {
              "label": "Revestimientos",
              "value": "PFA, PTFE"
            }
          ],
          "docs": [
            {
              "label": "Brochure Richter",
              "url": "/docs/richter-products-brochure.pdf"
            }
          ]
        },
        {
          "id": "valvulas-aplicaciones-especiales-servicios-peligrosos",
          "slug": "servicios-peligrosos",
          "name": "Válvulas Sello de Fuelle (Bellow Seal)",
          "image": "/products/valvulas/aplicaciones-especiales/servicios-peligrosos.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-aplicaciones-especiales",
          "brand": "FLUID",
          "description": "Cero emisiones fugitivas para vapor térmico, fluidos tóxicos, inflamables o peligrosos.",
          "variants": [
            "Esclusas",
            "Globo",
            "Jacketed",
            "Flush Bottom"
          ],
          "highlights": [
            "API 602 / 600",
            "¼\" a 16\" · ANSI 150–2500"
          ],
          "specs": [
            {
              "label": "Norma de diseño",
              "value": "API 602 y API 600"
            },
            {
              "label": "Diámetros",
              "value": "¼\" a 16\""
            },
            {
              "label": "Clases de presión",
              "value": "ANSI 150 a 2500 (forjado y fundido)"
            },
            {
              "label": "Fuelle (Bellows)",
              "value": "AISI 321, 316L, 316Ti, Inconel 625, Hastelloy C276, Monel 400"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Bellow Seal",
              "url": "/docs/catalogo-bellow-seal.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-operacion-montaje-y-mantenimiento-valvulas-bellow-seal.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "valvulas-aire",
      "slug": "aire",
      "name": "Válvulas de Aire",
      "categoryId": "valvulas",
      "description": "Purga y admisión de aire en acueductos e impulsiones cloacales.",
      "products": [
        {
          "id": "valvulas-aire-liquidos-residuales",
          "slug": "aire-liquidos-residuales",
          "name": "Válvula de Aire R+DAV-P-2 (Líquidos Residuales)",
          "image": "/products/valvulas/aire/aire-liquidos-residuales.jpg",
          "categoryId": "valvulas",
          "subcategoryId": "valvulas-aire",
          "brand": "Rennell",
          "description": "Válvula de aire de doble efecto con cuplas laterales de inspección para efluentes.",
          "highlights": [
            "DN 50 a 150 mm",
            "Máx. 10 bar"
          ],
          "specs": [
            {
              "label": "Conexiones",
              "value": "Brida normalizada 50 / 80 / 100 / 150 mm"
            },
            {
              "label": "Presión máxima",
              "value": "10 bar"
            },
            {
              "label": "Cuerpo",
              "value": "Metálico con recubrimiento termo-epoxi o Acero inoxidable"
            },
            {
              "label": "Flotante",
              "value": "Acero inoxidable AISI 304"
            },
            {
              "label": "Mantenimiento",
              "value": "Cuplas laterales de inspección y limpieza"
            }
          ],
          "docs": [
            {
              "label": "Catálogo Válvula de Aire",
              "url": "/docs/valvula-de-aire-liquidos-residuales.pdf"
            }
          ]
        }
      ]
    }
  ]
};
