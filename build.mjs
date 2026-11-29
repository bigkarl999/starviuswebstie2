// Build: node build.mjs  →  writes the complete static site to ./dist
import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { site, services, servicePath, retailPath, projects, projectPath, towns, townPath, faqs, retail } from './src/data.mjs';
import { render, faqSchema } from './src/layout.mjs';
import * as P from './src/pages.mjs';
import { audiences, audiencePath, audienceHub, packages } from './src/audiences.mjs';
import { guides, guidePath } from './src/guides.mjs';
import { consultants, consultantPath, consultantHub, recruitment } from './src/consultants.mjs';
import { industries, industryPath, industryHub, categories, catOf } from './src/industries.mjs';

const OUT = 'dist';
const today = new Date().toISOString().slice(0, 10);

const svcSchema = (name, path, desc) => ({
  '@type': 'Service', name, description: desc, url: site.origin + path, serviceType: name,
  provider: { '@id': site.origin + '/#organization' },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'South Yorkshire' }, { '@type': 'Country', name: 'United Kingdom' }],
});

const pages = [
  { path: '/', priority: '1.0', title: 'Starvius | Websites & Business Systems for UK Small Businesses', description: 'Websites, portfolios, booking systems, POS & stock, automation and AI for UK small businesses and freelancers. Founder-led in South Yorkshire. Free consultation.', body: P.home(), schema: [faqSchema(faqs)] },
  { path: '/services', priority: '0.9', title: 'Services: Websites, POS, Automation & SEO', description: 'Digital infrastructure, business systems, automation & AI, online visibility and ongoing support for UK SMEs. One connected ecosystem, built by Starvius.', kind: 'CollectionPage', trail: [['Services']], body: P.servicesIndex(), schema: [faqSchema(faqs.slice(0, 4))] },
  ...services.map((s) => ({
    path: servicePath(s), priority: '0.9', title: s.seoTitle, description: s.seoDesc, trail: [['Services', '/services'], [s.name]],
    body: P.serviceDetail(s), schema: [svcSchema(s.name, servicePath(s), s.seoDesc), faqSchema(P.svcFaqList(s))],
  })),
  { path: retailPath, priority: '0.9', title: 'Retail & Grocery POS and Stock Management Systems UK', description: 'Cloud POS, barcode stock control, click & collect and reporting for UK grocery shops, convenience stores and retailers. Try our live till demo. Free consultation.', trail: [['Services', '/services'], ['Retail & grocery']], body: P.retailPage(), schema: [svcSchema('Retail & grocery POS and stock management', retailPath, 'POS, inventory management and stock control for UK retailers.'), faqSchema(retail.faqs)] },
  { path: '/case-studies', priority: '0.7', title: 'Case Studies — Client Success Stories', description: 'See how Starvius built websites, live-streaming systems, brands and digital infrastructure for Hebron Pentecostal Assembly and MedDocCall.', kind: 'CollectionPage', trail: [['Case studies']], body: P.workIndex() },
  ...projects.map((p) => ({ path: projectPath(p), priority: '0.7', title: `${p.name} Case Study`, description: p.description, trail: [['Case studies', '/case-studies'], [p.name]], body: P.projectPage(p) })),
  { path: '/about-us', priority: '0.8', title: 'About Starvius — Founder-Led Tech Consultancy', description: 'Meet Starvius and founder Jaan Nelson: an engineering-led, systems-first consultancy helping UK SMEs modernise with connected digital systems.', kind: 'AboutPage', trail: [['About']], body: P.about() },
  { path: '/contact', priority: '0.8', title: 'Contact Starvius — Book Your Free Consultation', description: 'Tell us about your business and what’s slowing you down. Email hello@starvius.co.uk or call +44 7747 121169. We reply within 24 hours.', kind: 'ContactPage', trail: [['Contact']], body: P.contact() },
  ...towns.map((t) => ({ path: townPath(t), priority: '0.8', title: t.seoTitle, description: t.seoDesc, trail: [[t.name]], body: P.townPage(t), schema: [faqSchema(P.townFaqs(t))] })),
  { path: audienceHub.path, priority: '0.9', title: audienceHub.seoTitle, description: audienceHub.seoDesc, kind: 'CollectionPage', trail: [['Who we help']], body: P.audiencesHubPage(),
    schema: [{ '@type': 'ItemList', name: 'Websites for freelancers & the self-employed', itemListElement: audiences.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.name, url: site.origin + audiencePath(a) })) }] },
  ...audiences.map((a) => ({
    path: audiencePath(a), priority: '0.8', title: a.seoTitle, description: a.seoDesc, trail: [['Who we help', audienceHub.path], [a.name]], body: P.audiencePage(a),
    schema: [{ ...svcSchema('Websites for ' + a.name.toLowerCase(), audiencePath(a), a.seoDesc), audience: { '@type': 'BusinessAudience', name: a.name } }, faqSchema(P.audienceFaqs(a))],
  })),
  { path: recruitment.path, priority: '0.9', title: recruitment.seoTitle, description: recruitment.seoDesc, trail: [['Services', '/services'], ['Recruitment systems']], body: P.recruitmentPage(),
    schema: [{ ...svcSchema('Bespoke recruitment systems & applicant tracking', recruitment.path, recruitment.seoDesc), serviceType: 'Applicant tracking system development' }, faqSchema(recruitment.faqs)] },
  { path: consultantHub.path, priority: '0.9', title: consultantHub.seoTitle, description: consultantHub.seoDesc, kind: 'CollectionPage', trail: [['Consultants & advisers']], body: P.consultantsHubPage(),
    schema: [{ '@type': 'ItemList', name: 'Websites & CRM for consultants and advisers', itemListElement: consultants.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: site.origin + consultantPath(c) })) }] },
  ...consultants.map((c) => ({
    path: consultantPath(c), priority: '0.8', title: c.seoTitle, description: c.seoDesc, trail: [['Consultants & advisers', consultantHub.path], [c.name]], body: P.consultantPage(c),
    schema: [{ ...svcSchema('Websites & CRM for ' + c.name.toLowerCase(), consultantPath(c), c.seoDesc), audience: { '@type': 'BusinessAudience', name: c.name } }, faqSchema(P.consultantFaqs(c))],
  })),
  { path: industryHub.path, priority: '0.9', title: industryHub.seoTitle, description: industryHub.seoDesc, kind: 'CollectionPage', trail: [['Industries']], body: P.industriesHubPage(),
    schema: [{ '@type': 'ItemList', name: 'Industries served by Starvius', itemListElement: industries.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: site.origin + industryPath(x) })) }] },
  ...industries.map((x) => ({
    path: industryPath(x), priority: '0.8', title: x.seoTitle, description: x.seoDesc, trail: [['Industries', industryHub.path], [catOf(x).name, industryHub.path + '#' + x.cat], [x.name]], body: P.industryPage(x),
    schema: [{ ...svcSchema('Websites & business systems for ' + x.name.toLowerCase(), industryPath(x), x.seoDesc), audience: { '@type': 'BusinessAudience', name: x.name } }, faqSchema(P.industryFaqs(x))],
  })),
  { path: '/packages', priority: '0.8', title: 'Website & Systems Packages — Fixed Quotes', description: 'Launch, Professional and Growth packages for freelancers, sole traders and small businesses. Fixed written quotes, no long contracts, free first consultation.', trail: [['Packages']], body: P.packagesPage(),
    schema: [{ '@type': 'OfferCatalog', name: 'Starvius packages', itemListElement: packages.map((k) => ({ '@type': 'Offer', name: k.name, description: k.blurb, seller: { '@id': site.origin + '/#organization' } })) }] },
  { path: '/guides', priority: '0.7', title: 'Guides for Freelancers & Small Businesses', description: 'Plain-English guides on website costs, portfolios, electronic press kits, Google Business Profile and winning more clients — for UK freelancers and small businesses.', kind: 'CollectionPage', trail: [['Guides']], body: P.guidesIndex() },
  ...guides.map((g) => ({
    path: guidePath(g), priority: '0.7', title: g.seoTitle, description: g.desc, trail: [['Guides', '/guides'], [g.category]], body: P.guidePage(g), ogType: 'article',
    schema: [{ '@type': 'Article', headline: g.title, description: g.desc, datePublished: g.date, dateModified: g.date, author: { '@type': 'Person', name: 'Jaan Nelson', url: site.origin + '/about-us' }, publisher: { '@id': site.origin + '/#organization' }, mainEntityOfPage: site.origin + guidePath(g), image: site.origin + '/img/og-default.png', inLanguage: 'en-GB' }],
  })),
  { path: '/south-yorkshire', priority: '0.8', title: 'Business Technology & Websites in South Yorkshire', description: 'Websites, POS & stock systems, automation and local SEO for businesses and freelancers in Doncaster, Rotherham, Sheffield and Barnsley. Founder-led, free consultation.', trail: [['South Yorkshire']], body: P.regionHub() },
  { path: '/privacy-policy', priority: '0.3', title: 'Privacy Policy', description: 'How Starvius collects, uses and protects your personal and business data, and your rights under UK GDPR.', trail: [['Privacy policy']], body: P.legal('privacy') },
  { path: '/terms-of-service', priority: '0.3', title: 'Terms of Service', description: 'The terms for Starvius business technology consultancy, implementation and support services.', trail: [['Terms of service']], body: P.legal('terms') },
];
const notFound = { path: '/404', title: 'Page not found', description: 'This page could not be found.', noindex: true, body: P.notFound() };

