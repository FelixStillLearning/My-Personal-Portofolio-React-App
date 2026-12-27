import { education, experience, skills, workspacePhoto } from "../data/constants";

export default function Experience() {
  const labPhoto = experience.find((item) => item.photo)?.photo;

  return (
    <section id="experience" className="band band-surface" aria-labelledby="experience-heading">
      <div className="shell">
        <div className="section-header" data-reveal="">
          <div>
            <p className="section-coord">03 / Career &amp; Academic Track</p>
            <h2 id="experience-heading" className="section-title">
              <span className="title-mask">
                <span className="title-wipe">EXPERIENCE &amp; STACK</span>
              </span>
            </h2>
          </div>
          <p className="section-lead">
            Backend internship delivery, database mentoring, academic systems research, and day-to-day engineering tools.
          </p>
        </div>

        <div className="history-grid">
          <div className="history-timeline">
            {experience.map(({ role, organization, date, bullets }) => (
              <article key={`${role}-${organization}`} className="history-item" data-reveal="">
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

            <article className="history-item history-education" data-reveal="">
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

          <aside className="history-photos" aria-label="Academic and lab environment" data-reveal="">
            {labPhoto && (
              <figure className="photo-card" data-parallax="">
                <div className="photo-crop">
                  <img
                    src={labPhoto.src}
                    width="600"
                    height="337"
                    alt={labPhoto.alt}
                    loading="lazy"
                    decoding="async"
                    className="parallax-media"
                  />
                </div>
                <figcaption>{labPhoto.caption}</figcaption>
              </figure>
            )}
            <figure className="photo-card" data-parallax="">
              <div className="photo-crop">
                <img
                  src={education.photo.src}
                  width="600"
                  height="337"
                  alt={education.photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="parallax-media"
                />
              </div>
              <figcaption>{education.photo.caption}</figcaption>
            </figure>
          </aside>
        </div>

        <div className="skills-block" data-reveal="">
          <div className="skills-visual">
            <figure className="photo-card photo-card-wide" data-parallax="">
              <div className="photo-crop">
                <img
                  src={workspacePhoto.src}
                  width="600"
                  height="337"
                  alt={workspacePhoto.alt}
                  loading="lazy"
                  decoding="async"
                  className="parallax-media"
                />
              </div>
              <figcaption>{workspacePhoto.caption}</figcaption>
            </figure>
          </div>

          <div className="skills-matrix">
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
      </div>
    </section>
  );
}
