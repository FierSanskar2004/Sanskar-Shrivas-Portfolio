export default function ProjectCard({ project }) {
  const techStack = project['tech-stack'] || [];
  const imageSrc = project.srcimg || null;
  const hasImage =
    imageSrc && imageSrc !== 'null' && imageSrc !== 'undefined' && imageSrc.trim() !== '';

  return (
    <article className="project-card">
      <div className="card-image">
        {hasImage ? (
          <img
            src={imageSrc}
            alt={`${project.name} thumbnail`}
            loading="lazy"
            className="card-img"
          />
        ) : (
          <div className="card-placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="card-content">
        <h3 className="card-title">{project.name}</h3>
        <p className="card-stack">{techStack.join(' · ')}</p>
        <p className="card-description">{project.description}</p>
        <div className="card-links">
          {(() => {
            const github = project['Github link'] || '';
            const live = project['Live Link'] || '';
            const confidential =
              github.toLowerCase() === 'confidential' ||
              live.toLowerCase() === 'confidential';

            if (confidential) {
              return (
                <button
                  className="btn btn-confidential"
                  disabled
                  aria-label="Confidential"
                >
                  Confidential
                </button>
              );
            }

            return (
              <>
                <a
                  href={github || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-github${!github ? ' disabled' : ''}`}
                  aria-label={`Github for ${project.name}`}
                >
                  Github
                </a>
                <a
                  href={live || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-live${!live ? ' disabled' : ''}`}
                  aria-label={`Live for ${project.name}`}
                >
                  Live
                </a>
              </>
            );
          })()}
        </div>
      </div>
    </article>
  );
}
