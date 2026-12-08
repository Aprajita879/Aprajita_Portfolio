import { useEffect, useState } from 'react';
import { FileText, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { profile } from './data/profile';
import { About } from './sections/About';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  const [resumeToastOpen, setResumeToastOpen] = useState(false);

  useEffect(() => {
    if (!resumeToastOpen) return undefined;
    const timer = window.setTimeout(() => setResumeToastOpen(false), 5000);
    return () => window.clearTimeout(timer);
  }, [resumeToastOpen]);

  const handleResumeClick = () => {
    if (profile.resume.available) {
      const link = document.createElement('a');
      link.href = profile.resume.url;
      link.download = profile.resume.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setResumeToastOpen(true);
  };

  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb-purple" />
        <div className="ambient-orb ambient-orb-blue" />
        <div className="ambient-grid" />
      </div>

      <Navbar onResumeClick={handleResumeClick} />

      <main>
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {resumeToastOpen && (
        <div className="toast-banner" role="status" aria-live="polite">
          <FileText size={18} style={{ color: '#a5b4fc', flexShrink: 0, marginTop: 2 }} />
          <p style={{ flex: 1, lineHeight: 1.5 }}>{profile.resume.placeholderMessage}</p>
          <button
            type="button"
            onClick={() => setResumeToastOpen(false)}
            aria-label="Dismiss notification"
            style={{ color: '#94a3b8', padding: 2 }}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

