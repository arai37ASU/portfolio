import { evidence } from "@content/evidence";
import { Passage } from "@/components/prose/Prose";
import { Section } from "@/components/prose/Section";

export function EvidenceIndex() {
  return (
    <Section id="index" label="Evidence index" title="Skills, and where to check them">
      <Passage>
        <p>Set out like the index of a book. Each entry links to the place I used it.</p>
      </Passage>
      <ul className="gap-x-10 sm:columns-2 xl:columns-3">
        {evidence.map((entry) => (
          <li key={entry.term} className="mb-2.5 break-inside-avoid leading-snug">
            <a href={entry.href}>{entry.term}</a>
            <span className="block text-base italic text-graphite">{entry.where}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
