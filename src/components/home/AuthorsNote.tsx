import { Field } from "@/components/prose/Field";
import { Passage } from "@/components/prose/Prose";
import { Section } from "@/components/prose/Section";

export function AuthorsNote() {
  return (
    <Section id="about" label="Author's note" title="Who wrote this">
      <Passage>
        <p>
          My bachelor&apos;s was in Computer Science with a minor in Data Science, and I&apos;m now doing a master&apos;s
          in the same field at ASU. Along the way I&apos;ve worked in technical and administrative operations at the
          university, interned as a frontend developer, and built projects in machine learning, data pipelines and
          analytics.
        </p>
        <p>
          <Field value={{ pending: "your story, in your words: what pulled you toward this, and what keeps you here" }} />
        </p>
      </Passage>
    </Section>
  );
}
