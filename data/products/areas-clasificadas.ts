// Datos verificados del catálogo de Fluid Soluciones Dinámicas.
import type { Category } from './types';

export const areasClasificadas: Category = {
  "id": "areas-clasificadas",
  "slug": "areas-clasificadas",
  "name": "Áreas Clasificadas",
  "brands": [
    "Warom",
    "FLUID"
  ],
  "description": "Iluminación LED, cajas antideflagrantes, botoneras, arrancadores, prensacables IECEx/ATEX, detección de gases y shelters.",
  "image": "/categories/clasificada.webp",
  "subcategories": [
    {
      "id": "ex-iluminacion",
      "slug": "iluminacion",
      "name": "Iluminación Antiexplosiva",
      "categoryId": "areas-clasificadas",
      "description": "Luminarias lineales, proyectores, alto montaje, emergencia y balizas certificadas IECEx / ATEX.",
      "products": [
        {
          "id": "ex-iluminacion-artefacto-led-serie-bay51-q",
          "slug": "artefacto-led-serie-bay51-q",
          "name": "Artefacto LED Serie BAY51-Q",
          "image": "/products/catalog/ex-bay51q.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Artefacto lineal en GRP y policarbonato con componentes antideflagrantes en su interior. Driver LED incorporado y unidad de emergencia.",
          "variants": [
            "1 o 2 módulos LED",
            "Con emergencia"
          ],
          "highlights": [
            "9 a 28 W LED",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db eb IIC T6 Gb · Ex db eb q IIC T5/T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Potencia",
              "value": "9W×1, 18W×1, 9W×2, 18W×2 (integrado) · 14W×1, 28W×1, 14W×2, 28W×2 (separado)"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Envolvente GRP · difusor de policarbonato"
            }
          ],
          "features": [
            "Envolvente Ex e con componentes a prueba de explosión en su interior",
            "Driver LED de entrada de voltaje amplio, salida CC-CV, factor de potencia ≥ 0,95",
            "Unidad de emergencia con protección contra sobrecarga y descarga excesiva"
          ]
        },
        {
          "id": "ex-iluminacion-artefacto-serie-bny81",
          "slug": "artefacto-serie-bny81",
          "name": "Artefacto Serie BnY81",
          "image": "/products/catalog/ex-bny81.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Artefacto en policarbonato para tubos T8 o módulos LED, con balasto electrónico o driver LED incorporado.",
          "variants": [
            "Tubo T8",
            "Módulo LED"
          ],
          "highlights": [
            "9 a 36 W",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex nA IIC T4 Gc"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zona 2 · 21 y 22"
            },
            {
              "label": "Potencia",
              "value": "T8: 18W×1, 18W×2, 36W×1, 36W×2 · LED: 9W×1, 9W×2, 18W×1, 18W×2, 28W×1, 28W×2"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Envolvente y difusor de policarbonato"
            }
          ],
          "features": [
            "Balasto electrónico de arranque rápido, factor de potencia ≥ 0,95",
            "Driver LED con salida CC-CV",
            "Emergencia disponible en versiones de tubo doble",
            "Protección de fin de vida útil de la lámpara (EOL)"
          ]
        },
        {
          "id": "ex-iluminacion-artefacto-antideflagrante-serie-bay51",
          "slug": "artefacto-antideflagrante-serie-bay51",
          "name": "Artefacto antideflagrante Serie BAY51",
          "image": "/products/catalog/ex-bay51.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Artefacto tubular en aluminio sin cobre con tubo de vidrio templado, para tubos T8 o módulos LED.",
          "variants": [
            "Tubo T8",
            "Módulo LED"
          ],
          "highlights": [
            "9 a 58 W",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Potencia",
              "value": "T8: 18W×1, 18W×2, 36W×1, 36W×2, 58W×1, 58W×2 · LED: 9W a 28W×2"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · tubo de vidrio templado"
            }
          ],
          "features": [
            "Balasto electrónico o driver LED incorporado, factor de potencia ≥ 0,95",
            "Protección de fin de vida útil de la lámpara (EOL)"
          ]
        },
        {
          "id": "ex-iluminacion-proyector-led-serie-hrnt95",
          "slug": "proyector-led-serie-hrnt95",
          "name": "Proyector LED Serie HRNT95",
          "image": "/products/catalog/ex-hrnt95.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Proyector LED de alta eficiencia para iluminación de áreas abiertas y estructuras.",
          "variants": [
            "Reflector",
            "Proyector",
            "Lente 60° / 30°"
          ],
          "highlights": [
            "80 a 300 W",
            "IP66"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex nR IIC T6 Gc"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T80 °C Dc IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zona 2 · 22"
            },
            {
              "label": "Potencia",
              "value": "80, 120, 240 y 300 W"
            },
            {
              "label": "Óptica",
              "value": "Lente de 60° estándar · 30° opcional"
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · vidrio templado"
            }
          ],
          "features": [
            "Panel de LED blanco de marca internacional con disposición simétrica",
            "Distribución tipo reflector o proyector, a pedido",
            "Bajo mantenimiento: hasta 100.000 horas de funcionamiento"
          ]
        },
        {
          "id": "ex-iluminacion-proyector-led-serie-hrnd95",
          "slug": "proyector-led-serie-hrnd95",
          "name": "Proyector LED Serie HRND95",
          "image": "/products/catalog/ex-hrnd95.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Proyector circular LED para áreas clasificadas, con distribución de luz tipo reflector o proyector.",
          "variants": [
            "Reflector",
            "Proyector",
            "Sin lente · 30° · 60°"
          ],
          "highlights": [
            "40 a 240 W",
            "IP66"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex nR IIC T6 Gc"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T80 °C Dc IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zona 2 · 22"
            },
            {
              "label": "Potencia",
              "value": "40, 60, 80, 120, 160, 200 y 240 W"
            },
            {
              "label": "Óptica",
              "value": "Sin lente · lentes de 30° y 60° opcionales"
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · vidrio templado"
            }
          ],
          "features": [
            "Panel de LED blanco de alta eficiencia y larga vida útil",
            "Pantalla externa opcional a pedido",
            "Bajo mantenimiento: hasta 100.000 horas"
          ]
        },
        {
          "id": "ex-iluminacion-luminaria-led-serie-bdd95",
          "slug": "luminaria-led-serie-bdd95",
          "name": "Luminaria LED Serie BDD95",
          "image": "/products/catalog/ex-bdd95.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Luminaria circular con tecnología COB de alta potencia, para naves, plataformas y alto montaje.",
          "variants": [
            "Reflector",
            "Proyector",
            "Doble lámpara (tipo 160)"
          ],
          "highlights": [
            "60 a 160 W",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db eb op is IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb op is IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · UL · CU-TR · INMETRO"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22 · Clase I Div. 2 Grupos A–D"
            },
            {
              "label": "Potencia",
              "value": "60, 90, 120 y 160 W · tipo 160: 2×120 o 2×160 W"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · vidrio templado"
            }
          ],
          "features": [
            "Tecnología COB: 20 a 40 W por LED",
            "Distribución tipo reflector o proyector, a pedido",
            "Hasta 100.000 horas de funcionamiento"
          ]
        },
        {
          "id": "ex-iluminacion-artefacto-colgante-serie-bdd81",
          "slug": "artefacto-colgante-serie-bdd81",
          "name": "Artefacto colgante Serie BDD81",
          "image": "/products/catalog/ex-bdd81.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Artefacto colgante con portalámparas E27, en aluminio sin cobre con globo de vidrio templado. Se entrega sin lámpara.",
          "variants": [
            "Portalámparas E27",
            "LED · bajo consumo · incandescente"
          ],
          "highlights": [
            "LED 3 a 8 W",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIC T4 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T130 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Portalámparas",
              "value": "E27"
            },
            {
              "label": "Lámparas",
              "value": "Incandescente 25–100 W · bajo consumo 9–11 W · LED 3, 5 y 8 W"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · vidrio templado"
            }
          ],
          "features": [
            "Se suministra sin lámpara; se recomiendan Philips o similar"
          ]
        },
        {
          "id": "ex-iluminacion-reflector-portatil-led-serie-hrd305",
          "slug": "reflector-portatil-led-serie-hrd305",
          "name": "Reflector portátil LED Serie HRD305",
          "image": "/products/catalog/ex-hrd305.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Linterna portátil antiexplosiva con batería recargable, para inspección y mantenimiento en planta.",
          "variants": [
            "Luz fuerte 9 W",
            "Luz de trabajo 3 W"
          ],
          "highlights": [
            "9 W / 3 W",
            "IP68"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d ia IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db IP68"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Potencia",
              "value": "9 W (luz fuerte) / 3 W (luz de trabajo)"
            },
            {
              "label": "Corriente luz fuerte",
              "value": "900 mA"
            },
            {
              "label": "Protección",
              "value": "IP68"
            }
          ],
          "features": [
            "Driver LED y batería aislados para mayor estabilidad de la luz",
            "Atenuación por pulsos e indicador de carga de batería",
            "Cargador inteligente con circuito de protección",
            "Pequeño y liviano"
          ]
        },
        {
          "id": "ex-iluminacion-iluminacion-de-emergencia-serie-baj52-20",
          "slug": "iluminacion-de-emergencia-serie-baj52-20",
          "name": "Iluminación de emergencia Serie BAJ52-20",
          "image": "/products/catalog/ex-baj52.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Equipo de emergencia con dos cabezales orientables y baterías Ni-MH de carga automática; enciende solo al cortarse la energía.",
          "variants": [
            "Halógena",
            "LED a pedido"
          ],
          "highlights": [
            "Autonomía 90 min",
            "IP65"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIB T4"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2"
            },
            {
              "label": "Lámparas",
              "value": "Halógena 2×10 W (LED 2×1 W a pedido)"
            },
            {
              "label": "Flujo luminoso",
              "value": "2×100 lm halógena · 2×90 lm LED"
            },
            {
              "label": "Autonomía",
              "value": "90 min"
            },
            {
              "label": "Protección",
              "value": "IP65"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre"
            }
          ],
          "features": [
            "Ángulo de iluminación ajustable",
            "Baterías Ni-MH con protección contra sobrecarga y descarga excesiva"
          ]
        },
        {
          "id": "ex-iluminacion-baliza-visual-y-auditiva-serie-bbj81",
          "slug": "baliza-visual-y-auditiva-serie-bbj81",
          "name": "Baliza visual y auditiva Serie BBJ81",
          "image": "/products/catalog/ex-bbj81.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-iluminacion",
          "brand": "Warom",
          "description": "Baliza LED ultrabrillante para señalización de alarmas en áreas clasificadas.",
          "variants": [
            "Rojo",
            "Azul",
            "Amarillo",
            "Verde"
          ],
          "highlights": [
            "LED 5 W",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d ib IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex t IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "ATEX · IECEx · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Potencia",
              "value": "5 W LED"
            },
            {
              "label": "Colores",
              "value": "Rojo, azul, amarillo, verde"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aleación de aluminio sin cobre · vidrio templado"
            }
          ],
          "features": [
            "LED ultrabrillante de bajo consumo y larga vida útil"
          ]
        }
      ]
    },
    {
      "id": "ex-cajas-y-tomacorrientes",
      "slug": "cajas-y-tomacorrientes",
      "name": "Cajas Terminales y Tomacorrientes Ex",
      "categoryId": "areas-clasificadas",
      "description": "Envolventes antideflagrantes Ex d, gabinetes de seguridad aumentada Ex e y tomacorrientes enclavados.",
      "products": [
        {
          "id": "ex-cajas-y-tomacorrientes-cajas-terminales-serie-bxj-iib",
          "slug": "cajas-terminales-serie-bxj-iib",
          "name": "Cajas terminales Serie BXJ-IIB",
          "image": "/products/catalog/ex-bxj2b.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-cajas-y-tomacorrientes",
          "brand": "Warom",
          "description": "Cajas terminales antideflagrantes con tapa abulonada. Tamaño y entradas de cable a medida.",
          "variants": [
            "Tapa abulonada",
            "Aluminio · acero · inox"
          ],
          "highlights": [
            "Hasta 800 V CA",
            "Hasta 400 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIB+H2 T6 o T5 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C o T95 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 800 V CA"
            },
            {
              "label": "Corriente",
              "value": "24 A (2,5 mm²) a 400 A (120 mm²)"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre (opc. acero al carbono o inoxidable), pintura en polvo"
            }
          ],
          "features": [
            "Tamaño y disposición de entradas de cable a pedido"
          ]
        },
        {
          "id": "ex-cajas-y-tomacorrientes-cajas-terminales-serie-bxj-iic",
          "slug": "cajas-terminales-serie-bxj-iic",
          "name": "Cajas terminales Serie BXJ-IIC",
          "image": "/products/catalog/ex-bxj2c.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-cajas-y-tomacorrientes",
          "brand": "Warom",
          "description": "Cajas terminales antideflagrantes con tapa roscada, para gases del grupo IIC.",
          "variants": [
            "Tapa roscada",
            "Aluminio · acero · inox"
          ],
          "highlights": [
            "Hasta 690 V CA",
            "Hasta 250 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db IP65"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 690 V CA"
            },
            {
              "label": "Corriente",
              "value": "24 A (2,5 mm²) a 250 A (95 mm²)"
            },
            {
              "label": "Protección",
              "value": "IP65"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre (opc. acero al carbono o inoxidable), pintura en polvo"
            }
          ],
          "features": [
            "Tamaño y disposición de entradas de cable a pedido"
          ]
        },
        {
          "id": "ex-cajas-y-tomacorrientes-cajas-de-acero-inoxidable-de-seguridad-aumentada",
          "slug": "cajas-de-acero-inoxidable-de-seguridad-aumentada",
          "name": "Cajas de acero inoxidable de seguridad aumentada",
          "image": "/products/catalog/ex-inox.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-cajas-y-tomacorrientes",
          "brand": "Warom",
          "description": "Cajas de conexión y de comando de seguridad aumentada en acero inoxidable, para áreas clasificadas con gases y polvos.",
          "variants": [
            "Ex e",
            "Acero inoxidable"
          ],
          "highlights": [
            "Ex e",
            "Acero inoxidable"
          ]
        },
        {
          "id": "ex-cajas-y-tomacorrientes-tomacorrientes-y-enchufes-serie-bcz85",
          "slug": "tomacorrientes-y-enchufes-serie-bcz85",
          "name": "Tomacorrientes y enchufes Serie BCZ85",
          "image": "/products/catalog/ex-bcz85.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-cajas-y-tomacorrientes",
          "brand": "Warom",
          "description": "Conjunto tomacorriente y enchufe con enclavamiento: el enchufe solo se energiza una vez insertado.",
          "variants": [
            "16 · 32 · 63 · 125 A",
            "3P · 4P · 5P"
          ],
          "highlights": [
            "Hasta 690 V CA",
            "10 a 125 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 690 V CA"
            },
            {
              "label": "Corriente",
              "value": "10, 16, 20, 32, 50, 63, 100 y 125 A"
            },
            {
              "label": "Polos",
              "value": "3P, 4P o 5P"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ],
          "features": [
            "Cuatro tipos de envolvente y cuatro rangos de corriente",
            "Sistema de seguridad con enclavamiento"
          ]
        }
      ]
    },
    {
      "id": "ex-comando-y-motores",
      "slug": "comando-y-motores",
      "name": "Comando, Parada de Emergencia y Motores",
      "categoryId": "areas-clasificadas",
      "description": "Interruptores, botoneras Ex db IIC y arrancadores de motor para zonas con gases y polvos inflamables.",
      "products": [
        {
          "id": "ex-comando-y-motores-cajas-interruptor-serie-bzm",
          "slug": "cajas-interruptor-serie-bzm",
          "name": "Cajas interruptor Serie BZM",
          "image": "/products/catalog/ex-bzm.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-comando-y-motores",
          "brand": "Warom",
          "description": "Interruptor de iluminación antideflagrante para comandar los artefactos dentro del área clasificada.",
          "variants": [
            "Encendido-apagado",
            "Conmutación"
          ],
          "highlights": [
            "Hasta 250 V CA",
            "16 / 25 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 250 V CA"
            },
            {
              "label": "Corriente",
              "value": "16 A, 25 A"
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ]
        },
        {
          "id": "ex-comando-y-motores-botonera-de-parada-de-emergencia-serie-bza85",
          "slug": "botonera-de-parada-de-emergencia-serie-bza85",
          "name": "Botonera de parada de emergencia Serie BZA85",
          "image": "/products/catalog/ex-bza85.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-comando-y-motores",
          "brand": "Warom",
          "description": "Botoneras de parada de emergencia, señalización y medición para áreas clasificadas.",
          "variants": [
            "Pulsador",
            "Indicador",
            "Amperímetro",
            "Voltímetro"
          ],
          "highlights": [
            "500 V CA / 250 V CC",
            "Hasta 10 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIC T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 500 V CA · 250 V CC"
            },
            {
              "label": "Corriente",
              "value": "Máx. 10 A (CA) · 6 A (CC)"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ]
        },
        {
          "id": "ex-comando-y-motores-caja-de-arranque-de-motor-serie-blk",
          "slug": "caja-de-arranque-de-motor-serie-blk",
          "name": "Caja de arranque de motor Serie BLK",
          "image": "/products/catalog/ex-blk.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-comando-y-motores",
          "brand": "Warom",
          "description": "Caja de accionamiento de motor con interruptor automático incorporado; protección diferencial opcional.",
          "variants": [
            "Tapa abulonada (IIB)",
            "Tapa roscada (IIC)",
            "MCB · MCCB"
          ],
          "highlights": [
            "Hasta 690 V CA",
            "Hasta 250 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIB T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 690 V CA 50/60 Hz · 500 V CC"
            },
            {
              "label": "Corriente",
              "value": "Máx. 250 A"
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ],
          "features": [
            "Interruptor automático en miniatura (MCB) o de caja moldeada (MCCB)",
            "Protección contra fugas a tierra opcional",
            "Versiones de tapa abulonada (IIB) y roscada (IIC)"
          ]
        }
      ]
    },
    {
      "id": "ex-instalacion-y-prensacables",
      "slug": "prensacables-y-accesorios",
      "name": "Prensacables y Accesorios de Instalación",
      "categoryId": "areas-clasificadas",
      "description": "Cajas de derivación, selladores cortafuego, prensacables Ex d/e, tapones y puesta a tierra.",
      "products": [
        {
          "id": "ex-instalacion-y-prensacables-cajas-de-derivacion-serie-bhd51",
          "slug": "cajas-de-derivacion-serie-bhd51",
          "name": "Cajas de derivación Serie BHD51",
          "image": "/products/catalog/ex-bhd51.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "Warom",
          "description": "Cajas de derivación para cañería eléctrica en áreas clasificadas.",
          "variants": [
            "Tipos A a F",
            "Aluminio · hierro fundido"
          ],
          "highlights": [
            "Hasta 500 V CA",
            "20 A"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIB T6 Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC T80 °C Db"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Tensión",
              "value": "Máx. 500 V CA"
            },
            {
              "label": "Corriente",
              "value": "20 A"
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre o hierro fundido (tipo F), pintura en polvo"
            }
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-cajas-ovaladas-serie-bhc",
          "slug": "cajas-ovaladas-serie-bhc",
          "name": "Cajas ovaladas Serie BHC",
          "image": "/products/catalog/ex-bhc.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "Warom",
          "description": "Cajas ovaladas Ex e de tapa abulonada, para cableado en cañería de acero.",
          "variants": [
            "Tipos A a H",
            "M20–M63 · ½\"–2\" NPT"
          ],
          "highlights": [
            "IP66",
            "Ex eb IIC"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex eb IIC Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC Db"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Rosca",
              "value": "M20–M63 · NPT ½\"–2\" · G ½\"–2\""
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-tapones-uniones-y-adaptadores-serie-bgj",
          "slug": "tapones-uniones-y-adaptadores-serie-bgj",
          "name": "Tapones, uniones y adaptadores Serie BGJ",
          "image": "/products/catalog/ex-bgj.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "Warom",
          "description": "Tapones, uniones dobles y adaptadores de rosca para áreas clasificadas.",
          "variants": [
            "F/F · M/F · M/M",
            "Latón · inox · acero galv."
          ],
          "highlights": [
            "M20–M115 · ½\"–4\" NPT",
            "IP66"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIC Gb · Ex eb IIC Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC Db"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Rosca",
              "value": "M20–M115 · NPT ½\"–4\" · G ½\"–4\""
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Latón niquelado, acero inoxidable o acero al carbono galvanizado"
            }
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-selladores-serie-bag",
          "slug": "selladores-serie-bag",
          "name": "Selladores Serie BAG",
          "image": "/products/catalog/ex-bag.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "Warom",
          "description": "Selladores para aislar cañerías entre sí o respecto de envolventes antideflagrantes, evitando la propagación de gases y llamas.",
          "variants": [
            "Tipo Z",
            "Tipo H",
            "Tipo P"
          ],
          "highlights": [
            "M20–M63 · ½\"–2\" NPT",
            "IP66"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex db IIC Gb · Ex eb IIC Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Rosca",
              "value": "M20–M63 · NPT ½\"–2\" · G ½\"–2\""
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Material",
              "value": "Aluminio sin cobre, pintura en polvo"
            }
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-prensacables-serie-dqm",
          "slug": "prensacables-serie-dqm",
          "name": "Prensacables Serie DQM",
          "image": "/products/catalog/ex-dqm2.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "Warom",
          "description": "Prensacables Ex d / Ex e para cables con o sin armadura.",
          "variants": [
            "DQM-I plástico",
            "DQM-II latón / inox",
            "Cable armado o sin armar"
          ],
          "highlights": [
            "M20–M115 · ½\"–4\" NPT",
            "IP66 / IP67"
          ],
          "specs": [
            {
              "label": "Protección (gases)",
              "value": "Ex d IIC Gb · Ex e IIC Gb"
            },
            {
              "label": "Protección (polvos)",
              "value": "Ex tb IIIC Db IP66"
            },
            {
              "label": "Certificados",
              "value": "IECEx · ATEX · CU-TR"
            },
            {
              "label": "Zonas",
              "value": "Zonas 1 y 2 · 21 y 22"
            },
            {
              "label": "Rosca",
              "value": "M20–M115 · NPT ½\"–4\" · G ½\"–4\""
            },
            {
              "label": "Protección",
              "value": "IP66 · IP67 opcional"
            },
            {
              "label": "Material",
              "value": "DQM-I: plástico · DQM-II: acero inoxidable o latón niquelado"
            }
          ],
          "features": [
            "Estructura Ex d y Ex e",
            "Sello único"
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-prensacable-5000-6000",
          "slug": "prensacables-serie-5000-6000",
          "name": "Prensacables Industriales Serie 5000 / 6000",
          "image": "/products/extra/prensacable-6000.webp",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "FLUID",
          "description": "Prensacables metálicos para acometida estanca y retención mecánica de cables en áreas clasificadas.",
          "variants": [
            "Serie 5000",
            "Serie 6000"
          ],
          "highlights": [
            "Acometida Ex",
            "Latón / Inox"
          ]
        },
        {
          "id": "ex-instalacion-y-prensacables-tapon-7000-puesta-tierra",
          "slug": "tapones-serie-7000-y-puesta-a-tierra",
          "name": "Tapón Serie 7000 y Terminal de Puesta a Tierra",
          "image": "/products/extra/tapon-7000.webp",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-instalacion-y-prensacables",
          "brand": "FLUID",
          "description": "Tapones de cierre certificados y terminales de puesta a tierra para gabinetes y cajas Ex.",
          "variants": [
            "Tapón Serie 7000",
            "Terminal de puesta a tierra"
          ],
          "highlights": [
            "Cierre certificado",
            "Seguridad Ex"
          ]
        }
      ]
    },
    {
      "id": "ex-deteccion-gases",
      "slug": "deteccion-de-gases",
      "name": "Detectores de Gases",
      "categoryId": "areas-clasificadas",
      "description": "Monitoreo fijo continuo en planta y detectores portátiles multigás para seguridad operativa.",
      "products": [
        {
          "id": "ex-deteccion-gases-detector-fijo-de-gases-serie-ag210",
          "slug": "detector-fijo-de-gases-serie-ag210",
          "name": "Detector fijo de gases serie AG210",
          "image": "/products/catalog/gas-fijo.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-deteccion-gases",
          "brand": "FLUID",
          "description": "Para áreas donde hay que detectar gases combustibles, oxígeno y gases tóxicos. Pantalla LCD con indicadores LED, 3 relés y operación por control remoto.",
          "longDescription": "Serie de detectores fijos AG210, AG211, GTQ-Anr-A y GTQ-Anr-D para las áreas donde hay que detectar gases combustibles, oxígeno y gases tóxicos, con sensor de respuesta rápida y larga vida útil.",
          "variants": [
            "AG210",
            "AG211",
            "GTQ-Anr-A",
            "GTQ-Anr-D"
          ],
          "highlights": [
            "Combustibles · tóxicos · O₂",
            "4–20 mA o RS485"
          ],
          "specs": [
            {
              "label": "Gases combustibles",
              "value": "Combustión catalítica (GTQ-Anr-A / D)"
            },
            {
              "label": "Gases tóxicos y O₂",
              "value": "Electroquímico · infrarrojo · PID (AG210 / AG211)"
            },
            {
              "label": "Tiempo de respuesta",
              "value": "T90 ≤ 30 s (combustibles) · ≤ 60/180 s (tóxicos)"
            },
            {
              "label": "Exactitud",
              "value": "≤ ±5 % FS"
            },
            {
              "label": "Repetibilidad",
              "value": "≤ 2 % FS"
            },
            {
              "label": "Alimentación",
              "value": "18–28 VCC (24 VCC estándar)"
            },
            {
              "label": "Salida",
              "value": "4–20 mA, 3 hilos (AG210, GTQ-Anr-A) · RS485, 4 hilos (AG211, GTQ-Anr-D)"
            },
            {
              "label": "Relés",
              "value": "3 relés pasivos"
            },
            {
              "label": "Indicación",
              "value": "Display LCD · LED de encendido, falla, alarma 1 y alarma 2"
            },
            {
              "label": "Temperatura de trabajo",
              "value": "-40 a 70 °C (GTQ) · -20 a 60 °C (AG)"
            },
            {
              "label": "Cuerpo",
              "value": "Aluminio ADC12 + acero inoxidable 316L · conexión ½\" NPT"
            },
            {
              "label": "Peso y medidas",
              "value": "1,45 kg · 157 × 133 × 79 mm"
            },
            {
              "label": "Protección",
              "value": "IP66 · Ex d IIC T6 Gb · Ex tD A21 IP66 T80 °C"
            },
            {
              "label": "Certificaciones",
              "value": "SIL 2 · ATEX (AG210) · CCCF (GTQ)"
            }
          ],
          "features": [
            "Sensores avanzados de respuesta rápida",
            "Cuerpo de acero inoxidable y aluminio para ambientes agresivos",
            "3 relés incorporados, compatible con baliza sonora y luminosa",
            "Menú y operación por control remoto, sin abrir el equipo"
          ]
        },
        {
          "id": "ex-deteccion-gases-detector-portatil-de-4-gases-agh6200",
          "slug": "detector-portatil-de-4-gases-agh6200",
          "name": "Detector portátil de 4 gases AGH6200",
          "image": "/products/catalog/gas-portatil.jpg",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-deteccion-gases",
          "brand": "FLUID",
          "description": "Detecta en simultáneo combustibles (LEL), O₂, H₂S y CO con alarma sonora, luminosa y por vibración. Compatible con bomba de muestreo para espacios confinados.",
          "longDescription": "Detector portátil 4 en 1 que mide en simultáneo gases combustibles (Ex), O₂, H₂S y CO, con alarma automática sonora, luminosa y por vibración. La versión AGH6200F es para gases combustibles y trabaja de -40 a 70 °C.",
          "variants": [
            "AGH6200 4 gases",
            "AGH6200F combustibles"
          ],
          "highlights": [
            "Ex · O₂ · CO · H₂S",
            "Batería Li 2200 mAh · 18 h"
          ],
          "specs": [
            {
              "label": "Gases",
              "value": "Ex · O₂ · CO · H₂S (AGH6200) · Ex (AGH6200F)"
            },
            {
              "label": "Tiempo de respuesta",
              "value": "T90 ≤ 60 s"
            },
            {
              "label": "Exactitud",
              "value": "≤ ±5 % FS"
            },
            {
              "label": "Muestreo",
              "value": "Difusión · bomba opcional"
            },
            {
              "label": "Batería",
              "value": "Litio recargable 2200 mAh · 18 h con 4 h de carga"
            },
            {
              "label": "Alarmas",
              "value": "Sonora > 90 dB · LED · vibración"
            },
            {
              "label": "Display",
              "value": "LCD · 2 botones"
            },
            {
              "label": "Temperatura de trabajo",
              "value": "-20 a 60 °C (AGH6200F: -40 a 70 °C)"
            },
            {
              "label": "Cuerpo",
              "value": "PC + TPU antiestático"
            },
            {
              "label": "Peso y medidas",
              "value": "0,28 kg · 132 × 63 × 48 mm"
            },
            {
              "label": "Protección",
              "value": "IP66 · Ex ib IIC T4 Gb"
            }
          ],
          "features": [
            "Configuración estándar de 4 gases para la mayoría de las aplicaciones",
            "Carcasa resistente al desgaste, a prueba de polvo y agua",
            "Apto para ingreso a espacios confinados con bomba de muestreo"
          ]
        }
      ]
    },
    {
      "id": "ex-shelters-y-edge",
      "slug": "shelters-y-control-edge",
      "name": "Shelters, Climatización y Control Edge",
      "categoryId": "areas-clasificadas",
      "description": "Salas eléctricas presurizadas, climatización industrial y controladores de borde para zonas remotas.",
      "products": [
        {
          "id": "ex-shelters-y-edge-aire-acondicionado-y-shelters",
          "slug": "aire-acondicionado-y-shelters",
          "name": "Aire Acondicionado Industrial y Shelters",
          "image": "/products/extra/shelters-aa.webp",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-shelters-y-edge",
          "brand": "FLUID",
          "description": "Shelters modulares y equipos de climatización/presurización diseñados para ambientes corrosivos o clasificados.",
          "highlights": [
            "Climatización Ex",
            "Shelters modulares"
          ]
        },
        {
          "id": "ex-shelters-y-edge-dispositivo-edge-opto",
          "slug": "dispositivo-control-edge-opto",
          "name": "Dispositivo de Control Edge OPTO",
          "image": "/products/extra/edge-opto.webp",
          "categoryId": "areas-clasificadas",
          "subcategoryId": "ex-shelters-y-edge",
          "brand": "OPTO 22 · FLUID",
          "description": "Controlador industrial Edge programable para adquisición de datos, telemetría e integración IIoT/SCADA en campo.",
          "highlights": [
            "IIoT / SCADA",
            "Zonas clasificadas"
          ]
        }
      ]
    }
  ]
};
