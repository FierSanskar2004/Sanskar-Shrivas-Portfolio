import { useCallback, useEffect, useState } from 'react';
import projects from '../src/data/projects.json';
import ProjectCard from './ProjectCard';
import '../src/Substylers/projects.css';

export default function Project() {
  const count = projects.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext, paused]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const getOffset = (index) => {
    let diff = index - current;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const getSlideClass = (offset) => {
    if (offset === 0) return 'project-slide is-active';
    if (offset === -1) return 'project-slide is-prev';
    if (offset === 1) return 'project-slide is-next';
    return 'project-slide is-hidden';
  };

  return (
    <section
      className="projects-page"
      aria-label="Featured projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h1 className="sr-only">Projects</h1>

      <div className="projects-carousel">
        <button
          type="button"
          className="carousel-btn carousel-prev"
          onClick={goPrev}
          aria-label="Previous project"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="14.5 6 8.5 12 14.5 18" />
          </svg>
        </button>

        <div className="carousel-stage">
          {projects.map((project, index) => {
            const offset = getOffset(index);
            return (
              <div
                className={getSlideClass(offset)}
                key={project.name}
                aria-hidden={offset !== 0}
              >
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-btn carousel-next"
          onClick={goNext}
          aria-label="Next project"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9.5 6 15.5 12 9.5 18" />
          </svg>
        </button>
      </div>

      <div className="carousel-dots" role="tablist" aria-label="Choose project">
        {projects.map((project, index) => (
          <button
            key={project.name}
            type="button"
            role="tab"
            aria-selected={index === current}
            aria-label={`Show project ${index + 1}: ${project.name}`}
            className={`carousel-dot${index === current ? ' active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
}
