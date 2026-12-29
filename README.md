# Kartik Kuhar: portfolio

My portfolio: who I am, where I've worked, and the projects I'm proudest of, with a case study on Bahi, my offline-first billing app for wholesalers.

Next.js 16 (App Router) and Tailwind CSS 4, exported as a static site. The first screen is a row of folders you can
drag; each opens into its project page. Light by default, with a dark theme. All content lives in `lib/data.ts`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Set `NEXT_PUBLIC_SITE_URL` to the final address before building so the sitemap, canonical links and social
previews point to the right place.
