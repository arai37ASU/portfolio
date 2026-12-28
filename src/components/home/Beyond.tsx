import { interests } from "@content/community";
import { showMarkers } from "@/components/prose/Field";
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
            <article key={interest.title} className="beyond-piece" data-wide={interest.more ? "" : undefined}>
              {interest.image ? (
                <>
                  <Plate image={interest.image} sizes={interest.more ? "(min-width: 54rem) 62vw, 100vw" : "(min-width: 54rem) 32vw, 100vw"} />
                  {interest.more && (
                    <div className="beyond-more">
                      {interest.more.map((image) => (
                        <Plate key={image.src} image={image} sizes="(min-width: 54rem) 20vw, 33vw" />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="empty-plate" style={{ aspectRatio: interest.ratio }} aria-hidden="true">
                  <span className="empty-plate-word">{interest.plate}</span>
                  {showMarkers && <span className="empty-plate-note data">Photograph to come</span>}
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
