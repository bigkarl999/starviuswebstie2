// ─────────────────────────────────────────────────────────────
//  Starvius — site content. Edit text here, then run `npm run build`.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Starvius',
  origin: 'https://starvius.co.uk',
  tagline: 'Business technology & digital systems',
  email: 'hello@starvius.co.uk',
  phone: '+44 7747 121169',
  tel: '+447747121169',
  region: 'South Yorkshire',
  instagram: 'https://www.instagram.com/starvius.uk',
  facebook: 'https://www.facebook.com/starvius',
  founderLinkedIn: 'https://www.linkedin.com/in/jaan-nelson-a03333281',
  founder: 'Jaan Nelson',
  // Paste your form endpoint here later (e.g. Formspree / Power Automate / Basin).
  // While empty, the contact form validates and shows a "not connected yet" notice.
  formEndpoint: '',
};

// ── Services ────────────────────────────────────────────────
export const services = [
  {
    id: 'digital-infrastructure',
    name: 'Digital Infrastructure',
    short: 'Websites & platforms',
    icon: 'browser',
    seoTitle: 'Website Design & Online Shops for UK Businesses',
    seoDesc:
      'Fast, mobile-first websites, online shops, booking systems and customer portals for UK small businesses. Built by Starvius in South Yorkshire. Free consultation.',
    headline: 'Websites that <span class="grad">actually do a job.</span>',
    summary: 'Fast, mobile-first sites, online shops and booking systems that turn visitors into customers.',
    intro:
      'Most visitors arrive with one thing to do: check a price, book a slot, place an order or find your number. We design every page around that job, so it loads fast, reads clearly on a phone and makes the next step obvious.',
    pains: [
      'Your site looks dated or breaks on phones',
      'Customers ring to ask things the website should answer',
      'Bookings still happen by phone, text or DM',
      'You can’t update a price without paying someone',
    ],
    includes: [
      ['Web design & development', 'Custom, fast-loading sites built around what your customers come to do — and that you can update yourself.'],
      ['Online shops & payments', 'Product listings, checkout, card and wallet payments, plus delivery or click-and-collect rules that fit how you sell.'],
      ['Bookings & customer portals', 'Online diaries, enquiry flows and portals so customers can book, send details or check progress without calling.'],
      ['Bespoke web platforms', 'When off-the-shelf tools fall short, we build the piece your customers or staff actually need.'],
    ],
    scenario: {
      q: '“Could people book through my website?”',
      a: 'If you take bookings over the phone, we can add an online diary that shows live availability, takes a deposit if you want one and sends confirmations and reminders automatically.',
    },
    outcomes: ['Mobile-first', 'Core Web Vitals tuned', 'Editable by you', 'SEO foundations built in'],
    related: ['online-visibility', 'support-optimisation'],
    keywords: ['website design', 'web development', 'ecommerce website', 'online booking system'],
  },
  {
    id: 'business-systems',
    name: 'Business Systems',
    short: 'POS, stock & CRM',
    icon: 'stock',
    seoTitle: 'POS, Stock Management, CRM & Business Systems Setup',
    seoDesc:
      'Point-of-sale, inventory, CRM and dashboard setup for UK businesses. Starvius connects your till, stockroom and customer records into one clear picture.',
    headline: 'One clear picture of <span class="grad">your whole day.</span>',
    summary: 'Tills, stock, CRM and dashboards connected — so every figure is one you can trust.',
    intro:
      'A sale at the till should tell you what’s left on the shelf. A phone call should land in a customer record. We choose, set up and connect the systems behind your counter so your team sees the same numbers and knows what needs doing.',
    pains: [
      'Stock figures never match what’s on the shelf',
      'Customer details live in three different places',
      'You find out about low stock when it’s already gone',
      'End-of-week reports take hours to pull together',
    ],
    includes: [
      ['Point of sale', 'Choose and set up a till — hardware, staff access and product catalogue. We work with options such as Square, Lightspeed and Shopify POS.'],
      ['Stock & inventory', 'Organise products and suppliers, set low-stock alerts and see what’s available across every location.'],
      ['Customer records (CRM)', 'So whoever picks up the phone can see the customer’s last conversation, order or quote.'],
      ['Management dashboards', 'Sales, stock and open enquiries in one live view built around the decisions you make.'],
    ],
    scenario: {
      q: '“Which stock figure can I actually trust?”',
      a: 'A shop with two branches wants to know which one has an item before promising it to a customer. We map how sales, deliveries and transfers update stock at each location — and make that number visible on the till.',
    },
    outcomes: ['Single source of truth', 'Low-stock alerts', 'Multi-location ready', 'Staff trained on day one'],
    related: ['automation-ai', 'support-optimisation'],
    keywords: ['POS system setup', 'stock management system', 'CRM setup', 'business dashboards'],
  },
  {
    id: 'automation-ai',
    name: 'Automation & AI',
    short: 'Automation & AI',
    icon: 'connect',
    seoTitle: 'Business Process Automation & AI Integration UK',
    seoDesc:
      'Stop typing the same data twice. Starvius automates workflows, connects your software and adds practical AI to UK small businesses — with a human in the loop.',
    headline: 'Do the data entry <span class="grad">once. Ever.</span>',
    summary: 'Connect your tools so a booking or sale sets the next job in motion — automatically.',
    intro:
      'If someone copies the same details between two systems every morning, that’s our starting point. We trace one job through your business, then let software handle the repetitive steps — with clear alerts when a human needs to look.',
    pains: [
      'The same details get typed into two or three systems',
      'Enquiries sit in an inbox until someone notices',
      'Reports are rebuilt by hand every week or month',
      'You’re curious about AI but don’t know where it fits',
    ],
    includes: [
      ['Workflow automation', 'Reminders, routing new enquiries, approvals and scheduled reports — built from data you already collect.'],
      ['Software integrations', 'Link your website, CRM, accounts, email and spreadsheets using APIs and supported connectors such as Power Automate, Zapier or Make.'],
      ['Practical AI', 'Sort incoming questions, summarise documents or draft replies — with a person checking the decisions that matter.'],
      ['Testing & handover', 'We agree what happens when a step fails, and show your team how to spot and fix it.'],
    ],
    scenario: {
      q: '“Why do we type this in twice?”',
      a: 'A website enquiry can create a customer record, notify the right person, send the customer an acknowledgement and add a follow-up task — in seconds, without anyone copying a thing.',
    },
    outcomes: ['Hours back every week', 'Fewer copy-paste errors', 'Human-in-the-loop AI', 'Documented & monitored'],
    related: ['business-systems', 'digital-infrastructure'],
    keywords: ['workflow automation', 'AI integration', 'Power Automate', 'Zapier consultant'],
  },
  {
    id: 'online-visibility',
    name: 'Online Visibility',
    short: 'SEO & tracking',
    icon: 'search',
    seoTitle: 'Local SEO, Google Business Profile & Technical SEO',
    seoDesc:
      'Get found on Google. Starvius handles technical SEO, Google Business Profile, local search and analytics for UK businesses, measured by real enquiries.',
    headline: 'Get found by the people <span class="grad">already looking.</span>',
    summary: 'Technical SEO, Google Business Profile and analytics measured by real enquiries.',
    intro:
      'When someone searches for what you do, they should find you — with the right address, hours and a website that answers their question. We look at the whole journey from the search result to the first enquiry, then measure what matters.',
    pains: [
      'Competitors show up on Google and you don’t',
      'Your opening hours or phone number are wrong online',
      'You have no idea where your enquiries come from',
      'Your site loads slowly or isn’t indexed properly',
    ],
    includes: [
      ['Google Business Profile', 'Set up or tidy your listing, categories, hours, photos and contact details so you show up in local and map results.'],
      ['Technical SEO', 'Crawlability, speed, page titles, structured data and content that helps search engines understand every page.'],
      ['Brand & page design', 'A consistent identity across your website and customer-facing materials.'],
      ['Measurement', 'Agree which enquiries and sales matter to you and set up privacy-friendly reporting that tracks them.'],
    ],
    scenario: {
      q: '“What do people see when they look us up?”',
      a: 'If a customer finds an old phone number on Google, we fix your business listing, correct the website and make sure the same details appear consistently everywhere search engines look.',
    },
    outcomes: ['Local pack ready', 'Structured data', 'Speed optimised', 'Enquiry tracking'],
    related: ['digital-infrastructure', 'support-optimisation'],
    keywords: ['local SEO', 'technical SEO', 'Google Business Profile', 'SEO South Yorkshire'],
  },
  {
    id: 'support-optimisation',
    name: 'Support & Optimisation',
    short: 'Support',
    icon: 'support',
    seoTitle: 'Website Hosting, Maintenance & Ongoing IT Support',
    seoDesc:
      'Reliable hosting, updates, backups, performance tuning and friendly technical support for your website and business systems. A real person to call — Starvius.',
    headline: 'A real person to call <span class="grad">after launch.</span>',
    summary: 'Hosting, updates, backups, speed checks and training — with someone you can actually reach.',
    intro:
      'There’s always a first time you need to change a price, add a colleague or fix a page that’s stopped loading. We agree what you’ll handle yourself and where you’d like a hand, then keep everything secure, backed up and running fast.',
    pains: [
      'Nobody knows who manages the website any more',
      'Updates and backups happen “when someone remembers”',
      'Pages have got slower and nobody knows why',
      'New staff never got shown how the system works',
    ],
    includes: [
      ['Hosting & maintenance', 'Agree where your site runs, who handles updates and how backups and SSL are looked after.'],
      ['Performance checks', 'Find slow pages, oversized images and the issues customers hit on their phones.'],
      ['Training & handover', 'Walk through everyday tasks with the people who’ll actually use the system — recorded if you like.'],
      ['Ongoing technical support', 'Clear terms for how to get help and what’s covered, agreed before you commit.'],
    ],
    scenario: {
      q: '“Who do I call when something changes?”',
      a: 'You might be happy adding products yourself but want someone else to handle backups, security updates and the odd emergency. We split the work exactly that way and write down what’s covered.',
    },
    outcomes: ['Backups & SSL handled', 'Security updates', 'Speed monitoring', 'Plain-English help'],
    related: ['digital-infrastructure', 'business-systems'],
    keywords: ['website maintenance', 'website hosting UK', 'IT support small business'],
  },
];

