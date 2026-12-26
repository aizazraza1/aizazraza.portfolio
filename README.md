# Aizaz Raza portfolio

Astro, GSAP and Lenis. Static pages plus one Vercel function for the contact form.

    npm install
    npm run dev      # http://localhost:4321
    npm run build

## Where things are

- `src/data/site.js`: all text, projects and links. Add a project here and put its 1280px wide screenshot in `public/work/`.
- `src/data/cases.js`: the case studies at `/work/<name>`. Images and videos are in `public/case/<name>/`
- `src/pages/`: home, work, case study template, privacy, 404
- `src/scripts/main.js`: loader and all animation
- `src/styles/global.css`: colors, type, layout
- `api/contact.js`: sends the form by email

## Deploy on Vercel

1. Push this folder to GitHub and import the repository in Vercel. It detects Astro by itself.
2. Make a free account at resend.com and create an API key.
3. In Vercel, under Settings > Environment Variables, add `RESEND_API_KEY` and `CONTACT_EMAIL` (the inbox that gets the messages; until you verify a domain in Resend, it must be the email of your Resend account).
4. Redeploy and send yourself a test message.

The form does not work with `npm run dev`. Use `npx vercel dev` to test it locally.
