// Scroll animations. Markup opts in with:
//   data-reveal[="left|right"]  slides in once when it enters the screen
//   data-words                  words light up one by one as it moves up the screen
//   data-progress               gets --p from 0 (entering at the bottom) to 1 (reaching the upper part of the screen)

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('in');
        reveal.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

  const lines = [...document.querySelectorAll<HTMLElement>('[data-words]')].map((el) => {
    const words = el.textContent!.trim().split(/\s+/).map((word) => {
      const span = document.createElement('span');
      span.textContent = word;
      return span;
    });
    el.replaceChildren(...words.flatMap((span) => [span, ' ']));
    return { el, words };
  });
  const tracked = [...document.querySelectorAll<HTMLElement>('[data-progress]')];

  // 0 when the element's top is at `from` of the screen height, 1 when its bottom is at `to`.
  const progress = (el: HTMLElement, from: number, to: number) => {
    // Things near the bottom of the page may never reach `to`, so finish them when scrolling runs out.
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return 1;
    const { top, height } = el.getBoundingClientRect();
    const start = innerHeight * from;
    return Math.min(1, Math.max(0, (start - top) / (start - innerHeight * to + height)));
  };

  let queued = false;
  const update = () => {
    queued = false;
    for (const { el, words } of lines) {
      const lit = progress(el, 0.95, 0.75) * words.length;
      words.forEach((span, i) => (span.style.opacity = String(Math.min(1, Math.max(0.2, lit - i)))));
    }
    for (const el of tracked) el.style.setProperty('--p', progress(el, 0.9, 0.7).toFixed(3));
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
