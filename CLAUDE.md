# CLAUDE.md — Fluid Soluciones Dinámicas

Sitio institucional y catálogo industrial (válvulas, actuadores, cañerías, instrumentación).

> **Desarrollo alternado entre Claude Code y Cursor.** Este archivo es la fuente única de
> convenciones. Si cambia una regla, un comando o la arquitectura, actualizarlo en el mismo
> commit. No duplicar reglas en `.cursor/` ni en `AI_GUIDE.md`: que apunten acá.

## Stack

Astro 7 (salida estática) · TypeScript strict · Tailwind CSS 4 (`@tailwindcss/vite`) ·
Preline · GSAP + Lenis · Deploy en Vercel · Node 22+ · **npm** (no usar pnpm ni yarn).

## Comandos

```bash
npm install
npm run dev           # http://localhost:4321
npm run build         # astro check + astro build + minificado HTML
npm run preview
npm run test:smoke    # requiere build previo (lee dist/)
npm run format:check  # lo exige el CI
npm run format:fix    # correr antes de commitear
```

No hay tests unitarios ni linter. Verificar con `format:check` + `build` + `test:smoke`
(los mismos pasos del CI). `npm ci` falla en Windows si `npm run dev` está abierto.

## Skills

Fuente única en `.agents/skills/` (Cursor la lee), registradas en `skills-lock.json`.
Claude Code usa enlaces en `.claude/skills/`, ignorados por git. Para crearlos o restaurarlos:

```bash
npx skills install -a claude-code -a cursor
```

Agregar o quitar skills solo con el CLI (`npx skills add` / `npx skills remove`).

## Arquitectura

`src/pages/` → `src/views/` → `src/components/`

| Ruta                           | Contenido                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------- |
| `src/pages/`                   | Routing: shells que montan una vista, o redirects EN→ES                       |
| `src/views/`                   | Una vista por página                                                          |
| `src/components/`              | `sections/` (bloques de página) y `ui/` (botones, cards, forms, icons)        |
| `src/layouts/MainLayout.astro` | Head (metadata), navbar y footer                                              |
| `src/copy/es.ts`               | Todos los textos de interfaz                                                  |
| `src/data_files/`              | `constants.ts` (SITE, SEO) y `navigation.ts`                                  |
| `src/assets/`                  | `styles/global.css` (tokens en `@theme`) y scripts de cliente                 |
| `data/`                        | Empresa, partners, contacto y catálogo (`products/*.ts`, tipos en `types.ts`) |
| `lib/`                         | `routes.ts`, `faq-data.ts`, `utils.ts`                                        |
| `public/`                      | Imágenes, fuentes y PDF servidos (`/docs`, `/products`, `/partners`)          |

Alias: `@/` → `src/`, `@data/` → `src/data_files/` (**no** `data/`), `@company/` → `data/`,
`@lib/` → `lib/`, además de `@components`, `@views`, `@utils`, `@images`, `@scripts`, `@styles`.

## Convenciones

- Código e identificadores en inglés; textos visibles y URLs en español.
- Solo locale `es`. No reintroducir i18n EN/FR ni Starlight salvo pedido explícito.
- No hardcodear textos de interfaz: agregar la clave en `src/copy/es.ts` y leerla de
  `Astro.locals.copy`.
- Rutas con `lib/routes.ts` (`routes`, `categoryPath`, `subcategoryPath`, `productPath`)
  y `localePath(locale, …)`. Sin paths escritos a mano.
- Estilos con utilidades Tailwind y tokens `fluid-*`. Un solo tema: no hay modo oscuro ni `dark:`.
- En los textos visibles del catálogo: **categorías** (primer nivel), **familias** (segundo nivel) y
  **modelos** (productos). No llamar "línea" ni "subfamilia" a esos niveles.
- Flechas: en tarjetas, `CardArrow` (`tone="dark"` sobre azul); en botones y controles, los iconos
  `arrowRight` / `arrowLeft`. No usar caracteres `← →` ni dibujar otra flecha.
- CTAs: `PrimaryCTA` / `SecondaryCTA`. Iconos: nombres tipados de `ui/icons/icons.ts`.
- Sin números sueltos: toda cantidad lleva su palabra ("8 modelos"), con singular y plural
  (`productCount`). Única excepción, pedida por el cliente: el contador del carrusel de fotos ("2/8").
- Textos: sin palabras sueltas ni cortes con "…". `text-wrap` ya viene en `global.css` (no repetirlo) y
  `lib/typography.ts` (middleware) une normas, medidas y códigos ("API 609", "GPM-700"). Las tarjetas muestran una
  frase completa de `lib/card-summary.ts`; si no queda bien, escribir `cardText` en el producto.
- Cajas del alto de su contenido (`items-start`): no estirarlas para igualar a la vecina, salvo en las grillas de
  productos.
- Componentes de interfaz: tomar como referencia los de shadcn/ui, llevados a Astro sin React y con los tokens
  `fluid-*` (ej.: `Select.astro` + `@scripts/select`). No usar controles nativos sin estilo, como `<select>`.
- Animación: un solo stack (`siteMotion.ts`, GSAP + Lenis); respetar
  `prefers-reduced-motion`.
- Prettier: comillas simples, punto y coma, 2 espacios, 80 columnas, LF.

## Marca

- Fuente: `data/manual-de-identidad.pdf`; logos originales en `data/brand/` (no publicarlos en
  `public/`). En el sitio, usar siempre `BrandLogo.astro`.
