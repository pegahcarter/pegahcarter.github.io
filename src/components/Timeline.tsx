import { useRef, type ReactNode } from "react";
import { useTimelineFill } from "../hooks/useTimelineFill";

export function Timeline({ years, children }: { years?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useTimelineFill(ref);
  return <ol className={years ? "timeline years" : "timeline"} ref={ref}>{children}</ol>;
}

interface TimelineEntryProps {
  id?: string;
  when: string;
  title: string;
  subtitle: string;
  about?: string;
  /** Link to a page with more detail. */
  deep?: { href: string; label: string };
  /** List items. */
  children?: ReactNode;
}

export function TimelineEntry({ id, when, title, subtitle, about, deep, children }: TimelineEntryProps) {
  return (
    <li id={id}>
      <div className="when">{when}</div>
      <div>
        <h3>{title}</h3>
        <p className="title">{subtitle}</p>
        {about && <p className="about">{about}</p>}
        {children && <ul>{children}</ul>}
        {deep && <a className="deep" href={deep.href}>{`${deep.label} →`}</a>}
      </div>
    </li>
  );
}

interface CommitYearProps {
  year: number;
  commits: string;
  title: string;
  href: string;
  /** GitHub "owner/name" and its commit count that year. */
  repos: [repo: string, commits: string][];
}

/** One year of commit history, for a `<Timeline years>`. */
export function CommitYear({ year, commits, title, href, repos }: CommitYearProps) {
  return (
    <li>
      <div className="when">{year}<span>{`${commits} commits`}</span></div>
      <div>
        <h3><a href={href}>{title}</a></h3>
        <ul className="repos">
          {repos.map(([repo, count]) => (
            <li key={repo}><a href={`https://github.com/${repo}`}>{repo}</a> <span>{count}</span></li>
          ))}
        </ul>
      </div>
    </li>
  );
}
