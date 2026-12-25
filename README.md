# Raksha D O — Personal Portfolio (`RAKSHA D O`)

A modern dark AI/ML and Full-Stack Developer portfolio for **Raksha D O**, combining a deep navy engineering aesthetic with structured numbered sections and bespoke neural/system illustrations.

---

## Design Theme & Palette

- **Concept:** Premium Dark AI Developer Portfolio (with abstract neural-network hero geometry — no profile photo)
- **Palette:**
  - Main background: `#050914`
  - Secondary background: `#080D1B`
  - Card background: `#0D1628`
  - Purple accent: `#762BFF`
  - Blue accent: `#3678FF`
  - Cyan accent: `#13C9E8`
  - Primary text: `#F4F6FF`
  - Secondary text: `#AAB4C8`
- **Typography:**
  - Headings: `Space Grotesk`
  - Body: `Inter`
  - Monospace indices & metadata: `JetBrains Mono`

---

## Technology Stack

- **React 19** + **Vite 7**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide React**

---

## Project Structure

```text
Raksha-Portfolio/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   └── README.txt          # Instructions for adding a real portrait photo
│   │   └── illustrations/
│   │       └── ProjectIllustrations.jsx
│   ├── components/
│   │   ├── ExperienceTimeline.jsx
│   │   ├── Footer.jsx
│   │   ├── MotionWrapper.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectShowcase.jsx
│   │   ├── SectionHeading.jsx
│   │   └── SkillGroups.jsx
│   ├── data/
│   │   ├── experience.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   └── useActiveSection.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

---

## Updating Personal Details & Assets

All content is separated cleanly into `src/data/`:

- **Resume Button:** Set `profile.resumeUrl` in `src/data/profile.js` to a real PDF path or verified URL to automatically reveal the Resume button in the Navbar and mobile menu.
- **Email Address:** Set `profile.social.email` in `src/data/profile.js` to automatically reveal email links in the Contact section and Footer.
- **Education Details:** Populate optional fields (`institution`, `location`, `period`, `score`, `coursework`) inside `profile.education` in `src/data/profile.js`.
- **Certifications & Achievements:** Add verified entries to `profile.certifications` or `profile.achievements` in `src/data/profile.js`. Empty arrays automatically keep those sections and navigation links hidden.
- **Project Links:** Update `githubUrl` / `liveDemoUrl` in `src/data/projects.js` once verified URLs are available (for example, `DataSpark Assistant`).

---

## GitHub Upload Instructions

```bash
git init
git add .
git commit -m "Initial commit: Raksha D O editorial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

---

## Vercel Deployment Instructions

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the detected framework preset is **Vite** with:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
6. Every subsequent push to `main` will automatically trigger a new production deployment.
