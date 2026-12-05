# Harish Sanitation Group — Brand Showcase Website

Modern Next.js App Router website for **Harish Sanitation Group** (*Serving You With Integrity Since '89*), featuring an interactive GSAP lighting hero, directional scroll transitions, animated partner showcases, About story pages, and an SMTP-backed Contact form.

## Tech Stack

- **Framework**: Next.js `16.5.0` (App Router + Turbopack)
- **UI & Styling**: React `19`, TypeScript `5`, Tailwind CSS `4`
- **Animations**: GSAP + ScrollTrigger, custom IntersectionObserver `ScrollReveal` & `TypewriterParagraphs`
- **Email Delivery**: Nodemailer (`POST /api/contact`)

## Pages & Routes

- **`/` ([src/app/page.tsx](src/app/page.tsx))**:
  - **Hero Section**: Scroll-driven lighting reveal over a dark-to-lit living room scene with top-left brand logo and `About` / `Contact Us` navigation.
  - **Spaces Section**: 9 core solution categories (`Water Filtration`, `Pumps`, `Heating Solutions`, `Plumbing`, `Electric Appliances`, `Kitchen`, `Tile Adhesive & Chemicals`, `Domestic & Industrial Valves`, `Manholes & Drainages`).
  - **Stats Section**: Animated 60-tick dial counters (`4K PRODUCTS`).
  - **Partners Timeline**: 7 brand showcases (`Astral Pipes`, `Jasper`, `A. O. Smith`, `Grundfos`, `KAN-therm`, `Aquini`, `Crompton`) with B&W-to-color hover swaps and typewriter descriptions.
  - **What Sets The Essence Apart**: 6 core value pillars paired with custom icons.
  - **Logo Marquee & Footer**: Dual-direction 12-brand logo marquee and branded `#E2762B` footer.
- **`/about` ([src/app/about/page.tsx](src/app/about/page.tsx))**:
  - *The Origin of Our Essence* (since 1989) and *Director's Notes on Essence* (Harish Thakur, Managing Director) with directional scroll transitions and typewriter paragraphs.
- **`/contact` ([src/app/contact/page.tsx](src/app/contact/page.tsx))**:
  - Single-viewport Contact page with an inquiry form connected to `/api/contact` and an embedded Google Map.
- **`/api/contact` ([src/app/api/contact/route.ts](src/app/api/contact/route.ts))**:
  - Validates contact submissions and sends formatted HTML + text emails via SMTP to both the business owner and the inquiring customer.

## Environment Variables

Create a `.env.local` file in the project root (already ignored by `.gitignore`) using the following keys:

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=your-email@example.com
SMTP_PASS=your-smtp-password
```

## Available Scripts

```bash
# Start development server (http://localhost:3000)
npm run dev

# Run ESLint checks
npm run lint

# Create production build
npm run build

# Start production server
npm run start

# Run Next.js smoke tests against the production build (runs after `npm run build`)
npm run test:smoke
```
