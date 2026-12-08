import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const contactChannels = [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/aprajita-chaturvedi-a3a9a63a2',
      href: profile.links.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/Aprajita879',
      href: profile.links.github,
      icon: Github,
      external: true,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      value: 'leetcode.com/u/ahze74F7ed',
      href: profile.links.leetcode,
      icon: Code,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's connect"
            subtitle="Open to internships, entry-level software developer opportunities, and collaborative projects."
          />
        </Reveal>

        <Reveal delay={70}>
          <div className="glass-card contact-wrapper">
            <div className="contact-copy">
              <h3>Get in touch</h3>
              <p>
                Whether you are a recruiter looking for a motivated MCA student or a developer interested in collaborating on Python or React projects, feel free to reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="contact-actions-row">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail size={16} />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-secondary"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="contact-location">
                <MapPin size={17} aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="contact-cards">
              {contactChannels.map((channel) => {
                const IconComponent = channel.icon;
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="contact-link-card"
                  >
                    <div className="contact-link-left">
                      <div className="contact-link-icon" aria-hidden="true">
                        <IconComponent size={18} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-link-label">{channel.label}</div>
                        <div className="contact-link-value">{channel.value}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
