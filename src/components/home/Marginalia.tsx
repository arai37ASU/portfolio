import { Field } from "@/components/prose/Field";
import { Passage } from "@/components/prose/Prose";
import { Section } from "@/components/prose/Section";

export function Marginalia() {
  return (
    <Section id="beyond" label="Marginalia" title="Away from the keyboard">
      <Passage>
        <p>
          <Field value={{ pending: "two or three things you actually do outside tech" }} />
        </p>
      </Passage>
    </Section>
  );
}
