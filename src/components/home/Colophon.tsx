import { site } from "@content/site";
import { Field } from "@/components/prose/Field";
import { Section } from "@/components/prose/Section";

export function Colophon() {
  return (
    <Section id="contact" label="Colophon" title="Say hello">
      <dl className="grid max-w-xl gap-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
        <dt className="t-data pt-1.5 text-graphite">Email</dt>
        <dd><Field value={site.email} /></dd>
        <dt className="t-data pt-1.5 text-graphite">LinkedIn</dt>
        <dd><Field value={site.linkedin} /></dd>
        <dt className="t-data pt-1.5 text-graphite">GitHub</dt>
        <dd><a href={site.github}>arai37ASU</a></dd>
        <dt className="t-data pt-1.5 text-graphite">Résumé</dt>
        <dd><Field value={site.resume} /></dd>
      </dl>
      <p className="max-w-[62ch] border-t border-rule pt-4 text-base italic text-graphite">
        Set in Newsreader and IBM Plex Mono. Built with Next.js, TypeScript and Tailwind CSS. The blue comes from the
        non-photo pencils editors used to mark up pages, chosen because the marks vanished when a page was reproduced.
      </p>
    </Section>
  );
}
