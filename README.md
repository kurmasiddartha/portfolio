# Kurma Siddartha — Portfolio

Personal developer portfolio built as a single-page dark Bento grid.

Live site: [kurmasiddartha.vercel.app](https://kurmasiddartha.vercel.app/)

## Tech Stack

- **Framework:** React 19, TanStack Start, TanStack Router
- **Styling:** Tailwind CSS v4
- **Build & Deploy:** Vite 7, Nitro (Vercel preset)
- **Icons & UI:** Lucide React, Radix Dialog, Sonner
- **Contact Form:** Resend via a server-only TanStack `createServerFn`

## Run Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

To lint TypeScript files:

```bash
npm run lint
```

## Project Structure

```text
public/
  favicon.svg                  # Rounded KS favicon
  MyResume.pdf                 # Served at /MyResume.pdf
src/
  components/
    Portfolio.jsx              # Main responsive Bento layout
    ContactModal.jsx           # Contact dialog backed by server-only Resend call
    ui/
      dialog.tsx
      sonner.tsx
  data/
    profile.js                 # Hero bio, availability, links, CP ratings, education
    projects.js                # HireSphere, QuickChat, SkillBridge, TaskFlow
    skills.js                  # 3-column inline Tech Stack data
    certifications.js          # Certifications list (top 2 shown + modal for all 8)
  lib/
    contact.functions.ts       # Server-only sendContactMessage handler
    error-capture.ts
    error-page.ts
    utils.ts
  routes/
    __root.tsx                 # Document shell, metadata, favicon, Toaster
    index.tsx                  # Root route
  styles/
    portfolio.css              # Backdrop grid, viewport layout rules, dark scrollbar
  styles.css                   # Tailwind v4 entry and theme tokens
```

## Updating Content

- Bio, availability, social links, CP ratings, education → `src/data/profile.js`
- Projects and GitHub links → `src/data/projects.js`
- Tech stack rows → `src/data/skills.js`
- Certifications → `src/data/certifications.js`
- Downloadable resume → replace `public/MyResume.pdf`

## Deployment (Vercel)

1. Push changes to the `main` branch on GitHub — Vercel builds automatically using `vercel.json` (`npm run build`).
2. Set `RESEND_API_KEY` in **Vercel → Project Settings → Environment Variables** for the contact form. Never put this key in browser code or commit it to git.

## Contact Form Note

Messages are sent through [Resend](https://resend.com) from a server-only function (`src/lib/contact.functions.ts`) with the visitor's email set as `Reply-To`. It currently uses Resend's default sender (`onboarding@resend.dev`), which only delivers to the email address that owns the Resend account.