export const servicePath = (s) => '/services/' + s.id;
export const retailPath = '/retail-grocery-pos-stock-management-uk';
export const svc = (id) => services.find((s) => s.id === id);

// ── Problem-led starting points (homepage finder) ───────────
export const starts = [
  { id: 'online', label: 'Bring my business online', icon: 'browser', service: 'digital-infrastructure',
    text: 'Start with what customers need to do online — find your hours, order for collection, or book a visit — and build the site around that.',
    flow: ['Visitor', 'Your website', 'Booking / order', 'You get notified'] },
  { id: 'stock', label: 'Get a handle on stock', icon: 'stock', service: 'business-systems',
    text: 'Connect the till to the stock count so staff can see what’s on the shelf before they promise it — and get warned before it runs out.',
    flow: ['Till sale', 'Stock updated', 'Low-stock alert', 'Reorder ready'] },
  { id: 'admin', label: 'Cut down on admin', icon: 'connect', service: 'automation-ai',
    text: 'Pick one piece of information you type twice. We trace where it goes and let your existing tools pass it along for you.',
    flow: ['Enquiry arrives', 'CRM record', 'Task assigned', 'Customer replied'] },
  { id: 'found', label: 'Help customers find me', icon: 'search', service: 'online-visibility',
    text: 'Fix what people see when they search: accurate Google details, fast pages and clear service pages that make getting in touch easy.',
    flow: ['Google search', 'Your listing', 'Your website', 'Enquiry'] },
  { id: 'help', label: 'Get help with what I have', icon: 'support', service: 'support-optimisation',
    text: 'Tell us what you’re happy looking after and where you get stuck. That’s the starting point for training, maintenance or hands-on support.',
    flow: ['Your setup', 'Health check', 'Fixes & training', 'Ongoing support'] },
];