await rm(OUT, { recursive: true, force: true });
await cp('static', OUT, { recursive: true });

// cache-busting version from asset contents
const v = createHash('md5').update(await readFile('static/css/site.css')).update(await readFile('static/js/site.js')).digest('hex').slice(0, 8);

for (const p of pages) {
  const file = p.path === '/' ? join(OUT, 'index.html') : join(OUT, p.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, render({ ...p, v }));
}
await writeFile(join(OUT, '404.html'), render({ ...notFound, v }));

await writeFile(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.origin}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`);
await writeFile(join(OUT, 'llms.txt'), `# Starvius\n\n> Starvius is a founder-led UK business technology & digital systems consultancy based in South Yorkshire (Doncaster, Rotherham, Sheffield, Barnsley), working UK-wide. It builds websites, online shops, booking systems, POS & stock systems, workflow automation, AI integration and local SEO for small businesses, freelancers and community organisations. Founder: Jaan Nelson. Contact: ${site.email}, ${site.phone}. Free first consultation; fixed written quotes; no long contracts.\n\n## Services\n${services.map((s) => `- [${s.name}](${site.origin}${servicePath(s)}): ${s.summary}`).join('\n')}\n- [Retail & grocery POS](${site.origin}${retailPath}): POS, stock control and click & collect for UK shops.\n\n## Who we help\n${audiences.map((a) => `- [Websites for ${a.name.toLowerCase()}](${site.origin}${audiencePath(a)}): ${a.seoDesc}`).join('\n')}\n\n## Consultants & advisers (website + CRM)\n${consultants.map((c) => `- [${c.name}](${site.origin}${consultantPath(c)}): ${c.seoDesc}`).join('\n')}\n- [Recruitment systems / ATS](${site.origin}${recruitment.path}): ${recruitment.seoDesc}\n\n## Industries\n${categories.map((c) => `### ${c.name}\n${industries.filter((x) => x.cat === c.id).map((x) => `- [${x.name}](${site.origin}${industryPath(x)}): ${x.seoDesc}`).join('\n')}`).join('\n')}\n\n## Guides\n${guides.map((g) => `- [${g.title}](${site.origin}${guidePath(g)}): ${g.desc}`).join('\n')}\n\n## Company\n- [About](${site.origin}/about-us)\n- [Packages](${site.origin}/packages)\n- [Case studies](${site.origin}/case-studies)\n- [Contact](${site.origin}/contact)\n`);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
await writeFile(join(OUT, 'site.webmanifest'), JSON.stringify({
  name: 'Starvius', short_name: 'Starvius', start_url: '/', display: 'standalone', background_color: '#0F192D', theme_color: '#0F192D',
  icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));
await writeFile(join(OUT, '.htaccess'), `# Starvius — Apache / Hostinger rules
Options -Indexes
DirectorySlash Off
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On
# www -> apex (canonical: https://starvius.co.uk)
RewriteCond %{HTTP_HOST} ^www\\.starvius\\.co\\.uk$ [NC]
RewriteRule ^ https://starvius.co.uk%{REQUEST_URI} [L,R=301]
# HTTP -> HTTPS (CDN-safe: skips requests the Hostinger CDN already received over HTTPS)
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https [NC]
RewriteCond %{HTTP:X-Forwarded-SSL} !on [NC]
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
# Strip trailing slashes
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.+)/$ /$1 [L,R=301]
# Clean URLs: /about-us -> /about-us/index.html
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+)$ /$1/index.html [L]
</IfModule>

<IfModule mod_headers.c>
Header set X-Content-Type-Options "nosniff"
Header set Referrer-Policy "strict-origin-when-cross-origin"
Header set X-Frame-Options "SAMEORIGIN"
Header set Permissions-Policy "camera=(), microphone=(), geolocation=()"
<FilesMatch "\\.(css|js|woff2|png|ico|webp|svg)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\\.html$">
Header set Cache-Control "public, max-age=0, must-revalidate"
</FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml text/plain
</IfModule>
`);
console.log(`Built ${pages.length} pages + 404 → ${OUT}/ (v${v})`);
