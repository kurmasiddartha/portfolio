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

### Vercel

1. Push the repo to GitHub.
2. Import into Vercel — it auto-detects `vercel.json` (sets
   `NITRO_PRESET=vercel`, build command `npm run build`).
3. Click **Deploy**. No env vars required.

### Netlify

1. Push to GitHub and import into Netlify.
2. `netlify.toml` configures `NITRO_PRESET=netlify` and the build command.

## Contact form

The contact form posts to [FormSubmit](https://formsubmit.co) and delivers
messages straight to `kurmasiddartha0401@gmail.com` — no signup, no API keys.

**One-time activation (required after first deploy):**

1. Open the deployed site and submit the contact form once with any test data.
2. FormSubmit will email you a confirmation link — click it.
3. All future submissions will land in your Gmail inbox.