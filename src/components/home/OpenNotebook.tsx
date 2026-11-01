import { notebook } from "@content/notebook";
import { Field } from "@/components/prose/Field";
import { Section } from "@/components/prose/Section";

export function OpenNotebook() {
  return (
    <Section id="notebook" label="Open notebook" title="What I'm trying to find out">
      <ul className="grid gap-6">
        {notebook.map((entry, index) => (
          <li key={index} className="grid gap-1 border-t border-rule pt-4 lg:grid-cols-10 lg:gap-x-8">
            <p className="t-data text-pencil lg:col-span-1">{entry.status}</p>
            <div className="grid max-w-[62ch] gap-1 lg:col-span-7">
              <p className="text-xl leading-snug">
                <Field value={entry.question} />
              </p>
              <p className="text-base text-graphite">
                <Field value={entry.context} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
