# West Sacramento Futbol Club Website

Modern React website for the West Sacramento Futbol Club Competitive Program.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution workflow, TypeScript conventions, and PR quality checks.
Coding agents start with [AGENTS.md](AGENTS.md).

## Stack

- React + Vite
- TypeScript
- Tailwind CSS with custom design tokens
- React Router for routing
- Cloudflare Workers static assets for hosting
- GitHub as source-control and deployment origin

The site supports current evergreen browsers (Chrome, Edge, Firefox and Safari).

## Routes

- /
- /fees
- /coaches
- /code-of-conduct
- /about
- /fields

Legacy compatibility redirect:

- /home redirects to /

## Content Model

Page content is defined directly in TypeScript page components under `src/pages/`.
Structured data such as coach rosters and board members live in `src/data/`.

The header menu and footer link to all published pages. The tryouts and AGM pages
(`src/pages/TryoutsPage.tsx` and `src/pages/AgmPage.tsx`) are unpublished until
January 2027. Once tryouts are back, turn `showDetails` in `TryoutsPage.tsx` off
when registration is closed. The homepage photos (`public/girls-huddle.webp` and `public/boys-action.webp`)
are AI-generated illustrations, not photographs of club members. When replacing
one, also replace its smaller copies (`-800` and `-1200`), which phones load.

Page titles and descriptions live in `src/data/pageMeta.ts`. The build
(`staticHead.ts`) writes an HTML file for each route from that list, so links
shared in chat apps show the right title. `public/share.png` is the preview image.

Code of Conduct and Fields are rendered as embedded Google Drive documents
(configured in `src/data/driveDocs.ts`) with a fallback link that opens each
document in a new tab.

## Local Development

1. Install dependencies:

	npm install

2. Start development server:

	npm run dev

3. Build production files:

	npm run build

4. Preview production build locally:

	npm run preview

## Deployment

The site runs on Cloudflare Workers static assets, with one Worker per
environment:

| Environment | Branch | Worker | Manual deploy |
|---|---|---|---|
| Development | `develop` | `wsfc-www-develop` | `npm run deploy:dev` |
| Production | `main` | `wsfc-www` | `npm run deploy:prod` |

### Automatic

Cloudflare Workers Builds deploys each branch when it is pushed to GitHub. The
build and deploy commands are set on each Worker in Cloudflare:

| Worker | Build command | Deploy command | Preview command |
|---|---|---|---|
| `wsfc-www-develop` | `npm run build` | `npx cf deploy dist --mode dev` | `npx cf workers versions create dist --mode dev` |
| `wsfc-www` | `npm run build` | `npx cf deploy dist --mode prod` | `npx cf workers versions create dist --mode prod` |

Pushing any other branch uploads a preview without changing either site. To
publish or roll back production, follow the
[production playbook](docs/production-release.md).

### Manual

The deploy scripts build the site and publish it with the Cloudflare CLI, `cf`,
which reads `cloudflare.config.ts`. Sign in once with `npx cf auth login`.

To check a deployment without publishing it, add `-- --dry-run`:

	npm run deploy:dev -- --dry-run

Production's custom domains are managed in the Cloudflare dashboard.

## Accessibility and SEO Baseline

- Semantic layout with header, nav, main, and footer landmarks
- Keyboard-accessible navigation and visible focus states
- Per-page title and description metadata
- robots.txt and sitemap.xml included in public directory

## TypeScript Conventions

- Prefer `type` aliases over `interface` for object and props typing
- Use `import type` for type-only imports
- Keep strict TypeScript settings enabled; do not weaken `tsconfig` strictness
- Run `npm run lint` and `npm run build` before opening a PR

## Content Updates

To update page text, edit the relevant component in `src/pages/`.
To update structured data (coaches, board members, Drive doc URLs), edit the corresponding file in `src/data/` and redeploy.
