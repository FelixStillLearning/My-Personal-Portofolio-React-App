import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/constants";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <div className="curtain-backdrop curtain-backdrop-dark">
      <div className="curtain-surface curtain-paper" data-curtain="">
        <footer
          id="contact"
          className="scene scene-paper closing-band"
          data-scene=""
          data-chapter="09 / Finale"
        >
          <div className="shell closing-inner">
            <div className="editorial-rail closing-rail-top" data-fade="">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/felix-angga-resky
              </a>
            </div>

            <div className="closing-poster">
              <h2 className="poster-lockup" aria-label="Ready to contribute.">
                <span className="poster-top-row">
                  <span className="title-mask">
                    <span className="poster-ready" data-wipe="">
                      READY
                    </span>
                  </span>
                  <span className="poster-to-stamp">TO</span>
                </span>
                <span className="title-mask">
                  <span className="poster-contribute" data-wipe="">
                    CONTRIBUTE.
                  </span>
                </span>
              </h2>
              <p className="closing-lead" data-fade="">
                {profile.availability}
              </p>

              <div className="closing-actions" data-fade="">
                <a className="btn btn-paper-primary" href={`mailto:${profile.email}`}>
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  Email Felix
                </a>
                <button type="button" className="btn btn-paper-secondary" onClick={copyEmail}>
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
                <a
                  className="btn btn-paper-secondary"
                  href={profile.cvPath}
                  download="Felix-Angga-Resky-CV.pdf"
                >
                  <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>

            <div className="editorial-rail closing-rail-bottom">
              <div className="closing-social">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                  GitHub <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                  LinkedIn <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
              <span className="closing-domain">felixrdev.vercel.app</span>
              <a href="#top" className="closing-top">
                Back to top <ArrowUp size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
