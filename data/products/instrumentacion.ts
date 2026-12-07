// Datos verificados del catálogo de Fluid Soluciones Dinámicas.
import type { Category } from './types';

export const instrumentacion: Category = {
  "id": "caudal-presion-temperatura",
  "slug": "caudal-presion-temperatura",
  "name": "Caudal, Presión y Temperatura",
  "brands": [
    "Weisz",
    "FLUID"
  ],
  "description": "Caudalímetros, elementos primarios ISO 5167, manómetros, calibradores, termometría y medición continua o puntual de nivel.",
  "image": "/categories/manometro.webp",
  "subcategories": [
    {
      "id": "inst-caudal",
      "slug": "caudal",
      "name": "Caudalímetros y Elementos Primarios",
      "categoryId": "caudal-presion-temperatura",
      "description": "Medidores electromagnéticos, másicos Coriolis, ultrasónicos, vortex y elementos de presión diferencial.",
      "products": [
        {
          "id": "inst-caudal-electromagnetico-qtld-s",
          "slug": "electromagnetico-qtld-s",
          "name": "Electromagnético QTLD/S",
          "image": "/products/catalog/mag.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "description": "Sin partes móviles ni pérdida de carga. Para líquidos conductivos: agua potable, efluentes, agua de mar, soluciones ácidas y alcalinas.",
          "longDescription": "Caudalímetro electromagnético multifunción para líquidos conductivos. Sin partes móviles ni pérdida de carga; mide en ambos sentidos.",
          "variants": [
            "Compacto",
            "Remoto",
            "Bidireccional",
            "Opción BTU con PT1000"
          ],
          "highlights": [
            "DN3–DN3000",
            "±0,5 % (opc. ±0,2 %)"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN3 a DN3000 (⅛\" a 120\")"
            },
            {
              "label": "Precisión",
              "value": "±0,5 % del valor (opcional ±0,2 %) a ≥0,5 m/s"
            },
            {
              "label": "Velocidad",
              "value": "0,1 a 15 m/s"
            },
            {
              "label": "Conductividad",
              "value": "> 5 µS/cm"
            },
            {
              "label": "Versiones",
              "value": "Compacto IP67 · remoto (cable hasta 100 m)"
            },
            {
              "label": "Revestimiento",
              "value": "PTFE · goma dura"
            },
            {
              "label": "Electrodos",
              "value": "316L · Hastelloy B/C · titanio · tántalo · platino-iridio"
            },
            {
              "label": "Alimentación",
              "value": "85–250 VCA · 20–36 VCC"
            },
            {
              "label": "Salidas",
              "value": "4–20 mA · frecuencia · alarmas"
            }
          ],
          "features": [
            "Opción medidor de energía con PT1000",
            "Tarjeta SD y Bluetooth",
            "Alarma de tubo vacío y autodiagnóstico"
          ]
        },
        {
          "id": "inst-caudal-ultrasonico-qt502-fijo-en-panel",
          "slug": "ultrasonico-qt502-fijo-en-panel",
          "name": "Ultrasónico QT502 fijo en panel",
          "image": "/products/catalog/ultrasonico.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "description": "Tiempo de tránsito, montaje en pared. Mide sin cortar la cañería; totalizadores diario, mensual y anual.",
          "longDescription": "Caudalímetro ultrasónico de tiempo de tránsito, montaje en pared, con sensores clamp-on o de inserción. Mide sin cortar la cañería.",
          "variants": [
            "Clamp-on",
            "Inserción"
          ],
          "highlights": [
            "1\"–48\" (25–1200 mm)",
            "±1 % del valor"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "1\" a 48\" (25 a 1200 mm)"
            },
            {
              "label": "Velocidad",
              "value": "±0,01 a ±12 m/s"
            },
            {
              "label": "Precisión",
              "value": "±1 % del valor"
            },
            {
              "label": "Repetibilidad",
              "value": "0,2 %"
            },
            {
              "label": "Fluido",
              "value": "Agua"
            },
            {
              "label": "Salidas",
              "value": "4–20 mA · pulsos 0–10 kHz · RS232/RS485 Modbus"
            },
            {
              "label": "Alimentación",
              "value": "10–36 VCC"
            },
            {
              "label": "Protección",
              "value": "Transmisor IP65 · sensores clamp-on IP68"
            }
          ],
          "features": [
            "Totalizadores diario, mensual y anual",
            "Display LCD 240×128 retroiluminado",
            "HVAC, tratamiento de agua y riego"
          ]
        },
        {
          "id": "inst-caudal-vortex-vfm60-comate",
          "slug": "vortex-vfm60-comate",
          "name": "Vortex VFM60 Comate",
          "image": "/products/catalog/vortex.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "description": "Para líquidos, gases y vapor. Doble sensor anti-vibración; la versión multivariable mide caudal másico, temperatura y presión.",
          "longDescription": "Caudalímetro vortex para líquidos, gases y vapor. Doble sensor antivibración; la versión multivariable mide caudal másico, temperatura y presión.",
          "variants": [
            "Wafer",
            "Bridado",
            "Inserción",
            "Multivariable"
          ],
          "highlights": [
            "DN15–DN300 (inserción hasta DN1000)",
            "4–20 mA HART"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN15 a DN300 · inserción DN300 a 1000"
            },
            {
              "label": "Conexión",
              "value": "Wafer · bridada (ANSI, DIN, JIS) · inserción"
            },
            {
              "label": "Salidas",
              "value": "Pulsos · 4–20 mA HART · Modbus RS485"
            },
            {
              "label": "Presión",
              "value": "1,6 · 2,5 · 4,0 · 6,3 MPa"
            },
            {
              "label": "Velocidad gas",
              "value": "Hasta 60 m/s"
            },
            {
              "label": "Velocidad vapor",
              "value": "Hasta 70 m/s"
            }
          ],
          "features": [
            "Configuración por app Bluetooth",
            "Autodiagnóstico y diagnóstico remoto",
            "Sin partes mecánicas de desgaste"
          ]
        },
        {
          "id": "inst-caudal-electromagnetico-para-pulpas-qtld-j",
          "slug": "electromagnetico-para-pulpas-qtld-j",
          "name": "Electromagnético para pulpas QTLD/J",
          "image": "/products/catalog/mag-slurry.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "description": "Para pulpas y lodos con sólidos en suspensión: cemento, yeso, mineral, carbón, pasta de papel, jugos y jarabes. Excitación de onda cuadrada de alta frecuencia que elimina el ruido de las partículas.",
          "longDescription": "Caudalímetro electromagnético diseñado para pulpas y lodos. El conversor especial elimina la interferencia del ruido generado por las partículas sólidas y la excitación de 25/30 Hz asegura una medición estable en medios viscosos.",
          "variants": [
            "Compacto",
            "Remoto",
            "Antiexplosivo"
          ],
          "highlights": [
            "DN15–DN3000",
            "±0,5 % (opc. ±0,2 %)"
          ],
          "specs": [
            {
              "label": "Diámetros",
              "value": "DN15–DN3000 (½\"–120\")"
            },
            {
              "label": "Exactitud",
              "value": "±0,5 % del valor (velocidad ≥ 0,5 m/s) · opc. ±0,2 %"
            },
            {
              "label": "Velocidad",
              "value": "0,1–15 m/s"
            },
            {
              "label": "Repetibilidad",
              "value": "≤ 0,17 %"
            },
            {
              "label": "Concentración de sólidos",
              "value": "Hasta 55 %"
            },
            {
              "label": "Conductividad mínima",
              "value": "> 5 µS/cm"
            },
            {
              "label": "Electrodos",
              "value": "SS316L · Hastelloy B y C · titanio · tantalio · platino-iridio"
            },
            {
              "label": "Revestimientos",
              "value": "Poliuretano · neopreno · goma dura · PTFE · FEP · PFA · cerámica"
            },
            {
              "label": "Temperatura del fluido",
              "value": "Compacto -20 a 80 °C · remoto -20 a 120 °C"
            },
            {
              "label": "Salidas",
              "value": "4–20 mA · frecuencia 1–5000 Hz · 2 alarmas"
            },
            {
              "label": "Comunicación",
              "value": "RS485 Modbus · opc. HART, GPRS, Profibus"
            },
            {
              "label": "Alimentación",
              "value": "85–250 VCA · 20–36 VCC"
            },
            {
              "label": "Protección",
              "value": "Conversor IP65 (opc. IP67) · sensor IP65 (IP68 remoto)"
            },
            {
              "label": "Conexión",
              "value": "Bridas DIN PN10–PN40 · ANSI 150#–600# · JIS · tri-clamp · rosca · wafer"
            }
          ],
          "features": [
            "Aplicaciones: cemento, lodos, yeso, pulpa de papel, mineral, carbón, jugos y jarabes",
            "Excitación de onda cuadrada (4 tipos) para mayor estabilidad",
            "Totalizadores de caudal directo, inverso y neto",
            "Alarmas de alto/bajo, tubo vacío y autodiagnóstico",
            "Versiones compacta, remota y antiexplosivas"
          ]
        },
        {
          "id": "inst-caudal-caudalimetro-masico-coriolis-serie-cg",
          "slug": "caudalimetro-masico-coriolis-serie-cg",
          "name": "Caudalímetro másico Coriolis serie CG",
          "image": "/products/catalog/coriolis.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "description": "Mide directamente caudal másico, densidad y temperatura. Sin partes móviles y sin tramos rectos aguas arriba ni abajo; apto para fluidos no newtonianos y pulpas.",
          "longDescription": "Medidor de caudal másico por principio de Coriolis: mide directamente la masa del fluido que circula por el tubo, junto con densidad y temperatura. Aplicable a energía, petróleo y gas, química, alimentos y bebidas, celulosa y papel, y refinerías.",
          "variants": [
            "CG-03 a CG-150",
            "CNG para alta presión"
          ],
          "highlights": [
            "DN3–DN150",
            "Hasta 480.000 kg/h"
          ],
          "specs": [
            {
              "label": "Modelos",
              "value": "CG-03, CG-06, CG-15, CNG-15, CNG-20, CG-25, CG-40, CG-50, CG-80, CG-100, CG-150"
            },
            {
              "label": "Diámetros",
              "value": "3 a 150 mm"
            },
            {
              "label": "Caudal máximo",
              "value": "360 kg/h (CG-03) a 480.000 kg/h (CG-150)"
            },
            {
              "label": "Exactitud en líquidos",
              "value": "±0,1 % · ±0,15 % · ±0,2 % · ±0,5 %"
            },
            {
              "label": "Repetibilidad",
              "value": "0,05 % a 0,25 %"
            },
            {
              "label": "Densidad",
              "value": "±0,002 g/cm³"
            },
            {
              "label": "Temperatura",
              "value": "±1 °C · fluido -70 a 160 °C, -200 a 60 °C o -40 a 300 °C según versión"
            },
            {
              "label": "Presión máxima",
              "value": "4 MPa (25 MPa en CG-15 y serie CNG)"
            },
            {
              "label": "Tubo vibrante",
              "value": "Acero inoxidable 316L"
            },
            {
              "label": "Salidas",
              "value": "RS485 · pulsos · 4–20 mA HART"
            },
            {
              "label": "Alimentación",
              "value": "85–265 VCA o 12–24 VCC"
            },
            {
              "label": "Protección",
              "value": "IP65 / IP67 · Ex db IIC T6…T1 Gb"
            },
            {
              "label": "Certificaciones",
              "value": "ATEX · IECEx · SIL · CE"
            }
          ],
          "features": [
            "Alta exactitud, generalmente entre 0,1 % y 0,5 %",
            "Mide fluidos no newtonianos, pulpas y suspensiones",
            "Sin requisitos de tramos rectos aguas arriba ni abajo",
            "Sin partes móviles: bajo mantenimiento",
            "Un mismo sensor sirve para distintos fluidos"
          ]
        },
        {
          "id": "inst-caudal-placas-de-orificio",
          "slug": "placas-de-orificio",
          "name": "Placas de orificio",
          "image": "/products/catalog/placa-orificio.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "Concéntrica",
            "Excéntrica",
            "Borde recto",
            "Cuarto de círculo",
            "Segmental"
          ],
          "highlights": [
            "½\" a 35\"",
            "SS304 / 316 / 316L"
          ]
        },
        {
          "id": "inst-caudal-orificios-de-restriccion",
          "slug": "orificios-de-restriccion",
          "name": "Orificios de restricción",
          "image": "/products/catalog/orif-restriccion.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "Concéntrico",
            "Multiorificio",
            "Multietapa"
          ],
          "highlights": [
            "½\" a 35\""
          ]
        },
        {
          "id": "inst-caudal-tubos-venturi-y-toberas",
          "slug": "tubos-venturi-y-toberas",
          "name": "Tubos Venturi y toberas",
          "image": "/products/catalog/venturi.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "Barra maciza mecanizada",
            "Lámina soldada",
            "Toberas bridadas o soldadas"
          ],
          "highlights": [
            "ISO 5167"
          ]
        },
        {
          "id": "inst-caudal-bridas-portaplacas",
          "slug": "bridas-portaplacas",
          "name": "Bridas portaplacas",
          "image": "/products/catalog/portaplaca.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "RF",
            "RTJ",
            "Anillos con tomas"
          ],
          "highlights": [
            "ASME B16.36",
            "A105 · SS304 · SS316"
          ]
        },
        {
          "id": "inst-caudal-tramos-de-medicion",
          "slug": "tramos-de-medicion",
          "name": "Tramos de medición",
          "image": "/products/catalog/tramo.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "Slip-on",
            "Soldadura a tope",
            "WN",
            "SW"
          ],
          "highlights": [
            "SS304"
          ]
        },
        {
          "id": "inst-caudal-venas-enderezadoras-de-flujo",
          "slug": "venas-enderezadoras-de-flujo",
          "name": "Venas enderezadoras de flujo",
          "image": "/products/catalog/enderezador.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-caudal",
          "brand": "Weisz",
          "variants": [
            "Acondicionadores"
          ],
          "highlights": [
            "A105 · SS304 · SS316"
          ]
        }
      ]
    },
    {
      "id": "inst-presion",
      "slug": "presion",
      "name": "Manómetros y Accesorios de Presión",
      "categoryId": "caudal-presion-temperatura",
      "description": "Manómetros industriales de fabricación nacional, digitales, sellos separadores, manifolds y protección.",
      "products": [
        {
          "id": "inst-presion-manometro-en-acero-inoxidable",
          "slug": "manometro-en-acero-inoxidable",
          "name": "Manómetro en acero inoxidable",
          "image": "/products/catalog/man-inox.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Opcional contacto eléctrico, mecanismo con microswitch o conexión de Monel.",
          "longDescription": "Manómetro industrial Weisz con caja y conexión de acero inoxidable.",
          "variants": [
            "Mod. 4060 / 4100 / 4120 / 4150"
          ],
          "highlights": [
            "Dial 2½\" a 6\"",
            "-1 a 1600 bar"
          ],
          "specs": [
            {
              "label": "Modelos",
              "value": "4060 · 4100 · 4120 · 4150"
            },
            {
              "label": "Dial",
              "value": "2½\" · 4\" · 4½\" · 6\""
            },
            {
              "label": "Rango",
              "value": "-1 a 1600 bar"
            },
            {
              "label": "Exactitud",
              "value": "1,6 % · 1 % · 0,5 % FS"
            },
            {
              "label": "Opcionales",
              "value": "Contacto eléctrico · microswitch · conexión de Monel"
            }
          ],
          "features": [
            "Fabricación nacional"
          ]
        },
        {
          "id": "inst-presion-manometro-fenolico",
          "slug": "manometro-fenolico",
          "name": "Manómetro fenólico",
          "image": "/products/catalog/man-fenolico.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "variants": [
            "Mod. 4120F"
          ],
          "highlights": [
            "Dial 4½\"",
            "-1 a 1600 bar"
          ]
        },
        {
          "id": "inst-presion-manometro-con-sensor-de-diafragma",
          "slug": "manometro-con-sensor-de-diafragma",
          "name": "Manómetro con sensor de diafragma",
          "image": "/products/catalog/man-diafragma.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "variants": [
            "Mod. 4100D / 4150D"
          ],
          "highlights": [
            "Dial 4\" y 6\"",
            "-1 a 25 bar"
          ]
        },
        {
          "id": "inst-presion-manometro-patron",
          "slug": "manometro-patron",
          "name": "Manómetro patrón",
          "image": "/products/catalog/man-patron.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Mecanismo con pivotes sobre rubíes.",
          "variants": [
            "Mod. 4150P"
          ],
          "highlights": [
            "Dial 6\"",
            "0,25 % FS"
          ]
        },
        {
          "id": "inst-presion-manometro-tipo-capsula",
          "slug": "manometro-tipo-capsula",
          "name": "Manómetro tipo cápsula",
          "image": "/products/catalog/man-capsula.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Para bajas presiones.",
          "variants": [
            "Mod. 4100C a 4103C"
          ],
          "highlights": [
            "Dial 4\"",
            "0 a 600 mbar"
          ]
        },
        {
          "id": "inst-presion-manometro-de-presion-diferencial",
          "slug": "manometro-de-presion-diferencial",
          "name": "Manómetro de presión diferencial",
          "image": "/products/catalog/man-diferencial.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Mecanismo de pistón o diafragma; cuerpo de aluminio, inoxidable o bronce.",
          "variants": [
            "200DPG",
            "300DGC",
            "400DGC",
            "600DGC"
          ],
          "highlights": [
            "Dial 2½\" a 6\"",
            "0 a 250 mbar"
          ]
        },
        {
          "id": "inst-presion-sellos-diafragma",
          "slug": "sellos-diafragma",
          "name": "Sellos diafragma",
          "image": "/products/catalog/sello.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Roscados, bridados o clamp. SS304, SS316, Hastelloy C, Monel, tantalio, titanio, PTFE.",
          "variants": [
            "Sanitario",
            "Industrial",
            "Con capilar"
          ],
          "highlights": [
            "100 mbar a 100 bar"
          ]
        },
        {
          "id": "inst-presion-manifolds-y-valvulas-de-bloqueo",
          "slug": "manifolds-y-valvulas-de-bloqueo",
          "name": "Manifolds y válvulas de bloqueo",
          "image": "/products/catalog/manifold.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "variants": [
            "Bloqueo y purga BP070B",
            "Doble bloqueo BP070BBP",
            "Manifold 2, 3 y 5 vías"
          ],
          "highlights": [
            "SS304 / SS316",
            "6000 psi (opc. 10000)"
          ]
        },
        {
          "id": "inst-presion-sifones-y-amortiguadores",
          "slug": "sifones-y-amortiguadores",
          "name": "Sifones y amortiguadores",
          "image": "/products/catalog/sifon.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Protegen el manómetro de temperatura, pulsaciones y sobrepresiones.",
          "variants": [
            "Sifones",
            "Amortiguador de pulsaciones",
            "Torres de enfriamiento",
            "Limitador de presión"
          ],
          "highlights": [
            "Hasta 400 °C (sifón)",
            "½\" NPT"
          ]
        },
        {
          "id": "inst-presion-trampa-de-vapor",
          "slug": "trampa-de-vapor",
          "name": "Trampa de vapor",
          "image": "/products/catalog/trampa.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz",
          "description": "Protege al manómetro en servicio de vapor: el condensado que se acumula evita que el vapor vivo llegue al instrumento.",
          "longDescription": "Accesorio Weisz que protege al manómetro en líneas de vapor: se instala entre la toma de proceso y el instrumento, de modo que el condensado acumulado aísla el elemento sensor de la temperatura del vapor.",
          "variants": [
            "Acero al carbono",
            "Inox AISI 304 / 316"
          ],
          "highlights": [
            "Hasta 210 bar",
            "½\" NPT M"
          ],
          "specs": [
            {
              "label": "Presión de trabajo",
              "value": "210 bar"
            },
            {
              "label": "Conexiones",
              "value": "½\" NPT M · opcional ½\" BSP, ¼\" NPT o BSP M"
            },
            {
              "label": "Temperatura máxima",
              "value": "450 °C en acero al carbono · 550 °C en acero inoxidable"
            },
            {
              "label": "Materiales",
              "value": "Acero al carbono · Inoxidable AISI 304 o 316"
            }
          ]
        },
        {
          "id": "inst-presion-digital-leo-2",
          "slug": "manometro-digital-leo-2",
          "name": "Manómetro Digital LEO 2",
          "image": "/products/extra/manometro-digital-leo2.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz · Keller",
          "description": "Manómetro digital compacto controlado por microprocesador con registro de picos mín./máx. y alta exactitud.",
          "highlights": [
            "Exactitud 0,1 % FS",
            "Display digital"
          ]
        },
        {
          "id": "inst-presion-digital-leo-record",
          "slug": "manometro-digital-leo-record",
          "name": "Manómetro Registrador Digital LEO Record",
          "image": "/products/extra/manometro-digital-leo-record.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-presion",
          "brand": "Weisz · Keller",
          "description": "Manómetro digital autónomo con memoria interna para registro continuo de presión y temperatura.",
          "highlights": [
            "Datalogger integrado",
            "Alta precisión"
          ]
        }
      ]
    },
    {
      "id": "inst-calibracion",
      "slug": "bombas-calibradoras",
      "name": "Bombas Generadoras y Calibradoras",
      "categoryId": "caudal-presion-temperatura",
      "description": "Bombas manuales y comparadores de banco para contraste y calibración de instrumentos de presión.",
      "products": [
        {
          "id": "inst-calibracion-lpp-4000",
          "slug": "bomba-calibradora-lpp-4000",
          "name": "Bomba Generadora de Presión LPP 4000",
          "image": "/products/extra/bomba-lpp-4000.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-calibracion",
          "brand": "Weisz",
          "description": "Bomba portátil para generación y calibración de alta presión en campo y laboratorio.",
          "highlights": [
            "Calibración portátil",
            "Alta presión"
          ]
        },
        {
          "id": "inst-calibracion-lpp-60-t",
          "slug": "bomba-calibradora-lpp-60-t",
          "name": "Bomba Neumática de Calibración LPP 60 T",
          "image": "/products/extra/bomba-lpp-60-t.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-calibracion",
          "brand": "Weisz",
          "description": "Bomba manual neumática para generación de vacío y presión media con ajuste fino.",
          "highlights": [
            "Neumática portátil",
            "Vacío y presión"
          ]
        },
        {
          "id": "inst-calibracion-lsp-1000",
          "slug": "comparador-banco-lsp-1000",
          "name": "Bomba Comparadora de Banco LSP 1000",
          "image": "/products/extra/bomba-lsp-1000.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-calibracion",
          "brand": "Weisz",
          "description": " Prensa comparadora hidráulica de banco con husillo para contraste de manómetros y transmisores.",
          "highlights": [
            "Banco hidráulico",
            "Contraste de patrones"
          ]
        },
        {
          "id": "inst-calibracion-gpm-1000",
          "slug": "bomba-manual-gpm-1000",
          "name": "Bomba Manual Generadora Serie GPM",
          "image": "/products/extra/bomba-gpm-1000.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-calibracion",
          "brand": "Weisz",
          "description": "Familia de bombas manuales generadoras (GPM-30, GPM-60, GPM-700 y GPM-1000) para verificación en planta.",
          "variants": [
            "GPM-30",
            "GPM-60",
            "GPM-700",
            "GPM-1000"
          ],
          "highlights": [
            "Serie GPM",
            "Uso en campo"
          ]
        }
      ]
    },
    {
      "id": "inst-temperatura",
      "slug": "temperatura",
      "name": "Medición de Temperatura",
      "categoryId": "caudal-presion-temperatura",
      "description": "Termómetros bimetálicos, termorresistencias PT100, termocuplas, vainas termopozos y accesorios.",
      "products": [
        {
          "id": "inst-temperatura-termometro-bimetalico",
          "slug": "termometro-bimetalico",
          "name": "Termómetro bimetálico",
          "image": "/products/catalog/bimetalico.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "description": "Opcional conexión posterior, ángulo variable y recalibrador externo.",
          "variants": [
            "Mod. 570 / 800 / 1000 / 1080 / 1580"
          ],
          "highlights": [
            "Dial 2½\" a 5\"",
            "-50 a 600 °C"
          ]
        },
        {
          "id": "inst-temperatura-termorresistencia-rtd",
          "slug": "termorresistencia-rtd",
          "name": "Termorresistencia RTD",
          "image": "/products/catalog/rtd.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "description": "Conexión roscada, bridada o sanitaria. Opcional transmisor en cabezal.",
          "variants": [
            "Mod. TR-004"
          ],
          "highlights": [
            "-200 a 600 °C",
            "4–20 mA + HART"
          ]
        },
        {
          "id": "inst-temperatura-termocuplas",
          "slug": "termocuplas",
          "name": "Termocuplas",
          "image": "/products/catalog/termocupla.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "description": "Compactadas con aislación mineral o metálica; vaina en SS304, SS310, SS316L o Inconel.",
          "variants": [
            "J",
            "K",
            "N",
            "T",
            "E"
          ],
          "highlights": [
            "Opc. transmisor 4–20 mA"
          ]
        },
        {
          "id": "inst-temperatura-termopozos",
          "slug": "termopozos",
          "name": "Termopozos",
          "image": "/products/catalog/termopozo.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "variants": [
            "Sanitario",
            "Roscado macizo",
            "Bridado",
            "Van Stone",
            "Recto / cónico"
          ],
          "highlights": [
            "SS304 / SS316",
            "Monel · Titanio · Hastelloy"
          ]
        },
        {
          "id": "inst-temperatura-cabezales-y-borneras",
          "slug": "cabezales-y-borneras",
          "name": "Cabezales de Conexión y Borneras",
          "image": "/products/extra/cabezales-y-borneras.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "description": "Cabezales industriales de aluminio e inoxidable y bloques cerámicos o transmisores para sensores RTD/TC.",
          "highlights": [
            "Aluminio / Inox",
            "Apto transmisor 4–20 mA"
          ]
        },
        {
          "id": "inst-temperatura-cable-compensado",
          "slug": "cable-compensado",
          "name": "Cable Compensado y de Extensión",
          "image": "/products/extra/cable-compensado.webp",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-temperatura",
          "brand": "Weisz",
          "description": "Cables de extensión y compensación para termocuplas y RTD con vaina PVC, silicona, teflón o malla metálica.",
          "highlights": [
            "RTD y Termocuplas",
            "Aislación industrial"
          ]
        }
      ]
    },
    {
      "id": "inst-nivel",
      "slug": "nivel",
      "name": "Medidores e Interruptores de Nivel",
      "categoryId": "caudal-presion-temperatura",
      "description": "Radares continuos de 80 GHz y onda guiada, horquillas vibrantes y paletas rotativas para líquidos y sólidos.",
      "products": [
        {
          "id": "inst-nivel-horquilla-vibrante-vd-para-liquidos",
          "slug": "horquilla-vibrante-vd-para-liquidos",
          "name": "Horquilla vibrante VD para líquidos",
          "image": "/products/catalog/horquilla.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Alternativa a los flotantes donde hay incrustaciones, turbulencia, flujo o burbujas. Sirve para tanques con agitador y cañerías.",
          "longDescription": "Interruptor de nivel puntual para líquidos. Reemplaza al flotante donde hay incrustaciones, turbulencia, flujo o burbujas.",
          "variants": [
            "VD estándar",
            "VDL varilla extendida"
          ],
          "highlights": [
            "-40 a 250 °C proceso",
            "0,1–6,3 MPa"
          ],
          "specs": [
            {
              "label": "Temperatura de proceso",
              "value": "-40 a 250 °C"
            },
            {
              "label": "Presión de proceso",
              "value": "0,1 a 6,3 MPa"
            },
            {
              "label": "Alimentación",
              "value": "20–35 VCC / 30–250 VCA"
            },
            {
              "label": "Salida",
              "value": "Relé DPDT 250 VCA"
            },
            {
              "label": "Densidad mínima",
              "value": "0,6 g/cm³"
            },
            {
              "label": "Retardo",
              "value": "Ajustable 0–30 s"
            },
            {
              "label": "Temperatura ambiente",
              "value": "-40 a 70 °C"
            },
            {
              "label": "Versiones",
              "value": "VD estándar · VDL varilla extendida"
            }
          ],
          "features": [
            "Alarma de alto o bajo nivel seleccionable",
            "Sin ajustes de calibración"
          ]
        },
        {
          "id": "inst-nivel-horquilla-compacta-vstj",
          "slug": "horquilla-compacta-vstj",
          "name": "Horquilla compacta VSTJ",
          "image": "/products/catalog/horquilla-mini.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Versión mini con conector M12 para montajes en espacios reducidos.",
          "variants": [
            "VSTJ-40",
            "VSTJ-100"
          ],
          "highlights": [
            "-40 a 150 °C",
            "Hasta 6,3 MPa (VSTJ-40)"
          ]
        },
        {
          "id": "inst-nivel-barra-vibrante-vp-para-solidos",
          "slug": "barra-vibrante-vp-para-solidos",
          "name": "Barra vibrante VP para sólidos",
          "image": "/products/catalog/varilla.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Para silos de cemento, cenizas, granos y polvos.",
          "variants": [
            "VPS",
            "VPS-T alta temperatura",
            "VPS-L"
          ],
          "highlights": [
            "IP65",
            "Sonda SUS 304"
          ]
        },
        {
          "id": "inst-nivel-paleta-rotativa-vrs",
          "slug": "paleta-rotativa-vrs",
          "name": "Paleta rotativa VRS",
          "image": "/products/catalog/paleta.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Detecta sólidos sueltos en silos, tolvas y tanques: la paleta se frena al tocar el material y da la señal. Evita rebalses y vaciados.",
          "longDescription": "Interruptor de nivel para sólidos a granel. La paleta gira con un micromotor y se frena al tocar el material, dando la señal.",
          "variants": [
            "Estándar",
            "Alta temperatura",
            "Varilla de protección"
          ],
          "highlights": [
            "IP65",
            "3 W"
          ],
          "specs": [
            {
              "label": "Aplicación",
              "value": "Silos, tolvas y tanques de plásticos, alimentos, química y minería"
            },
            {
              "label": "Protección",
              "value": "IP65"
            },
            {
              "label": "Consumo",
              "value": "3 W"
            },
            {
              "label": "Temperatura",
              "value": "Estándar · alta hasta 200 °C · ultra alta hasta 800 °C"
            },
            {
              "label": "Conexión",
              "value": "Rosca BSPT / NPT o brida"
            },
            {
              "label": "Opciones",
              "value": "Varilla de protección · paletas para baja densidad"
            }
          ],
          "features": [
            "Embrague elástico que protege el motor",
            "Sello mecánico contra polvo",
            "Sensibilidad ajustable por densidad"
          ]
        },
        {
          "id": "inst-nivel-radar-80-ghz-cpr6400-cpr6900",
          "slug": "radar-80-ghz-cpr6400-cpr6900",
          "name": "Radar 80 GHz CPR6400 / CPR6900",
          "image": "/products/catalog/radar80.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Medición continua sin contacto por onda FMCW de 76–81 GHz. Haz de 3° que evita agitadores, serpentines y escaleras dentro del tanque; configuración por Bluetooth desde el celular.",
          "longDescription": "Medidores de nivel por radar de 80 GHz con tecnología FMCW (onda continua modulada en frecuencia). Serie CPR6400 para líquidos y CPR6900 para sólidos.",
          "variants": [
            "CPR6400 líquidos",
            "CPR6900 sólidos",
            "Antena de varilla, bocina, sellada o sanitaria"
          ],
          "highlights": [
            "Hasta 120 m",
            "±2 mm"
          ],
          "specs": [
            {
              "label": "Frecuencia",
              "value": "76–81 GHz"
            },
            {
              "label": "Rango máximo",
              "value": "120 m"
            },
            {
              "label": "Exactitud",
              "value": "±2 mm"
            },
            {
              "label": "Resolución",
              "value": "1 mm"
            },
            {
              "label": "Ángulo de haz",
              "value": "3° (G3\" / DN80) · 7° (G1½\" / DN50)"
            },
            {
              "label": "Antenas",
              "value": "Varilla PP/PTFE · integrada · bocina plástica · sellada al proceso · sanitaria clamp · junta universal (sólidos)"
            },
            {
              "label": "Temperatura de proceso",
              "value": "-40 a 200 °C (bocina plástica hasta 130 °C)"
            },
            {
              "label": "Presión de proceso",
              "value": "-1 a 3 bar hasta -1 a 25 bar según antena"
            },
            {
              "label": "Tiempo de respuesta",
              "value": "< 2 s"
            },
            {
              "label": "Salida",
              "value": "4–20 mA · HART · RS485"
            },
            {
              "label": "Configuración",
              "value": "Display LCD · display remoto en tanque · celular por Bluetooth · software"
            },
            {
              "label": "Conexión eléctrica",
              "value": "M20×1,5 · ½\" NPT"
            },
            {
              "label": "Protección",
              "value": "IP67 · Ex ia IIC T6 Ga · Ex d ia IIC T6 Gb"
            }
          ],
          "features": [
            "Haz muy enfocado que evita agitadores, serpentines y escaleras",
            "Apto para cañerías tranquilizadoras largas y montaje tras visor de vidrio",
            "Versión sanitaria para alimentos y farmacia",
            "Procesamiento de múltiples ecos",
            "Opción con salida de contacto"
          ]
        },
        {
          "id": "inst-nivel-radar-de-onda-guiada-cgr8x00",
          "slug": "radar-de-onda-guiada-cgr8x00",
          "name": "Radar de onda guiada CGR8X00",
          "image": "/products/catalog/gwr.jpg",
          "categoryId": "caudal-presion-temperatura",
          "subcategoryId": "inst-nivel",
          "brand": "FLUID",
          "description": "Medición continua por pulsos de 1 GHz guiados por varilla, cable o sonda coaxial. No le afectan vapor, polvo, espuma ni cambios de densidad o constante dieléctrica; mide también interfase.",
          "longDescription": "Medidores de nivel por radar de onda guiada (TDR): un pulso de 1 GHz viaja por la varilla o el cable y se refleja en la superficie del producto. No le afectan presión, vacío, temperatura, gases inertes, vapor ni polvo.",
          "variants": [
            "CGR8100 líquidos",
            "CGR8200 sólidos",
            "CGR8300 corrosivos",
            "CGR8600 alta T y P"
          ],
          "highlights": [
            "Hasta 6 m (estándar)",
            "±2 mm"
          ],
          "specs": [
            {
              "label": "Modelos",
              "value": "CGR8100 líquidos · CGR8200 sólidos · CGR8300 corrosivos · CGR8600 alta temperatura y presión"
            },
            {
              "label": "Rango de medición",
              "value": "6 m (estándar)"
            },
            {
              "label": "Sondas",
              "value": "Cable con contrapeso · varilla · coaxial"
            },
            {
              "label": "Materiales",
              "value": "316L · PTFE · PEEK · PFA/FEP · cerámica de grafito"
            },
            {
              "label": "Temperatura de proceso",
              "value": "-40 a 150 °C (Viton) · -20 a 200 °C (Kalrez) · hasta 450 °C (CGR8600)"
            },
            {
              "label": "Presión de proceso",
              "value": "-1 a 40 bar (CGR8100) · hasta 400 bar (CGR8600)"
            },
            {
              "label": "Exactitud",
              "value": "±2 mm"
            },
            {
              "label": "Resolución",
              "value": "1 mm"
            },
            {
              "label": "Tiempo de respuesta",
              "value": "< 2 s"
            },
            {
              "label": "Salida",
              "value": "4–20 mA · HART · RS485 Modbus"
            },
            {
              "label": "Conexión al proceso",
              "value": "Rosca o brida"
            },
            {
              "label": "Protección",
              "value": "IP67 · Ex ia IIC T6 Ga · Ex db ia IIC T6/T2 Gb"
            }
          ],
          "features": [
            "No requiere calibración con tanque vacío o lleno",
            "Mide interfase y productos de baja constante dieléctrica",
            "Sin partes móviles, a diferencia de flotantes y magnetostrictivos",
            "Display desmontable para montar al costado del tanque hasta 25 m",
            "Configuración por HART, Bluetooth o software"
          ]
        }
      ]
    }
  ]
};
