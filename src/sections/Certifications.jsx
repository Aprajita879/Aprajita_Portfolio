import { Award } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { certificationsList } from '../data/credentials';

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified learning & credentials"
            subtitle="Foundational courses completed on Coursera with Google Cloud."
          />
        </Reveal>

        <div className="cert-grid">
          {certificationsList.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 65}>
              <div className="glass-card cert-card">
                <div className="cert-icon" aria-hidden="true">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

