/** Case-study hero: scaled 1.05 and drifts right with scroll (image edge ≈ −10px → +14px over the first 600px). */
export function initHeroShift(selector = '[data-hero-shift]'): void {
  const frame = document.querySelector<HTMLElement>(selector);
  if (!frame || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ticking = false;
  const update = () => {
    frame.style.setProperty('--shift', `${26 + Math.min(scrollY, 1200) * 0.04}px`);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
