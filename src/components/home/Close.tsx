import { site } from "@content/site";
import { Field } from "@/components/prose/Field";
import { Fillet } from "./Fillet";
import { withBase } from "@/lib/path";

export function Close() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="close surface-burgundy">
      <Fillet />
      <div className="frame">
        <h2 id="contact-title" className="close-title">Say <i>hello</i></h2>
        <div className="reach">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
          <Field value={site.resume} />
        </div>
        <p className="reach-more data">
          <a href={withBase("/evidence/")}>Evidence index</a>
          <a href={withBase("/notebook/")}>Open notebook</a>
        </p>
        <p className="colophon">
          Set in Bodoni Moda and Newsreader, built with Next.js and TypeScript. The burgundy comes from book cloth, and
          the idea of marking a text in red is older than printing.
        </p>
      </div>
    </section>
  );
}
