import { ArrowRight, Code, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero({ onResumeClick }) {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Open to Software Development Internships &amp; Entry-Level Roles</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">{profile.intro}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResumeClick}
            >
              <Download size={17} />
              <span>Resume</span>
            </button>
          </div>

          <div className="hero-socials">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Code size={15} />
              <span>LeetCode</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

