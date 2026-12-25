/** False for visitors who prefer reduced motion and in browsers without IntersectionObserver. */
export function canAnimateOnScroll(): boolean {
  return "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
