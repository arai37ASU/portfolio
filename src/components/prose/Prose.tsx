import type { ReactNode } from "react";

// A marked claim in the text. Its number comes from a CSS counter, and so does its note's,
// so numbering stays right as long as notes follow the same order as their claims.
export function Claim({ children }: { children: ReactNode }) {
  return <mark className="claim">{children}</mark>;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="note">{children}</p>;
}

// A heading that rises from behind a mask as it scrolls into view.
export function Rise({ children }: { children: ReactNode }) {
  return (
    <span className="rise">
      <span>{children}</span>
    </span>
  );
}
