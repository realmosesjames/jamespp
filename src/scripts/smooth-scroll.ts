/**
 * Smooth scrolling with the live site's settings (Lenis, lerp 0.1). Skipped for reduced motion.
 * The instance is shared through this module (scripts that import it get the same one), so the
 * Quick Menu can pause scrolling while it is open.
 */
import Lenis from 'lenis';

let lenis: Lenis | undefined;

export function initSmoothScroll(): void {
  if (lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, anchors: true });
}

/** Pause (`false`) or resume (`true`) smooth scrolling; a no-op when it is off. */
export function setScrollEnabled(enabled: boolean): void {
  if (!lenis) return;
  if (enabled) lenis.start();
  else lenis.stop();
}
