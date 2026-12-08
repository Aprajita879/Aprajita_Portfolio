import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { educationList } from '../data/credentials';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic background"
            subtitle="My formal education in computer applications and foundational studies."
          />
        </Reveal>

        <div className="education-timeline">
          {educationList.map((item, index) => (
            <Reveal key={item.id} delay={index * 70}>
              <div className="glass-card education-item">
                <span className="education-dot" aria-hidden="true" />
                <div className="education-header">
                  <h3 className="education-degree">{item.degree}</h3>
                  <div className="education-meta">
                    {item.grade && (
                      <span className="education-grade">{item.grade}</span>
                    )}
                    <span className="education-period">{item.period}</span>
                  </div>
                </div>
                <p className="education-institution">{item.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

