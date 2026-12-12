# Portfolio starter (Astro + React)

## Run
    npm install
    npm run dev

## Customize
- Photo: drop `me.jpg` into `public/` and set `image: '/me.jpg'`
- CV: put `cv.pdf` into `public/`
- Colors: CSS variables at the top of `src/styles/global.css`
- Shared text, links and skills: `src/data/site.ts`
- Case studies: one Markdown file per project in `src/content/projects/` (the page and the card appear automatically)

## Deploy on Cloudflare Pages
1. Push to GitHub.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.

## Contact form (Cloudflare Worker)
`functions/api/contact.js` is a Pages Function, which runs as a Worker on the same deploy. It validates the message and emails it to you through Resend.
1. Create a free account at resend.com and an API key.
2. In Cloudflare: your Pages project > Settings > Variables and Secrets. Add `RESEND_API_KEY` (secret) and `CONTACT_TO` (your email). Optionally add `CONTACT_FROM` once you verify a domain in Resend.
3. Redeploy. Without a verified domain, Resend only delivers to the email you signed up with, which is fine for this.
Local test: copy `.dev.vars.example` to `.dev.vars`, fill it in, then run `npm run cf:dev`.
