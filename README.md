# Sanskar Shrivas - Portfolio

A polished personal portfolio website built with **React 19**, **Vite 8**, and **React Router DOM**. 

## Live Demo

Visit the deployed site at: [https://fiersanskar2004.github.io/Sanskar-Shrivas-Portfolio/](https://fiersanskar2004.github.io/Sanskar-Shrivas-Portfolio/src)

## Overview

This project was polished to match the design specifications from the Instruction folder, featuring:

- **Deep blue theme** (`#020817` → `#051336`) with pure white/emerald accents (`#10B981` / `#00E676`)
- **React Router** client-side routing with a persistent glassmorphic top navigation bar
- **Three fully styled pages**: Home, Projects, and Contact Me
- **Responsive design** working from mobile (375px) to desktop (1440px)

## Pages

### Home (`/`)

- Status pill: `• Open to Frontend & Fullstack Internship Roles`
- Hero heading: `Hi, I'm Sanskar Shrivas`
- Typed.js-animated subtitle cycling between `Software Engineer` and `Fullstack Developer`
- Education tag: `B.Tech CSE Graduate, Batch of 2026 · GITAM Hyderabad`
- Bio paragraph with CTA buttons: `Explore Projects →` and `Get in Touch`
- Hexagonal HUD portrait with floating badges: `Based in Hyderabad` and `React · Python`
- 2×2 skill card grid (Frontend, Backend, DBMS & Data, Tools & Environments)
- Experience (`Celsior Technologies Ltd.`, Data Science Intern) and Education (`GITAM`) sections

### Projects (`/projects`)

- Horizontal carousel with featured `Banking ETL Pipeline` card and 5 additional slides
- Carousel controls: circular arrow buttons (`<` `>`), pagination dots, and keyboard navigation (ArrowLeft/ArrowRight)
- Each slide shows: project name, tech-stack pills, description, and a status badge or GitHub/Live links
- Projects include:
  1. **Banking ETL Pipeline** — Confidential • Internal Enterprise Pipeline
  2. **Cuidmo — Healthcare RAG Model** — Research Project • Healthcare RAG (image: `cuidmo.jpeg`)
  3. **Sanskar Shrivas — Portfolio Website** — Portfolio • Open Source

### Contact Me (`/contact`)

- Status pill: `• Let's connect on a call or message`
- Heading: `Get in Touch`
- Subtext: `Have an opening, a freelance project, or just want to chat full-stack?`
- Four contact cards with actions:
  - **Email** — Copy to clipboard with feedback
  - **Phone** — `tel:+917416265261` click-to-call
  - **LinkedIn** — Opens `https://www.linkedin.com/in/sanskar-shrivas/`
  - **GitHub** — Opens `https://github.com/FierSanskar2004`
- Right column: hexagonal HUD portrait with rotary telephone, audio waveforms, and badges (`On the Line • Hyderabad`, `Connected • 24/7 Digital Hub`)

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router DOM, typed.js
- **Styling**: Custom CSS (no Tailwind — pure CSS with CSS variables for the deep-blue theme)
- **Animations**: typed.js for hero role titles, CSS keyframes for HUD orbits and waveforms
- **Build**: `vite build` outputs to `dist/`

## Runtime versions

This project uses Node.js **26.15.0** and npm **12.2.3**. The versions are pinned in `.nvmrc` and `package.json`, and npm enforces them during dependency installation.

With nvm, run:

```bash
nvm install
nvm use
npm install --global npm@12.2.3
npm ci
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run site` | Start Vite dev server (defaults to port 8080) |
| `npm run build` | Generate production build in `dist/` |
| `npm run lint` | Run ESLint |

## Deployment

This project is configured for GitHub Pages deployment. The `.github/workflows/deploy.yml` workflow builds the site and deploys to `gh-pages` branch. Ensure your `package.json` has the correct `homepage` field, or configure the workflow to match your repository name.

## License

MIT
