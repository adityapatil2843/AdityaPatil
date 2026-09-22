# Aditya Patil — Personal Portfolio & Engineering Platform

A production-quality personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

The project features a **Classic Tech + 90s Digital Interface** design system combining vintage computing aesthetics (CRT scanlines, phosphor glow, terminal frames, ASCII diagnostics) with modern full-stack performance, mobile-first responsiveness, and accessibility.

---

## 🚀 Multi-Phase Development Roadmap

This project is engineered in five distinct, modular phases:

```text
PHASE 1 (Current)
Next.js 16 Frontend + Modular Mock Data + Vercel Deployment

PHASE 2 (Future)
Express.js REST API + MongoDB Database Integration

PHASE 3 (Future)
Cloudinary CDN Asset Storage & Multer Upload Pipeline

PHASE 4 (Future)
Admin Control Panel & Full CRUD Operations (Projects, Skills, Experience)

PHASE 5 (Future)
Secure Authentication (JWT, Email OTP Verification, Password Reset)
```

> **Note**: Phase 1 is completely self-contained. The data layer is abstracted behind `src/services/portfolioService.ts`, allowing seamless transition to Phase 2 REST API endpoints with zero component refactoring.

---

## 🛠️ Technology Stack (Phase 1)

* **Framework**: Next.js 16.3 (App Router, Server & Client Components)
* **Library**: React 19.2
* **Language**: TypeScript (Strict typing)
* **Styling**: Tailwind CSS v4 + Vanilla CSS Design Tokens
* **Theming**: `next-themes` (Default CRT Dark Phosphor + Paper Light Terminal)
* **Icons**: `lucide-react`
* **Utilities**: `clsx`, `tailwind-merge`
* **Deployment**: Optimized for Vercel

---

## 📁 Project Structure

```text
client/
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout with HUD & Providers
│   │   ├── page.tsx              # Home console (Hero, About, Projects, Skills, CTA)
│   │   ├── globals.css           # 90s retro-tech design tokens & scanlines
│   │   ├── about/page.tsx        # Biography & engineering philosophy
│   │   ├── projects/page.tsx     # Filterable project showcase
│   │   ├── experience/page.tsx   # Experience & education timeline
│   │   ├── skills/page.tsx       # Categorized competency matrix
│   │   ├── contact/page.tsx      # Terminal contact dispatch hub
│   │   ├── not-found.tsx         # 404 System Error Terminal
│   │   ├── loading.tsx           # BIOS / Boot progress loader
│   │   ├── robots.ts             # SEO robots rules
│   │   └── sitemap.ts            # Dynamic sitemap generator
│   │
│   ├── components/
│   │   ├── layout/               # Navbar, MobileMenu, Footer, SystemStatusBar
│   │   ├── home/                 # Hero, HeroTerminalVisual, AboutPreview, etc.
│   │   ├── projects/             # ProjectCard, ProjectFilter, ProjectGrid
│   │   ├── experience/           # TimelineItem, EducationItem
│   │   ├── skills/               # SkillCategoryCard
│   │   ├── contact/              # ContactFormUI, ContactDetails
│   │   ├── ui/                   # Button, Badge, Container, TerminalWindow, etc.
│   │   └── providers/            # ThemeProvider
│   │
│   ├── data/                     # Centralized typed mock data stores
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── education.ts
│   │   └── socialLinks.ts
│   │
│   ├── types/                    # Strict TypeScript definitions
│   │   ├── profile.ts
│   │   ├── project.ts
│   │   ├── skill.ts
│   │   ├── experience.ts
│   │   ├── education.ts
│   │   └── social.ts
│   │
│   ├── services/                 # Future-proof data access layer
│   │   └── portfolioService.ts
│   │
│   ├── hooks/                    # Custom React hooks (useMounted, useMediaQuery)
│   └── lib/                      # Utilities & Site Constants
│
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## ⚡ Getting Started Locally

### Prerequisites

* Node.js 18.18+ or 20+
* npm, pnpm, or yarn

### Installation

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the portfolio.

---

## 📦 Production Build

To verify and generate the production bundle:

```bash
npm run build
npm run start
```

---

## 🚢 Vercel Deployment

1. Push your code to your GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. Set the **Root Directory** to `client`.
4. Deploy! Vercel automatically handles Next.js App Router static and dynamic builds.

---

## 📜 License

Created with pride by **Aditya Patil**. All rights reserved.
