import type { Project } from "@content/projects";

// The project's facts at a glance, laid out like a museum label.
export function WallLabel({ project }: { project: Project }) {
  return (
    <dl className="label data">
      {project.label.map((row) => (
        <div key={row.term} className="contents">
          <dt>{row.term}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
