import { interlude } from "@content/community";

// A short typographic passage that carries the reader from the professional sections into the personal one.
export function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="surface-wine band">
      <div className="frame interlude">
        <h2 id="community-title" className="tag data">Outside the job description</h2>
        <div className="interlude-lines">
          {interlude.map((line, index) => (
            <p key={index} className="interlude-line" data-reveal="">
              {line.map((piece) => (piece.mark ? <span key={piece.text} className="hl">{piece.text}</span> : piece.text))}
            </p>
          ))}
        </div>
        <a href="#beyond" className="interlude-next data plain">
          Away from the keyboard <span aria-hidden="true">&darr;</span>
        </a>
      </div>
    </section>
  );
}
