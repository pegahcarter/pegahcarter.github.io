import type { ReactNode } from "react";

const className = (primary?: boolean) => (primary ? "btn primary" : "btn");

export function Buttons({ noPrint, children }: { noPrint?: boolean; children: ReactNode }) {
  return <div className={noPrint ? "btns no-print" : "btns"}>{children}</div>;
}

export function ButtonLink({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  return <a className={className(primary)} href={href}>{children}</a>;
}

export function PrintButton({ primary, children }: { primary?: boolean; children: ReactNode }) {
  return <button className={className(primary)} type="button" onClick={() => window.print()}>{children}</button>;
}
