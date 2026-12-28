import { interests } from "@content/community";
import { showMarkers } from "@/components/prose/Field";
import { Rise } from "@/components/prose/Prose";
import { PhotoStack } from "./PhotoStack";

export function Beyond() {
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="surface-leaf band" data-surface="leaf">
      <div className="frame">
        <h2 id="beyond-title" className="title-lg mb-[clamp(1.25rem,2.5vw,2.25rem)]">
          <Rise>Away from the <i>keyboard</i></Rise>
        </h2>
        <div className="beyond">
          {interests.map((interest) => (
            <article key={interest.title} className="beyond-piece">
              {interest.photos.length > 0 ? (
                <PhotoStack title={interest.plate} photos={interest.photos} />
              ) : (
                <div className="stack" aria-hidden="true">
                  <div className="stack-bar" />
                  <div className="stack-cards">
                    <div className="stack-card empty-plate">
                      <span className="empty-plate-word">{interest.plate}</span>
                      {showMarkers && <span className="empty-plate-note data">Photograph to come</span>}
                    </div>
                  </div>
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
