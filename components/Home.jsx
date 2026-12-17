import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Typed from 'typed.js';
import '../src/Substylers/home.css';

const SKILLS = [
  {
    title: 'Frontend Engineering',
    icon: 'frontend',
    items: [
      'ReactJS',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive Design',
      'JSON Modeling',
    ],
  },
  {
    title: 'Backend Engineering',
    icon: 'backend',
    items: ['Python', 'FastAPI', 'RESTful APIs', 'Node.js'],
  },
  {
    title: 'DBMS & Data',
    icon: 'data',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'SQL Queries',
      'ETL Pipelines',
      'Pandas',
    ],
  },
  {
    title: 'Tools & Environments',
    icon: 'tools',
    items: ['Git', 'GitHub', 'Linux'],
  },
];

function SkillIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (name === 'frontend') {
    return (
      <svg {...common}>
        <polyline points="8 7 4 12 8 17" />
        <polyline points="16 7 20 12 16 17" />
        <line x1="13.5" y1="5" x2="10.5" y2="19" />
      </svg>
    );
  }
  if (name === 'backend') {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <circle cx="7" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="7" cy="16.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'data') {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
        <path d="M5 5.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        <path d="M5 11.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.4-.6-.6-2.4 2.4-2.4z" />
    </svg>
  );
}

export default function Home() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return undefined;

    const typed = new Typed(typedRef.current, {
      strings: ['Software Engineer', 'Fullstack Developer'],
      typeSpeed: 55,
      backSpeed: 32,
      backDelay: 1600,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="status-pill">
            <span className="dot" />
            Open to Frontend &amp; Fullstack Internship Roles
          </span>
          <h1>
            Hi, I&apos;m <span>Sanskar Shrivas</span>
          </h1>
          <p className="hero-subtitle">
            Building software as a{' '}
            <span className="typed-text" ref={typedRef} />
          </p>
          <p className="edu-tag">
            B.Tech CSE Graduate, Batch of 2026 &middot; GITAM Hyderabad
          </p>
          <p className="hero-bio">
            I turn complex backend logic&mdash;RESTful APIs, relational
            databases, and Retrieval-Augmented Generation (RAG)
            workflows&mdash;into fast, intuitive user experiences using
            ReactJS, FastAPI, and PostgreSQL.
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="btn btn-primary">
              Explore Projects <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <polyline points="3.5 7 12 13 20.5 7" />
              </svg>
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hud-scene hero-hud">
            <div className="hud-orbit orbit-a" />
            <div className="hud-orbit orbit-b" />
            <div className="hex-frame">
              <div className="hex-inner">
                <img
                  src={`${import.meta.env.BASE_URL}Media/passport.jpg`}
                  alt="Sanskar Shrivas"
                  className="hero-portrait"
                />
              </div>
            </div>
            <span className="float-badge badge-loc">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.4" />
              </svg>
              Based in Hyderabad
            </span>
            <span className="float-badge badge-stack">
              <span className="badge-dot" />
              React &middot; Python
            </span>
          </div>
        </div>
      </section>

      <section className="home-grid">
        <div className="skills-column">
          <h2 className="section-heading">Here is what I can do</h2>
          <div className="skills-grid">
            {SKILLS.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <div className="skill-card-head">
                  <span className="skill-icon">
                    <SkillIcon name={skill.icon} />
                  </span>
                  <h3>{skill.title}</h3>
                </div>
                <div className="skill-pills">
                  {skill.items.map((item) => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="timeline-column">
          <h2 className="section-heading">Experience</h2>
          <article className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-head">
              <h3>Celsior Technologies Ltd.</h3>
              <span className="meta-chip">Hyderabad</span>
            </div>
            <p className="timeline-role">
              Data Science Intern &middot; March 2026 - Present
            </p>
            <ul className="timeline-list">
              <li>
                Automated Python and SQL data-processing workflows for schema
                validation, document chunking, and embedding pipelines powering
                interactive Q&amp;A retrieval systems.
              </li>
              <li>
                Collaborated on backend API integration and ReactJS/REST API
                application workflows.
              </li>
              <li>Collaborated using Git and GitHub.</li>
            </ul>
          </article>

          <h2 className="section-heading education-heading">Education</h2>
          <article className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-head">
              <h3>GITAM (Deemed to be University), Hyderabad</h3>
            </div>
            <p className="timeline-role">
              B.Tech CSE &middot; July 2022 - April 2026
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
