import type { Project } from "@content/projects";
import { Field, isReady, showMarkers } from "@/components/prose/Field";
import { Claim, Note, Rise } from "@/components/prose/Prose";
import { Plate } from "./Plate";
import { Sketch } from "./Sketch";
import { ProjectTitle } from "./ProjectTitle";
import { WallLabel } from "./WallLabel";
import { withBase } from "@/lib/path";

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  return (
    <article>
      <header className="case-head surface-burgundy">
        <div className="frame">
          <p className={project.upcoming ? "status data mb-5" : "tag data mb-5"}>{project.tag}</p>
          <h1 className="title-xl">
            <ProjectTitle project={project} />
          </h1>
          <p className="case-summary">{project.summary}</p>
          {project.cover && (
            <Plate image={project.cover} sizes="100vw" className="case-plate" slug={project.slug} priority animated={false} />
          )}
          {project.upcoming && (
            <div className="case-sketch">
              <Sketch />
              <p className="sketch-note data">A sketch of the idea. There&apos;s no data here yet.</p>
            </div>
          )}
          {project.needsScreens && showMarkers && (
            <p className="plate-empty case-plate pending">[Screens from the project: needed from you]</p>
          )}
        </div>
      </header>

      <section aria-label="The brief" className="surface-leaf band" data-surface="leaf">
        <div className="frame case-two">
          <WallLabel project={project} />
          <div>
            {isReady(project.problem) && (
              <div className="case-block" data-reveal="">
                <h2>{project.upcoming ? "The idea" : "The problem"}</h2>
                <p><Field value={project.problem} /></p>
              </div>
            )}
            <div className="case-block" data-reveal="">
              <h2>{project.upcoming ? "What it will focus on" : "My approach"}</h2>
              <p><Field value={project.approach} /></p>
            </div>
            {project.links.length > 0 && (
              <div className="links data">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href}>{link.label}</a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {project.decisions.length > 0 && (
        <section aria-labelledby="decisions" className="surface-wine band">
          <div className="frame">
            <h2 id="decisions" className="title-lg"><Rise>The decisions <i>that shaped it</i></Rise></h2>
            <div className="decisions">
              {project.decisions.map((decision) => (
                <div key={decision.title} className="decision" data-reveal="">
                  <h3>{decision.title}</h3>
                  <p>{decision.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.results.length > 0 && (
        <section aria-labelledby="results" className="surface-burgundy band">
          <div className="frame">
            <h2 id="results" className="title-lg mb-10"><Rise>What it <i>came to</i></Rise></h2>
            {project.results.map((result) => (
              <div key={result.claim} className="result">
                <p><Claim>{result.claim}</Claim>{result.detail}</p>
                <Note>{result.note}</Note>
              </div>
            ))}
            {project.gallery.length > 0 && (
              <div className="gallery">
                {project.gallery.map((image) => (
                  <figure key={image.src}>
                    <Plate image={image} sizes="(min-width: 54rem) 60vw, 100vw" />
                    <figcaption className="data">{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {project.limits && isReady(project.limits) && (
        <section aria-labelledby="limits" className="surface-leaf band" data-surface="leaf">
          <div className="frame">
            <h2 id="limits" className="title-lg mb-8"><Rise>Where it <i>stops working</i></Rise></h2>
            <p className="limits"><Field value={project.limits} /></p>
          </div>
        </section>
      )}

      <a href={withBase(`/work/${next.slug}/`)} className="next-file surface-burgundy plain" data-cursor="Read">
        <span className="frame block">
          <span className="tag data mb-3 block">{next.upcoming ? "Next file, in development" : "Next file"}</span>
          <span className="title-xl block"><ProjectTitle project={next} /></span>
        </span>
      </a>
    </article>
  );
}
