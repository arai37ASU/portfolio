import type { Filled } from "@content/types";

// Markers for missing content show while working on the site, and never on the published one.
export const showMarkers = process.env.NODE_ENV !== "production";

export const isReady = (value: Filled) => typeof value === "string" || showMarkers;

// Shows real content, or a bracketed marker for anything still waiting to be supplied.
export function Field({ value }: { value: Filled }) {
  if (typeof value === "string") return <>{value}</>;
  if (!showMarkers) return null;
  return <span className="pending">[{value.pending}]</span>;
}
