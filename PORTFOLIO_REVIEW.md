# Portfolio content review

Completed locally on 28 September 2026. No commit, push, or deployment was performed.

Follow-up correction: [PROJECT_COPY_AUDIT.md](PROJECT_COPY_AUDIT.md) supersedes the project-scope notes below. All 39 page-specific responsibility claims and seven redundant highlights were removed because screenshots do not establish personal ownership. Every project now uses a factual overview of documented content and retains its stack-based frontend role. Eleven years inherited from the old helper's default were removed; year display is optional.

## Changed files

- `index.html`: professional title, description, Open Graph, and Twitter metadata.
- `src/data/profile.js`: positioning, short hero copy, About text, grouped skills, and default SEO values; removed the GitHub profile/source fields.
- `src/data/experience.js`: Kinetics, 2022–Present, with WordPress / WooCommerce and frontend work as the core experience.
- `src/data/projects.js`: individual summaries, overviews, roles, and supported technology tags for all 21 projects; preserved slugs and real projects. Responsibility sections are omitted pending evidence of personal scope.
- `src/pages/HomePage.jsx`: data-driven About and skills, recruitment contact copy, WooCommerce projects first among the existing featured projects.
- `src/pages/ProjectArchivePage.jsx`: concise archive description and route metadata.
- `src/pages/ProjectDetailPage.jsx` and new `src/components/projects/ProjectDetailSection.jsx`: role and technologies near the title, optional sections, safe external website links, no repository action or filler sections.
- `src/components/projects/ProjectCard.jsx` and `FeaturedProjectCard.jsx`: removed repository/star presentation; category information and concise card content.
- `src/components/common/SocialLinks.jsx`, `src/components/layout/Footer.jsx`, `Sidebar.jsx`, and `src/components/experience/ExperienceItem.jsx`: removed GitHub support, kept email and LinkedIn, normalized external-link attributes.
- `src/components/layout/PageTitle.jsx`: synchronized route-specific browser and social metadata.
- `src/styles/index.css`: card description clamping, aligned tags, and long-title/contact wrapping.
- `README.md`: content schema and existing hosting fallback documentation.
- `docs/index.html`, `docs/404.html`, and `docs/assets/*`: refreshed generated site snapshot so it does not retain the old positioning or GitHub profile links.

## Evidence and limits

All projects have distinct summaries and overview text. Their descriptions use the original project data and local screenshots. Existing live links were also checked through the web tool; a public page can establish visible content, but cannot establish which backend features Mohamed built.

| Project | Evidence used / case-study scope |
| --- | --- |
| Better House | Homepage, projects archive, Sky New Heliopolis page; frontend layout work. Framework unknown. |
| Tameco | Company, products/solutions, and project screens; corporate page implementation. Framework unknown. |
| Vidala Resort | One resort landing screenshot; deliberately brief. Framework unknown. |
| Sync7 | Hospitality automation marketing page, features, comparison, pricing, enquiry; presentation website only. Framework unknown. |
| Netre | Screenshot identifies reinsurance, correcting the old real-estate description. Framework unknown. |
| St. Mary Church Zamalek | One church landing screenshot; deliberately brief. Framework unknown; no live URL supplied. |
| St. Anthony Schools | Original WordPress tag, school/admissions/curriculum/application screens and existing live website. |
| FollowVita | Eight administration/dashboard screens; UI implementation only. No React or other framework evidence. |
| BZQanun | Original WordPress/WooCommerce tags; instrument shop, customization, tuner and service screens, existing live website. No custom tuner or plugin ownership claimed. |
| Petit Bebe | Original WordPress/WooCommerce tags; shop, car-seat detail and store locator screens, existing live website. |
| Metropolitan School | Original WordPress tag; admissions, school day, age-group and staff pages, existing live website. |
| GEOS Egypt | Original WordPress tag; company, service, product, project and contact screens. Live page could not be inspected through the web tool. |
| ONCA Solutions | Original WordPress tag; homepage, hosting service and contact screens. Live page could not be inspected through the web tool. |
| Congtent | Original WordPress tag; services, portfolio and blog screenshots. Live URL returned a page title with little readable content. |
| ESBC | Original WordPress tag; screenshots show employment listings, employer/applicant content and CV pages, correcting the generic business description. No search or account backend ownership claimed. |
| Elwan | Original WordPress/WooCommerce tags; Arabic store, account, wallet and checkout screens, existing live website. No custom wallet or payment system claimed. |
| DM Developments | Original WordPress tag; The Groove property presentation screens. Kept brief without delivery notes. |
| IESCO | Original WordPress tag; industrial products, services and course screens. Live page could not be inspected through the web tool. |
| Kinetics Group | Original WordPress tag; agency service, archive and individual work pages, existing live website. |
| Hilti | Original WordPress tag; eleven storefront/product/shopping screens, correcting the installation case-study description. WooCommerce is unconfirmed and omitted. |
| Liftech Show | Original WordPress tag; exhibition, sponsor, visit and contact screens. Fixed an invalid WebP gallery reference to the existing PNG and removed the duplicate gallery entry. |

No project has documented specific challenges, solution decisions, delivery duration, or business results beyond the old shared boilerplate. Those sections remain optional and omitted rather than filled with invented details. Implementation highlights are limited to documented page structures and visible UI.

No conversion, speed, traffic, revenue, user-count, team-size, or SEO-result claims were added. No custom PHP, plugins, APIs, backend architecture, payment processing, AI product development, branding, or UI design ownership was claimed. React is described as hands-on experience, not a senior specialization. Existing project years and client labels were retained.

## Verification

- Development server ran successfully; `npm run build` passed.
- Production preview was checked in Chromium on 26 routes at 375, 768, 1024, and 1440 pixels: homepage, archive, every project, missing project, and not-found routes.
- No detected horizontal content overflow at those widths; desktop/mobile screenshots visually reviewed.
- Archive categories, project navigation, direct refresh, mobile contact navigation, lightbox opening/Escape closing and scroll unlocking passed.
- Default and route-specific browser titles, descriptions, Open Graph and Twitter values matched.
- All 21 summaries and overviews are unique. No eight-word phrase was shared across three or more case studies.
- All 106 referenced screenshots exist and decoded successfully; gallery URLs are unique per project. Actual intrinsic image dimensions are stored to reserve space during lazy loading. Gallery loading was checked on representative dashboard, employment, e-commerce, event, and landing-page projects at all four widths.
- Live buttons match the ten existing URLs and use `_blank` plus `noopener noreferrer`; no empty website buttons.
- No portfolio GitHub profile links, repository actions/imports, old engineer positioning, browser runtime errors, or console errors remained.
- Git whitespace validation passed. Chromium verification is not a cross-browser certification.

## Remaining recommendations

1. Confirm the actual stacks for Better House, Tameco, Vidala Resort, Sync7, Netre, St. Mary Church Zamalek, and FollowVita before adding technology tags. Confirm whether Hilti used WooCommerce.
2. Supply genuine project notes about constraints, implementation decisions, and outcomes to support longer case studies; the current versions intentionally stay within the evidence.
3. Confirm the preferred public portfolio domain before adding canonical and `og:url` metadata. No domain was guessed.
4. Recheck the three live websites that the web tool could not inspect. Their projects and URLs remain intact.
5. The existing GitHub Pages `404.html` fallback renders browser routes but nested direct requests can still carry HTTP 404. Hosting-level SEO handling can be reviewed separately without changing the working routes.
