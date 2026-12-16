function ContactIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <polyline points="3.5 7.5 12 13 20.5 7.5" />
      </svg>
    );
  }
  if (name === 'phone') {
    return (
      <svg {...common}>
        <path d="M6.6 3.5h2.6l1.4 4-1.9 1.4a13.5 13.5 0 0 0 6 6l1.4-1.9 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
      </svg>
    );
  }
  if (name === 'linkedin') {
    return (
      <svg {...common}>
        <rect x="4" y="9.5" width="3.4" height="9.5" rx="0.8" />
        <circle cx="5.7" cy="5.6" r="1.8" />
        <path d="M10.8 19V9.5h3.2v1.4a3.8 3.8 0 0 1 3.2-1.6c2.4 0 3.8 1.5 3.8 4.3V19h-3.2v-5c0-1.4-.5-2.3-1.8-2.3-1.2 0-1.8.8-1.8 2.3v5z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 19c-4.5 1.4-4.5-2.3-6.2-2.9m12.4 5.1v-3.4a2.9 2.9 0 0 0-.8-2.3c2.9-.3 5.9-1.4 5.9-6.4a5 5 0 0 0-1.3-3.5 4.7 4.7 0 0 0-.1-3.4s-1-.4-3.4 1.3a11.8 11.8 0 0 0-6.2 0C6.9 1.7 5.9 2.1 5.9 2.1a4.7 4.7 0 0 0-.1 3.4 5 5 0 0 0-1.3 3.5c0 5 3 6.1 5.9 6.4a2.9 2.9 0 0 0-.8 2.3v3.4" />
    </svg>
  );
}

function ActionIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (name === 'copy') {
    return (
      <svg {...common}>
        <rect x="9" y="9" width="10" height="11" rx="2" />
        <path d="M5 15V6a2 2 0 0 1 2-2h8" />
      </svg>
    );
  }
  if (name === 'check') {
    return (
      <svg {...common}>
        <polyline points="4.5 12.5 9.5 17.5 19.5 6.5" />
      </svg>
    );
  }
  if (name === 'call') {
    return (
      <svg {...common}>
        <path d="M6.6 3.5h2.6l1.4 4-1.9 1.4a13.5 13.5 0 0 0 6 6l1.4-1.9 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M14 4h6v6" />
      <path d="M20 4L11 13" />
      <path d="M18 14v4.2a1.8 1.8 0 0 1-1.8 1.8H6.2A1.8 1.8 0 0 1 4.4 18.2V8.6A1.8 1.8 0 0 1 6.2 6.8H10" />
    </svg>
  );
}

export default function ContactCard({
  icon,
  label,
  value,
  actionLabel,
  actionIcon,
  href,
  onClick,
  copied = false,
}) {
  const isExternal = Boolean(href) && href.startsWith('http');

  return (
    <article className="contact-card">
      <span className="contact-icon">
        <ContactIcon name={icon} />
      </span>
      <div className="contact-info">
        <h3>{label}</h3>
        <p>{value}</p>
      </div>
      {href ? (
        <a
          className="contact-action"
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          <ActionIcon name={actionIcon} />
          {actionLabel}
        </a>
      ) : (
        <button
          type="button"
          className={`contact-action${copied ? ' copied' : ''}`}
          onClick={onClick}
          aria-live="polite"
        >
          <ActionIcon name={copied ? 'check' : actionIcon} />
          {copied ? 'Copied!' : actionLabel}
        </button>
      )}
    </article>
  );
}
