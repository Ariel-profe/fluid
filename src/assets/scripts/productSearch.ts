type SearchProduct = {
  id: string;
  name: string;
  description: string;
  brand: string;
  href: string;
  specs: string;
};

type FluidLenis = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: number, options?: { immediate?: boolean }) => void;
};

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanExternalBrand(brand: string): string {
  return brand
    .split('·')
    .map(p => p.trim())
    .filter(p => p && !/^fluid(\s+soluciones)?$/i.test(p))
    .join(' · ');
}

function getLenis(): FluidLenis | null {
  return (
    (window as Window & { __fluidLenis?: FluidLenis | null }).__fluidLenis ??
    null
  );
}

function freezeScroll(run: () => void): void {
  const y = window.scrollY;
  const lenis = getLenis();
  run();
  requestAnimationFrame(() => {
    if (Math.abs(window.scrollY - y) > 0.5) {
      window.scrollTo({
        top: y,
        left: 0,
        behavior: 'instant' as ScrollBehavior,
      });
      lenis?.scrollTo(y, { immediate: true });
    }
  });
}

const words = (value: string): string[] =>
  normalize(value)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/**
 * Cada palabra buscada tiene que ser el comienzo de una palabra del producto
 * ("tri" encuentra "Triple" y "Trunnion" no, ni "industrial"). Primero van los
 * que coinciden por nombre, después por marca o ficha y al final por
 * descripción. Si nada empieza así, se busca el texto en cualquier parte
 * (códigos como "F15" dentro de "RF15").
 */
function rankProducts(
  products: SearchProduct[],
  query: string
): SearchProduct[] {
  const terms = words(query);
  if (!terms.length) return [];

  const startsWords = (text: string) => {
    const list = words(text);
    return terms.every(term => list.some(word => word.startsWith(term)));
  };
  const fields = (product: SearchProduct) => [
    product.name,
    `${product.name} ${product.brand} ${product.specs}`,
    `${product.name} ${product.brand} ${product.specs} ${product.description}`,
  ];

  const ranked = products
    .map(product => ({
      product,
      rank: fields(product).findIndex(startsWords),
    }))
    .filter(entry => entry.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .map(entry => entry.product);
  if (ranked.length) return ranked;

  return products.filter(product => {
    const haystack = normalize(fields(product)[2]!);
    return terms.every(term => haystack.includes(term));
  });
}

export function initProductSearch(
  products: SearchProduct[],
  hint: string,
  empty: string
): void {
  const roots = document.querySelectorAll('[data-product-search]');
  roots.forEach(root => {
    if (!(root instanceof HTMLElement) || root.dataset.searchReady === 'true')
      return;
    root.dataset.searchReady = 'true';
    root.setAttribute('data-lenis-prevent', '');

    const input = root.querySelector('[data-product-search-input]');
    const results = root.querySelector('[data-product-search-results]');
    if (
      !(input instanceof HTMLInputElement) ||
      !(results instanceof HTMLElement)
    ) {
      return;
    }

    results.setAttribute('data-lenis-prevent', '');

    const render = (items: SearchProduct[], query: string) => {
      freezeScroll(() => {
        if (query.trim().length < 2) {
          results.innerHTML = `<p class="px-3 py-2 text-xs font-mono text-fluid-muted">${escapeHtml(hint)}</p>`;
          results.hidden = false;
          results.classList.remove('hidden');
          return;
        }
        if (!items.length) {
          results.innerHTML = `<p class="px-3 py-2 text-xs font-mono text-fluid-muted">${escapeHtml(empty)}</p>`;
          results.hidden = false;
          results.classList.remove('hidden');
          return;
        }
        results.innerHTML = items
          .slice(0, 8)
          .map(item => {
            const extBrand = cleanExternalBrand(item.brand);
            const brandTag = extBrand
              ? `<span class="shrink-0 font-mono text-[0.62rem] font-semibold uppercase tracking-wider text-fluid-accent">${escapeHtml(extBrand)}</span>`
              : '';
            return `
            <a href="${escapeHtml(item.href)}" class="block rounded-lg px-3 py-2 transition-colors duration-150 hover:bg-fluid-ice aria-selected:bg-fluid-ice" role="option">
              <span class="flex items-baseline justify-between gap-2">
                <span class="truncate font-display text-sm font-bold text-fluid-navy">${escapeHtml(item.name)}</span>
                ${brandTag}
              </span>
              <span class="mt-0.5 block line-clamp-1 text-xs text-fluid-muted">${escapeHtml(item.description || 'Especificación técnica disponible')}</span>
            </a>`;
          })
          .join('');
        results.hidden = false;
        results.classList.remove('hidden');
      });
    };

    const search = () => {
      const q = normalize(input.value.trim());
      if (q.length < 2) {
        render([], input.value);
        return;
      }
      render(rankProducts(products, q), input.value);
      // La primera sugerencia queda marcada: es la que abre Enter
      select(0);
    };

    let selected = 0;
    const options = () => [
      ...results.querySelectorAll<HTMLAnchorElement>('[role="option"]'),
    ];
    const select = (next: number) => {
      const list = options();
      if (!list.length) return;
      selected = (next + list.length) % list.length;
      list.forEach((option, index) => {
        option.setAttribute('aria-selected', String(index === selected));
      });
      const option = list[selected]!;
      const { offsetTop, offsetHeight } = option;
      if (offsetTop < results.scrollTop) results.scrollTop = offsetTop;
      else if (
        offsetTop + offsetHeight >
        results.scrollTop + results.clientHeight
      )
        results.scrollTop = offsetTop + offsetHeight - results.clientHeight;
    };

    input.addEventListener('input', search);
    input.addEventListener('focus', () => {
      freezeScroll(() => search());
    });
    input.addEventListener('mousedown', event => {
      if (document.activeElement !== input) {
        event.preventDefault();
        const y = window.scrollY;
        input.focus({ preventScroll: true });
        window.scrollTo({
          top: y,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
        getLenis()?.scrollTo(y, { immediate: true });
      }
    });
    document.addEventListener('click', event => {
      if (!root.contains(event.target as Node)) {
        results.classList.add('hidden');
        results.hidden = true;
      }
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        select(selected + (event.key === 'ArrowDown' ? 1 : -1));
      }
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        if (results.hidden) search();
        options()[selected]?.click();
      }
      if (event.key === 'Escape') {
        results.classList.add('hidden');
        results.hidden = true;
        input.blur();
      }
    });
  });
}
