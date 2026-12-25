import { useEffect, useState, type RefObject } from "react";
import { canAnimateOnScroll } from "./motion";

const DURATION_MS = 900;

/** Counts the number in `value` ("$1B", "1,663", "90%") up from zero once `ref` is visible.
    Returns the text to show; it equals `value` before and after the count. */
export function useCountUp(ref: RefObject<HTMLElement | null>, value: string): string {
  const [text, setText] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!ref.current || !match || !canAnimateOnScroll()) return;
    const [, prefix = "", digits = "", suffix = ""] = match;
    const target = parseFloat(digits.replaceAll(",", ""));
    const decimals = (digits.split(".")[1] ?? "").length;
    const format = (n: number) =>
      digits.includes(",")
        ? Number(n.toFixed(decimals)).toLocaleString("en-US", { minimumFractionDigits: decimals })
        : n.toFixed(decimals);

    let frame = 0;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setText(progress < 1 ? prefix + format(target * eased) + suffix : value);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, value]);

  return text;
}
