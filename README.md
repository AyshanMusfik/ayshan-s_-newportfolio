# new_portfolio

Ayshan Musfik's software engineering portfolio.
Design from `gd_portfolio` (React + TypeScript + Vite + Tailwind + GSAP), content from `Ayshan_portfolio`.

## Run

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Where to edit content

- `src/data/profile.ts`: bio, stats, timeline, achievements, tech stack, services, social links, CV path
- `src/data/projects.ts`: projects (case study text, features, tech, flows)
- `src/data/siteConfig.ts`: hero text, marquee, site title/description

## Adding project screenshots

Put images in `public/assets/images/projects/<slug>/`, then in `projects.ts` set `coverImage` and fill `gallery`.
Until then each project shows a generated typographic cover.

## Deploy (Render static site)

`render.yaml` is included. Build: `npm ci && npm run build`, publish: `dist`, with an SPA rewrite to `/index.html`.
