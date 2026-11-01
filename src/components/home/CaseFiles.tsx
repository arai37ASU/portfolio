import { planned, projects } from "@content/projects";
import { Field } from "@/components/prose/Field";
import { Plate } from "@/components/project/Plate";
import { ProjectTitle } from "@/components/project/ProjectTitle";
import { Sketch } from "@/components/project/Sketch";
import { WallLabel } from "@/components/project/WallLabel";

export function CaseFiles() {
  const [lead, ...others] = projects.filter((project) => !project.study && !project.upcoming);
  const upcoming = projects.filter((project) => project.upcoming);
  const studies = projects.filter((project) => project.study);

  return (
    <section id="work" aria-label="Selected work" className="surface-burgundy band">
      <div className="frame">
        <p className="tag data mb-5">{lead.tag}</p>
        <h2 className="title-xl">
          <a href={`/work/${lead.slug}/`} className="plain"><ProjectTitle project={lead} /></a>
        </h2>
        {lead.cover && (
          <a href={`/work/${lead.slug}/`} className="plain block" data-cursor="Read" aria-label={`Read the ${lead.name} case file`}>
            <Plate image={lead.cover} sizes="(min-width: 54rem) 70vw, 100vw" className="file-plate" slug={lead.slug} />
          </a>
        )}
        <article className="sheet" data-sheet="">
          <WallLabel project={lead} />
          <div className="beat"><h4>The problem</h4><p><Field value={lead.problem} /></p></div>
          <div className="beat"><h4>The result</h4><p>{lead.results[0].claim}{lead.results[0].detail}</p></div>
          <div className="beat"><h4>Where it stops</h4><p>It flagged 1,189 tickets and 848 breached, but it missed 995 others. And the data is synthetic.</p></div>
          <div className="links data">
            <a href={`/work/${lead.slug}/`}>Read the case file</a>
            {lead.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
        </article>

        {others.map((project) => (
          <article key={project.slug} className="file-second">
            <h2 className="title-lg file-second-title">
              <a href={`/work/${project.slug}/`} className="plain" data-cursor="Read"><ProjectTitle project={project} /></a>
            </h2>
            <div className="file-second-tale">
              <p className="tag data">{project.tag}</p>
              <p>{project.summary}</p>
              <p className="data"><a href={`/work/${project.slug}/`}>Read the case file</a></p>
            </div>
          </article>
        ))}

        {upcoming.map((project) => (
          <article key={project.slug} className="upcoming">
            <div className="upcoming-title">
              <p className="status data">{project.tag}</p>
              <h2 className="title-lg">
                <a href={`/work/${project.slug}/`} className="plain"><ProjectTitle project={project} /></a>
              </h2>
              <p>{project.summary}</p>
              <p className="data"><a href={`/work/${project.slug}/`}>See the plan</a></p>
            </div>
            <div className="upcoming-sketch">
              <Sketch />
            </div>
          </article>
        ))}

        <div className="studies">
          {studies.map((study) => (
            <a key={study.slug} href={`/work/${study.slug}/`} className="study plain" data-reveal="">
              <span className="study-name">{study.name} {study.accent}</span>
              <span>{study.summary}</span>
            </a>
          ))}
        </div>

        <p className="tag data mt-9">Next in the series: {planned}. Planned, not started.</p>
      </div>
    </section>
  );
}
