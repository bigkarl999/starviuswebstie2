import { site, services, servicePath, retailPath, towns, townPath, projects, projectPath } from './data.mjs';
import { icon } from './icons.mjs';
import { audiences, audiencePath, audienceHub } from './audiences.mjs';
import { guides, guidePath } from './guides.mjs';
import { consultants, consultantPath, consultantHub, recruitment } from './consultants.mjs';
import { industries, industryPath, industryHub, categories } from './industries.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

const ORG_ID = site.origin + '/#organization';

export function orgSchema() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': ORG_ID,
    name: 'Starvius',
    url: site.origin + '/',
    logo: site.origin + '/img/icon-512.png',
    image: site.origin + '/img/og-default.png',
    description: 'UK business technology & digital systems consultancy: websites, POS & stock systems, automation, AI integration, SEO and ongoing support.',
    email: site.email,
    telephone: site.phone,
    priceRange: '££',
    founder: { '@type': 'Person', name: site.founder, sameAs: [site.founderLinkedIn] },
    address: { '@type': 'PostalAddress', addressRegion: 'South Yorkshire', addressCountry: 'GB' },
    areaServed: [
      ...towns.map((t) => ({ '@type': 'City', name: t.name })),
      { '@type': 'AdministrativeArea', name: 'South Yorkshire' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    sameAs: [site.instagram, site.facebook],
    audience: [...audiences, ...consultants, ...industries].map((a) => ({ '@type': 'BusinessAudience', name: a.name })),
    knowsAbout: ['CRM systems', 'Applicant tracking systems', 'Recruitment systems', 'Portfolio websites', 'Electronic press kits', 'Online booking systems', 'Website development', 'E-commerce', 'Point of sale systems', 'Inventory management', 'CRM', 'Workflow automation', 'AI integration', 'Technical SEO', 'Live streaming systems'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Business technology services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: site.origin + servicePath(s) },
      })),
    },
  };
}

function breadcrumbSchema(trail, path) {
  const items = [['Home', '/'], ...trail.map(([n, h]) => [n, h || path])];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, href], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site.origin + (href === '/' ? '/' : href),
    })),
  };
}

