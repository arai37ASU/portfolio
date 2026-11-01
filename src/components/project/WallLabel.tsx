import type { Project } from "@content/projects";

// The project's facts at a glance, laid out like a museum label.
export function WallLabel({ project }: { project: Project }) {
  const rows = [
    ["Medium", project.medium],
    ["Dimensions", project.dimensions],
    ["Provenance", project.provenance],
    ["Status", project.status],
  ];

  return (
    <dl className="t-data grid gap-2 border-y border-rule py-3 sm:grid-cols-[7rem_minmax(0,1fr)]">
      {rows.map(([term, value]) => (
        <div key={term} className="contents">
          <dt className="text-graphite">{term}</dt>
          <dd className="mb-2 sm:mb-0">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
