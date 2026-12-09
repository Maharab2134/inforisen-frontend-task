# Inforisen — SMM Panel Landing Page

This project is a React implementation of the **Inforisen** dark-mode SMM Panel landing page based on the design reference and guidelines are figma design [https://www.figma.com/design/NIChZk7n6C3YJSTqZdv4od/inforisen-frontend-task---intern-?node-id=1-10747&t=wZLSV7I1GaeFj6rd-0].

---

## Screenshots

> Add your screenshots inside the `screenshots/` folder using the filenames below (or update the paths).

### Hero & Navbar
![Hero Section](./screenshots/hero.png)

### Interactive Platform Services & Payment Orbit
| Platform Showcase | Payment Gateways |
| :---: | :---: |
| ![Platform Tabs](./screenshots/platforms.png) | ![Payment Gateways](./screenshots/payment-gateways.png) |

### Day Mode & Mobile Responsive View
| Day Mode | Mobile View |
| :---: | :---: |
| ![Day Mode](./screenshots/day-mode.png) | ![Mobile View](./screenshots/mobile-view.png) |

---

## What Was Built

I recreated the full landing page structure from top to bottom as a responsive React application:

- **Navbar (`src/components/Navbar.jsx`):** Sticky glassmorphic navigation bar with mobile drawer support and a custom desert-themed Day/Night toggle button.
- **Hero Section (`src/components/Hero.jsx`):** Split layout with headline, offer copy, CTA buttons, ribbed warm-amber arch with micro-dotted continent globe, realistic Mars planet (`mars-planet.png`), analytics card, rising bar chart, and a floating social icon dock.
- **Global Growth & Stats (`src/components/StatsGrid.jsx`):** Two-column intro followed by a 6-card metrics grid.
- **Interactive Platform Services (`src/components/InteractiveTabs.jsx`):** Two-row platform selector covering 13 platforms (Facebook, Instagram, YouTube, LinkedIn, X, TikTok, Telegram, Spotify, SoundCloud, Threads, Discord, Traffic, Shopee) with animated tab switching and showcase content.
- **How It Works (`src/components/FeatureCards.jsx`):** 5-step diamond-textured card grid layered over a custom world map and orbital node backdrop.
- **Payment Methods Orbit (`src/components/OrbitalEcosystem.jsx`):** Concentric elliptical orbit with floating payment badges and glowing orbit dots.
- **Key Features Carousel (`src/components/KeyFeaturesCarousel.jsx`):** 3-card interactive slider covering API Integration, Mass Order, Drip Feed System, and Automated Refill Guard.
- **Story / Bitcoin Spotlight (`src/components/CryptoHighlight.jsx`):** Story section paired with a glowing Bitcoin emblem surrounded by concentric rings and hand-drawn curly arrows.
- **Advantages Matrix (`src/components/ServicesGrid.jsx`):** 3x3 card grid highlighting core service benefits.
- **Accordions (`src/components/AccordionSection.jsx`):** Reusable animated accordion component used for both the "Who Can Benefit" section and the "FAQ" section.
- **Affiliate & Child Panel (`src/components/AffiliateShowcase.jsx`):** Split showcase with floating reseller cards.
- **Trust & Reviews (`src/components/PartnersMarquee.jsx` & `src/components/TestimonialsSection.jsx`):** Google, Trustpilot, and Facebook rating cards, plus a full-bleed client feedback carousel with a progress scrubber.
- **Country Roadmap (`src/components/TimelineRoadmap.jsx`):** Alternating vertical timeline for USA, India, Bangladesh, and UK with U-shaped corner brackets, dotted connectors, and country flags.
- **Blog & Payment Gateways (`src/components/BlogSection.jsx` & `src/components/PaymentPartners.jsx`):** 3-column blog grid and Pay Station / EPS gateway panels with diagonal amber wave tiles and extracted PNG logos (`src/assets/icons/`).
- **Footer (`src/components/Footer.jsx`):** Multi-column navigation links, address/license info, social links, and an outline `Inforisen` watermark behind frosted horizontal glass bands.
- **Day/Night Mode & Custom Icon Loader:** Clicking the Navbar toggle switches between Dark (default) and Light mode (`src/index.css`), and `src/data/iconImages.js` automatically loads `.png`/`.jpg`/`.webp`/`.svg` icons from `src/assets/icons/` (with `rocket-pay.png` separated from the dashboard `rocket` UI icon to avoid collisions).

---

## Why It Was Built This Way

- **Clean Separation of Data and UI:** All text, metrics, FAQs, payment items, and footer links live in `src/data/landingData.js` so components stay small, readable, and easy to update.
- **Reusable Components & Motion Wrappers:** Shared reveal animations, headers, and buttons live in `src/components/MotionPrimitives.jsx`, and `AccordionSection.jsx` handles both accordion sections without duplicating code.
- **Flexible Icon System:** Because original payment and social icon files are often updated later, `src/components/BrandIcons.jsx` and `src/data/iconImages.js` let you drop image files into `src/assets/icons/` to override any built-in SVG without editing component logic.
- **Performance & Accessibility:** `framer-motion` is split into a separate vendor chunk in `vite.config.js`, and animations respect `prefers-reduced-motion`.

---

## How It Was Built

1. **Design Breakdown:** Sliced and reviewed `Home.png` section by section to match the dark `#000000` / `#070709` canvas, `#FF6B00` orange gradients, `1440px` container width, and `Plus Jakarta Sans` + `Space Mono` typography.
2. **Visual & Asset Prep:** Prepared transparent portrait cutouts (`hero-woman.png`, `showcase-woman.png`), circular Mars planet (`mars-planet.png`), and 20 extracted payment gateway logos inside `src/assets/icons/` so subjects blend cleanly without hard dark boxes.
3. **Interactivity & Animations:** Implemented Framer Motion scroll reveals, sliding `layoutId` tabs, floating elements, and smooth accordions.
4. **Code & Comment Cleanup:** Reviewed all source files to remove redundant comments and keep only brief, useful notes.

---

## Libraries Used

| Library | Version | Purpose |
| --- | --- | --- |
| `react` / `react-dom` | `^18.3.1` | Component-based UI rendering |
| `vite` | `^7.3.8` (via `@vitejs/plugin-react ^4.3.4`) | Fast development server and production bundler |
| `tailwindcss` | `^3.4.17` | Utility-first styling, responsive layout, and theme styles |
| `framer-motion` | `^11.15.0` | Scroll reveals, tab transitions, accordion animations, and hover states |
| `lucide-react` | `^0.468.0` | Crisp UI icons (buttons, stats, arrows, feature cards) |
| `react-icons` | `^5.7.0` | Official social and platform brand vector icons |
| `postcss` / `autoprefixer` | `^10.4.20` / `^8.4.49` | CSS processing and vendor prefixes |

---

## Honest Notes & Limitations

- It was not possible to get every original portrait and 3D render directly from Figma as separate raw source exports, so replacement portraits, Mars planet artwork, and 3D blog thumbnails were generated and matted cleanly to match the design style, while the 20 payment gateway logos were extracted cleanly from the design reference.
- I tried my best from my side to match the layout, width, spacing, colors, responsive behavior, and visual feel as closely as possible.
- I also took AI assistance during development to organize components, generate replacement visual assets, refine CSS effects, and clean up the codebase.

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

To replace any built-in icon with your own image, place matching `.png`, `.jpg`, `.webp`, or `.svg` files (such as `nagad.png`, `bkash.png`, `visa.svg`) inside `src/assets/icons/` or map them in `src/data/iconImages.js`.
