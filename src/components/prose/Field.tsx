import type { Filled } from "@content/types";

// Shows real content, or a bracketed marker for anything still waiting to be supplied.
export function Field({ value }: { value: Filled }) {
  if (typeof value === "string") return <>{value}</>;
  return <span className="t-data text-pencil">[{value.pending}]</span>;
}