// ── Process ─────────────────────────────────────────────────
export const steps = [
  ['Free discovery call', 'Show us how things work today — a spreadsheet, a pile of booking slips or a walk round the shop. No tech brief needed.'],
  ['Clear plan & fixed quote', 'We explain the options in plain English: what to keep, what to change and what it costs. You decide, with no surprises.'],
  ['Build it together', 'You see the work as it takes shape and test it with real examples from your business before anything goes live.'],
  ['Launch, train & support', 'We launch, walk your team through everyday jobs and agree the support you want afterwards.'],
];

// ── Why us (trust signals) ──────────────────────────────────
export const reasons = [
  ['user', 'Founder-led', 'You deal directly with the person building your system — no account managers, no handoffs.'],
  ['chat', 'Plain English', 'No jargon. We explain trade-offs clearly so you can make confident decisions.'],
  ['tag', 'Fixed quotes', 'Scope and price are agreed in writing before work starts. No surprise invoices.'],
  ['key', 'You own it', 'On full payment, the deliverables are yours — code, configuration and accounts.'],
  ['shield', 'Secure by default', 'HTTPS, backups, sensible access controls and UK GDPR-aware data handling.'],
  ['pin', 'Local & UK-wide', 'Based in South Yorkshire for on-site visits, working remotely across the UK.'],
];

