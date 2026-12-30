type FluidWindow = Window & {
  __fluidLenis?: { scrollTo(top: number, options?: object): void } | null;
};

/** Comportamiento de `Select.astro`: el foco queda siempre en el botón. */
export function initSelect(
  root: HTMLElement,
  onChange: (value: string) => void
): { set(value: string): void } | null {
  const trigger = root.querySelector<HTMLButtonElement>(
    '[data-select-trigger]'
  );
  const value = root.querySelector<HTMLElement>('[data-select-value]');
  const detail = root.querySelector<HTMLElement>('[data-select-detail]');
  const list = root.querySelector<HTMLElement>('[data-select-list]');
  const options = Array.from(
    root.querySelectorAll<HTMLElement>('[role="option"]')
  );
  if (!trigger || !value || !list || !options.length) return null;

  let active = 0;
  let typed = '';
  let typedTimer: number | undefined;

  const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';
  const selectedIndex = () =>
    Math.max(
      0,
      options.findIndex(o => o.getAttribute('aria-selected') === 'true')
    );
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const highlight = (index: number, scroll = true) => {
    active = Math.min(Math.max(index, 0), options.length - 1);
    options.forEach((o, i) => o.toggleAttribute('data-active', i === active));
    const option = options[active]!;
    trigger.setAttribute('aria-activedescendant', option.id);
    if (!scroll) return;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top - 6;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight + 6;
  };

  /** Si la lista queda cortada abajo, la página sube lo justo para mostrarla. */
  const reveal = () => {
    const bottom = root.getBoundingClientRect().bottom + 8 + list.offsetHeight;
    const hidden = bottom + 16 - window.innerHeight;
    if (hidden <= 0) return;
    const top = window.scrollY + hidden;
    const lenis = (window as FluidWindow).__fluidLenis;
    if (lenis) lenis.scrollTo(top, { duration: 0.35 });
    else window.scrollTo({ top });
  };

  const open = () => {
    trigger.setAttribute('aria-expanded', 'true');
    highlight(selectedIndex());
    reveal();
  };
  const close = () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-activedescendant');
  };

  const mark = (index: number) => {
    options.forEach((o, i) =>
      o.setAttribute('aria-selected', String(i === index))
    );
    value.textContent = options[index]!.dataset.label ?? '';
    if (detail) detail.textContent = options[index]!.dataset.detail ?? '';
  };
  const choose = (index: number) => {
    const changed = index !== selectedIndex();
    mark(index);
    close();
    if (changed) onChange(options[index]!.dataset.value ?? '');
  };

  trigger.addEventListener('click', () => (isOpen() ? close() : open()));
  trigger.addEventListener('blur', close);

  // Sin esto, tocar la lista le saca el foco al botón y la cierra
  list.addEventListener('mousedown', event => event.preventDefault());
  options.forEach((option, index) => {
    option.addEventListener('click', () => choose(index));
    option.addEventListener('pointermove', () => highlight(index, false));
  });
  // Safari no da foco a los botones al tocarlos: el blur no alcanza
  document.addEventListener('pointerdown', event => {
    if (isOpen() && !root.contains(event.target as Node)) close();
  });

  const search = (key: string) => {
    window.clearTimeout(typedTimer);
    typedTimer = window.setTimeout(() => (typed = ''), 600);
    typed += normalize(key);
    const match = options.findIndex(o =>
      normalize(o.dataset.label ?? '').startsWith(typed)
    );
    if (match >= 0) highlight(match);
  };

  trigger.addEventListener('keydown', event => {
    const { key } = event;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (!isOpen()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        open();
      }
      return;
    }

    if (key === 'Tab') return choose(active);
    if (key === 'ArrowDown') highlight(active + 1);
    else if (key === 'ArrowUp') highlight(active - 1);
    else if (key === 'Home') highlight(0);
    else if (key === 'End') highlight(options.length - 1);
    else if (key === 'Enter' || (key === ' ' && !typed)) choose(active);
    else if (key === 'Escape') close();
    else if (key.length === 1) search(key);
    else return;
    event.preventDefault();
  });

  return {
    set(next) {
      const index = options.findIndex(o => o.dataset.value === next);
      if (index >= 0) mark(index);
    },
  };
}
