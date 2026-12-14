/**
 * Responsive breakpoints (Framer's defaults, confirmed from the original site's @media rules).
 * CSS writes them literally because custom properties can't be used in @media; see tokens.css.
 */
export const breakpoints = {
  /** Desktop layout from this width up. The reference frame is 1440px wide. */
  desktop: 1200,
  /** Tablet: 810–1199px. */
  tablet: 810,
} as const;

/** Media queries matching the CSS, for scripts (e.g. `matchMedia(media.mobile)`). */
export const media = {
  tablet: '(max-width: 1199.98px)',
  mobile: '(max-width: 809.98px)',
} as const;
