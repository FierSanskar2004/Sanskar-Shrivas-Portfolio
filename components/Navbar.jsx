import { NavLink, Link } from 'react-router-dom';

export const RESUME_URL = 'YOUR_RESUME_LINK_HERE';

function AtomIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

export default function Navbar() {
  const navClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Primary navigation">
        <Link to="/" className="brand" aria-label="Sanskar Shrivas — Home">
          <AtomIcon />
          <span>Sanskar Shrivas</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/projects" className={navClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact Me
          </NavLink>
          <a
            className="resume-btn"
            href={'https://drive.google.com/file/d/1m51A3lWcAmhdWTBO2Vy15OLs17iPg13W/view?usp=drive_link'}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
