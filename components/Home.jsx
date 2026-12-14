import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import '/home/dell/Desktop/MERN/Course/JS/React JS Scaler/practice-react/src/Substylers/home.css';

export default function Home() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: ['Software Engineer', 'Frontend Developer', 'Fullstack Developer'],
      typeSpeed: 40,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, []);

  return (
    <>
    <div className="s1">
      <div className="left">
          <h1>Open to <span className="typed-text" ref={typedRef}></span> Internship Roles</h1>
        <h2>B.Tech CSE Graduate Batch '26</h2>
      </div>
      <div className="right">
        <img src="/Media/passport.jpg" alt="Sanskar" />
      </div>
    </div>
    <div className="s2">
        <h1>Here is what I can do:</h1>
        <ul>
          <li><strong>Frontend Engineering:</strong>ReactJS, JavaScript (ES6+), HTML5, CSS3, Responsive Web Design, Component Architecture, Frontend-Backend State Sync, JSON Data Modeling</li>
          <li><strong>Backend Engineering:</strong>Python, FastAPI, RESTful APIs, API Validation, Error Logging, Linux/Ubuntu, C++ (OOP)</li>
          <li><strong>Frontend Engineering:</strong>ReactJS, JavaScript (ES6+), HTML5, CSS3, Responsive Web Design, Component Architecture, Frontend-Backend State Sync, JSON Data Modeling</li>
          <li><strong>Frontend Engineering:</strong>ReactJS, JavaScript (ES6+), HTML5, CSS3, Responsive Web Design, Component Architecture, Frontend-Backend State Sync, JSON Data Modeling</li>
        </ul>
      </div>
      <div className='s3'>
        <h1>Experience</h1>
        <h2>Celsior Technologies Ltd.</h2>
        <h3>Data Science Intern | Hyderabad | March 2026 - Present</h3>
        <ul>
          <li>Built and refined Python and SQL data-processing workflows for schema validation, document chunking, and embedding pipelines powering interactive Q&A retrieval systems.</li>
          <li>Collaborated on backend API integration, ReactJS/REST API application workflows, and root-cause debugging in Linux environments using Git and GitHub.</li>
        </ul>
      </div>
    </>
  );
}
