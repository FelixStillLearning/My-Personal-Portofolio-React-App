import { education, experience, skills, workspacePhoto } from "../data/constants";

export default function Experience() {
  const labPhoto = experience.find((item) => item.photo)?.photo;

  return (
    <section
      id="experience"
      className="scene scene-obsidian scene-experience"
      data-scene=""
      data-chapter="07 / Experience"
      aria-labelledby="experience-heading"
    >
      <div className="shell">
        <div className="exp-layout">
          <div className="exp-sticky-header" data-fade="">
            <p className="scene-coord">07 / Career &amp; Academic Track</p>
            <h2 id="experience-heading" className="scene-mega-title">
              <span className="title-mask">
                <span data-wipe="">TRAJECTORY</span>
              </span>
            </h2>
            <p className="scene-body">
              Backend internship delivery, database mentoring, academic systems research, and everyday production tooling.
            </p>
          </div>

          <div className="history-timeline">
            {experience.map(({ role, organization, date, bullets }) => (
              <article key={`${role}-${organization}`} className="history-item" data-fade="">
                <div className="history-head">
                  <div>
                    <h3 className="history-role">{role}</h3>
                    <p className="history-org">{organization}</p>
                  </div>
                  <span className="history-date">{date}</span>
                </div>
                <ul className="history-bullets">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="history-item history-education" data-fade="">
              <div className="history-head">
                <div>
                  <h3 className="history-role">{education.degree}</h3>
                  <p className="history-org">{education.institution}</p>
                </div>
                <span className="history-date">{education.period}</span>
              </div>
              <p className="education-gpa">GPA {education.gpa}</p>
            </article>
          </div>
        </div>

        <div className="field-triptych" aria-label="Academic and workstation photography">
          {labPhoto && (
            <figure className="triptych-photo triptych-a">
              <div className="triptych-crop">
                <img
                  src={labPhoto.src}
                  width="600"
                  height="337"
                  alt={labPhoto.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>{labPhoto.caption}</figcaption>
            </figure>
          )}
          <figure className="triptych-photo triptych-b">
            <div className="triptych-crop">
              <img
                src={education.photo.src}
                width="600"
                height="337"
                alt={education.photo.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>{education.photo.caption}</figcaption>
          </figure>
          <figure className="triptych-photo triptych-c">
            <div className="triptych-crop">
              <img
                src={workspacePhoto.src}
                width="600"
                height="337"
                alt={workspacePhoto.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>{workspacePhoto.caption}</figcaption>
          </figure>
        </div>

        <div className="skills-ledger-wrap" data-fade="">
          <h3 className="skills-heading">Technical capabilities</h3>
          <dl className="skills-list">
            {skills.map(({ category, items }) => (
              <div key={category} className="skills-row">
                <dt>{category}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
