import { education, roles } from "@content/experience";
import { Rise } from "@/components/prose/Prose";

export function WorkingRecord() {
  return (
    <section id="record" aria-labelledby="record-title" className="surface-leaf band" data-surface="leaf">
      <div className="frame">
        <h2 id="record-title" className="title-lg mb-[clamp(1.875rem,4vw,3.625rem)]">
          <Rise>The working <i>record</i></Rise>
        </h2>
        <ul className="rows">
          {roles.map((role) => (
            <li key={role.title} className="row">
              <span className="row-date data">{role.period}</span>
              <p className="row-title">
                {role.title}
                <span className="row-org data">{role.organization}</span>
              </p>
              {role.summary && <p className="row-body">{role.summary}</p>}
            </li>
          ))}
          {education.map((item) => (
            <li key={item.degree} className="row">
              <span className="row-date data">{item.period}</span>
              <p className="row-title">
                {item.degree}
                <span className="row-org data">{item.school}</span>
              </p>
              <p className="row-body">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
