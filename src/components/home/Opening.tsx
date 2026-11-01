import { site } from "@content/site";
import { Field } from "@/components/prose/Field";
import { Note } from "@/components/prose/Prose";

export function Opening() {
  return (
    <section aria-label="Introduction" className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
      <div className="grid min-w-0 gap-5 lg:col-span-9">
        <p className="text-xl italic text-graphite lg:text-2xl">
          <del className="strike">Passionate innovator transforming ideas into reality.</del>
        </p>
        <h1 className="t-display">
          Anshika Rai builds data and AI systems, and <em className="font-normal">writes down where they stop working.</em>
        </h1>
      </div>
      <aside className="grid content-start gap-3 lg:col-span-3 lg:pt-1">
        <Note numbered={false}>First draft, cut. It could describe anyone.</Note>
      </aside>

      <div className="grid min-w-0 max-w-[58ch] gap-3 lg:col-span-7">
        <p>
          I&apos;m a Computer Science master&apos;s student at Arizona State University, looking for work in{" "}
          {site.seeking}.
        </p>
        <p className="t-data flex flex-wrap gap-x-5 gap-y-1 text-graphite">
          <span>
            Résumé: <Field value={site.resume} />
          </span>
          <a href="#work">Read the work</a>
          <a href="#contact">Get in touch</a>
        </p>
      </div>
    </section>
  );
}
