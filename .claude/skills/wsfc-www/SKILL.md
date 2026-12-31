---
name: wsfc-www
description: Guides development of the West Sacramento Futbol Club (WSFC) website, a React, TypeScript, Vite and Tailwind CSS project. Covers page structure, navigation, design tokens, styling, accessibility and quality checks. Use when adding or changing pages, routes, navigation, components, styles, club data or embedded documents in this repository.
---

# WSFC website

Read `package.json` for versions and scripts, and `src/index.css` for the
current tokens and classes. This file covers the conventions around them.

## Where things live

- `src/App.tsx`: routes, all rendered inside `SiteLayout`
- `src/components/SiteLayout.tsx`: header, mobile menu, footer
- `src/components/PageHero.tsx`: hero and `<h1>` for interior pages
- `src/components/DetailList.tsx`: ruled rows of terms and details
- `src/components/Icon.tsx`: inline SVG icons
- `src/pages/`: page components, with page-only content defined in the same file
- `src/data/`: page titles, coaches, board members, Google Drive document IDs
- `src/pages/DriveEmbedPage.tsx`: shared layout for embedded Drive documents
- `staticHead.ts`: writes one HTML file per route so shared links show its title
- `cloudflare.config.ts`: Worker names, and serving `index.html` for unknown routes

## Adding a page

1. Create `src/pages/FooPage.tsx` using the structure below.
2. Add its `<Route>` to `src/App.tsx`, above the `*` route.
3. Add its title and description to `src/data/pageMeta.ts`. Without an entry the
   page is titled "Page Not Found".
4. Add it to `clubLinks` or `familyLinks` in `src/components/SiteLayout.tsx`.
   These feed the header, mobile menu and footer. Use `footerLabel` when the
   footer needs a longer label.
5. Add the URL to `public/sitemap.xml`.
6. Add the route to the lists in `README.md` and `CONTRIBUTING.md`.

```tsx
import PageHero from "../components/PageHero";

export default function FooPage() {
  return (
    <>
      <PageHero title="Foo" description="Short introduction for visitors." />

      <section aria-labelledby="details-heading" className="page-section">
        <h2 id="details-heading" className="section-heading">Details</h2>
        <p>Content</p>
      </section>
    </>
  );
}
```

## Styling

- Combine Tailwind utilities with the shared classes in `src/index.css`. Check
  for an existing class before adding one.
- Use the custom properties in `:root` instead of hard-coded colors.
- To use a project color as a utility such as `text-primary`, map it in the
  `@theme inline` block. An unmapped name produces no CSS and no error.
- The site has a single light theme. Do not add `dark:` variants.
- Write mobile styles first and check both the mobile menu and desktop nav.

## Browser support

The site supports evergreen browsers only. Use native platform features, such
as the Popover API behind the mobile menu, without fallbacks or polyfills.

## TypeScript

- Use `type`, not `interface`, and `import type` for types. ESLint enforces both.
- Use literal unions instead of enums.
- Do not weaken ESLint or TypeScript rules to get past an error.

## Accessibility

- Give each page one `<h1>`, which `PageHero` provides, then `<h2>` sections.
- Label each section with `aria-labelledby` or `aria-label`.
- Use `<Link>` or `<NavLink>` for internal links.
- Add `target="_blank" rel="noopener noreferrer"` to links that open a new tab.
- Use `<Icon name="open_in_new" />` for icons. It is hidden from screen readers,
  so keep a text label beside it. Add new shapes to `Icon.tsx`, not an icon font.
- Make links and buttons at least 44px tall on phones, except links in a sentence.

## Content

- Do not invent club facts such as dates, fees, names or venues. Ask, or write
  "To be announced".
- `showDetails` in `src/pages/TryoutsPage.tsx` controls the tryout sessions and
  registration link. Update the dates and link before turning it on.
  `showSchedule` controls the time slots and age group chart. Update both before
  turning it on.
- `src/pages/TryoutsPage.tsx` and `src/pages/AgmPage.tsx` are unpublished on
  purpose until January 2027, so nothing imports them. To publish them, follow
  "Adding a page" from step 2. For tryouts, also restore the "Tryout Info"
  button on the homepage, and check that the Byga registration form is open.
- The homepage photos are AI-generated. Do not describe them as club members.

## Before finishing

Run `npm run lint` and `npm run build`. For layout or navigation changes, also
check the result in a browser at phone and desktop widths.
