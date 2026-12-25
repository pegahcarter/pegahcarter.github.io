import type { ReactNode } from "react";

/** One-page resume; the print styles fit it to a single sheet. */
export function Resume({ name, tagline, children }: { name: string; tagline: ReactNode; children: ReactNode }) {
  return (
    <article className="resume">
      <header>
        <h1>{name}</h1>
        <p>{tagline}</p>
      </header>
      {children}
    </article>
  );
}

interface ResumeEntryProps {
  org: ReactNode;
  role?: string;
  dates: string;
  /** List items. */
  children?: ReactNode;
}

export function ResumeEntry({ org, role, dates, children }: ResumeEntryProps) {
  return (
    <div className="job">
      <div className="job-head">
        <span><b>{org}</b>{role && ` · ${role}`}</span>
        <span className="dates">{dates}</span>
      </div>
      {children && <ul>{children}</ul>}
    </div>
  );
}