// ── FAQs ────────────────────────────────────────────────────
export const faqs = [
  ['Do I need to know exactly what I want?', 'No. Most people start with a problem — a job that takes too long, or something customers keep asking for. We work through the options with you and recommend the simplest thing that solves it.'],
  ['How much does the first conversation cost?', 'Nothing. The first consultation is free. If there’s work to do afterwards, we agree the scope and a fixed price in writing before anything starts.'],
  ['Can you work with the software I already use?', 'Usually, yes. We check what your current tools can do and whether they connect before suggesting anything new — sometimes the answer is a small change to what you already have.'],
  ['How long does a typical project take?', 'It depends on scope. A focused website or a single automation can be weeks rather than months; larger systems are delivered in stages so you see value early. You’ll get a timeline with your quote.'],
  ['Will I be able to update things myself?', 'Yes — that’s the goal. We build systems you can run day-to-day and train the people who’ll use them. Ongoing support is there if you want it, not because you’re locked in.'],
  ['Where are you based and do you visit?', 'We’re based in South Yorkshire and work with businesses in Doncaster, Rotherham, Sheffield, Barnsley and across the UK. Local visits can be arranged; most work can also be done remotely.'],
];

// ── Case studies ────────────────────────────────────────────
export const projects = [
  {
    id: 'hebron-pentecostal-assembly',
    name: 'Hebron Pentecostal Assembly',
    sector: 'Church & community',
    location: 'Rotherham',
    status: 'Live',
    brand: ['#8E2F3C', '#E9C88A'],
    badge: 'Live streaming every Sunday',
    shot: 'hebron',
    url: 'https://hebronpentecostalassembly.org/',
    caption: 'End-to-end digital & media systems for a growing church.',
    description: 'A new SEO-optimised website, a reliable live-streaming and audio setup and trained volunteers — so a growing church can deliver professional services every week.',
    scope: ['Website & SEO', 'Live streaming & media', 'Audio & network', 'Volunteer training'],
    challenge: 'Hebron’s vibrant in-person community wasn’t reflected online or in its technical setup. New visitors couldn’t easily find information, weekly broadcasts suffered dropouts and poor audio, the media team fought cables and settings every Sunday, and volunteers lacked the confidence to run things independently.',
    pains: ['Limited online visibility', 'Unreliable live streaming', 'Manual equipment handling', 'Knowledge gaps in the team'],
    solution: [
      ['Website & SEO foundation', ['Custom WordPress development', 'Mobile-first responsive design', 'Sermon archive system', 'Event management integration']],
      ['Online presence & social', ['Google Business Profile optimisation', 'Social media branding', 'YouTube channel structure', 'Conversion tracking setup']],
      ['Live streaming infrastructure', ['PTZ camera installation', 'vMix / OBS integration', 'Dedicated streaming PC', 'Fail-safe network configuration']],
      ['Audio & stream configuration', ['Digital mixer integration', 'Separate broadcast mix', 'Noise reduction & EQ', 'Cable management & routing']],
      ['Training & sustainability', ['Volunteer training workshops', 'Standard operating procedures', 'Troubleshooting guides', 'Ongoing remote support']],
    ],
    outcomes: ['Modern SEO-optimised website', 'Reliable weekly live streaming', 'Structured signal flow', 'Clear audio quality', 'Confident, trained team', 'Improved discoverability'],
    quote: 'The system Starvius built isn’t just technology; it’s a stable platform that allows us to focus on our message and our people, knowing the tech will just work.',
    quoteBy: 'Hebron Pentecostal Assembly',
  },
  {
    id: 'meddoccall',
    name: 'MedDocCall',
    sector: 'Healthcare',
    location: 'UK – India',
    status: 'Live',
    brand: ['#3B6FB0', '#E0569B'],
    badge: 'Two countries · one point of contact',
    shot: 'meddoccall',
    url: 'https://meddoccall.co.uk/',
    caption: 'Brand, website and launch for a UK–India healthcare service — now live.',
    description: 'A complete brand and digital launch — from UK company registration and brand identity to website development, SEO setup and Google integration.',
    scope: ['Business setup', 'Brand & website', 'SEO optimisation', 'Google integration'],
    challenge: 'MedDocCall helps people in the UK connect with medical specialists in India. As a new business, it needed everything from the ground up — and visitors making a healthcare decision need to trust who they’re contacting and understand what happens next.',
    pains: ['No company or brand yet', 'A complex service to explain', 'Trust is everything', 'Needs to be found from day one'],
    solution: [
      ['Business setup', ['UK company registration', 'Foundational business setup']],
      ['Brand & website', ['Logo and visual identity', 'Modern website development', 'Clear enquiry journey']],
      ['SEO optimisation', ['Technical SEO', 'Search engine setup']],
      ['Google integration', ['Google Business Profile', 'Conversion tracking']],
    ],
    outcomes: ['Registered UK business', 'Professional brand identity', 'Live, mobile-first website', 'Clear second-opinion enquiry journey', 'Search-ready from launch', 'Google profile & tracking'],
  },
];
export const projectPath = (p) => '/case-studies/' + p.id;

