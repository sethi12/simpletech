# SimpleTech Payments — Corporate Website

Static corporate website for **SimpleTech Payments**, a payment technology and POS solutions company serving businesses across Canada.

## Tech Stack

- **Framework:** Next.js (App Router, `output: 'export'`)
- **Language:** JavaScript ES6+ / JSX
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Gallery:** Swiper
- **Forms:** React Hook Form + Zod (`mailto:` static submission)

## Development

```bash
npm install
npm run dev
```

## Static Build

```bash
npm run build
```

The static website is generated into the `out/` directory and can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, AWS S3, GitHub Pages, or Nginx).

## Updating Content

- **Products & Categories:** Edit `src/data/products.js`
- **Contact Info, Email & Navigation:** Edit `src/config/site.js`
- **Industry Solutions:** Edit `src/data/solutions.js`
- **Services:** Edit `src/data/services.js`
