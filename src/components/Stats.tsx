import { useRef, type CSSProperties, type ReactNode } from "react";
import { useCountUp } from "../hooks/useCountUp";

/** `cols` is the desktop column count; pick one that divides the stats evenly. */
export function Stats({ cols, children }: { cols?: number; children: ReactNode }) {
  return <div className="stats" style={cols ? ({ "--cols": cols } as CSSProperties) : undefined}>{children}</div>;
}

export function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const text = useCountUp(ref, value);
  return (
    <div className="stat">
      {/* While counting, the label keeps screen readers on the final value. */}
      <b ref={ref} aria-label={text === value ? undefined : value}>{text}</b>
      <span>{label}</span>
    </div>
  );
}