// ── Local pages (unique content per town for local SEO) ─────
export const towns = [
  {
    id: 'doncaster',
    name: 'Doncaster',
    seoTitle: 'Business Technology, Websites & IT Systems in Doncaster',
    seoDesc: 'Doncaster business technology consultancy: websites, online shops, POS & stock systems, automation and local SEO for Doncaster businesses. Free consultation.',
    lead: 'From retail stores in the Frenchgate Centre to logistics firms near the iPort, Doncaster is a hub of industry. Face-to-face consultations are available locally — we engineer systems that make your business run faster, cheaper and with fewer errors.',
    focus: [
      ['Retail & hospitality', 'Tills, stock control and online ordering for shops, cafés and takeaways — so the busy Saturday doesn’t break your figures.'],
      ['Trades & logistics', 'Job booking, quoting and dispatch workflows that replace the whiteboard, the group chat and the spreadsheet.'],
      ['Local visibility', 'Google Business Profile and local SEO so “near me” searches in DN postcodes find you first.'],
    ],
    nearby: ['Bentley', 'Armthorpe', 'Thorne', 'Mexborough', 'Conisbrough', 'Bawtry', 'Tickhill', 'Edlington'],
  },
  {
    id: 'rotherham',
    name: 'Rotherham',
    seoTitle: 'Websites, Business Systems & Automation in Rotherham',
    seoDesc: 'Rotherham technology partner for websites, booking systems, stock & POS, workflow automation and local SEO. Founder-led, free first consultation.',
    lead: 'Rotherham is home turf — it’s where we built a website and live-streaming setup for Hebron Pentecostal Assembly. We help local businesses and community organisations get the same practical, well-supported technology.',
    focus: [
      ['Community & charities', 'Websites, streaming, donations and volunteer-friendly systems for churches, charities and community groups.'],
      ['Independent businesses', 'Booking systems, online shops and CRMs for salons, clinics, studios and service firms.'],
      ['Admin automation', 'Connect forms, emails and spreadsheets so routine admin runs itself.'],
    ],
    nearby: ['Rawmarsh', 'Wath-upon-Dearne', 'Maltby', 'Dinnington', 'Swinton', 'Wickersley', 'Kimberworth', 'Thurcroft'],
    project: 'hebron-pentecostal-assembly',
  },
  {
    id: 'sheffield',
    name: 'Sheffield',
    seoTitle: 'Sheffield Web Design, Business Systems & AI Automation',
    seoDesc: 'Sheffield business technology consultancy: fast websites, ecommerce, CRM and stock systems, AI & workflow automation and technical SEO. Free consultation.',
    lead: 'Sheffield’s independents, makers and growing service firms compete with bigger names online. We give them fast websites, connected systems and automation that punch above their weight.',
    focus: [
      ['Makers & independents', 'Online shops with stock that syncs between your workshop, market stall and website.'],
      ['Professional services', 'Client portals, enquiry routing and CRM setup for agencies, consultancies and clinics.'],
      ['Practical AI', 'Triage incoming emails, summarise documents and draft replies — with people in control.'],
    ],
    nearby: ['Kelham Island', 'Ecclesall', 'Hillsborough', 'Crookes', 'Meadowhall', 'Stocksbridge', 'Chapeltown', 'Mosborough'],
  },
  {
    id: 'barnsley',
    name: 'Barnsley',
    seoTitle: 'Barnsley Websites, POS Systems & Business Technology',
    seoDesc: 'Business technology for Barnsley: websites, online shops, till and stock systems, automation and Google visibility for local businesses. Free consultation.',
    lead: 'Barnsley has a strong tradition of market traders and family businesses. We help them add the online side — ordering, bookings and stock that stays in step — without losing what makes them local.',
    focus: [
      ['Market & retail traders', 'Simple card-ready tills, stock lists and click-and-collect that work on a stall or in a shop.'],
      ['Family businesses', 'A modern website and booking system the whole family can update — no developer needed.'],
      ['Getting found', 'Accurate Google listings and service pages that help Barnsley customers choose you.'],
    ],
    nearby: ['Penistone', 'Hoyland', 'Wombwell', 'Royston', 'Cudworth', 'Darfield', 'Dodworth', 'Goldthorpe'],
  },
];
export const townPath = (t) => '/business-technology-' + t.id;

