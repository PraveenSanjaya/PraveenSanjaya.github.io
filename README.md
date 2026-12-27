# Praveen Sanjaya Perera — Developer Portfolio

Personal software engineering portfolio built with **Next.js (App Router, Static Export)**, **TypeScript**, and **Tailwind CSS**, hosted on GitHub Pages at **https://praveensanjaya.github.io**.

## Stack
- **Framework:** Next.js 15 (`output: "export"`) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React & verified `skillicons.dev` SVGs

## Project Structure
```text
src/
  app/
    globals.css        # Theme variables and utility classes
    icon.svg           # Portfolio favicon
    layout.tsx         # Fonts (Inter, JetBrains Mono) and SEO metadata
    page.tsx           # Landing page assembly
  components/
    Navbar.tsx
    Hero.tsx
    AboutSection.tsx
    SkillsSection.tsx
    ProjectsSection.tsx
    EducationExperience.tsx
    ContactSection.tsx
    Footer.tsx
  data/
    profile.ts         # Name, bio, social links, CV path, learning goals
    skills.ts          # 12 categorized skill groups
    projects.ts        # Featured + additional academic project entries
    education.ts       # SLIIT degree, coursework, project experience
public/
  cv/                  # Downloadable CV PDF
  images/projects/     # Project screenshots & architecture preview SVGs
.github/workflows/
  deploy.yml           # GitHub Pages automated build & deploy
```

## Local Development
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # Generates static site in ./out
```

## Updating Content Later
- **Add or edit projects:** Update `PROJECTS` in `src/data/projects.ts` and drop any screenshot into `public/images/projects/`.
- **Update skills:** Edit `SKILL_CATEGORIES` in `src/data/skills.ts`.
- **Replace CV PDF:** Replace `public/cv/Praveen_Sanjaya_Perera_CV.pdf` (keep the same filename or update `cvPath` in `src/data/profile.ts`).
- **Replace profile initials with a photo:** Add your portrait to `public/images/profile.jpg` and render an `<img>` inside `src/components/Hero.tsx`.
- **Update contact links:** Edit `PROFILE` in `src/data/profile.ts`.

## Deployment
- **GitHub Pages (configured):** Pushing to `main` triggers `.github/workflows/deploy.yml` and publishes `./out` to `https://praveensanjaya.github.io`.
- **Vercel (alternative):** Connect this GitHub repository in Vercel; the static Next.js build works without extra configuration or environment variables.
