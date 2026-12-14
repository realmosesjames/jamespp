/**
 * Swaps the tab title while the tab is hidden (replaces Framer's "Meta Tag Changer" component).
 * The hidden title comes from <html data-hidden-title>, so no site data is bundled into client JS.
 */
export function initTabTitle(): void {
  const hidden = document.documentElement.dataset.hiddenTitle;
  if (!hidden) return;
  const original = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? hidden : original;
  });
}
