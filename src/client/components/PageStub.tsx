import type { ReactNode } from "react";
import { LabelBlock } from "./LabelBlock";
import s from "./PageStub.module.css";

interface PageStubProps {
  title: string;
  step: number;
  what: string;
  children?: ReactNode;
}

/** Placeholder for a page that a later build step fills in. */
export function PageStub({ title, step, what, children }: PageStubProps) {
  return (
    <div className={`container ${s.page}`}>
      <title>{`${title} · Footprint`}</title>
      <h1 className="display">{title}</h1>
      {children}
      <LabelBlock
        className={s.label}
        title="In progress"
        rows={[
          { term: "Arrives", value: `Step ${String(step).padStart(2, "0")} of 12` },
          { term: "Will show", value: what },
        ]}
      />
    </div>
  );
}
