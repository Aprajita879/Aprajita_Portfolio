import { GraduationCap, Layers, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Focused on building clean, reliable software"
            subtitle="A look at my academic journey, technical interests, and how I approach learning by building."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={60}>
            <div className="glass-card about-card">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="about-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="about-highlights">
              <div className="glass-card highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="highlight-label">Current Degree</div>
                  <div className="highlight-value">MCA (Expected 2027)</div>
                </div>
              </div>

              <div className="glass-card highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="highlight-label">Location</div>
                  <div className="highlight-value">{profile.location}</div>
                </div>
              </div>

              <div className="glass-card highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <Layers size={20} />
                </div>
                <div>
                  <div className="highlight-label">Core Focus</div>
                  <div className="highlight-value">
                    Python, React Full-Stack &amp; Databases
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

