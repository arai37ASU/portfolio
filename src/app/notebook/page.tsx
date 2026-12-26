import type { Metadata } from "next";
import { notebook } from "@content/notebook";
import { Field, isReady } from "@/components/prose/Field";
import { Rise } from "@/components/prose/Prose";

export const metadata: Metadata = {
  title: "Open notebook",
  description: "Questions Anshika Rai is following, and how far each has got.",
};

export default function NotebookPage() {
  return (
    <>
      <header className="page-head surface-burgundy">
        <div className="frame">
          <p className="tag data mb-5">Open notebook</p>
          <h1 className="title-xl">
            <Rise>
              What I&apos;m trying <i>to find out</i>
            </Rise>
          </h1>
        </div>
      </header>
      <section aria-label="Questions" className="surface-wine band">
        <ul className="frame">
          {notebook.filter((entry) => isReady(entry.question)).map((entry, index) => (
            <li key={index} className="entry" data-reveal="">
              <p className="tag data pt-2">{entry.status}</p>
              <div>
                <p className="entry-question">
                  <Field value={entry.question} />
                </p>
                <p className="entry-context">
                  <Field value={entry.context} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