// Tools — shown in the homepage marquee (text only).
export const tools = [
  'Shopify', 'Square', 'Lightspeed', 'Stripe', 'WordPress', 'Microsoft 365', 'Power Automate',
  'Power Apps', 'SharePoint', 'Google Workspace', 'Zapier', 'Make', 'HubSpot', 'Xero', 'OpenAI', 'Cloudflare',
];

// ── Retail & grocery page ───────────────────────────────────
export const retail = {
  pains: ['Manual stock tracking errors', 'Unexpected stock-outs', 'High shrinkage & theft', 'Disconnected card terminals', 'Poor sales reporting', 'Over-ordering slow items', 'Pricing inconsistencies', 'Hours spent on admin'],
  pillars: [
    ['cloud', 'Cloud-based centralisation', 'Access your dashboard from anywhere. Your data is secure and always backed up.'],
    ['pulse', 'Real-time tracking', 'Barcode scanning means every sale updates stock instantly — you know exactly what’s on the shelf.'],
    ['truck', 'Supplier management', 'Automated reorder proposals based on sales velocity. Never run out of best-sellers.'],
    ['layers', 'Multi-location ready', 'Manage one shop or ten. Sync inventory and pricing across every branch.'],
    ['lock', 'Access control', 'Staff permissions and a record of who sold what, and when, to reduce internal shrinkage.'],
  ],
  breakdown: [
    ['Inventory & POS setup', 'Cloud configuration, product catalogue import, cost prices, VAT rules, barcode scanner integration and real-time tracking with automated stock alerts.'],
    ['Hardware configuration', 'POS interface, barcode scanners, receipt printers, cash drawers and integrated card terminals for a seamless checkout.'],
    ['E-commerce + click & collect', 'WooCommerce or Shopify synced with your POS. Click & collect, online orders and stock kept in step across both channels.'],
    ['Automation & business intelligence', 'Low-stock alerts, weekly performance reports, best-seller insights, slow-mover identification and gross profit by category.'],
    ['Multi-location configuration', 'Separate tracking per location, a central master dashboard, online order routing and cross-branch stock visibility.'],
    ['Staff training', 'Sales, returns, stock adjustments, online orders and basic troubleshooting — your team is confident from day one.'],
    ['Data migration & structuring', 'We clean your Excel/CSV data, remove duplicates, standardise categories and structure cost prices for accurate margins.'],
    ['Post-launch support', 'Monitoring, product adjustments, technical support and regular performance reviews as you grow.'],
  ],
  benefits: ['Know stock levels instantly', 'Reduce wastage', 'Avoid over/under ordering', 'Track real-time sales', 'See profit margins', 'Faster checkout', 'Less staff dependency', 'Professional receipts'],
  who: ['Independent grocery shops', 'Convenience stores', 'Retail boutiques', 'Off-licences', 'Mini markets', 'Multi-branch retailers', 'Growing retail SMEs'],
  process: [
    ['Business audit', 'We analyse your current stock, SKU count and workflow bottlenecks.'],
    ['System planning', 'We design the category structure, VAT rules and hardware setup.'],
    ['Hardware guidance', 'We help you choose the right scanners, printers and terminals.'],
    ['Setup & configuration', 'We import products, set pricing and configure the dashboard.'],
    ['Staff training', 'We train you and your team on sales, returns and stock checks.'],
    ['Ongoing support', 'We stay with you to make sure everything runs smoothly.'],
  ],
  faqs: [
    ['What is a cloud-based POS system?', 'A till system that stores your sales and stock data securely online instead of on one machine. You can check figures from anywhere, data is backed up automatically and every till and branch sees the same numbers.'],
    ['Can I track stock across multiple locations?', 'Yes. Each location keeps its own stock count while a central dashboard shows everything, including cross-branch availability and transfers.'],
    ['Will this reduce stock loss?', 'Accurate counts, staff permissions and a clear record of every sale and adjustment make it much easier to spot where stock is going missing and act on it.'],
    ['Do you provide hardware?', 'We advise on and set up the right scanners, printers, cash drawers and card terminals for your shop and budget, and configure everything to work together.'],
    ['How long does implementation take?', 'It depends on your product count and number of locations. After the audit you’ll get a clear timeline; most of the work happens before go-live so trading isn’t disrupted.'],
    ['Do you offer ongoing support?', 'Yes — monitoring, product and menu changes, technical support and regular reviews, on flexible terms with no lock-in.'],
  ],
};

