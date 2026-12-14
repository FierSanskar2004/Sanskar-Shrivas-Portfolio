import { useState } from 'react';
import projects from '../src/data/projects.json';
import ProjectSlide from './ProjectSlide';
import '/home/dell/Desktop/MERN/Course/JS/React JS Scaler/practice-react/src/Substylers/projects.css';

export default function Projects() {
  const [current, setCurrent] = useState(0);

  // Auto-advance slideshow, loops back to the start
  const timer = setInterval(() => {
    setCurrent((prev) => (prev + 1) % projects.length);
  }, 4000);

  const goPrev = () =>
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  const goNext = () => setCurrent((prev) => (prev + 1) % projects.length);

  return (
    <section className="projects-page">
      <div className="projects-carousel">
        <button
          className="nav-btn nav-prev"
          onClick={goPrev}
          aria-label="Previous project"
        >
          &#10094;
        </button>
        <div className="slide-track">
          {projects.map((project, index) => (
            <ProjectSlide
              key={index}
              project={project}
              isActive={index === current}
            />
          ))}
        </div>
        <button
          className="nav-btn nav-next"
          onClick={goNext}
          aria-label="Next project"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}
