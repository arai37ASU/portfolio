import type { Project } from "@content/projects";

// The same view-transition name on every page carries the title across navigation.
export function ProjectTitle({ project }: { project: Project }) {
  return (
    <span style={{ display: "inline-block", viewTransitionName: `title-${project.slug}` }}>
      {project.name}
      {project.accent && <i>{project.accent.startsWith(".") ? project.accent : ` ${project.accent}`}</i>}
    </span>
  );
}
