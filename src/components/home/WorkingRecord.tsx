import { education, roles, type Role } from "@content/experience";
import { Rise } from "@/components/prose/Prose";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function month(value: string) {
  const [year, number] = value.split("-");
  return `${months[Number(number) - 1]} ${year}`;
}

// Current roles first, then by end date and start date, newest first.
function newestFirst(a: Role, b: Role) {
  const end = (role: Role) => role.end ?? "9999-12";
  return end(b).localeCompare(end(a)) || b.start.localeCompare(a.start);
}

export function WorkingRecord() {
  const ordered = [...roles].sort(newestFirst);

  return (
    <section id="record" aria-labelledby="record-title" className="surface-leaf band" data-surface="leaf">
      <div className="frame">
        <h2 id="record-title" className="title-lg mb-[clamp(1.875rem,4vw,3.625rem)]">
          <Rise>Professional <i>experience</i></Rise>
        </h2>
        <ol className="timeline">
          {ordered.map((role, index) => (
            <li key={`${role.title}-${role.start}`} className="exp" data-reveal="">
              <span className="exp-num data">{String(index + 1).padStart(2, "0")}</span>
              <p className="exp-when data">
                <span className={role.end ? undefined : "exp-now"}>
                  {month(role.start)} – {role.end ? month(role.end) : "Present"}
                </span>
                {role.mode && <span className="exp-mode">{role.mode}</span>}
              </p>
              <div>
                <h3 className="exp-title">{role.title}</h3>
                <p className="exp-org data">{role.organization}</p>
              </div>
              {role.summary && <p className="exp-desc">{role.summary}</p>}
            </li>
          ))}
        </ol>

        <h3 className="timeline-head data">Education</h3>
        <ul className="timeline">
          {education.map((item) => (
            <li key={item.degree} className="exp">
              <span className="exp-num" aria-hidden="true" />
              <p className="exp-when data">{item.period}</p>
              <div>
                <p className="exp-title">{item.degree}</p>
                <p className="exp-org data">{item.school}</p>
              </div>
              <p className="exp-desc">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
