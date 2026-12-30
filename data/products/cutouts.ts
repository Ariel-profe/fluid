/**
 * Fotos sin fondo para el panel azul de la ficha, por ruta de la imagen original.
 * Solo las que se recortan limpias; el resto se muestra en un recuadro blanco.
 */
const productCutouts: Record<string, string> = {
  '/products/valvulas/mariposa/serie-30-31.jpg':
    '/products/recortes/serie-30-31.webp',
  '/products/valvulas/mariposa/serie-32-33-35-36.jpg':
    '/products/recortes/serie-32-33-35-36.webp',
  '/products/valvulas/mariposa/triple-excentricidad.jpg':
    '/products/recortes/triple-excentricidad.webp',
  '/products/valvulas/esfericas/trunnion.jpg':
    '/products/recortes/trunnion.webp',
  '/products/catalog/cuchilla-943.jpg': '/products/recortes/cuchilla-943.webp',
  '/products/valvulas/retencion/doble-clapeta-agua-y-saneamiento.jpg':
    '/products/recortes/doble-clapeta-agua-y-saneamiento.webp',
  '/products/valvulas/esclusas/esclusa-bridada.jpg':
    '/products/recortes/esclusa-bridada.webp',
  '/products/extra/yoketronic.webp': '/products/recortes/yoketronic.webp',
  '/products/extra/serie-ava-avat.webp':
    '/products/recortes/serie-ava-avat.webp',
  '/products/catalog/caja-limite.jpg': '/products/recortes/caja-limite.webp',
  '/products/extra/cano-estructural.webp':
    '/products/recortes/cano-estructural.webp',
  '/products/catalog/vortex.jpg': '/products/recortes/vortex.webp',
  '/products/catalog/man-patron.jpg': '/products/recortes/man-patron.webp',
  '/products/extra/bomba-lsp-1000.webp':
    '/products/recortes/bomba-lsp-1000.webp',
  '/products/catalog/bimetalico.jpg': '/products/recortes/bimetalico.webp',
  '/products/catalog/ex-bay51.jpg': '/products/recortes/ex-bay51.webp',
  '/products/catalog/ex-hrnt95.jpg': '/products/recortes/ex-hrnt95.webp',
  '/products/catalog/ex-bdd95.jpg': '/products/recortes/ex-bdd95.webp',
  '/products/catalog/ex-bdd81.jpg': '/products/recortes/ex-bdd81.webp',
  '/products/catalog/ex-hrd305.jpg': '/products/recortes/ex-hrd305.webp',
  '/products/catalog/ex-baj52.jpg': '/products/recortes/ex-baj52.webp',
  '/products/catalog/ex-bbj81.jpg': '/products/recortes/ex-bbj81.webp',
  '/products/catalog/ex-bxj2b.jpg': '/products/recortes/ex-bxj2b.webp',
  '/products/catalog/ex-bxj2c.jpg': '/products/recortes/ex-bxj2c.webp',
  '/products/catalog/ex-bcz85.jpg': '/products/recortes/ex-bcz85.webp',
  '/products/catalog/ex-bza85.jpg': '/products/recortes/ex-bza85.webp',
  '/products/catalog/ex-blk.jpg': '/products/recortes/ex-blk.webp',
  '/products/catalog/ex-bhd51.jpg': '/products/recortes/ex-bhd51.webp',
  '/products/catalog/ex-bhc.jpg': '/products/recortes/ex-bhc.webp',
  '/products/catalog/ex-bgj.jpg': '/products/recortes/ex-bgj.webp',
  '/products/catalog/ex-bag.jpg': '/products/recortes/ex-bag.webp',
  '/products/catalog/gas-fijo.jpg': '/products/recortes/gas-fijo.webp',
  '/products/extra/edge-opto.webp': '/products/recortes/edge-opto.webp',
};

/** Foto sin fondo de un producto, si la hay. Las de `recortes/` ya vienen así. */
export const getCutout = (image: string): string | undefined =>
  image.startsWith('/products/recortes/') ? image : productCutouts[image];
