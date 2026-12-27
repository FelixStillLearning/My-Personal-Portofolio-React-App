import { education, experience, skills, workspacePhoto } from "../data/constants";

export default function Experience() {
  const labPhoto = experience.find((item) => item.photo)?.photo;
  const galleryPhotos = [
    labPhoto && { src: labPhoto.src, alt: labPhoto.alt, caption: labPhoto.caption },
    { src: education.photo.src, alt: education.photo.alt, caption: education.photo.caption },
    { src: workspacePhoto.src, alt: workspacePhoto.alt, caption: workspacePhoto.caption },
  ].filter(Boolean);

  return (
    <section
      id="experience"
      className="scene sym-section scene-obsidian"
      data-scene=""
      data-chapter="07 / Experience"
      aria-labelledby="experience-heading"
    >
      <div className="shell">
        <div className="sym-section-rail">
          <span className="sym-coord">07 / Career &amp; Academic Track</span>
          <span className="sym-rail-mono">{education.period}</span>
        </div>

        <div className="sym-grid sym-project-head">
          <div className="sym-project-id-col">
            <h2 id="experience-heading" className="sym-project-title">
              <span className="title-mask">
                <span data-wipe="">EXPERIENCE</span>
              </span>
            </h2>
            <p className="sym-project-subtitle">Backend Delivery &amp; Academic Track</p>
            <p className="sym-project-body sym-exp-intro">
              Backend internship delivery, database mentoring, academic systems research, and
              everyday Linux development tooling.
            </p>
          </div>

          <div className="sym-project-summary-col" data-fade="">
            <div className="sym-edu-plaque">
              <div className="sym-edu-gpa-block">
                <span className="sym-cell-label">Cumulative GPA</span>
                <span className="sym-edu-gpa">{education.gpa}</span>
              </div>
              <div className="sym-edu-info">
                <p className="sym-edu-degree">{education.degree}</p>
                <p className="sym-edu-school">{education.institution}</p>
                <p className="sym-edu-period">{education.period}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 12-Column Aligned Experience Ledger (4 cols meta / 8 cols bullets) */}
        <div className="sym-exp-ledger">
          {experience.map(({ role, organization, date, bullets }, idx) => (
            <article key={`${role}-${organization}`} className="sym-grid sym-exp-row" data-fade="">
              <div className="sym-exp-meta">
                <div className="sym-exp-meta-top">
                  <span className="sym-pipeline-num">0{idx + 1}</span>
                  <span className="sym-rail-mono">{date}</span>
                </div>
                <h3 className="sym-exp-role">{role}</h3>
                <p className="sym-exp-org">{organization}</p>
              </div>

              <ul className="sym-exp-bullets">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Symmetrical 3-Equal-Column Field Photography Triptych (Zero Stagger) */}
        <div className="sym-triptych" aria-label="Academic and workstation photography">
          {galleryPhotos.map((photo) => (
            <figure key={photo.src} className="sym-triptych-card" data-fade="">
              <div className="sym-triptych-crop">
                <img
                  src={photo.src}
                  width="600"
                  height="337"
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="sym-triptych-img"
                />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        {/* Symmetrical Capabilities Matrix (Row 1: 3x4 cols, Row 2: 2x6 cols = exact 12-col symmetry) */}
        <div className="sym-cap-block">
          <div className="sym-section-rail sym-cap-rail">
            <span className="sym-coord">07B / Technical Capabilities</span>
            <span className="sym-rail-mono">Core Stack &amp; Infrastructure</span>
          </div>

          <div className="sym-cap-grid">
            {skills.map(({ category, items }, idx) => (
              <div
                key={category}
                className={idx < 3 ? "sym-cap-card sym-cap-third" : "sym-cap-card sym-cap-half"}
                data-fade=""
              >
                <span className="sym-pipeline-num">0{idx + 1}</span>
                <h3 className="sym-cap-title">{category}</h3>
                <p className="sym-cap-items">{items.join(" / ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
