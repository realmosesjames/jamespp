/** Videos rendered by Media.astro load when near the viewport and pause when off screen. */
export function initLazyVideo(): void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vio = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        if (!reduce) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    }),
    { rootMargin: '300px 0px' },
  );
  document.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach((v) => vio.observe(v));
}
