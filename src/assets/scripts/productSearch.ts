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
            <a href="${escapeHtml(item.href)}" class="block rounded-lg px-3 py-2 transition-colors duration-150 hover:bg-fluid-ice" role="option">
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
      const matches = products.filter(product => {
        const haystack = normalize(
          [
            product.name,
            product.description,
            product.brand,
            product.specs,
          ].join(' ')
        );
        return haystack.includes(q);
      });
      render(matches, input.value);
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
      if (event.key === 'Escape') {
        results.classList.add('hidden');
        results.hidden = true;
        input.blur();
      }
    });
  });
}
