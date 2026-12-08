import { ExternalLink, FolderGit2, Github, Terminal } from 'lucide-react';

export function ProjectCard({ project }) {
  return (
    <article className="glass-card project-card">
      <div>
        <div className="project-top">
          <div className="project-icon" aria-hidden="true">
            <FolderGit2 size={20} />
          </div>
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>

      <div>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="project-status-pill" title="Python CLI / Engine repository">
              <Terminal size={14} aria-hidden="true" />
              <span>Python Engine (CLI)</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
