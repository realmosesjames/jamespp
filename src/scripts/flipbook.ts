/** Home hero flip-book: hard cuts every ~500 ms through the portraits. Skipped for reduced motion. */
export function initFlipbook(selector = '[data-flipbook]', interval = 500): void {
  const book = document.querySelector<HTMLElement>(selector);
  if (!book || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const frames = [...book.querySelectorAll('img')];
  if (frames.length < 2) return;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    frames[i].classList.remove('on');
    i = (i + 1) % frames.length;
    frames[i].classList.add('on');
  }, interval);
}
