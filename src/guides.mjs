// ─────────────────────────────────────────────────────────────
//  Guides — helpful articles that target informational searches
// ─────────────────────────────────────────────────────────────
export const guidePath = (g) => '/guides/' + g.id;

const src = (list) =>
  `<aside class="sources"><h2>Sources & further reading</h2><ul>${list.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></aside>`;

export const guides = [
  {
    id: 'how-much-does-a-website-cost-uk',
    title: 'How much does a website cost in the UK? (2026 guide)',
    seoTitle: 'How Much Does a Website Cost in the UK? 2026 Price Guide',
    desc: 'Realistic 2026 UK website prices for freelancers and small businesses — DIY builders, freelancers and agencies compared, plus the running costs people forget.',
    category: 'Pricing',
    date: '2026-11-29',
    mins: 7,
    icon: 'pound',
    audience: ['personal-trainers-coaches', 'events-weddings'],
    service: 'digital-infrastructure',
    takeaways: [
      'DIY builders are cheapest up front but cost you time and monthly fees.',
      'A professionally built small-business site from a freelancer typically sits in the low thousands; agencies charge more for similar scope.',
      'Budget for running costs — hosting, domain, updates and support — not just the build.',
      'The right question is what the site needs to do: show work, take bookings, sell or connect to your systems.',
    ],
    body: `
<p>“How much is a website?” is one of the first questions every freelancer and small business asks — and the honest answer is that it depends on what the website has to <em>do</em>. A one-page portfolio and an online shop connected to your till are completely different jobs. Here’s how the UK market breaks down in 2026, so you can budget with confidence.</p>

<h2>The three ways to get a website</h2>
<h3>1. Do it yourself with a website builder</h3>
<p>Builders like Wix, Squarespace and Shopify let you start for a monthly subscription. UK guides put most builder plans somewhere between a few pounds and a few hundred pounds a month, depending on features and ecommerce. The trade-off is your time: design, writing, image optimisation and SEO are all on you, and leaving later can mean starting again.</p>
<p><strong>Best for:</strong> testing an idea, very tight budgets, or people who genuinely enjoy building their own site.</p>

<h3>2. Hire a freelancer or small consultancy</h3>
<p>For most small businesses this is the sweet spot. Recent UK pricing research puts a five-page brochure site from a competent freelancer in the low thousands of pounds, with agencies typically charging more for similar scope. You get a custom design, proper mobile performance and SEO foundations without agency overheads.</p>
<p><strong>Best for:</strong> freelancers, sole traders and small businesses who want something professional that wins work.</p>

<h3>3. Hire an agency</h3>
<p>Agencies bring larger teams and processes, which suits complex builds — but small businesses often pay for capacity they don’t need. Complex bespoke builds can run well into five figures.</p>

<h2>What actually changes the price?</h2>
<ul>
<li><strong>Number of pages and content:</strong> more pages, more design and writing time.</li>
<li><strong>Custom design vs template:</strong> a design built around your brand takes longer than adjusting a theme.</li>
<li><strong>Functionality:</strong> bookings, deposits, online shops, client portals and integrations add development and testing.</li>
<li><strong>Content:</strong> whether you supply text and photos, or need help writing and producing them.</li>
<li><strong>SEO and performance:</strong> structured data, speed optimisation and local SEO are worth doing properly from the start.</li>
<li><strong>Systems:</strong> connecting your site to a CRM, booking tool, POS or stock system is where a website starts saving you hours.</li>
</ul>

<h2>The running costs people forget</h2>
<p>The build is only part of the picture. Plan for a domain name (usually a small yearly fee), hosting, security updates, backups and occasional changes. Some guides suggest budgeting tens to a couple of hundred pounds a month for ongoing maintenance on a professionally run site, depending on how much you want handled for you.</p>

<h2>What should a freelancer budget?</h2>
<p>If you’re a photographer, musician, PT, stylist or tradesperson, you usually don’t need a large site. You need a fast, focused one that does three things brilliantly: shows your work, builds trust with reviews, and makes it effortless to book or enquire. That keeps the budget sensible and the results strong.</p>

<div class="callout"><strong>How Starvius prices work:</strong> every project gets a clear, written scope and a fixed quote before anything starts — no long contracts and no surprise invoices. See our <a href="/packages">packages</a> or <a href="/contact">ask for a free consultation</a>.</div>

${src([
  ['Whito — Website design costs UK 2026', 'https://whito.co.uk/research/website-design-costs-uk/'],
  ['Startups.co.uk — How much does a website cost?', 'https://startups.co.uk/websites/how-much-does-a-website-cost/'],
  ['ExpertSure — Website development costs UK', 'https://www.expertsure.com/uk/web-design/website-development-costs/'],
  ['Bark — Web design price guide', 'https://www.bark.com/en/gb/web-design/web-design-price-guide'],
])}`,
  },
  {
    id: 'photography-portfolio-website',
    title: 'What should a photography portfolio website include?',
    seoTitle: 'What Should a Photography Portfolio Website Include? (Checklist)',
    desc: 'A practical checklist for photographers and creatives: galleries, about page, packages, reviews, enquiry forms, speed and SEO — everything that turns visitors into bookings.',
    category: 'Portfolios',
    date: '2026-11-29',
    mins: 6,
    icon: 'camera',
    audience: ['photographers', 'creatives'],
    service: 'digital-infrastructure',
    takeaways: [
      'Curate ruthlessly — show only the work you want to be hired for.',
      'Organise galleries by niche so clients find relevant work fast.',
      'An about page and clear pricing do as much selling as the photos.',
      'Speed, mobile layout and local SEO decide whether anyone sees it at all.',
    ],
    body: `
<p>Your portfolio is your shop window, your CV and your sales pitch in one. Photography platforms and educators all land on the same idea: a great portfolio isn’t a dump of every shoot — it’s a curated, easy-to-navigate story that makes the right client think “that’s exactly what I want.” Here’s the checklist we use when building photography and creative portfolios.</p>

<h2>1. A tight, curated selection</h2>
<p>Only show work you want more of. If you don’t enjoy a genre, leave it out — every image teaches clients what to hire you for. Many photographers find that fewer, stronger images outperform big galleries.</p>

<h2>2. Galleries organised by niche</h2>
<p>Weddings, portraits, products, events — separate galleries let each visitor jump straight to relevant work. A specialist focus also helps you stand out and rank for niche searches like “newborn photographer Doncaster”.</p>

<h2>3. An about page that sounds like you</h2>
<p>Clients book people, not just pictures. Explain your background, what drew you to your niche and what working with you is like. A friendly photo of you helps more than you’d think.</p>

<h2>4. Packages and “starting from” prices</h2>
<p>You don’t need to publish every price, but a clear starting point filters out mismatched enquiries and saves you hours of DMs.</p>

<h2>5. Reviews and social proof</h2>
<p>Testimonials, publications, awards and recognisable clients all reduce the risk of booking you. Put them near your enquiry button, not hidden on a separate page.</p>

<h2>6. An enquiry form that asks the right questions</h2>
<p>Ask for the date, location, shoot type and budget up front. Make contact details clickable on mobile, and send an instant acknowledgement so clients know you’ve got their message.</p>

<h2>7. Speed and mobile performance</h2>
<p>Most people will view your portfolio on a phone. Huge image files are the number one reason photography sites feel slow. Modern formats and responsive image sizes keep quality high without the wait.</p>

<h2>8. SEO basics</h2>
<p>Use descriptive page titles, alt text on key images, a page per service and a properly set-up Google Business Profile. Connect Google Search Console so you can see what people search to find you.</p>

<h2>9. Social links — but your site comes first</h2>
<p>Instagram is a great hook, but you don’t own it. Use social to bring people to your website, where they can see your full story and book.</p>

<div class="callout">Want this done for you? See our <a href="/websites-for/photographers">websites for photographers</a> and <a href="/websites-for/creatives">portfolios for creatives</a>.</div>

${src([
  ['Format — What should a photographer’s website include in 2026?', 'https://www.format.com/magazine/resources/photography/photography-website-checklist'],
  ['Adobe Express — How to make a photography portfolio', 'https://www.adobe.com/uk/express/discover/how-to/portfolio/photography'],
  ['Pic-Time — Using your portfolio to attract more clients', 'https://blog.pic-time.com/blog/photo-portfolio-to-attract-clients'],
  ['Shopify — How to make a photography portfolio', 'https://www.shopify.com/blog/how-to-make-a-photography-portfolio'],
])}`,
  },
  {
    id: 'electronic-press-kit-musicians-djs',
    title: 'Electronic press kit (EPK) for musicians & DJs: what to include',
    seoTitle: 'Electronic Press Kit (EPK) for Musicians & DJs: What to Include',
    desc: 'What an EPK is, why bookers expect one, and exactly what to put in it — bio, music, photos, video, highlights, gigs and booking details — for bands, artists and DJs.',
    category: 'Musicians',
    date: '2026-11-29',
    mins: 5,
    icon: 'music',
    audience: ['musicians-djs'],
    service: 'digital-infrastructure',
    takeaways: [
      'An EPK is one web page with everything a booker needs to say yes.',
      'Lead with a strong short bio and your best music — bookers decide fast.',
      'Include press photos, video, highlights and clear booking contacts.',
      'Host it on your own website so one link always works and stays up to date.',
    ],
    body: `
<p>An electronic press kit — EPK — is your music CV. Promoters, venue bookers, festival programmers, journalists and wedding couples all want the same thing: one link that answers every question. Music industry guides consistently describe it as a single page holding your bio, music, photos, video, press, show dates and contact details.</p>

<h2>Why you need one</h2>
<p>Bookers receive a lot of pitches. If they have to dig through Instagram, Spotify and a Linktree to work out who you are, you’ve made their job harder. An EPK looks professional, saves them time and makes you easier to book.</p>

<h2>What to include</h2>
<h3>1. A short, punchy bio</h3>
<p>Write the first paragraph as a standalone pitch — some people will only copy that part. Follow with a longer version covering your sound, influences and story.</p>

<h3>2. Your best music, ready to play</h3>
<p>Embed two or three of your strongest tracks or mixes. DJs should include a SoundCloud or Mixcloud mix; bands and artists can embed Spotify, Bandcamp or YouTube.</p>

<h3>3. Press photos</h3>
<p>High-quality images in a few styles and orientations, with a download option. Media outlets need different sizes, so make it easy.</p>

<h3>4. Video</h3>
<p>Live footage is gold for bookers — it shows how you perform and how a crowd reacts.</p>

<h3>5. Highlights and press</h3>
<p>Notable venues and festivals, support slots, airplay, residencies and the best press quotes. Treat it like a résumé.</p>

<h3>6. Upcoming gigs</h3>
<p>Active acts get booked. Keep a current list of dates.</p>

<h3>7. Technical rider and set details (optional)</h3>
<p>Line-up, set lengths and basic technical needs help venues plan.</p>

<h3>8. Booking contact</h3>
<p>A professional email, a mobile number and — if someone manages your bookings — their details. A booking form that asks for date, venue and set length speeds everything up.</p>

<h2>Host it on your own website</h2>
<p>PDF press kits go out of date and get lost in inboxes. A press kit page on your own website is always current, works on any device and is one link you can drop in every pitch.</p>

<div class="callout">We build artist websites with a built-in EPK, gig listings and booking forms. See <a href="/websites-for/musicians-djs">websites for musicians, bands & DJs</a>.</div>

${src([
  ['Pixpa — Electronic press kit guide', 'https://www.pixpa.com/blog/electronic-press-kit'],
  ['Bandzoogle — 8 things every band’s press kit needs', 'https://bandzoogle.com/blog/the-8-things-that-should-be-in-every-band-s-digital-press-kit'],
  ['Bandzoogle — How to create a DJ press kit', 'https://bndzgl.com/blog/how-to-create-a-dj-press-kit'],
  ['Digital DJ Tips — Press kit essentials', 'https://www.digitaldjtips.com/6-press-kit-essentials-need-right-now/'],
])}`,
  },
  {
    id: 'google-business-profile-checklist',
    title: 'Google Business Profile checklist: rank higher in local search',
    seoTitle: 'Google Business Profile Checklist 2026: Rank Higher Locally',
    desc: 'A practical Google Business Profile checklist for local businesses and sole traders: categories, services, photos, reviews and consistent details to rank in Maps.',
    category: 'Local SEO',
    date: '2026-11-29',
    mins: 6,
    icon: 'pin',
    audience: ['hair-beauty', 'tradespeople'],
    service: 'online-visibility',
    takeaways: [
      'Your primary category is one of the strongest local ranking factors — choose it carefully.',
      'Fill in every field: services, hours, photos, description and booking link.',
      'A steady flow of genuine, recent reviews matters — and so does replying to them.',
      'Keep your name, address and phone identical everywhere online.',
    ],
    body: `
<p>If you serve customers locally — a barber, a plumber, a café, a photographer — your Google Business Profile is often the first thing people see, before your website. Industry surveys of local SEO experts consistently rank Google Business Profile signals among the most important factors for appearing in the Maps “local pack”. Here’s a checklist you can work through in an afternoon.</p>

<h2>1. Choose the right primary category</h2>
<p>Recent local search research ranks your primary category at or near the top of all local ranking factors. Pick the category that best describes your core service (“Wedding photographer” rather than just “Photographer”, for example), then add relevant secondary categories.</p>

<h2>2. Use your real business name</h2>
<p>Use the name customers know you by. Stuffing extra keywords into your business name breaks Google’s guidelines and risks suspension.</p>

<h2>3. Fill in services and products</h2>
<p>List each service in plain language, with descriptions. Keywords in your listed services have become noticeably more important in recent studies.</p>

<h2>4. Set accurate hours — including holidays</h2>
<p>Accurate opening hours help both customers and rankings. Update special hours for bank holidays and Christmas.</p>

<h2>5. Add real photos regularly</h2>
<p>Your work, your premises, your team, your van. Real photos build trust and keep the profile active.</p>

<h2>6. Build a steady stream of genuine reviews</h2>
<p>Experts highlight review quantity, recency and a sustained flow over time. Ask every happy customer: a QR code at the till, a follow-up text or email, or simply asking in person. Never buy reviews or offer incentives for them.</p>

<h2>7. Reply to reviews</h2>
<p>Thank people for positive reviews and respond calmly to negative ones. Future customers read your replies.</p>

<h2>8. Keep your details consistent everywhere</h2>
<p>Your name, address and phone number (NAP) should match exactly on your website, Google profile and directories such as Yell, Bing Places, Apple Maps and Facebook. Citation consistency is also emerging as a factor in AI-powered search results.</p>

<h2>9. Link to the right page</h2>
<p>Point your profile’s website link at a page that matches what people searched for, and add a booking or quote link if you have one.</p>

<h2>10. Post updates — naturally</h2>
<p>Share offers, news and recent jobs. Write for people, not keywords — keyword-stuffed posts and descriptions are flagged as negative factors.</p>

<div class="callout">Want it done properly? Our <a href="/services/online-visibility">online visibility service</a> covers Google Business Profile setup, reviews strategy, citations and technical SEO.</div>

${src([
  ['Whitespark — Local Search Ranking Factors 2026', 'https://whitespark.ca/local-search-ranking-factors/'],
  ['BrightLocal — Google’s local algorithm & ranking factors', 'https://www.brightlocal.com/learn/google-local-algorithm-and-ranking-factors/'],
  ['Uberall — Local search ranking factors to watch', 'https://uberall.com/en-us/resources/blog/google-ranking-factors-to-watch'],
  ['StoreRocket — Local SEO ranking factors 2026', 'https://storerocket.io/learn/local-seo-ranking-factors'],
])}`,
  },
  {
    id: 'tradespeople-own-website-vs-directories',
    title: 'Lead directories vs your own website: how tradespeople can own their leads',
    seoTitle: 'Checkatrade vs Your Own Website: How Tradespeople Win Direct Leads',
    desc: 'Lead directories and paid listings vs your own website and Google profile — the real trade-offs for UK plumbers, electricians, builders and other tradespeople.',
    category: 'Trades',
    date: '2026-11-29',
    mins: 5,
    icon: 'tool',
    audience: ['tradespeople'],
    service: 'digital-infrastructure',
    takeaways: [
      'Most homeowners start with an online search — and many still rely on word of mouth.',
      'Directory reviews and profiles belong to the platform, not you.',
      'A simple website plus a strong Google profile can win direct, uncontested leads.',
      'You don’t have to choose — use directories for trust while building your own channel.',
    ],
    body: `
<p>Lead directories and paid listings promise a steady flow of jobs — for a monthly fee. For some trades they work; for others, the maths doesn’t add up. Here’s an honest look at the trade-offs, and how to build a lead source you actually own.</p>

<h2>How customers really find tradespeople</h2>
<p>UK research estimates that the large majority of homeowners start with an online search when they need a tradesperson, while word-of-mouth recommendations are still hugely important. Both routes can lead customers straight to you — without a middleman — if you’re easy to find and look trustworthy when they land.</p>

<h2>The case for directories</h2>
<ul>
<li>Recognised brands that homeowners trust.</li>
<li>A quick way to appear somewhere credible when you’re starting out.</li>
<li>Vetting and review systems that reassure customers.</li>
</ul>

<h2>The downsides</h2>
<ul>
<li><strong>Ongoing cost:</strong> UK memberships are commonly quoted in the hundreds to thousands of pounds a year.</li>
<li><strong>Competition on the same page:</strong> customers compare you directly with rivals.</li>
<li><strong>Shared or poor-quality leads:</strong> on some pay-per-lead sites the same job goes to several trades.</li>
<li><strong>Rented reputation:</strong> your reviews live on their platform. Stop paying and that visibility goes with them.</li>
</ul>

<h2>What owning your leads looks like</h2>
<ol>
<li><strong>A Google Business Profile</strong> with the right category, your service area, photos and a steady flow of reviews.</li>
<li><strong>A simple, fast website</strong> with your services, recent projects, reviews, accreditations and a quote form.</li>
<li><strong>A review habit</strong> — ask every happy customer, every time.</li>
<li><strong>A referral habit</strong> — make it easy for past customers to recommend you.</li>
</ol>
<p>When someone lands on your own website, they’re not comparing you with five competitors — they’re already halfway to booking.</p>

<h2>You don’t have to choose</h2>
<p>Many trades keep a basic directory profile for trust while building their own website and Google presence. Over time, as direct enquiries grow, the paid listing becomes optional rather than essential.</p>

<div class="callout">See our <a href="/websites-for/tradespeople">websites for tradespeople</a> — quote forms, project galleries, reviews you own and local SEO.</div>

${src([
  ['Whito — Trades lead generation costs UK', 'https://whito.co.uk/research/trades-lead-generation-cost-uk/'],
  ['Gas Engineer Software — Are lead gen sites worth it?', 'https://gasengineersoftware.co.uk/blog/lead-gen-site-guide-for-heating-businesses/'],
  ['Markel UK — Best websites for tradespeople', 'https://www.markeluk.com/knowledge-centre/best-websites-for-tradespeople'],
])}`,
  },
];
