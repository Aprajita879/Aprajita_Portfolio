import { Award, Calendar, Clock, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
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
            subtitle="Course certificates authorized by Google Cloud and offered through Coursera."
          />
        </Reveal>

        <div className="cert-grid">
          {certificationsList.map((cert, index) => {
            const encodedPdfUrl = cert.pdfUrl ? encodeURI(cert.pdfUrl) : null;
            const hasAnyLink = Boolean(encodedPdfUrl || cert.verificationUrl);

            return (
              <Reveal key={cert.id} delay={index * 65}>
                <article className="glass-card cert-card">
                  <div className="cert-header">
                    <div className="cert-icon" aria-hidden="true">
                      <Award size={20} />
                    </div>
                    <div className="cert-info">
                      <h3 className="cert-title">{cert.title}</h3>

                      <div className="cert-meta-row">
                        <span className="cert-meta-item">
                          <strong className="cert-meta-label">Issuer:</strong> {cert.issuer}
                        </span>
                        <span className="cert-meta-sep" aria-hidden="true">
                          •
                        </span>
                        <span className="cert-meta-item">
                          <strong className="cert-meta-label">Platform:</strong> {cert.platform}
                        </span>
                      </div>

                      {cert.completionDate && (
                        <div className="cert-date">
                          <Calendar size={13} aria-hidden="true" />
                          <span>Completed {cert.completionDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="cert-actions">
                    {hasAnyLink ? (
                      <>
                        {encodedPdfUrl && (
                          <a
                            href={encodedPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary cert-btn"
                          >
                            <FileText size={15} />
                            <span>View Certificate</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}

                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary cert-btn"
                          >
                            <ShieldCheck size={15} />
                            <span>Verify Certificate</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}
                      </>
                    ) : (
                      <span className="cert-pending-note">
                        <Clock size={14} aria-hidden="true" />
                        <span>Certificate link will be added</span>
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
