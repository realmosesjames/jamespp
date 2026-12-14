/**
 * Motion presets (MIGRATION.md §8): [data-appear] animates in on load, [data-reveal] when scrolled into
 * view. CSS in global.css does the animating; this only adds .is-in. Also toggles body.scrolled, which
 * fades the "(Scroll for more)" hint.
 */
export function initMotion(): void {
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  requestAnimationFrame(() =>
    document.querySelectorAll('[data-appear]').forEach((el) => el.classList.add('is-in')),
  );
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
