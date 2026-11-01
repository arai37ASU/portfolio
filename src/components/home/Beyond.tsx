import { interests } from "@content/community";
import { Rise } from "@/components/prose/Prose";
import { Plate } from "@/components/project/Plate";

export function Beyond() {
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="surface-leaf band" data-surface="leaf">
      <div className="frame">
        <h2 id="beyond-title" className="title-lg mb-[clamp(1.875rem,4vw,3.625rem)]">
          <Rise>Away from the <i>keyboard</i></Rise>
        </h2>
        <div className="beyond">
          {interests.map((interest) => (
            <article key={interest.title} className="beyond-piece">
              {interest.image ? (
                <Plate image={interest.image} sizes="(min-width: 54rem) 46vw, 100vw" />
              ) : (
                <div className="empty-plate" style={{ aspectRatio: interest.ratio }} aria-hidden="true">
                  <span className="empty-plate-word">{interest.title}</span>
                  <span className="empty-plate-note data">Photograph to come</span>
                </div>
              )}
              <h3>{interest.title}</h3>
              <p>{interest.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
