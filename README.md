# Starvius website

The new Starvius site: a fast, static, SEO-optimised website for a UK business technology & digital systems consultancy. No frameworks, no dependencies — just HTML, CSS and a small vanilla JS file.

## Deploy (Hostinger or any static host)

Upload **the contents of `dist/`** (including the hidden `.htaccess`) to your web root (`public_html`). That's it.

`.htaccess` handles clean URLs, HTTPS + apex-domain redirects (`https://starvius.co.uk`), the 404 page, caching and security headers.

## Edit content

All text lives in **`src/data.mjs`** (services, FAQs, case studies, town pages, retail page, legal). Page layouts are in `src/pages.mjs`, the shared header/footer/SEO tags in `src/layout.mjs`.

```sh
npm run build   # regenerate dist/
npm run dev     # build + preview at http://localhost:3000
npm run og      # regenerate the social share image (needs Python Playwright)
```

## Connect the contact form

Set `formEndpoint` in `src/data.mjs` (e.g. a Formspree, Basin or Power Automate HTTP URL), then `npm run build`. Until then the form validates and tells visitors to email hello@starvius.co.uk instead. Fields sent: `name, email, phone, company, services, budget, timeline, message, consent`.

## What's included

- 19 pages + 404: home, services index, 5 service pages, retail & grocery, case studies (index + Hebron + MedDocCall), about, contact, 4 local pages (Doncaster, Rotherham, Sheffield, Barnsley), privacy, terms
- All original URLs from the live sitemap are kept, so existing Google rankings and links carry over
- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (LocalBusiness/ProfessionalService, Service, FAQPage, BreadcrumbList), `sitemap.xml`, `robots.txt`
- Interactive: constellation hero, live system console, problem finder, automation workflow demo, admin-cost calculator, working till/stock demo, services ecosystem map, ⌘K / Ctrl+K site search, scroll reveals, spotlight cards (type “star” for a surprise)
- Respects `prefers-reduced-motion`; keyboard accessible; mobile-first
- Fonts: Inter + JetBrains Mono, self-hosted (SIL OFL, licences in `static/fonts/`)
