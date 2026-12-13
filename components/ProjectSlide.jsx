export default function ProjectSlide({ project, isActive }) {
  const techStack = project['tech-stack'] || [];
  const github = project['Github link'] || '';
  const live = project['Live Link'] || '';
  const confidential =
    github.toLowerCase() === 'confidential' ||
    live.toLowerCase() === 'confidential';

  const imageSrc = project.srcimg || null;
  const hasImage =
    imageSrc && imageSrc !== 'null' && imageSrc !== 'undefined' && imageSrc.trim() !== '';

  return (
    <article className={`slide ${isActive ? 'active' : ''}`}>
      <div className="slide-image">
        {hasImage ? (
          <img
            src={imageSrc}
            alt={`${project.name} thumbnail`}
            className="slide-img"
          />
        ) : (
          <div className="slide-placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="slide-body">
        <h1 className="slide-title">{project.name}</h1>
        <p className="slide-stack">{techStack.join(' · ')}</p>
        <p className="slide-description">{project.description}</p>
        <div className="slide-actions">
          {confidential ? (
            <button
              className="btn-slide btn-confidential"
              disabled
              aria-label="Confidential"
            >
              Confidential
            </button>
          ) : (
            <>
              {github ? (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-slide btn-github"
                  aria-label={`Github for ${project.name}`}
                >
                  Github
                </a>
              ) : (
                <button className="btn-slide btn-github" disabled>
                  Github
                </button>
              )}
              {live ? (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-slide btn-live"
                  aria-label={`Live for ${project.name}`}
                >
                  Live
                </a>
              ) : (
                <button className="btn-slide btn-live" disabled>
                  Live
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
