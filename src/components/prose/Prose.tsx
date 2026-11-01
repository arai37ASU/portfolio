import type { ReactNode } from "react";

// A marked claim in the text. Its number comes from a CSS counter, and so does its note's,
// so numbering stays right as long as notes follow the same order as their claims.
export function Claim({ children }: { children: ReactNode }) {
  return <mark className="claim">{children}</mark>;
}

// numbered=false is for a remark that isn't tied to a marked claim.
export function Note({ children, numbered = true }: { children: ReactNode; numbered?: boolean }) {
  return (
    <p className="note" data-numbered={numbered ? "" : undefined}>
      {children}
    </p>
  );
}

// One block of reading text and the notes that sit beside it, seven columns to three.
export function Passage({ children, notes }: { children: ReactNode; notes?: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-10 lg:gap-x-8">
      <div className="grid min-w-0 max-w-[62ch] gap-4 lg:col-span-7">{children}</div>
      {notes && <aside className="grid content-start gap-3 lg:col-span-3">{notes}</aside>}
    </div>
  );
}