export function faqSchema(list) {
  return {
    '@type': 'FAQPage',
    mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

// ── Header ──────────────────────────────────────────────────
function header(path) {
  const cur = (p) => (path === p || (p !== '/' && path.startsWith(p)) ? ' aria-current="page"' : '');
  const mega = services
    .map((s) => `<a class="mega-item" href="${servicePath(s)}"><span class="mega-ico">${icon(s.icon, 20)}</span><span><b>${esc(s.name)}</b><small>${esc(s.summary)}</small></span></a>`)
    .join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><span></span></div>
<header class="nav" data-nav>
  <div class="wrap nav-inner">
    <a class="logo" href="/" aria-label="Starvius home"><span class="logo-a">Star</span><span class="logo-b">vius</span><span class="logo-dot">.</span></a>
    <nav class="nav-links" aria-label="Main">
      <div class="has-mega">
        <a href="/services"${cur('/services')} class="nav-link">Services <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
        <div class="mega" role="group" aria-label="Services">
          <div class="mega-grid">${mega}<a class="mega-item" href="${recruitment.path}"><span class="mega-ico">${icon('building', 20)}</span><span><b>Recruitment systems</b><small>Bespoke applicant tracking & hiring pipelines.</small></span></a></div>
          <a class="mega-feature" href="${retailPath}"><span class="pill">Industry</span><b>Retail & grocery systems</b><small>POS, stock control & click-and-collect — try the live till demo.</small><span class="mega-go">Explore ${icon('arrow', 16)}</span></a>
        </div>
      </div>
      <div class="has-mega">
        <a href="${audienceHub.path}"${cur('/websites-for') || cur('/consultants') || cur('/industries')} class="nav-link">Who we help <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
        <div class="mega mega-aud" role="group" aria-label="Who we help">
          <div class="mega-cols three">
            <div class="mega-col"><h3>Freelancers & creatives <a href="${audienceHub.path}">All</a></h3><ul>${audiences.map((a) => `<li><a href="${audiencePath(a)}">${icon(a.icon, 16)}${esc(a.name)}</a></li>`).join('')}<li><a href="${retailPath}">${icon('cart', 16)}Shops & retailers</a></li></ul></div>
            <div class="mega-col"><h3>Consultants & advisers <a href="${consultantHub.path}">All</a></h3><ul>${consultants.map((c) => `<li><a href="${consultantPath(c)}">${icon(c.icon, 16)}${esc(c.short)}</a></li>`).join('')}</ul></div>
            <div class="mega-col"><h3>Industries <a href="${industryHub.path}">All ${industries.length}</a></h3><ul>${categories.map((c) => `<li><a href="${industryHub.path}#${c.id}">${icon(c.icon, 16)}${esc(c.name)}</a></li>`).join('')}<li><a href="/industries/car-washes-valeting">${icon('drop', 16)}Car washes</a></li><li><a href="/industries/mot-centres">${icon('check', 16)}MOT centres</a></li><li><a href="/industries/garages-mechanics">${icon('tool', 16)}Garages</a></li></ul></div>
          </div>
          <a class="mega-feature" href="${recruitment.path}"><span class="pill">New</span><b>Recruitment systems</b><small>Bespoke applicant tracking built around your hiring pipeline — try the live demo.</small><span class="mega-go">Explore ${icon('arrow', 16)}</span></a>
        </div>
      </div>
      <a class="nav-link" href="/case-studies"${cur('/case-studies')}>Work</a>
      <a class="nav-link" href="/guides"${cur('/guides')}>Guides</a>
      <a class="nav-link" href="/about-us"${cur('/about-us')}>About</a>
      <a class="nav-link" href="/contact"${cur('/contact')}>Contact</a>
    </nav>
    <div class="nav-actions">
      <button class="kbd-btn" type="button" data-cmd-open aria-label="Search the site">${icon('search', 16)}<span class="kbd-hint"><kbd data-mod>Ctrl</kbd><kbd>K</kbd></span></button>
      <a class="btn btn-primary btn-sm nav-cta" href="/contact">Free consultation</a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" data-mobile hidden>
  <nav aria-label="Mobile">
    <p class="mm-label">Services</p>
    ${services.map((s) => `<a href="${servicePath(s)}">${icon(s.icon, 20)}${esc(s.name)}</a>`).join('')}
    <a href="${retailPath}">${icon('cart', 20)}Retail & grocery</a>
    <p class="mm-label">Who we help</p>
    ${audiences.map((a) => `<a href="${audiencePath(a)}">${icon(a.icon, 20)}${esc(a.name)}</a>`).join('')}
    <p class="mm-label">Industries</p>
    <a href="${industryHub.path}">${icon('grid', 20)}All industries</a>
    ${categories.map((c) => `<a href="${industryHub.path}#${c.id}">${icon(c.icon, 20)}${esc(c.name)}</a>`).join('')}
    <p class="mm-label">Consultants & advisers</p>
    ${consultants.map((c) => `<a href="${consultantPath(c)}">${icon(c.icon, 20)}${esc(c.name)}</a>`).join('')}
    <a href="${recruitment.path}">${icon('building', 20)}Recruitment systems</a>
    <a href="/packages">${icon('tag', 20)}Packages</a>
    <p class="mm-label">Company</p>
    <a href="/case-studies">${icon('star', 20)}Our work</a>
    <a href="/guides">${icon('book', 20)}Guides</a>
    <a href="/about-us">${icon('user', 20)}About</a>
    <a href="/contact">${icon('mail', 20)}Contact</a>
  </nav>
  <div class="mm-foot">
    <a class="btn btn-primary btn-block" href="/contact">Book a free consultation ${icon('arrow', 18)}</a>
    <a class="mm-tel" href="tel:${site.tel}">${icon('phone', 18)} ${site.phone}</a>
  </div>
</div>`;
}

// ── Command palette (⌘K) ───────────────────────────────────
function palette() {
  return `<div class="cmd" data-cmd hidden role="dialog" aria-modal="true" aria-label="Search the site">
  <div class="cmd-backdrop" data-cmd-close></div>
  <div class="cmd-panel">
    <div class="cmd-input">${icon('search', 18)}<input type="text" placeholder="Search pages, services, towns…" aria-label="Search" data-cmd-input autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="cmd-list" data-cmd-list role="listbox"></ul>
    <div class="cmd-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span class="cmd-brand">Starvius<span>.</span></span></div>
  </div>
</div>`;
}

export function searchIndex() {
  return [
    ['Home', '/', 'Page'],
    ['All services', '/services', 'Page'],
    ...services.map((s) => [s.name, servicePath(s), s.short]),
    ['Retail & grocery POS', retailPath, 'Industry'],
    ['Who we help — freelancers', audienceHub.path, 'Page'],
    ...audiences.map((a) => ['Websites for ' + a.name.toLowerCase(), audiencePath(a), 'Who we help']),
    ['Consultants & advisers — website + CRM', consultantHub.path, 'Page'],
    ...consultants.map((c) => ['Website & CRM for ' + c.name.toLowerCase(), consultantPath(c), 'Consultants']),
    ['Recruitment systems / ATS', recruitment.path, 'Service'],
    ['All industries', industryHub.path, 'Page'],
    ...industries.map((x) => [x.name, industryPath(x), 'Industry']),
    ['Packages & pricing', '/packages', 'Page'],
    ['All guides', '/guides', 'Guides'],
    ...guides.map((g) => [g.title, guidePath(g), 'Guide']),
    ['South Yorkshire', '/south-yorkshire', 'Location'],
    ['Case studies', '/case-studies', 'Work'],
    ...projects.map((p) => [p.name, projectPath(p), 'Case study']),
    ['About Starvius', '/about-us', 'Company'],
    ['Contact / free consultation', '/contact', 'Company'],
    ...towns.map((t) => ['Business technology in ' + t.name, townPath(t), 'Location']),
    ['Admin cost calculator', '/#calculator', 'Tool'],
    ['Automation demo', '/#automation', 'Tool'],
    ['Privacy policy', '/privacy-policy', 'Legal'],
    ['Terms of service', '/terms-of-service', 'Legal'],
  ];
}

// ── Footer ──────────────────────────────────────────────────
function footer() {
  const y = new Date().getFullYear();
  return `<footer class="foot">
  <div class="foot-glow" aria-hidden="true"></div>
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <a class="logo logo-lg" href="/" aria-label="Starvius home"><span class="logo-a">Star</span><span class="logo-b">vius</span><span class="logo-dot">.</span></a>
        <p>UK business technology & digital systems consultancy. We build the connected systems small businesses run on.</p>
        <div class="foot-contact">
          <a href="mailto:${site.email}">${icon('mail', 18)} ${site.email}</a>
          <a href="tel:${site.tel}">${icon('phone', 18)} ${site.phone}</a>
          <span>${icon('pin', 18)} South Yorkshire · Working UK-wide</span>
        </div>
        <div class="socials">
          <a href="${site.instagram}" aria-label="Starvius on Instagram" rel="noopener" target="_blank">${icon('instagram', 20)}</a>
          <a href="${site.facebook}" aria-label="Starvius on Facebook" rel="noopener" target="_blank">${icon('facebook', 20)}</a>
          <a href="${site.founderLinkedIn}" aria-label="Founder Jaan Nelson on LinkedIn" rel="noopener" target="_blank">${icon('linkedin', 20)}</a>
        </div>
      </div>
      <div class="foot-cols">
        <div><h2>Services</h2><ul>${services.map((s) => `<li><a href="${servicePath(s)}">${esc(s.name)}</a></li>`).join('')}<li><a href="${retailPath}">Retail & grocery</a></li></ul></div>
        <div><h2>Who we help</h2><ul><li><a href="${audienceHub.path}">Freelancers</a></li><li><a href="${consultantHub.path}">Consultants & advisers</a></li><li><a href="${industryHub.path}">All industries</a></li><li><a href="/industries/mot-centres">MOT centres</a></li><li><a href="/industries/car-washes-valeting">Car washes</a></li><li><a href="/consultants/mortgage-advisers">Mortgage advisers</a></li><li><a href="/consultants/recruitment-consultants">Recruitment consultants</a></li><li><a href="/websites-for/photographers">Photographers</a></li><li><a href="/websites-for/tradespeople">Tradespeople</a></li><li><a href="${recruitment.path}">Recruitment systems</a></li></ul></div>
        <div><h2>Company</h2><ul><li><a href="/about-us">About</a></li><li><a href="/case-studies">Case studies</a></li><li><a href="/packages">Packages</a></li><li><a href="/guides">Guides</a></li><li><a href="/contact">Contact</a></li></ul></div>
        <div><h2>Areas</h2><ul><li><a href="/south-yorkshire">South Yorkshire</a></li>${towns.map((t) => `<li><a href="${townPath(t)}">${t.name}</a></li>`).join('')}<li><span class="muted">& across the UK</span></li></ul></div>
      </div>
    </div>
    <div class="foot-big" aria-hidden="true">Starvius<span>.</span></div>
    <div class="foot-bottom">
      <p>© ${y} Starvius. All rights reserved.</p>
      <p><a href="/privacy-policy">Privacy</a><a href="/terms-of-service">Terms</a><a href="/sitemap.xml">Sitemap</a></p>
      <p class="status"><span class="status-dot"></span> All systems operational</p>
    </div>
  </div>
</footer>`;
}

// ── Shared blocks ───────────────────────────────────────────
export function crumbs(trail) {
  const items = [['Home', '/'], ...trail];
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map(([n, h], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${h}">${esc(n)}</a></li>`))
    .join('')}</ol></nav>`;
}

export function eyebrow(t) {
  return `<p class="eyebrow"><span class="eb-dot"></span>${t}</p>`;
}

export function faqBlock(list, title = 'Common <span class="grad">questions</span>', intro = 'Everything you need to know before getting in touch.') {
  return `<section class="section faq-sec"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('FAQ')}<h2>${title}</h2><p class="lede-sm">${intro}</p><a class="link" href="/contact">Ask us anything ${icon('arrow', 16)}</a></div>
    <div class="faq reveal">${list.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span><span class="faq-ico">${icon('plus', 18)}</span></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join('')}</div>
  </div></section>`;
}

export function ctaBand(title = 'Let’s build a setup that <span class="grad">saves you time.</span>', text = 'Tell us what’s slowing you down. The first consultation is free, there’s no pressure and you’ll get honest, plain-English advice.') {
  return `<section class="section cta-sec"><div class="wrap"><div class="cta-card reveal" data-spot>
    <div class="cta-orbit" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="cta-copy">${eyebrow('Free consultation')}<h2>${title}</h2><p>${text}</p>
      <div class="actions"><a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${icon('arrow', 18)}</a><a class="btn btn-ghost" href="tel:${site.tel}">${icon('phone', 18)} ${site.phone}</a></div>
      <ul class="ticks"><li>${icon('check', 16)} Reply within 24 hours</li><li>${icon('check', 16)} No long contracts</li><li>${icon('check', 16)} Fixed, written quotes</li></ul>
    </div></div></div></section>`;
}

export function pageHero({ trail, eb, h1, lede, actions = '', aside = '', cls = '' }) {
  return `<section class="phero ${cls}"><div class="phero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div>
  <div class="wrap">${crumbs(trail)}
    <div class="phero-grid${aside ? '' : ' solo'}"><div class="phero-copy">${eyebrow(eb)}<h1 class="h1 split-words">${h1}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${actions ? `<div class="actions">${actions}</div>` : ''}</div>${aside ? `<div class="phero-aside">${aside}</div>` : ''}</div>
  </div></section>`;
}

// ── Document shell ──────────────────────────────────────────
export function render(page) {
  const { path, title, description, body, schema = [], trail = [], noindex = false, kind = 'WebPage', ogImage } = page;
  const url = site.origin + (path === '/' ? '/' : path);
  const fullTitle = path === '/' || title.length > 50 ? title : `${title} | Starvius`;
  const img = site.origin + (ogImage || '/img/og-default.png');
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(),
      { '@type': 'WebSite', '@id': site.origin + '/#website', url: site.origin + '/', name: 'Starvius', publisher: { '@id': ORG_ID }, inLanguage: 'en-GB' },
      { '@type': kind, '@id': url + '#webpage', url, name: fullTitle, description, isPartOf: { '@id': site.origin + '/#website' }, about: { '@id': ORG_ID }, inLanguage: 'en-GB', primaryImageOfPage: img },
      ...(trail.length ? [breadcrumbSchema(trail, path)] : []),
      ...schema,
    ],
  };
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
<meta name="theme-color" content="#0F192D">
<meta name="color-scheme" content="dark">
<meta name="google-site-verification" content="D0cqwgHG-3umyn_d-mD8UcLyWo8ev3U-TVAUAE3xigw">
<meta name="geo.region" content="GB-ENG">
<meta name="geo.placename" content="South Yorkshire">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="Starvius">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Starvius — business technology & digital systems">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${img}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/img/icon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/img/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${page.v}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${palette()}
<script>window.STARVIUS=${JSON.stringify({ search: searchIndex(), form: site.formEndpoint, email: site.email })}</script>
<script src="/js/site.js?v=${page.v}" defer></script>
</body>
</html>`;
}

export { strip };
