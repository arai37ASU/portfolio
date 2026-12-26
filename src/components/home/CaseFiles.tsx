import { inDevelopment, projects } from "@content/projects";
import { Rise } from "@/components/prose/Prose";
import { ProjectTitle } from "@/components/project/ProjectTitle";
import { withBase } from "@/lib/path";

// Numbers follow the list order, so a new project only needs adding to content/projects.ts.
const number = (index: number) => String(index + 1).padStart(2, "0");

export function CaseFiles() {
  const listed = [...projects.filter((project) => !project.upcoming), ...projects.filter((project) => project.upcoming)];

  return (
    <section id="work" aria-labelledby="work-title" className="surface-burgundy band">
      <div className="frame">
        <h2 id="work-title" className="title-lg mb-[clamp(2rem,4vw,3.5rem)]">
          <Rise>Selected <i>work</i></Rise>
        </h2>
        <ol className="work-list">
          {listed.map((project, index) => (
            <li
              key={project.slug}
              className="work-row"
              data-planned={project.upcoming ? "" : undefined}
              data-cursor={project.upcoming ? undefined : "Read"}
              data-reveal=""
            >
              <span className="work-num data">
                {number(index)}
                {/* Beside the number, so it has a fixed place and never pushes a long title onto another line */}
                <span className="work-arrow" aria-hidden="true">&rarr;</span>
              </span>
              <div className="work-main">
                <h3 className="work-title">
                  <a href={withBase(`/work/${project.slug}/`)} className="plain work-open">
                    <ProjectTitle project={project} />
                  </a>
                </h3>
                <p className="work-desc">{project.summary}</p>
              </div>
              <div className="work-meta data">
                {project.upcoming ? <span className="status">{project.tag}</span> : <span className="work-kind">{project.kind}</span>}
                <span className="work-links">
                  <a href={withBase(`/work/${project.slug}/`)}>{project.upcoming ? "See the plan" : "Case study"}</a>
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href}>{link.label}</a>
                  ))}
                </span>
              </div>
            </li>
          ))}
          {inDevelopment.map((project, index) => (
            <li key={project.name} className="work-row" data-planned="" data-reveal="">
              <span className="work-num data">{number(listed.length + index)}</span>
              <div className="work-main">
                <h3 className="work-title">
                  {project.name}<i>{project.accent}</i>
                </h3>
                <p className="work-desc">{project.summary}</p>
              </div>
              <div className="work-meta data">
                <span className="status">In development</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
