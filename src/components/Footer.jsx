import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} {profile.name}. Built with React &amp; Vite.
        </p>

        <div className="footer-links">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LeetCode
          </a>
          <a href={`mailto:${profile.email}`} className="footer-link">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

