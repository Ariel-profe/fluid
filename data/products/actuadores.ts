// Datos verificados del catálogo de Fluid Soluciones Dinámicas.
import type { Category } from './types';

export const actuadores: Category = {
  "id": "actuadores-y-accesorios",
  "slug": "actuadores-y-accesorios",
  "name": "Actuadores y Accesorios",
  "brands": [
    "Bray",
    "Valvtronic",
    "Greatork"
  ],
  "description": "Actuadores neumáticos de piñón-cremallera y yugo escocés, actuadores eléctricos inteligentes, posicionadores y monitores de estado.",
  "image": "/categories/actuadores.webp",
  "subcategories": [
    {
      "id": "actuadores-neumaticos",
      "slug": "neumaticos",
      "name": "Actuadores Neumáticos",
      "categoryId": "actuadores-y-accesorios",
      "description": "Piñón y cremallera para cuarto de vuelta y yugo escocés modular para alto torque.",
      "products": [
        {
          "id": "actuadores-neumaticos-serie-92-93",
          "slug": "serie-92-93",
          "name": "Actuador Neumático Serie 92 / 93",
          "image": "/products/catalog/act-neumatico.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-neumaticos",
          "brand": "Bray",
          "description": "Piñón y cremallera en aluminio extruido anodizado, totalmente cerrado y autolubricado. Interfaz NAMUR para accesorios.",
          "longDescription": "Actuador de piñón y cremallera totalmente cerrado y autolubricado. Serie 92 doble efecto y Serie 93 simple efecto con retorno por resorte.",
          "variants": [
            "Doble efecto",
            "Simple efecto (resorte)"
          ],
          "highlights": [
            "Hasta 4.986 N·m",
            "2,8–10 bar"
          ],
          "specs": [
            {
              "label": "Torque de salida",
              "value": "Hasta 4.986 N·m"
            },
            {
              "label": "Presión de aire",
              "value": "2,8 a 10 bar (40 a 140 psi)"
            },
            {
              "label": "Medio",
              "value": "Aire seco comprimido o gas inerte"
            },
            {
              "label": "Temperatura",
              "value": "Estándar -20 a 93 °C · Baja -40 a 80 °C · Alta -18 a 149 °C · Extrema hasta 250 °C"
            },
            {
              "label": "Cuerpo",
              "value": "Aluminio extruido anodizado; opción acero inoxidable 316"
            },
            {
              "label": "Montaje",
              "value": "ISO 5211 directo sobre válvulas Bray · interfaz NAMUR para accesorios"
            },
            {
              "label": "Ajuste de carrera",
              "value": "±5° en 0° y 90°"
            },
            {
              "label": "Rotación",
              "value": "90° estándar; 135° y 180° en doble efecto"
            }
          ],
          "features": [
            "Puertos de alimentación integrados, sin tubos externos",
            "Bujes y guías permanentemente lubricados",
            "Revestimiento Seacorr opcional para ambientes agresivos"
          ],
          "docs": [
            {
              "label": "Catálogo neumático Bray",
              "url": "/docs/catalogo-actuadores-y-accesorios-neumaticos.pdf"
            },
            {
              "label": "Especificaciones S92-93 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-actuador-neumatico-bray-s92-93.pdf"
            },
            {
              "label": "Dimensiones de referencia",
              "url": "/docs/dimensiones-de-referencia-actuador-neumatico-bray-s92-93.pdf"
            },
            {
              "label": "Certificaciones",
              "url": "/docs/certificaciones-actuador-neumatico-bray-s92-93.pdf"
            },
            {
              "label": "Manual técnico",
              "url": "/docs/manual-tecnico-actuador-neumatico-bray-s92-93.pdf"
            }
          ]
        },
        {
          "id": "actuadores-neumaticos-serie-98",
          "slug": "serie-98",
          "name": "Actuador Neumático Yugo Escocés Serie 98",
          "image": "/products/extra/serie-98.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-neumaticos",
          "brand": "Bray",
          "description": "Actuador modular de yugo escocés simétrico o inclinado (canted) para válvulas de alto torque.",
          "variants": [
            "Doble efecto",
            "Simple efecto (retorno por resorte)",
            "Yugo simétrico o inclinado"
          ],
          "highlights": [
            "450 a 100.000 N·m",
            "IP66/67M · SIL 3"
          ],
          "specs": [
            {
              "label": "Torque doble efecto",
              "value": "450 a 100.000 N·m (4.000 a 885.000 lb-in)"
            },
            {
              "label": "Torque fin de resorte",
              "value": "65 a 49.720 N·m (575 a 44.000 lb-in)"
            },
            {
              "label": "Presión de operación",
              "value": "2,8 a 10,3 bar (40 a 150 psi)"
            },
            {
              "label": "Temperatura",
              "value": "Estándar -29 a 93 °C · Alta hasta 149 °C · Baja hasta -40 °C"
            },
            {
              "label": "Montaje y accesorios",
              "value": "Base ISO 5211 · Interfaz NAMUR-VDE"
            },
            {
              "label": "Protección y seguridad",
              "value": "IP66 / IP67M (IEC 60529) · ATEX · Apto SIL 3 · PED"
            }
          ],
          "features": [
            "Diseño modular configurable en campo con anillos centradores mecanizados",
            "Cilindro bruñido con cromo duro y recubrimiento epoxi/poliuretano",
            "Módulos de resorte totalmente cerrados y soldados para máxima seguridad",
            "Opciones de accionamiento manual por tornillo, reductor o hidráulico"
          ],
          "docs": [
            {
              "label": "Catálogo Bray Serie 98",
              "url": "/docs/catalogo-actuador-neumatico-bray-s98.pdf"
            },
            {
              "label": "Manual técnico S98",
              "url": "/docs/manual-tecnico-actuador-neumatico-bray-s98.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-operacion-y-mantenimiento-actuador-neumatico-bray-s98.pdf"
            },
            {
              "label": "Manual de seguridad",
              "url": "/docs/manual-de-seguridad-actuador-neumatico-bray-s98.pdf"
            }
          ]
        },
        {
          "id": "actuadores-neumaticos-yoketronic",
          "slug": "yoketronic",
          "name": "Actuador Yugo Escocés Yoketronic",
          "image": "/products/extra/yoketronic.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-neumaticos",
          "brand": "Valvtronic",
          "description": "Actuador neumático de yugo escocés asimétrico para válvulas de cuarto de vuelta en gas y procesos severos.",
          "variants": [
            "Doble efecto",
            "Simple efecto NC / NA"
          ],
          "highlights": [
            "Hasta 30.000 N·m",
            "3,5 a 10 kg/cm²"
          ],
          "specs": [
            {
              "label": "Torque de salida",
              "value": "Hasta 30.000 N·m (cajas 3C, 4C, 5C y 7C)"
            },
            {
              "label": "Presión de suministro",
              "value": "3,5 a 10 kg/cm²"
            },
            {
              "label": "Fluido de potencia",
              "value": "Aire comprimido, nitrógeno o gas natural dulce"
            },
            {
              "label": "Temperatura ambiente",
              "value": "Estándar -30 a 100 °C · Opcional -55 a 150 °C"
            },
            {
              "label": "Montaje",
              "value": "Brida inferior ISO 5211 (F16 a F35) y platina superior NAMUR"
            },
            {
              "label": "Carrera angular",
              "value": "90° ± 5° con topes mecánicos registrables"
            }
          ],
          "features": [
            "Curva parabólica asimétrica que maximiza el torque de arranque (break torque)",
            "Cilindro y eje revestidos en cromo duro de alta resistencia a la corrosión",
            "Compatible con dispositivos de carrera parcial (partial stroke) y shutdown"
          ],
          "docs": [
            {
              "label": "Catálogo Valvtronic Yoketronic",
              "url": "/docs/catalogo-actuador-valvtronic-yoketronic.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "actuadores-electricos",
      "slug": "electricos",
      "name": "Actuadores Eléctricos",
      "categoryId": "actuadores-y-accesorios",
      "description": "Actuadores eléctricos cuarto de vuelta, multivuelta y modulantes con control local y buses de campo.",
      "products": [
        {
          "id": "actuadores-electricos-serie-70",
          "slug": "serie-70",
          "name": "Actuador Eléctrico Serie 70",
          "image": "/products/catalog/act-electrico.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-electricos",
          "brand": "Bray",
          "description": "Diseño tipo caja de conexiones con acceso directo a borneras y levas. Volante de accionamiento manual e indicador de posición visible.",
          "longDescription": "Actuador eléctrico on/off, modulante o en red. Diseñado como una caja de conexiones: acceso directo a borneras y levas sin interferencia de otros componentes.",
          "variants": [
            "On/off",
            "Modulante",
            "Red"
          ],
          "highlights": [
            "34–2.034 N·m",
            "24 V · 120 V · 220 V"
          ],
          "specs": [
            {
              "label": "Torque",
              "value": "34 a 2.034 N·m (300 a 18.000 lb-in)"
            },
            {
              "label": "Tensiones",
              "value": "24 V CA/CC · 120 V CA · 220 V CA, 50/60 Hz"
            },
            {
              "label": "Control on/off",
              "value": "Placa de relé (IRB) o controlador On/Off NXT"
            },
            {
              "label": "Control modulante",
              "value": "Servo NXT, señal 4–20 mA"
            },
            {
              "label": "Comunicación",
              "value": "EtherNet/IP"
            },
            {
              "label": "Protección",
              "value": "NEMA 4 / 4X · IP65 · IP67"
            },
            {
              "label": "Montaje",
              "value": "ISO 5211 y MSS SP-101"
            },
            {
              "label": "Temperatura ambiente",
              "value": "-29 a +65 °C"
            },
            {
              "label": "Switches",
              "value": "2 SPDT estándar, hasta 6 en total; switches de torque opcionales"
            },
            {
              "label": "Certificaciones",
              "value": "UL · CSA · CE"
            }
          ],
          "features": [
            "Volante de accionamiento manual",
            "Indicador de posición amarillo/rojo de alta visibilidad",
            "Topes mecánicos de carrera",
            "Corona y sinfín autobloqueante"
          ],
          "docs": [
            {
              "label": "Catálogo Bray Serie 70",
              "url": "/docs/catalogo-actuador-electrico-bray-s70.pdf"
            },
            {
              "label": "Especificaciones S70 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-actuador-electrico-bray-s70.pdf"
            },
            {
              "label": "Dimensiones de referencia",
              "url": "/docs/dimensiones-de-referencia-actuador-electrico-bray-s70.pdf"
            },
            {
              "label": "Certificaciones S70",
              "url": "/docs/certificaciones-actuador-electrico-bray-s70.pdf"
            },
            {
              "label": "Manual técnico S70",
              "url": "/docs/manual-tecnico-actuador-electrico-bray-s70.pdf"
            }
          ]
        },
        {
          "id": "actuadores-electricos-greatork-ava-avat",
          "slug": "serie-ava-avat",
          "name": "Actuador Eléctrico Inteligente Serie AVA / AVAT",
          "image": "/products/extra/serie-ava-avat.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-electricos",
          "brand": "Greatork",
          "description": "Actuador eléctrico inteligente no intrusivo multivuelta (AVA), cuarto de vuelta (AVAT) y lineal (AVAMD).",
          "variants": [
            "Multivuelta AVA/AVAM",
            "1/4 de vuelta AVAT/AVATM",
            "On/Off o Modulante",
            "Opción Ex d IIB/IIC T4"
          ],
          "highlights": [
            "30 a 3.500 N·m",
            "IP68 · Modbus / Profibus"
          ],
          "specs": [
            {
              "label": "Rango de torque",
              "value": "AVA multivuelta: 30 a 3.500 N·m · AVAT 1/4 vuelta: 100 a 2.000 N·m"
            },
            {
              "label": "Alimentación",
              "value": "380 VCA trifásica o 220 VCA monofásica (50/60 Hz)"
            },
            {
              "label": "Envolvente",
              "value": "Doble sellado estanco IP68 (15 m / 90 h) · Opcional Ex d IIB/IIC T4"
            },
            {
              "label": "Configuración",
              "value": "No intrusiva por infrarrojo (IrDA) y comandos magnéticos Hall"
            },
            {
              "label": "Comunicación",
              "value": "4–20 mA · Modbus RTU · Profibus DP · Foundation Fieldbus"
            },
            {
              "label": "Temperatura ambiente",
              "value": "-30 °C a +70 °C"
            },
            {
              "label": "Brida de montaje",
              "value": "ISO 5210 (F10 a F30) / ISO 5211 (F07 a F14)"
            }
          ],
          "features": [
            "Pantalla LCD de alta definición con diagnóstico de alarmas y torque en tiempo real",
            "Corrección automática de secuencia de fases y protección por pérdida de fase",
            "Encoder absoluto sin desgaste mecánico y batería de respaldo",
            "Volante manual de emergencia con embrague bloqueable"
          ],
          "docs": [
            {
              "label": "Catálogo general Greatork",
              "url": "/docs/catalogo-general-greatork.pdf"
            },
            {
              "label": "Dimensiones de referencia AVA",
              "url": "/docs/dimensiones-de-referencia-actuador-electrico-greatork-ava.pdf"
            },
            {
              "label": "Diagrama de conexionado AVA/AVAT",
              "url": "/docs/diagrama-de-conexionado-actuador-electrico-greatork-ava-avat.pdf"
            }
          ]
        },
        {
          "id": "actuadores-electricos-greatork-avar",
          "slug": "serie-avar",
          "name": "Actuador Eléctrico Cuarto de Vuelta Serie AVAR",
          "image": "/products/extra/serie-avar.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "actuadores-electricos",
          "brand": "Greatork",
          "description": "Actuador eléctrico compacto de cuarto de vuelta con encoder absoluto magnético y display matricial LCD.",
          "variants": [
            "On/Off (AVAR)",
            "Modulante (AVARM)",
            "220 V 1F / 380 V 3F"
          ],
          "highlights": [
            "50 a 500 N·m",
            "ISO 5211 F05/F07/F10"
          ],
          "specs": [
            {
              "label": "Modelos y torque",
              "value": "AVAR5 a AVAR50: 50 a 500 N·m (On/Off) · 30 a 300 N·m (Modulante)"
            },
            {
              "label": "Bridas ISO 5211",
              "value": "F05 / F07 (AVAR200) y F07 / F10 (AVAR500)"
            },
            {
              "label": "Encoder de posición",
              "value": "Magnético absoluto Hall de 12 bits (precisión 0,08° sin batería)"
            },
            {
              "label": "Ajuste local",
              "value": "Botonera frontal no intrusiva + pantalla LCD retroiluminada"
            },
            {
              "label": "Opcionales",
              "value": "Control proporcional 4–20 mA y módulo Fieldbus"
            }
          ],
          "docs": [
            {
              "label": "Dimensiones de referencia AVAR",
              "url": "/docs/dimensiones-de-referencia-actuador-electrico-avar.pdf"
            },
            {
              "label": "Catálogo general Greatork",
              "url": "/docs/catalogo-general-greatork.pdf"
            }
          ]
        }
      ]
    },
    {
      "id": "posicionadores-y-monitores",
      "slug": "posicionadores-y-monitores",
      "name": "Posicionadores, Monitores y Accesorios",
      "categoryId": "actuadores-y-accesorios",
      "description": "Posicionadores inteligentes, cajas de fin de carrera, solenoides NAMUR y filtros reguladores.",
      "products": [
        {
          "id": "posicionadores-y-monitores-serie-6a",
          "slug": "serie-6a",
          "name": "Posicionador Electroneumático Serie 6A",
          "image": "/products/catalog/pos6a.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Posicionador inteligente con puesta en marcha automática y diagnósticos avanzados, para actuadores rotativos y lineales.",
          "longDescription": "Los posicionadores electroneumáticos inteligentes Serie 6A ofrecen control de flujo preciso, comunicación avanzada y diagnósticos mejorados para actuadores lineales y de giro parcial.",
          "variants": [
            "Analógico 4–20 mA",
            "HART",
            "Foundation Fieldbus",
            "Profibus PA"
          ],
          "highlights": [
            "Señal 4–20 mA",
            "SIL 2"
          ],
          "specs": [
            {
              "label": "Señal de control",
              "value": "4–20 mA"
            },
            {
              "label": "Comunicación",
              "value": "Analógico 4–20 mA · HART · Foundation Fieldbus · Profibus PA"
            },
            {
              "label": "Actuadores",
              "value": "Simple y doble efecto · rotativos y lineales"
            },
            {
              "label": "Temperatura de trabajo",
              "value": "-30 °C a +80 °C (opcional desde -40 °C)"
            },
            {
              "label": "Consumo de aire",
              "value": "0,0059 SCFM en estado estacionario"
            },
            {
              "label": "Carcasas",
              "value": "Policarbonato, aluminio o acero inoxidable · antiexplosiva"
            },
            {
              "label": "Certificaciones",
              "value": "SIL 2 · FM · CSA · ATEX · IECEx · CCC · INMETRO"
            },
            {
              "label": "Protección",
              "value": "NEMA 4X / IP66 · intrínsecamente seguro o a prueba de explosión"
            }
          ],
          "features": [
            "Montaje sencillo y puesta en marcha automática",
            "Modos de falla: falla segura, última posición (opcional) y falla abierta (opcional)",
            "Diagnósticos: prueba de carrera parcial, fuga de aire, atascamiento, desgaste de empaquetadura y asiento, contador de carreras",
            "Módulos opcionales: retroalimentación 4–20 mA, alarma, sensores de límite mecánicos o inductivos, sensor sin contacto (NCS), booster Cv 2,0",
            "Montaje remoto del sensor de posición hasta 40 m para alta temperatura o vibración",
            "Apto para control, on/off y cierre de emergencia (ESD/SIS)"
          ],
          "docs": [
            {
              "label": "Especificaciones S6A (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-electroposiconador-bray-s6a.pdf"
            },
            {
              "label": "Guía rápida de operación S6A",
              "url": "/docs/guia-rapida-de-operacion-electroposicionador-bray-s6a.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-operacion-y-mantenimiento-electroposicionador-bray-s6a.pdf"
            }
          ]
        },
        {
          "id": "posicionadores-y-monitores-serie-6p",
          "slug": "serie-6p",
          "name": "Posicionador Neumático Serie 6P",
          "image": "/products/catalog/pos6p.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Posicionador neumático-neumático para válvulas de cuarto de vuelta, con relé piloto de dos etapas, domo indicador y 3 manómetros.",
          "longDescription": "El posicionador Serie 6P ofrece un control preciso para válvulas de cuarto de vuelta (mariposa y esféricas, estándar y segmentadas) y dampers, con respuesta rápida y sensible a una señal neumática de 3–15 psi.",
          "variants": [
            "Doble efecto",
            "Simple efecto (resorte)",
            "Rango partido"
          ],
          "highlights": [
            "Señal 3–15 psi",
            "Alimentación 1,4–7 bar"
          ],
          "specs": [
            {
              "label": "Señal de control",
              "value": "Neumática 3–15 psi"
            },
            {
              "label": "Presión de alimentación",
              "value": "20–100 psig (1,4–7,0 bar)"
            },
            {
              "label": "Fluido de alimentación",
              "value": "Aire limpio y seco"
            },
            {
              "label": "Conexiones",
              "value": "¼\" NPT"
            },
            {
              "label": "Aplicaciones",
              "value": "Doble efecto y simple efecto · acción directa e inversa"
            },
            {
              "label": "Rango de temperatura",
              "value": "-20 °C a 70 °C"
            },
            {
              "label": "Montaje",
              "value": "VDI/VDE 3845 (NAMUR)"
            },
            {
              "label": "Carcasa",
              "value": "Aluminio inyectado anodizado y pintado en polvo"
            },
            {
              "label": "Protección",
              "value": "IP66"
            },
            {
              "label": "Servicio",
              "value": "Continuo"
            }
          ],
          "features": [
            "Relé piloto de dos etapas para respuesta rápida y precisa",
            "Domo indicador de posición de alta visibilidad",
            "3 manómetros: señal, salida 1 y salida 2",
            "Ajuste de cero y span, y capacidad de rango partido",
            "Resistente a la vibración y a ambientes corrosivos",
            "Opcionales: levas especiales, filtro de aire coalescente, finales de carrera y transmisor de posición 4–20 mA"
          ],
          "docs": [
            {
              "label": "Boletín Técnico Serie 6P",
              "url": "/docs/b-1060-el-s6p-2013-11-posicionador.pdf"
            },
            {
              "label": "Especificaciones S6P (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-posicionador-bray-6p.pdf"
            },
            {
              "label": "Manual de operación y mantenimiento",
              "url": "/docs/manual-de-operacion-y-mantenimiento-posicionador-bray-6p.pdf"
            }
          ]
        },
        {
          "id": "posicionadores-y-monitores-serie-5a-5b-5c",
          "slug": "serie-5a-5b-5c",
          "name": "Cajas de Interruptores Serie 5A / 5B / 5C",
          "image": "/products/catalog/caja-limite.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Indicación visual y eléctrica de posición abierta/cerrada sobre cualquier actuador VDI/VDE 3845. Domo de alta visibilidad.",
          "longDescription": "Monitores de estado de válvula (VSM) con indicación visual y eléctrica de posición abierta/cerrada. Se montan sobre cualquier actuador de cuarto de vuelta VDI/VDE 3845 (NAMUR), incluidos los 92/93 y 98 de Bray.",
          "variants": [
            "5A compacta",
            "5B hasta 6 switches",
            "5C antiexplosiva"
          ],
          "highlights": [
            "IP66/67/68",
            "NEMA 4X"
          ],
          "specs": [
            {
              "label": "Modelos",
              "value": "5A compacta y liviana · 5B cuerpo grande, hasta 6 switches y 20 bornes · 5C antiexplosiva"
            },
            {
              "label": "Montaje",
              "value": "NAMUR VDI/VDE 3845, soporte universal 30×80 y 30×130"
            },
            {
              "label": "Carcasa",
              "value": "Aluminio inyectado con doble capa de poliéster, o PBT reforzado con fibra de vidrio"
            },
            {
              "label": "Protección",
              "value": "IP66 / IP67 / IP68 · NEMA 4X"
            },
            {
              "label": "Certificaciones",
              "value": "cULus · UL50E niebla salina · ATEX · IECEx · CE"
            },
            {
              "label": "Switches",
              "value": "Mecánicos, inductivos Pepperl+Fuchs NAMUR y otras opciones"
            },
            {
              "label": "Entradas de cable",
              "value": "Rosca imperial o métrica"
            },
            {
              "label": "Indicador",
              "value": "Domo de alta visibilidad; se invierte girándolo 90° sin abrir la tapa"
            }
          ],
          "features": [
            "Levas estriadas: se ajustan sin herramientas",
            "Doble sello en el eje del indicador",
            "Tornillos de tapa cautivos de acero inoxidable",
            "Borneras inclinadas hacia el instalador",
            "Bulón de puesta a tierra verde"
          ]
        },
        {
          "id": "posicionadores-y-monitores-serie-50",
          "slug": "serie-50",
          "name": "Monitor de Posición Serie 50",
          "image": "/products/extra/serie-50.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Caja indicadora de final de carrera en aluminio inyectado para intemperie o áreas a prueba de explosión.",
          "variants": [
            "NEMA 4 / 4X estanca",
            "NEMA 7 y 9 antiexplosiva",
            "Domo beacon opcional"
          ],
          "highlights": [
            "NAMUR VDI/VDE 3845",
            "NEMA 4X / 7 / 9 · UL/CSA"
          ],
          "specs": [
            {
              "label": "Carcasa",
              "value": "Aluminio inyectado con dos entradas de conduit y tornillos cautivos inox"
            },
            {
              "label": "Protección",
              "value": "Estanca NEMA 4, 4X · Antiexplosiva NEMA 4, 4X, 7 y 9"
            },
            {
              "label": "Ajuste de levas",
              "value": "Directo sobre el eje, regulable a mano o destornillador sin herramientas especiales"
            },
            {
              "label": "Montaje",
              "value": "NAMUR VDI/VDE 3845"
            },
            {
              "label": "Certificaciones",
              "value": "UL, CSA, Bureau Veritas y SIRA (ubicaciones peligrosas)"
            }
          ],
          "docs": [
            {
              "label": "Especificaciones Serie 50 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-indicador-de-final-de-carrera-bray-s50.pdf"
            },
            {
              "label": "Catálogo accesorios neumáticos",
              "url": "/docs/catalogo-actuadores-y-accesorios-neumaticos.pdf"
            }
          ]
        },
        {
          "id": "posicionadores-y-monitores-serie-52",
          "slug": "serie-52",
          "name": "Monitor Inductivo Serie 52 (ProxSensor)",
          "image": "/products/extra/serie-52.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Doble sensor inductivo encapsulado en resina epoxi para indicación compacta y sellada de final de carrera.",
          "variants": [
            "CA / CC",
            "Intrínsecamente seguro",
            "Red BUS"
          ],
          "highlights": [
            "2 sensores inductivos",
            "Encapsulado epoxi · NAMUR"
          ],
          "specs": [
            {
              "label": "Construcción",
              "value": "Polímero rígido totalmente sellado y encapsulado en resina epoxi"
            },
            {
              "label": "Sensores",
              "value": "2 sensores de proximidad integrados con indicadores LED"
            },
            {
              "label": "Resistencia",
              "value": "Inmune a humedad, vibración, golpes y agentes químicos corrosivos"
            },
            {
              "label": "Montaje",
              "value": "Directo sobre actuador según interfaz NAMUR VDI/VDE 3845"
            },
            {
              "label": "Certificaciones",
              "value": "Bureau Veritas y SIRA (Hazardous Locations)"
            }
          ],
          "docs": [
            {
              "label": "Especificaciones Serie 52 (resumen)",
              "url": "/docs/especificaciones-recomendadas-resumen-indicador-de-final-de-carrera-bray-s52.pdf"
            },
            {
              "label": "Instrucciones de operación y mantenimiento",
              "url": "/docs/instrucciones-de-operacion-y-mantenimiento-indicador-de-final-de-carrera-bray-s52.pdf"
            }
          ]
        },
        {
          "id": "posicionadores-y-monitores-solenoides-serie-60-63",
          "slug": "solenoides-serie-60-63",
          "name": "Electroválvulas Solenoides Serie 60 / 63",
          "image": "/products/catalog/solenoide.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Comandan el actuador neumático desde el tablero.",
          "variants": [
            "Simple efecto",
            "Doble efecto"
          ],
          "highlights": [
            "Montaje NAMUR"
          ]
        },
        {
          "id": "posicionadores-y-monitores-filtros-reguladores-serie-55",
          "slug": "filtros-reguladores-serie-55",
          "name": "Filtros Reguladores Serie 55",
          "image": "/products/catalog/filtro-reg.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Recomendados para alimentar los posicionadores 6A y 6P.",
          "variants": [
            "Filtro regulador"
          ]
        },
        {
          "id": "posicionadores-y-monitores-sensores-proximidad-serie-54",
          "slug": "sensores-proximidad-serie-54",
          "name": "Sensores de Proximidad Serie 54",
          "image": "/products/catalog/prox54.jpg",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "posicionadores-y-monitores",
          "brand": "Bray",
          "description": "Indicación de posición sin contacto, sin arco ni chispa.",
          "variants": [
            "Inductivos"
          ]
        }
      ]
    },
    {
      "id": "accionamientos-manuales",
      "slug": "manuales",
      "name": "Accionamientos Manuales",
      "categoryId": "actuadores-y-accesorios",
      "description": "Cajas reductoras a engranajes con volante, operadores desembragables y palancas.",
      "products": [
        {
          "id": "accionamientos-manuales-operadores-manuales-serie-05",
          "slug": "operadores-manuales-serie-05",
          "name": "Reductores a Engranajes Serie 05 y Palancas",
          "image": "/products/extra/accionamientos-manuales.webp",
          "categoryId": "actuadores-y-accesorios",
          "subcategoryId": "accionamientos-manuales",
          "brand": "Bray",
          "description": "Reductor a engranajes con volante, disponible también como operador desembragable sobre actuador neumático.",
          "variants": [
            "Serie 05 reductor a engranajes",
            "Palancas"
          ],
          "docs": [
            {
              "label": "Catálogo accionamientos manuales Bray",
              "url": "/docs/catalogo-accionamientos-manuales-bray.pdf"
            }
          ]
        }
      ]
    }
  ]
};
