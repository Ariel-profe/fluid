export function initImageCarousel(root: HTMLElement): void {
  if (root.dataset.carouselReady === 'true') return;
  root.dataset.carouselReady = 'true';

  const slides = Array.from(
    root.querySelectorAll<HTMLElement>('[data-carousel-slide]')
  );
  const caption = root.querySelector<HTMLElement>('[data-carousel-caption]');
  const counter = root.querySelector<HTMLElement>('[data-carousel-counter]');
  const captionSources = Array.from(
    root.querySelectorAll<HTMLElement>('[data-carousel-caption-source]')
  );
  const dots = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]')
  );
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!slides.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intervalMs = Number(root.dataset.interval || 4800);
  const totalFormatted = String(slides.length).padStart(2, '0');
  let index = 0;
  let timer: number | undefined;

  const startZoom = (slide: HTMLElement) => {
    const img = slide.querySelector<HTMLElement>('[data-carousel-image]');
    if (!img || reduced) return;
    img.style.transition = 'none';
    img.style.transform = 'scale(1)';
    void img.offsetWidth;
    img.style.transition = 'transform 6.5s cubic-bezier(0.16, 1, 0.3, 1)';
    img.style.transform = 'scale(1.04)';
  };

  const resetZoom = (slide: HTMLElement) => {
    const img = slide.querySelector<HTMLElement>('[data-carousel-image]');
    if (!img) return;
    img.style.transition = 'none';
    img.style.transform = 'scale(1)';
  };

  const show = (nextIndex: number) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('opacity-100', active);
      slide.classList.toggle('opacity-0', !active);
      slide.classList.toggle('pointer-events-none', !active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) startZoom(slide);
      else resetZoom(slide);
    });

    const source = captionSources[index];
    if (caption && source) {
      caption.textContent = source.textContent?.trim() || '';
    }
    if (counter) {
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${totalFormatted}`;
    }

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.className = active
        ? 'h-2 w-2 rounded-full transition-[background-color,transform] duration-150 scale-110 bg-fluid-accent dark:bg-fluid-cyan-soft'
        : 'h-2 w-2 rounded-full transition-[background-color,transform] duration-150 bg-fluid-line hover:bg-fluid-accent/50 dark:bg-fluid-border-dark dark:hover:bg-fluid-cyan/60';
    });
  };

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = undefined;
  };

  const start = () => {
    if (reduced) return;
    stop();
    timer = window.setInterval(() => show(index + 1), intervalMs);
  };

  prev?.addEventListener('click', () => {
    show(index - 1);
    start();
  });
  next?.addEventListener('click', () => {
    show(index + 1);
    start();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      show(Number(dot.dataset.index || 0));
      start();
    });
  });

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  show(0);
  start();
}
