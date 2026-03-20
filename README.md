

## Project Description – NEDA GROUP LTD Website

### Project Overview

Build a static, professional hospitality career agency website for **NEDA GROUP LTD**.
The company provides **hospitality talent supply, hotel consultancy, staff training, and events & protocol services** to hotels, restaurants, resorts, and event organizers.

This is Phase 1 of the project and must be **static-only** (no backend, no authentication, no database).

---

### Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Hosting target:** Vercel (static-friendly)
* **Data:** Local static data files (no APIs)

---

### Core Requirements

* Use **Next.js App Router** with `src/` directory.
* Follow a **clean, scalable folder structure** suitable for future backend expansion.
* All pages must be **static server components**.
* No API routes, no forms handling on backend, no database connections.
* Use reusable components for layout and sections.
* Navigation and services must be driven from **static data files**.

---


### Content Guidelines

* Tone: **Professional, hospitality-focused, clear, and trustworthy**
* Avoid buzzwords like “world-class” or “industry leader” unless factual.
* Content must clearly explain:

  * Who the service is for
  * What problem it solves
  * How engagement works
* No placeholder “lorem ipsum” in final pages.

---

### Design Guidelines

* Clean, modern, **hospitality-luxury aesthetic**
* Minimal animations
* Neutral, elegant color palette
* Prioritize readability and clarity
* Use section-based layouts (Hero, Services, CTA, etc.)

---

### Component Structure

* Layout components: Navbar, Footer
* Section components: Hero, Services Overview, Why Choose Us, CTA
* UI components: Button, Card, Section Title
* Navigation and services must be sourced from static files (`/data`)

---

### Non-Goals (Do NOT implement)

* No authentication or user accounts
* No admin dashboard
* No job posting system
* No database or Supabase
* No payment integration
* No CMS
* No server-side mutations

---

### Future Readiness

Code should be written in a way that allows **Phase 2** to later add:

* Talent applications
* Admin dashboard
* Database
* Auth

But **none of these are part of this phase**.

---

### Success Criteria

* Clean build with no errors
* Fully static deployment compatible with Vercel
* Clear service communication
* Professional agency-level structure and UI
* Easy to extend later without refactor

---


## 1. FOLDER STRUCTURE

src/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx                 // Home
│   ├── not-found.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   ├── services/
│   │   ├── page.tsx             // Services overview
│   │   ├── talent-supply/
│   │   │   └── page.tsx
│   │   ├── hotel-consultancy/
│   │   │   └── page.tsx
│   │   ├── staff-training/
│   │   │   └── page.tsx
│   │   └── events-protocol/
│   │       └── page.tsx
│   │
│   ├── employers/
│   │   └── page.tsx
│   │
│   ├── talents/
│   │   └── page.tsx
│   │
│   ├── testimonials/
│   │   └── page.tsx
│   │
│   ├── contact/
│   │   └── page.tsx
│   │
│   ├── privacy-policy/
│   │   └── page.tsx
│   │
│   └── terms/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── CTA.tsx
│   │
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ServicesCard.tsx
│   │   └── SectionTitle.tsx
│
├── data/
│   ├── services.ts
│   └── navigation.ts
│
├── styles/
│   └── globals.css
│
└── lib/
    └── utils.ts