import { statement } from "@content/site";

export function Statement() {
  return (
    <section aria-label="What I do" className="surface-wine band statement-band">
      <div className="frame">
        <p className="statement" data-lit="">
          {statement.map((part, index) =>
            part.figure ? <i key={index}>{part.figure}</i> : part.text,
          )}
        </p>
      </div>
    </section>
  );
}