- Portada: página 6 del manual (`FluidHero.astro`), en el slot `hero` de `MainLayout`; con ese slot el
  navbar flota transparente y pasa a panel blanco al bajar. Ocupa siempre el alto de la pantalla.
- Entrada con el logo: `HeroIntro.astro` (slot `intro`), solo en el inicio, unos 3 s y una vez por sesión
  (`sessionStorage['fluid-intro']`); no corre con movimiento reducido.
- Menú de celular y tablet (`Navbar.astro`): Azul Profundo con las ondas del pie en la zona libre; secciones en
  grande, las líneas de productos en un desplegable y, abajo, buscador, Ventas y WhatsApp. Sin íconos ni bajadas.
- Páginas internas: `PageHero.astro` (agua oscura de la página 2), también en el slot `hero`.
- Portadas internas (`PageHero`, `CatalogHeader`, `ProductPanel`): el título arranca siempre en el mismo
  punto con `hero-top`, `hero-title` y `hero-crumbs`. No alinearlo según el contenido.
- Pantallas bajas (notebooks con la escala de Windows al 150 % o más): las portadas se compactan con
  `(width >= 40rem) and (height < 45rem)`. Probar siempre a 1366×650, 1280×595 y 1097×490.
- Fotos del manual: la empresa autorizó usarlas en la web, salvo las de merchandising.
- Fondo general blanco/`fluid-ice`. Marfil (`fluid-ivory`) en piezas chicas y, a lo sumo, una o dos
  secciones; terracota (`fluid-terracotta`) como botón solo en "Ventas" del navbar y, fuera
  de ahí, en detalles chicos (líneas, punto activo, badges con `badge-terracotta`, depósitos del mapa). Botones en píldora: `light` sobre azul, `navy`
  sobre claro.
- Azul Fluido (`fluid-band`) y Celeste (`fluid-cyan`) no van como texto sobre fondo claro.
- Ondas del manual: `BrandPattern.astro` (tonos `azul`, `celeste` y `terracota` sobre marfil), solo en
  zona libre; nunca detrás de textos o botones, y a lo sumo una vez por pantalla.
- Utilidades propias en `global.css`: `section-title`, `full-bleed`, `page-container`, `text-link`, `family-title`,
  `filter-chip`, `bullet`, `section-gap` y `band-gap` (separación vertical entre bloques).
- Línea de tiempo: horizontal (`TimelineSection.astro`), la sección queda fija y el scroll la recorre,
  en escritorio y en celular (se desliza con el dedo solo en pantallas de menos de 600 px de alto). La empresa pidió evitar las verticales altas.
- Clientes: `ClientsWall.astro`; al cambiar la cantidad de logos, revisar que las filas queden completas.
- Categorías sobre azul: `CategoryShowcase.astro`, con la foto sin fondo del campo `cutout`
  (`public/categories/recortes/`).
- Catálogo: `/productos` usa `PageHero`; categorías y familias, `CatalogHeader.astro`; ficha `ProductPanel.astro` (slot `hero`); las tarjetas
  son siempre blancas (`ProductCard.astro`), salvo las del inicio. Los datos en celeste salen de
  `lib/product-facts.ts`: nunca inventarlos.
- Grillas de productos: siempre `catalog-grid` (2 a 6 columnas; variantes `is-compact`, `is-lines`,
  `is-single-row`). `ProductCard` se adapta a su propio ancho con container queries, no a la pantalla.
- Fotos de los encabezados de categoría: `lib/image-fit.ts` las iguala por superficie; no fijar medidas a mano.
- Fotos de producto sin fondo: `data/products/cutouts.ts` + `public/products/recortes/`, solo si el
  recorte queda limpio; las demás van solas en recuadro blanco. Las de `recortes/` se usan directo en `image`.
- Tipografía: Instrument Sans. El manual pide Sets Grotesk L para títulos, pero es comercial:
  falta la licencia web. Está en Adobe Fonts (la empresa necesita su propia suscripción; sumar los
  dominios de Typekit a la CSP) o se compra a Dogray Foundry para alojarla. Al tenerla, cambiar
  `--font-display` en `global.css`.
- Evitar `tabular-nums` salvo en contadores: cambia el dibujo de los números.

## Tareas frecuentes

- **Página:** vista en `src/views/`, shell en `src/pages/`, textos en `es.ts`, ruta en
  `lib/routes.ts`.
- **Producto:** entrada en `data/products/<categoria>.ts`; imagen y PDF en `public/`.
- **Partner:** entrada en `data/partners.ts` + JPG en `public/partners/`.
- **Nav:** `navigation.ts` + `copy.nav.labels` + iconos en `Navbar.astro`.
- Si cambian textos o rutas clave, actualizar las expectativas de `scripts/smoke.mjs`.

## Cuidado

- `DemoForm` no tiene backend: el formulario de contacto **no envía** datos. Pendiente para una
  próxima etapa: falta definir el email de destino definitivo.
- `vercel.json` define una CSP estricta: un script, iframe o dominio externo nuevo
  requiere ajustarla.
- El head se arma en `src/utils/metadata.ts` y `Meta.astro`; la imagen para compartir es
  `src/images/social.jpg` (1200x630).
- Hay 28 PDF en `public/docs/` que ninguna página enlaza: conservarlos hasta que la empresa decida.
- `data/products/<n>-*/` son archivos fuente pesados; el sitio no los sirve.

## Referencias

`README.md` (rutas públicas) · `CONTEXT.md` (glosario del dominio)
