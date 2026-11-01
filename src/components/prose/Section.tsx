import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
};

// The sheet: a two-column rail for the section's label, then ten columns of text and margin.
export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
      <p className="t-data text-graphite lg:col-span-2 lg:pt-3">{label}</p>
      <div className="grid min-w-0 gap-8 lg:col-span-10">
        <h2 id={`${id}-title`} className="t-heading">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
