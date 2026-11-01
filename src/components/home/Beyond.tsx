import { painting, travel } from "@content/community";
import { Field } from "@/components/prose/Field";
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
          <article className="beyond-piece">
            <div className="mat">
              <p className="plate-empty"><Field value={painting.image} /></p>
            </div>
            <h3>Painting</h3>
            <p>{painting.text}</p>
          </article>
          <article className="beyond-piece">
            <Plate image={travel.image} sizes="(min-width: 54rem) 55vw, 100vw" />
            <h3>Traveling</h3>
            <p>{travel.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
