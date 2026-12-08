import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { skillCategories } from '../data/skills';

const iconMap = {
  code: Code2,
  globe: Globe,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools & technologies I work with"
            subtitle="Organized across programming languages, web development, databases, and developer tooling."
          />
        </Reveal>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Code2;
            return (
              <Reveal key={category.id} delay={index * 70}>
                <div className="glass-card skill-category-card">
                  <div className="skill-category-header">
                    <div className="skill-category-icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </div>
                    <h3 className="skill-category-title">{category.title}</h3>
                  </div>

                  <div className="skill-pills">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

