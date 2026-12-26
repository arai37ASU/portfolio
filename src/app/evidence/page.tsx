import type { Metadata } from "next";
import { evidence } from "@content/evidence";
import { Rise } from "@/components/prose/Prose";
import { withBase } from "@/lib/path";

export const metadata: Metadata = {
  title: "Evidence index",
  description: "Skills, each linked to where it was used.",
};

export default function EvidencePage() {
  return (
    <>
      <header className="page-head surface-burgundy">
        <div className="frame">
          <p className="tag data mb-5">Evidence index</p>
          <h1 className="title-xl">
            <Rise>
              Skills, and where <i>to check them</i>
            </Rise>
          </h1>
        </div>
      </header>
      <section aria-label="Skills" className="surface-wine band">
        <ul className="frame index-list">
          {evidence.map((entry) => (
            <li key={entry.term}>
              <a href={withBase(entry.href)}>{entry.term}</a>
              <span className="index-where">{entry.where}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
