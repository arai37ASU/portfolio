import { deansList, involvement, scholarship } from "@content/community";
import { Rise } from "@/components/prose/Prose";

export function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="surface-wine band">
      <div className="frame">
        <h2 id="community-title" className="title-lg mb-[clamp(1.875rem,4vw,3.625rem)]">
          <Rise>Outside the <i>job description</i></Rise>
        </h2>
        <div className="split">
          <div>
            <ul className="tally">
              {deansList.map((semester) => (
                <li key={semester}>
                  <i aria-hidden="true" />
                  <span className="data">{semester}</span>
                </li>
              ))}
            </ul>
            <p>Dean&apos;s List, five semesters. {scholarship}.</p>
          </div>
          <div>
            {involvement.map((item) => (
              <p key={item.what}>
                <span className="who data">{item.when}</span>
                {item.what}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
