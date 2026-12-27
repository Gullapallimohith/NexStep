# NexStep

**NexStep** (`nextstep`) is an interactive student career-readiness and skill-navigation web application built with React, TypeScript, Vite, and Tailwind CSS. It helps computer science and engineering students track skill gaps, complete guided career challenges, optimize resumes for ATS compatibility, practice interviews, and match with internship and full-time opportunities.

---

## Core Features

- **Dashboard & What-If Readiness Simulator (`/dashboard`)**
  - Tracks overall readiness score, career XP, streaks, campus rank, and daily task checklists persisted in `localStorage`.
  - Includes an interactive **What-If Skills** simulator showing projected readiness improvements when completing high-impact skills and projects.
- **Career Discovery & Career GPS (`/career-discovery`, `/career-gps`)**
  - Interactive multi-step career assessment to align target roles with interests and technical strengths.
  - Phased **Career GPS** roadmap covering *Foundation*, *Close Your Skill Gaps*, *Build Proof*, and *Get Interview Ready*.
- **Skills & Skill Journeys (`/skills`, `/skills/:skillId`)**
  - Tracks verified and unverified skills across `Frontend`, `Backend`, `Database`, `Cloud`, `DevOps`, `Testing`, and `Soft Skills`, along with impact priority and estimated learning time.
- **Learn & Practice (`/learn`, `/practice`)**
  - Curated learning modules and hands-on coding/debugging exercises targeted at high-impact skill gaps.
- **Career & Campus Challenges (`/career-challenges`, `/campus-challenges`)**
  - Multi-day technical, resume, interview, and career challenges with step-by-step tracking, XP rewards, readiness boosts, and a campus leaderboard with achievements.
- **Opportunities & Job Matching (`/opportunities`, `/opportunities/:id`)**
  - Internship and full-time job explorer with dynamic match percentages calculated against verified student skills (`calculateJobMatch`).
- **Resume Studio & ATS Editor (`/resume`, `/resume/edit`)**
  - Multi-template resume builder (`Modern`, `Minimal`, `Professional`, `Tech`) with local ATS scoring (`calculateATSScore`), keyword matching, and bullet-point enhancement suggestions.
- **Interview Prep, Portfolio & Profile (`/interview`, `/portfolio`, `/profile`)**
  - Mock technical/behavioral interview simulator, company-specific prep targets, project proof showcase, and an interactive `ProjectGeneratorModal` with 7-day build roadmaps.
- **AI Career Coach**
  - Built-in floating assistant (`AiCareerCoach`) offering instant guidance based on current student skill gaps, challenge progress, and target career benchmarks.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | React 19, TypeScript 6, Vite 8 |
| **Routing** | React Router DOM 7 |
| **Styling & UI** | Tailwind CSS 4, `clsx`, `tailwind-merge`, Lucide React |
| **Charts** | Recharts 3 |
| **Linting** | Oxlint (`oxlint`) |

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the Vite development server (default: http://localhost:5173)
npm run dev

# Type-check and build for production
npm run build

# Run Oxlint static checks
npm run lint

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
NEXTSTEP/
├── public/                 # Static assets (favicon, icons)
├── src/
│   ├── assets/             # Bundled images & SVGs
│   ├── components/         # Layout shell, AI Career Coach, modals
│   ├── data/               # Mock student, job, course & challenge datasets
│   ├── hooks/              # Custom hooks (useLocalStorage, useChallenges)
│   ├── lib/                # Utility helpers (cn)
│   ├── pages/              # Route views (Dashboard, CareerGPS, ResumeStudio, etc.)
│   ├── types/              # TypeScript interfaces & domain models
│   ├── utils/              # Core matching, ATS scoring & suggestion logic
│   ├── App.tsx             # Application router and state initialization
│   └── main.tsx            # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Notes

- Application data is initialized client-side from `src/data/mockData.ts` and persisted locally in browser `localStorage` without requiring a backend server or external API keys.
- Sensitive files (`.env*` excluding `.env.example`, keys, databases, logs, and build artifacts) are excluded via `.gitignore`.
