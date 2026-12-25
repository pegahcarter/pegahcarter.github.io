import { useEffect, type RefObject } from "react";

/** Fills a timeline's rail down to a line 60% of the way down the viewport and lights every
    dot above it. Over the last 40% of a viewport of scroll the line slides to the bottom;
    otherwise a rail ending low on the screen at max scroll could never fill. */
export function useTimelineFill(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const left = document.documentElement.scrollHeight - window.scrollY - height;
      const slide = Math.max(0, Math.min(1, 1 - left / (height * 0.4)));
      const line = height * (0.6 + 0.4 * slide);
      const box = timeline.getBoundingClientRect();
      const fill = Math.max(0, Math.min(1, (line - box.top) / box.height));
      timeline.style.setProperty("--fill", `${(fill * 100).toFixed(2)}%`);
      for (const item of timeline.children) {
        item.classList.toggle("lit", item.getBoundingClientRect().top + 30 <= line);
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
