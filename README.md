<div align="center">

# Saumy Chaurasia — Portfolio

**Software Developer · B.Tech CSE @ SRMCEM · Full-Stack, Applied AI & Offline-First Web Apps**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[GitHub](https://github.com/saumy-chaurasia) · [LinkedIn](https://www.linkedin.com/in/saumy-chaurasia/) · [Email](mailto:chaurasiasaumy1616@gmail.com)

</div>

---

## Overview

An interactive personal portfolio showcasing my featured software projects, technical skills, campus leadership, and achievements. Built with React, TypeScript, Vite, and Tailwind CSS, it opens with a scroll-driven canvas mosaic portrait that transitions through a project showcase tunnel into a structured portfolio with dark/light theming and live client-side content editing.

---

## Key Features

- **Interactive Mosaic Portrait Hero** — HTML5 Canvas particle portrait sampled from a photo with subtle starfield twinkle, cursor repulsion physics, scroll-scrubbed explosion/tunnel transitions into featured projects, and `prefers-reduced-motion` support.
- **Featured Project Showcase & Case-Study Modals** — Inline auto-playing demo video previews and detailed modals covering project role, problem/challenge, features, outcome, metrics, and repository links.
- **Skills, Experience & Achievements** — Organized breakdowns across programming languages, web technologies, databases & applied AI, B.Tech CSE education, leadership roles, hackathons, and certifications.
- **Adaptive Dark & Light Theme** — Smooth theme toggle persisted across sessions via `localStorage`.
- **Smart Sticky Navigation** — Header remains hidden during the hero tunnel and slides into view once you enter the portfolio sections, with responsive mobile navigation.
- **Contact & Local Inquiry Inbox** — One-click email copy, direct social/contact cards, and an inquiry form that stores submissions locally in `localStorage`.
- **Live Content Editor Drawer** — Built-in client-side drawer to edit profile details, manage projects (add/edit/delete), review saved inquiries, toggle themes, or reset back to defaults.

---

## Featured Projects

| Project | Category | Summary | Source |
| :--- | :--- | :--- | :--- |
| **K4kissan** | Full-Stack · SIH 2026 | Direct farmer/FPO-to-bulk-buyer B2B marketplace with price transparency, logistics matching, and guided assistance. | [Repo](https://github.com/saumy-chaurasia/K4kissan) |
| **MediLens AI** | AI / ML | Prescription scanner built with Python, Flask, MySQL, OpenCV, and Tesseract OCR to produce plain-language explanations and daily medication schedules. | [Repo](https://github.com/saumy-chaurasia/MedScan-Ai) |
| **Dukan-Dost** | Web · Offline-First | Lightweight TypeScript inventory web app powered by IndexedDB with instant sales logging, multi-unit tracking, Hindi/English switching, and WhatsApp reorder integration. | [Repo](https://github.com/saumy-chaurasia/Dukan-Dost) |

---

## Tech Stack

- **Core:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), DM Sans / Playfair Display / JetBrains Mono
- **Icons & Graphics:** `lucide-react`, `react-icons`, HTML5 Canvas API
- **Persistence:** Browser `localStorage` (theme preference, customized portfolio content, and contact inquiries)

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (or **Bun**, since `bun.lock` is included)

### Installation

```bash
git clone https://github.com/saumy-chaurasia/Portfolio.git
cd Portfolio
npm install
```

### Development

```bash
npm run dev
```

Vite starts the development server on `http://localhost:3000`.

### Production Build & Preview

```bash
npm run build
npm run preview
```

> **Note:** A custom Vite build plugin in `vite.config.ts` copies `src/assets/` into `dist/src/assets/` so static root-relative image paths resolve cleanly in production builds.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite dev server on port `3000` |
| `npm run build` | Bundle the app for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist/` and `server.js`) |

---

## Project Structure

```text
Portfolio/
├── public/
│   └── assets/aistudio/         # Portrait media, video demos, and poster images
├── src/
│   ├── assets/images/           # Project thumbnails and visual assets
│   ├── components/
│   │   ├── ContactSection.tsx   # Contact cards, copy-email action, and inquiry form
│   │   ├── EditorDrawer.tsx     # Live client-side profile/project editor & inbox
│   │   ├── MosaicIntroHero.tsx  # Canvas mosaic portrait & scroll tunnel hero
│   │   ├── Navbar.tsx           # Scroll-aware header, theme toggle, mobile menu
│   │   ├── ProjectModal.tsx     # Detailed project case-study modal
│   │   ├── SafeImage.tsx        # Image wrapper with graceful fallback handling
│   │   ├── ScrollScrubVideo.tsx # Scroll-linked video playback component
│   │   └── SpecimenVisual.tsx   # Stylized visual card for specimen projects
│   ├── data/
│   │   └── defaultPortfolio.ts  # Default profile, skills, experience & projects
│   ├── types/
│   │   └── portfolio.ts         # Shared TypeScript interfaces
│   ├── App.tsx                  # Main layout, state management, and persistence
│   ├── index.css                # Tailwind CSS v4 styles and theme tokens
│   └── main.tsx                 # React entry point
├── index.html                   # HTML shell, SEO/OG metadata, and Google Fonts
├── package.json                 # Dependencies and npm scripts
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite config & static asset copy plugin
```

---

## Customizing Content

All default portfolio data (bio, education, skills, leadership roles, achievements, projects, and social links) lives in [`src/data/defaultPortfolio.ts`](src/data/defaultPortfolio.ts).

You can update content in two ways:
1. **In source code:** Edit `DEFAULT_PORTFOLIO_DATA` in `src/data/defaultPortfolio.ts` to change what new visitors see by default.
2. **In the browser:** Use the built-in **Editor Drawer** to test edits live—changes and contact inquiries persist locally in `localStorage` under `saumy_chaurasia_portfolio_v4` and `saumy_chaurasia_inquiries_v4`.

---

## Contact

**Saumy Chaurasia** — Lucknow, Uttar Pradesh

- **Email:** [chaurasiasaumy1616@gmail.com](mailto:chaurasiasaumy1616@gmail.com)
- **GitHub:** [github.com/saumy-chaurasia](https://github.com/saumy-chaurasia)
- **LinkedIn:** [linkedin.com/in/saumy-chaurasia](https://www.linkedin.com/in/saumy-chaurasia/)

---

<div align="center">
  <sub>Built with React, TypeScript, Vite & Tailwind CSS · Open to internships, hackathons & freelance collaborations.</sub>
</div>