// ── Legal ───────────────────────────────────────────────────
export const privacy = {
  updated: '27 January 2026',
  intro: 'At Starvius, we value transparency and trust. This policy explains how we handle data while delivering business technology solutions.',
  sections: [
    ['Data we collect', '<p>We collect information necessary to implement technology systems, improve our website and communicate with clients about projects.</p><ul><li><strong>Client information:</strong> names, business emails, phone numbers and company details provided during enquiries or onboarding.</li><li><strong>System data:</strong> information about your business operations, technical infrastructure and existing software.</li><li><strong>Website visitor data:</strong> IP addresses, browser types and device information collected by our hosting provider or analytics tools.</li><li><strong>Performance metrics:</strong> data about the performance of implemented automations, AI tools or digital systems.</li></ul>'],
    ['How we use your data', '<ul><li><strong>Service delivery:</strong> carrying out system setups, automation workflows and technical integrations tailored to your business.</li><li><strong>Client communications:</strong> sending technical updates, proposals and invoices.</li><li><strong>Analytics & reporting:</strong> analysing system performance to improve efficiency and results.</li><li><strong>Service improvement:</strong> improving our processes and services based on client feedback.</li></ul>'],
    ['Client data handling', '<p>As a technology consultancy, we often handle sensitive data on behalf of clients. We treat your business data and your customers’ data with the highest level of confidentiality.</p><p>Any customer lists, databases or API keys shared with us for system integration or automation are used strictly for the agreed implementation and are never shared with unauthorised third parties. Please don’t send passwords or API keys through the website contact form.</p>'],
    ['Cookies & tracking', '<p>This website does not currently set analytics or advertising cookies. Interactive features (such as the demos and calculator) run in your browser and are not stored. If we add analytics in future, we’ll update this policy and ask for consent where required.</p>'],
    ['Data security', '<p>We use encryption, secure storage practices and restricted access to protect personal and business information. Only authorised personnel have access to client data, and all are bound by confidentiality agreements.</p>'],
    ['Your rights', '<p>Under UK GDPR and applicable data protection law you have the right to:</p><ul><li><strong>Access</strong> — request copies of your personal data.</li><li><strong>Rectification</strong> — ask us to correct inaccurate information.</li><li><strong>Erasure</strong> — ask us to erase your personal data.</li><li><strong>Restriction</strong> — ask us to restrict processing of your data.</li></ul><p>You can also complain to the Information Commissioner’s Office (ico.org.uk).</p>'],
    ['Third-party services', '<p>To provide our services we may use third-party platforms such as cloud hosting providers, form processors, API services and CRM software. They may access personal data only to perform these tasks on our behalf and are obliged not to disclose or use it for any other purpose.</p>'],
    ['Contact us', '<p>If you have any questions about this policy, email <a href="mailto:hello@starvius.co.uk">hello@starvius.co.uk</a>.</p>'],
  ],
};

