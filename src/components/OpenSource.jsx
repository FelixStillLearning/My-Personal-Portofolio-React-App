import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "../data/constants";

export default function OpenSource() {
  const [hyprland, caddy, mediamtx] = contributions;

  return (
    <div className="curtain-backdrop curtain-backdrop-paper">
      <div className="curtain-surface curtain-dark" data-curtain="">
        <section
          id="open-source"
          className="scene scene-dark scene-oss"
          data-scene=""
          data-chapter="06 / Open Source"
          aria-labelledby="oss-heading"
        >
          <div className="shell">
            <div className="oss-cinema-head">
              <p className="scene-coord">06 / Public Engineering Contributions</p>
              <h2 id="oss-heading" className="oss-kinetic-title">
                <span className="oss-word-left">OPEN</span>
                <span className="oss-word-right">SOURCE</span>
              </h2>
              <div className="oss-head-foot" data-fade="">
                <p className="scene-body oss-intro">
                  Upstream pull requests across Go networking, media streaming, and Linux desktop tooling. Pull request statuses reflect live GitHub state.
                </p>
                <div className="oss-stat-pair" aria-label="Verified pull request totals">
                  <div>
                    <span className="oss-stat-num">05</span>
                    <span className="oss-stat-label">Merged PRs</span>
                  </div>
                  <div>
                    <span className="oss-stat-num oss-stat-amber">02</span>
                    <span className="oss-stat-label">Open Go PRs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="oss-asymmetric-stage">
              {/* Lead Architectural Slab: P3DROVFX/ii-p3drovfx */}
              <article className="oss-slab oss-slab-lead" data-fade="">
                <span className="oss-watermark" aria-hidden="true">
                  05
                </span>
                <div className="oss-slab-top">
                  <div>
                    <span className="oss-slab-index">01 / {hyprland.language}</span>
                    <h3 className="oss-repo">
                      <a href={`https://github.com/${hyprland.repo}`} target="_blank" rel="noreferrer">
                        {hyprland.repo}
                      </a>
                    </h3>
                  </div>
                  <div className="oss-status-group">
                    <span className="oss-badge" data-status="merged">
                      <GitMerge size={14} strokeWidth={1.75} aria-hidden="true" />
                      {hyprland.badge}
                    </span>
                    <span className="oss-date">{hyprland.date}</span>
                  </div>
                </div>
                <p className="oss-meta">{hyprland.meta}</p>
                <p className="oss-summary">{hyprland.summary}</p>
                <div className="oss-pulls">
                  {hyprland.pulls.map((number) => (
                    <a
                      key={number}
                      href={`https://github.com/${hyprland.repo}/pull/${number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="pr-link"
                    >
                      PR #{number}
                      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>

              {/* Staggered Open Go PR Diptych: Caddy #8581 & MediaMTX #6771 */}
              <div className="oss-go-diptych">
                {[caddy, mediamtx].map((item, idx) => (
                  <article
                    key={item.repo}
                    className={idx === 1 ? "oss-slab oss-slab-go oss-slab-offset" : "oss-slab oss-slab-go"}
                    data-fade=""
                  >
                    <span className="oss-watermark" aria-hidden="true">
                      #{item.pulls[0]}
                    </span>
                    <div className="oss-slab-top">
                      <div>
                        <span className="oss-slab-index">
                          0{idx + 2} / {item.language}
                        </span>
                        <h3 className="oss-repo">
                          <a href={`https://github.com/${item.repo}`} target="_blank" rel="noreferrer">
                            {item.repo}
                          </a>
                        </h3>
                      </div>
                      <span className="oss-badge" data-status="open">
                        <GitPullRequest size={14} strokeWidth={1.75} aria-hidden="true" />
                        {item.badge}
                      </span>
                    </div>
                    <p className="oss-meta">
                      {item.meta} · {item.date}
                    </p>
                    <p className="oss-summary">{item.summary}</p>
                    <div className="oss-pulls">
                      {item.pulls.map((number) => (
                        <a
                          key={number}
                          href={`https://github.com/${item.repo}/pull/${number}`}
                          target="_blank"
                          rel="noreferrer"
                          className="pr-link"
                        >
                          PR #{number}
                          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
