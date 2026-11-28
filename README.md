# Ember & Bean – CPTR331 Assignment 5

Six-page responsive website for a fictional coffee roastery (demo text from lipsum.com).
Pages: Home, About, Menu, Gallery, Journal, Contact.

## CDN provider and configuration
- **Provider:** <!-- FILL IN: Netlify / Cloudflare Pages / AWS CloudFront -->
- Static assets (`/css`, `/js`, `/img`, `/media`) served from the CDN edge.
- Cache-control set in `_headers`: assets `public, max-age=31536000, immutable`; HTML `max-age=0, must-revalidate`.
- Asset versioning via query strings (`style.css?v=1.0.0`) – bump `v` on every release.
- Live URL: <!-- FILL IN -->  |  Repo: <!-- FILL IN GitHub URL -->

## Frameworks / libraries
Bootstrap 5.3.3 (CSS + JS bundle, jsDelivr CDN), Google Fonts (Inter, Playfair Display), custom modular CSS (`base`, `layout`, `components`), vanilla JavaScript.

## Interactive features
Gallery category filter + Bootstrap-modal lightbox, "load more" journal articles, back-to-top button, contact form validation (name, email, address, tel, message).

## Performance
Lazy-loaded images (`loading="lazy"`), explicit width/height (no layout shift), `defer` scripts, gallery script loaded only when the gallery scrolls into view, SVG artwork (tiny files), font `display=swap`.

| Metric (Lighthouse, mobile) | Without CDN | With CDN |
|---|---|---|
| Performance score | <!-- measure --> | <!-- measure --> |
| First Contentful Paint | | |
| Largest Contentful Paint | | |
| Total load time | | |

## Accessibility and SEO
Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), skip link, ARIA labels/live regions, `aria-current`, alt text on every image, visible focus, reduced-motion support, labelled form fields with error messages. Unique `<title>` and meta description per page, canonical links, Open Graph tags, JSON-LD structured data (home), readable `.html` URLs, `robots.txt`, `sitemap.xml`.

## Setup before deploying
1. Replace `https://ember-bean-athan.netlify.app` in the HTML, `robots.txt` and `sitemap.xml` with your live domain.
2. Replace `YOUR_FORM_ID` in `contact.html` with a Formspree (or similar) form endpoint.
