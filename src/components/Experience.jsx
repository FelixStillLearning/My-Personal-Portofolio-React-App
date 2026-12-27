import { education, experience, skills, workspacePhoto } from "../data/constants";

const ribbonTerms = [
  "GO",
  "C++17",
  "PYTHON",
  "GRPC",
  "FASTAPI",
  "POSTGRESQL",
  "MYSQL",
  "DOCKER",
  "AWS ECS FARGATE",
  "MQTT",
  "ONNX",
  "LINUX",
];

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

            <div className="exp-edu-plaque">
              <span className="exp-edu-gpa">{education.gpa}</span>
              <div>
                <p className="exp-edu-degree">{education.degree}</p>
                <p className="exp-edu-school">
                  {education.institution} ({education.period})
                </p>
              </div>
            </div>
          </div>

          <div className="history-timeline">
            <div className="timeline-spine-track" aria-hidden="true">
              <div className="timeline-spine-fill" />
            </div>

            {experience.map(({ role, organization, date, bullets }, idx) => (
              <article key={`${role}-${organization}`} className="history-stage-card" data-fade="">
                <div className="history-head">
                  <div>
                    <span className="history-num">0{idx + 1}</span>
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
          </div>
        </div>

        {/* Overlapping Asymmetric Field-Photography Montage */}
        <div className="field-montage" aria-label="Academic and workstation photography">
          {labPhoto && (
            <figure className="montage-photo montage-left">
              <div className="montage-crop">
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

          <figure className="montage-photo montage-center">
            <div className="montage-crop">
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

          <figure className="montage-photo montage-right">
            <div className="montage-crop">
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
      </div>

      {/* Kinetic Editorial Stack Ribbon */}
      <div className="stack-ribbon" aria-hidden="true">
        <div className="stack-ribbon-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="stack-ribbon-group">
              {ribbonTerms.map((term) => (
                <span key={`${dup}-${term}`}>
                  {term}
                  <i className="ribbon-sep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Asymmetric 12-Column Architectural Capabilities Blueprint */}
      <div className="shell capabilities-blueprint">
        <div className="cap-header" data-fade="">
          <p className="scene-coord">07B / Systems &amp; Tooling Blueprint</p>
          <h3 className="cap-title">
            <span className="title-mask">
              <span data-wipe="">TECHNICAL CAPABILITIES</span>
            </span>
          </h3>
        </div>

        <div className="cap-chambers">
          {skills.map(({ category, items }, idx) => (
            <div key={category} className={`cap-chamber cap-chamber-${idx + 1}`} data-fade="">
              <span className="cap-index">0{idx + 1}</span>
              <h4 className="cap-category">{category}</h4>
              <p className="cap-items">{items.join(" / ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
