import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));

const ROUTES = [
  '/',
  '/productos/',
  '/productos/valvulas/',
  '/productos/actuadores-y-accesorios/',
  '/productos/canos-bridas-y-accesorios/',
  '/productos/caudal-presion-temperatura/',
  '/productos/areas-clasificadas/',
  '/productos/valvulas/mariposa/',
  '/productos/valvulas/mariposa/triple-excentricidad/',
  '/productos/actuadores-y-accesorios/neumaticos/serie-98/',
  '/productos/areas-clasificadas/iluminacion/artefacto-led-serie-bay51-q/',
  '/servicios/',
  '/clientes/',
  '/nosotros/',
  '/contacto/',
  '/404',
];

const EXPECTATIONS = {
  '/': [
    '<html lang="es"',
    'Somos tu socio estratégico',
    'Por qué elegir FLUID',
    '/brand/hero-agua.avif',
  ],
  '/productos/': ['Catálogo industrial', 'Categorías del catálogo'],
  '/productos/valvulas/': ['Válvulas Industriales', 'data-category-hub'],
  '/productos/valvulas/mariposa/': [
    'Mariposa',
    'modelos disponibles',
    'Otras familias de',
  ],
  '/productos/actuadores-y-accesorios/': [
    'Actuadores y Accesorios',
    'Serie 98',
  ],
  '/productos/canos-bridas-y-accesorios/': [
    'Caños, Bridas y Accesorios',
    'Slip-On',
  ],
  '/productos/caudal-presion-temperatura/': [
    'Caudal, Presión y Temperatura',
    'Coriolis',
  ],
  '/productos/areas-clasificadas/': ['Áreas Clasificadas', 'Warom'],
  '/servicios/': ['Cómo te ayudamos', 'Cómo trabajamos'],
  '/contacto/': [
    'data-demo-form',
    'data-demo-status',
    'Qué conviene mandarnos',
  ],
  '/clientes/': ['Clientes y socios', 'Marcas con las que trabajamos'],
  '/nosotros/': ['Evolución y crecimiento', 'Organigrama operativo'],
  '/404': ['Página no encontrada', 'Explorar catálogo'],
};

const FORBIDDEN = [
  'text-blue-500',
  'dark:bg-zinc-900',
  'Ficha técnica a cargar',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function resolvePath(urlPath) {
  let pathname = decodeURIComponent(urlPath.split('?')[0]);
  if (pathname.includes('\0') || /(?:^|[/\\])\.\.(?:[/\\]|$)/.test(pathname)) {
    throw Object.assign(new Error('Invalid path'), { code: 'EINVAL' });
  }
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!extname(pathname)) pathname += '/index.html';
  if (pathname === '/404/index.html') pathname = '/404.html';

  const filePath = resolve(DIST, pathname.replace(/^[/\\]+/, ''));
  const rel = relative(DIST, filePath);
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw Object.assign(new Error('Path escapes dist'), { code: 'EACCES' });
  }
  return filePath;
}

async function run() {
  const server = createServer(async (req, res) => {
    try {
      const filePath = resolvePath(req.url || '/');
      const data = await readFile(filePath);
      const type = MIME[extname(filePath)] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type });
      res.end(data);
    } catch {
      try {
        const data = await readFile(resolve(DIST, '404.html'));
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    }
  });

  await new Promise((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolveListen);
  });

  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  let failed = false;
  try {
    for (const route of ROUTES) {
      const res = await fetch(`${base}${route}`);
      const ok = route === '/404' ? res.status === 404 || res.ok : res.ok;
      if (!ok) {
        console.error(`FAIL ${route} → ${res.status}`);
        failed = true;
        continue;
      }
      const html = await res.text();
      const missing = (EXPECTATIONS[route] ?? []).filter(
        needle => !html.includes(needle)
      );
      const banned = FORBIDDEN.filter(needle => html.includes(needle));
      if (missing.length || banned.length) {
        console.error(
          `FAIL ${route} → missing [${missing.join(', ')}] banned [${banned.join(', ')}]`
        );
        failed = true;
      } else {
        console.log(`OK   ${route} → ${res.status}`);
      }
    }
  } finally {
    server.close();
  }

  if (failed) process.exit(1);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
