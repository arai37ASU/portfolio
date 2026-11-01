import { roles } from "@content/experience";
import { Field } from "@/components/prose/Field";
import { Section } from "@/components/prose/Section";

export function WorkingRecord() {
  return (
    <Section id="record" label="Working record" title="What I was responsible for">
      <div className="grid gap-10">
        {roles.map((role, index) => (
          <article key={index} className="grid gap-4 border-t border-rule pt-5 lg:grid-cols-10 lg:gap-x-8">
            <header className="grid content-start gap-1 lg:col-span-3">
              <h3 className="text-xl leading-tight">
                <Field value={role.title} />
              </h3>
              <p className="t-data text-graphite">
                <Field value={role.organization} />
                <br />
                <Field value={role.dates} />
              </p>
            </header>
            <dl className="grid gap-3 lg:col-span-7">
              <Answer question="What was mine" answer={<Field value={role.mine} />} />
              <Answer question="What changed" answer={<Field value={role.changed} />} />
              <Answer question="What I took from it" answer={<Field value={role.learned} />} />
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Answer({ question, answer }: { question: string; answer: React.ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="t-data text-graphite">{question}</dt>
      <dd>{answer}</dd>
    </div>
  );
}
