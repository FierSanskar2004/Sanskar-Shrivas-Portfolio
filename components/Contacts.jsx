import { useEffect, useRef, useState } from 'react';
import ContactCard from './ContactCard';
import '../src/Substylers/contact.css';

const EMAIL = 'sanskars@zohomail.in';

const WAVE_HEIGHTS = [7, 12, 20, 11, 26, 16, 9, 22, 14, 8, 18, 12, 24, 13, 7];

export default function Contacts() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const legacyCopy = () => {
    const area = document.createElement('textarea');
    area.value = EMAIL;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  };

  const showCopied = () => {
    setCopied(true);
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopy = async () => {
    let copiedOk = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }
    if (!copiedOk) {
      try {
        copiedOk = legacyCopy();
      } catch {
        copiedOk = false;
      }
    }
    if (copiedOk) showCopied();
  };

  return (
    <div className="contact-page">
      <section className="contact-layout">
        <div className="contact-left">
          <span className="status-pill">
            <span className="dot" />
            Let&apos;s connect on a call or message
          </span>
          <h1>Get in Touch</h1>
          <p className="contact-subtext">
            Have an opening, a freelance project, or just want to chat
            full-stack? Ring me up or drop a message.
          </p>

          <div className="contact-cards">
            <ContactCard
              icon="mail"
              label="Email"
              value={EMAIL}
              actionLabel="Copy"
              actionIcon="copy"
              onClick={handleCopy}
              copied={copied}
            />
            <ContactCard
              icon="phone"
              label="Phone"
              value="+91 7416265261"
              actionLabel="Call"
              actionIcon="call"
              href="tel:+917416265261"
            />
            <ContactCard
              icon="linkedin"
              label="LinkedIn"
              value="Sanskar Shrivas"
              actionLabel="Connect"
              actionIcon="external"
              href="https://www.linkedin.com/in/sanskar-shrivas/"
            />
            <ContactCard
              icon="github"
              label="GitHub"
              value="FierSanskar2004"
              actionLabel="View Profile"
              actionIcon="external"
              href="https://github.com/FierSanskar2004"
            />
          </div>

          <p className="contact-note">
            Available for Software Engineering &amp; Fullstack Internships.
            Based in Hyderabad.
          </p>
        </div>

        <div className="contact-right">
          <div className="hud-scene contact-hud">
            <div className="hud-orbit orbit-a" />
            <div className="hud-orbit orbit-b" />

            <div className="audio-wave wave-left" aria-hidden="true">
              {WAVE_HEIGHTS.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}px`, animationDelay: `${index * 0.09}s` }}
                />
              ))}
            </div>

            <div className="hex-frame hud-large">
              <div className="hex-inner">
                <img
                  src={`${import.meta.env.BASE_URL}Media/contact.png`}
                  alt="Sanskar Shrivas holding a vintage rotary telephone"
                  className="contact-portrait"
                />
              </div>
            </div>

            <div className="audio-wave wave-right" aria-hidden="true">
              {[...WAVE_HEIGHTS].reverse().map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}px`, animationDelay: `${index * 0.11}s` }}
                />
              ))}
            </div>

            <span className="float-badge contact-badge badge-line">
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
              On the Line &middot; Hyderabad
            </span>
            <span className="float-badge contact-badge badge-connected">
              <span className="badge-dot" />
              Connected &middot; 24/7 Digital Hub
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
