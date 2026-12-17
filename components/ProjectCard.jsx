import ProjectIllustration from './ProjectIllustration';

function isUsable(value) {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return (
    normalized !== '' &&
    normalized !== 'null' &&
    normalized !== 'undefined' &&
    normalized !== 'confidential'
  );
}

export default function ProjectCard({ project }) {
  const techStack = project['tech-stack'] || [];
  const rawGithub = (project['Github link'] || '').trim();
  const rawLive = (project['Live Link'] || '').trim();
  const github = isUsable(rawGithub) ? rawGithub : '';
  const live = isUsable(rawLive) ? rawLive : '';
  const confidential =
    rawGithub.toLowerCase() === 'confidential' ||
    rawLive.toLowerCase() === 'confidential';

  const imageSrc = (project.srcimg || '').trim();
  const hasImage =
    imageSrc !== '' &&
    imageSrc.toLowerCase() !== 'null' &&
    imageSrc.toLowerCase() !== 'undefined';
  const resolvedImageSrc = hasImage
    ? `${import.meta.env.BASE_URL}${imageSrc.replace(/^\/+/, '')}`
    : '';

  return (
    <article className="project-card">
      <div className="project-banner">
        {hasImage ? (
          <img
            src={resolvedImageSrc}
            alt={`${project.name} preview`}
            className="project-banner-img"
          />
        ) : (
          <ProjectIllustration variant={project.illustration} />
        )}
      </div>

      <h2 className="project-title">{project.name}</h2>

      <div className="project-stack">
        {techStack.map((tech) => (
          <span className="tech-pill" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="project-badge-row">
        {confidential ? (
          <span className="project-badge badge-lock">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            {project.badge || 'Confidential • Internal Enterprise Pipeline'}
          </span>
        ) : github || live ? (
          <div className="project-links">
            {github && (
              <a
                className="project-link"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            )}
            {live && (
              <a
                className="project-link"
                href={live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>
            )}
          </div>
        ) : (
          <span className="project-badge">
            <span className="badge-dot" />
            {project.badge || 'Project • Details on Request'}
          </span>
        )}
      </div>
    </article>
  );
}
