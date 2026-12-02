import type { ReactNode } from "react";
import s from "./LabelBlock.module.css";

interface LabelBlockProps {
  /** Shown in the top band, like the header strip of a shoebox label. */
  title: string;
  rows: { term: string; value: ReactNode }[];
  className?: string;
}

/** The shoebox-label data format: monospaced, ruled, dense. */
export function LabelBlock({ title, rows, className }: LabelBlockProps) {
  return (
    <section className={[s.label, className].filter(Boolean).join(" ")} aria-label={title}>
      <p className={s.title} aria-hidden="true">
        {title}
      </p>
      <dl className={s.rows}>
        {rows.map((row) => (
          <div key={row.term} className={s.row}>
            <dt>{row.term}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
