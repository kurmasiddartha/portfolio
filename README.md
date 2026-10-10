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

## Deploy

Deployable on **Vercel** or **Netlify** out of the box.

### Vercel

1. Push the repo to GitHub.
2. Import into Vercel — it auto-detects `vercel.json` (build command `npm run build`).
3. Add the `RESEND_API_KEY` environment variable in Vercel before deploying.
   For the Lovable preview, keep the key in the project's secure Secrets settings.
4. Click **Deploy**.

### Netlify

1. Push to GitHub and import into Netlify.
2. `netlify.toml` configures `NITRO_PRESET=netlify` and the build command.

## Contact form

The contact form sends messages through [Resend](https://resend.com) to
`kurmasiddartha0401@gmail.com`. The Resend API key is used only on the server;
do not put it in browser code or commit it to the repository. Messages include
the visitor's address as Reply-To so you can respond directly.

The current sender is Resend's `onboarding@resend.dev` test sender. Resend only
allows this sender to deliver to the email address that owns the Resend account.
To send messages to other inboxes reliably, verify a domain you own in Resend
and change the server-side sender to an address on that domain. A successful
form response means Resend accepted the request; it does not guarantee final
inbox delivery.