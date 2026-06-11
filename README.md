# Kurma Siddartha — Personal Portfolio

A premium, 3D-inspired personal portfolio built with **React + Vite** using
**vanilla CSS** (no Tailwind / UI frameworks).

## Run locally

```bash
npm install
npm run dev
```

Then open the URL printed in your terminal.

## Build for production

```bash
npm run build
```

## Project structure

```
src/
  components/        # Navbar, Hero, About, Education, Skills, Projects,
                     # Certifications, Achievements, Contact, Footer, Portfolio
  data/              # skills.js, projects.js, certifications.js, achievements.js
  styles/portfolio.css
  routes/index.tsx   # mounts <Portfolio />
public/MyResume.pdf  # served at /MyResume.pdf (Download Resume button)
```

## Editing content

- Skills → `src/data/skills.js`
- Projects → `src/data/projects.js`
- Certifications → `src/data/certifications.js`
- Achievements → `src/data/achievements.js`
- Hero text / socials → `src/components/Hero.jsx`
- Contact details → `src/components/Contact.jsx`

## EmailJS (Contact form)

Open `src/components/Contact.jsx` and replace:

```
const SERVICE_ID  = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
```

Then:

```bash
npm install @emailjs/browser
```

Uncomment the `emailjs.send(...)` line inside `handleSubmit`.

## Deploy

Deployable on **Vercel** or **Netlify** out of the box.