export const terms = {
  updated: 'January 2026',
  intro: 'Transparency is key to our partnership. Please read these terms carefully before using our services.',
  sections: [
    ['Introduction', '<p>Welcome to Starvius. These Terms of Service (“Terms”) govern your use of our website at starvius.co.uk (the “Site”) and the business technology services provided by Starvius (“we”, “us” or “our”).</p><p>By accessing our website or engaging our services, you agree to be bound by these Terms. If you disagree with any part of them, you may not access the service.</p>'],
    ['Definitions', '<ul><li><strong>“Client”</strong> means the individual or entity engaging Starvius for services.</li><li><strong>“Services”</strong> means the business technology consultancy, system implementation, automation and related services provided by Starvius.</li><li><strong>“Deliverables”</strong> means the final systems, configurations, code or reports created for the Client.</li><li><strong>“Agreement”</strong> means the contract or proposal signed by the Client, which incorporates these Terms.</li></ul>'],
    ['Scope of services', '<p>Starvius provides business technology consultancy across five pillars:</p><ul><li><strong>Digital Infrastructure Setup:</strong> websites, e-commerce platforms and CRM systems.</li><li><strong>Automation & AI Integration:</strong> workflows and AI tools to reduce manual work.</li><li><strong>Business Systems Implementation:</strong> POS, inventory management and operational software.</li><li><strong>Online Presence & Visibility:</strong> technical SEO, analytics setup and digital footprint optimisation.</li><li><strong>Ongoing Support & Optimisation:</strong> technical maintenance, security updates and performance tuning.</li></ul><p>The specific scope of each project is set out in a separate Proposal or Statement of Work (SOW). Changes to scope must be agreed in writing and may result in additional fees.</p>'],
    ['Client responsibilities', '<p>To ensure the project succeeds, the Client agrees to:</p><ul><li>Provide necessary access to accounts (e.g. hosting, API keys, software admin panels) in a timely manner.</li><li>Deliver required content and data within agreed timelines.</li><li>Review and approve configurations and deliverables promptly to avoid delays.</li><li>Ensure materials and data provided to Starvius do not infringe third-party intellectual property rights.</li></ul>'],
    ['Fees, invoicing and payment', '<p><strong>Payment terms:</strong> invoices are due on receipt unless otherwise specified in the Agreement. A deposit is typically required before implementation work begins.</p><p><strong>Late payments:</strong> we reserve the right to suspend services if payments are not made within 14 days of the due date.</p><p><strong>Refunds:</strong> due to the nature of technical implementation, payments are generally non-refundable once work has commenced, except as explicitly stated in specific contract terms.</p>'],
    ['Intellectual property', '<p>On full payment of all fees, the Client owns the intellectual property rights to the final Deliverables created specifically for them (e.g. website code, custom scripts, system configurations).</p><p>Starvius retains the right to use the Deliverables for its portfolio, case studies and internal knowledge base, and retains ownership of any pre-existing tools, frameworks or code libraries used to create them.</p>'],
    ['Confidentiality', '<p>Both parties agree to keep confidential all non-public information disclosed by the other (“Confidential Information”), including business strategies, technical architecture, customer data and pricing. This obligation survives termination of the Agreement.</p>'],
    ['Warranties and disclaimers', '<p>Starvius warrants that services will be performed in a professional and workmanlike manner.</p><p><strong>Disclaimer:</strong> except as expressly stated, we make no guarantees about specific business outcomes (e.g. revenue increases or third-party software uptime), as these depend on external factors and third-party platforms outside our control.</p>'],
    ['Limitation of liability', '<p>To the maximum extent permitted by law, Starvius shall not be liable for any indirect, incidental, special or consequential damages, including loss of profits, data or business opportunities, arising out of or in connection with our services. Our total liability shall not exceed the amount paid by the Client to Starvius in the six (6) months preceding the claim.</p>'],
    ['Indemnification', '<p>The Client agrees to indemnify and hold Starvius harmless from any claims, damages or expenses arising from the Client’s use of the Deliverables, breach of these Terms, or infringement of third-party rights caused by materials provided by the Client.</p>'],
    ['Term and termination', '<p><strong>Term:</strong> the Agreement begins on the date of acceptance and continues until the services are completed or either party terminates it.</p><p><strong>Termination:</strong> either party may terminate with written notice as specified in the proposal (typically 30 days for ongoing support services). On termination, the Client must pay for all services rendered up to the termination date.</p>'],
    ['Third-party services', '<p>Our services may involve integrating third-party tools (e.g. cloud hosting, payment gateways, SaaS platforms). We are not responsible for the availability, performance or terms of these providers. Third-party subscription costs are the Client’s responsibility unless otherwise agreed.</p>'],
    ['Data protection & privacy', '<p>We process personal data in accordance with our <a href="/privacy-policy">Privacy Policy</a> and applicable data protection laws (including UK GDPR). By using our services, you consent to such processing and warrant that all data you provide is accurate.</p>'],
    ['Governing law', '<p>These Terms are governed by the laws of England and Wales. Any disputes arising under or in connection with them are subject to the exclusive jurisdiction of the courts of England and Wales.</p>'],
    ['Amendments & contact', '<p>We may modify these Terms at any time and will give notice of significant changes by posting the new Terms on this site. Questions? Email <a href="mailto:hello@starvius.co.uk">hello@starvius.co.uk</a>.</p>'],
  ],
};

// ── Who we work with (sectors) ──────────────────────────────
export const sectors = [
  ['cart', 'Retail & grocery', 'POS, inventory and stock control across tills, branches and online.', '/retail-grocery-pos-stock-management-uk'],
  ['calendar', 'Service businesses', 'Booking systems, CRM implementation and automated invoicing.', '/services/automation-ai'],
  ['heart', 'Churches & non-profits', 'Live streaming, volunteer-friendly systems and digital presence.', '/case-studies/hebron-pentecostal-assembly'],
  ['rocket', 'SMEs & start-ups', 'Scalable digital infrastructure and operational automation from day one.', '/services/digital-infrastructure'],
];
