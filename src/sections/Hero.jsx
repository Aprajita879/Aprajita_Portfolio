import { ArrowRight, Code, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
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

            <a
              href={profile.resume.url}
              download={profile.resume.fileName}
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Resume PDF</span>
            </a>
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

        <aside className="hero-card-wrap" aria-label="Developer Summary Card">
          <div className="hero-card-glow" aria-hidden="true" />
          <div className="glass-card hero-code-card">
            <div className="code-card-header">
              <div className="code-dots" aria-hidden="true">
                <span className="code-dot dot-red" />
                <span className="code-dot dot-amber" />
                <span className="code-dot dot-green" />
              </div>
              <span className="code-filename">developer.profile.js</span>
            </div>

            <pre className="code-card-body">
              <code>
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">developer</span> = {'{\n'}
                {'  '}
                <span className="tok-key">name</span>:{' '}
                <span className="tok-str">&quot;Aprajita Chaturvedi&quot;</span>,{'\n'}
                {'  '}
                <span className="tok-key">degree</span>:{' '}
                <span className="tok-str">&quot;MCA (CGPA 8.17, Exp. 2027)&quot;</span>,{'\n'}
                {'  '}
                <span className="tok-key">graduation</span>:{' '}
                <span className="tok-str">&quot;BCA (78%, 2025)&quot;</span>,{'\n'}
                {'  '}
                <span className="tok-key">location</span>:{' '}
                <span className="tok-str">&quot;Ghaziabad, UP, India&quot;</span>,{'\n'}
                {'  '}
                <span className="tok-key">coreStack</span>: [
                <span className="tok-str">&quot;Python&quot;</span>,{' '}
                <span className="tok-str">&quot;JavaScript&quot;</span>,{' '}
                <span className="tok-str">&quot;React&quot;</span>,{' '}
                <span className="tok-str">&quot;SQL&quot;</span>],{'\n'}
                {'  '}
                <span className="tok-key">interests</span>: [
                <span className="tok-str">&quot;Full-Stack Web&quot;</span>,{' '}
                <span className="tok-str">&quot;DBMS&quot;</span>]{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </aside>
      </div>
    </section>
  );
}
