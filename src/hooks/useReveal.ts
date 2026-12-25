import { useEffect, type RefObject } from "react";
import { canAnimateOnScroll } from "./motion";

const REVEAL =
  "section > h2, .card, .stat, .timeline > li, .items > li, details.diagram, .repos, .resume .job, .form, .era";

/** Fades content in on scroll. Only elements starting below the fold are touched, so first
    paint is never hidden. Classes are set on the DOM directly: the matched elements must
    keep a constant className, or React would drop the added classes on re-render. */
export function useReveal(container: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!container.current || !canAnimateOnScroll()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of container.current.querySelectorAll<HTMLElement>(REVEAL)) {
      const parent = el.parentElement!;
      if (parent.closest(".reveal") || el.getBoundingClientRect().top < window.innerHeight) continue;
      // Siblings get a short stagger, capped so long lists don't lag.
      const index = Array.prototype.indexOf.call(parent.children, el);
      el.style.setProperty("--delay", `${Math.min(index, 4) * 60}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [container]);
}
