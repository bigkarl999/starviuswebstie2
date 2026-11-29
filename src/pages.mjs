import {
  site, services, servicePath, retailPath, svc, starts, steps, reasons, faqs, projects, projectPath,
  towns, townPath, tools, retail as R, privacy, terms, sectors,
} from './data.mjs';
import { icon } from './icons.mjs';
import { audiences, audiencePath, audienceHub, packages } from './audiences.mjs';
import { guides, guidePath } from './guides.mjs';
import { consultants, consultantPath, consultantHub, recruitment as RS } from './consultants.mjs';
import { industries, industryPath, industryHub, categories, catOf } from './industries.mjs';
import { esc, eyebrow, faqBlock, ctaBand, pageHero, crumbs, faqSchema } from './layout.mjs';

const arrow = icon('arrow', 18);

// ── Reusable bits ───────────────────────────────────────────
function serviceCard(s, i) {
  return `<a class="svc-card reveal" data-spot href="${servicePath(s)}" style="--d:${i * 70}ms">
    <span class="svc-num">0${i + 1}</span>
    <span class="svc-ico">${icon(s.icon, 26)}</span>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.summary)}</p>
    <ul>${s.includes.slice(0, 3).map(([n]) => `<li>${icon('check', 14)}${esc(n)}</li>`).join('')}</ul>
    <span class="svc-go">Learn more ${icon('arrowUp', 16)}</span>
  </a>`;
}

function mock(p, big = false) {
  // Real homepage screenshot in a glass browser frame, lit with the client's brand colours.
  const host = p.url.replace('https://', '').replace(/\/$/, '');
  const [c1, c2] = p.brand;
  return `<figure class="shot${big ? ' shot-big' : ''}" data-tilt style="--b1:${c1};--b2:${c2}">
    <div class="shot-glow" aria-hidden="true"></div>
    <div class="shot-frame">
      <div class="shot-bar"><span class="shot-dots"><i></i><i></i><i></i></span><span class="shot-url">${icon('lock', 12)}${esc(host)}</span><span class="shot-live"><i></i>Live</span></div>
      <div class="shot-view">
        <img src="/img/work-${p.shot}-1056.webp" srcset="/img/work-${p.shot}-640.webp 640w, /img/work-${p.shot}-1056.webp 1056w" sizes="${big ? '(max-width: 960px) 92vw, 560px' : '(max-width: 960px) 92vw, 540px'}" width="1056" height="624" alt="${esc(p.alt)}" loading="${big ? 'eager' : 'lazy'}" decoding="async">
        <span class="shot-glare" aria-hidden="true"></span>
      </div>
    </div>
    <figcaption class="shot-badge">${icon('check', 13)}${esc(p.badge)}</figcaption>
  </figure>`;
}

function projectCard(p, i) {
  return `<article class="proj reveal" style="--d:${i * 90}ms;--b1:${p.brand[0]}">
    <a href="${projectPath(p)}" class="proj-link" aria-label="Read the ${esc(p.name)} case study"></a>
    <div class="proj-media">${mock(p)}</div>
    <div class="proj-body">
      <div class="proj-meta"><span class="pill">${esc(p.sector)}</span><span class="pill pill-${p.status === 'Live' ? 'live' : 'dev'}">${p.status === 'Live' ? '● ' : ''}${esc(p.status)}</span></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.caption)}</p>
      <ul class="chips">${p.scope.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <span class="link">Read case study ${icon('arrow', 16)}</span>
    </div>
  </article>`;
}

function stepsList(list = steps) {
  return `<ol class="steps" data-steps>${list
    .map(([t, d], i) => `<li class="step reveal" style="--d:${i * 80}ms"><span class="step-n">0${i + 1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`)
    .join('')}<span class="steps-line" aria-hidden="true"><span></span></span></ol>`;
}

// ── HOME ────────────────────────────────────────────────────
function heroConsole() {
  return `<div class="console reveal" aria-hidden="true" data-console>
    <div class="console-bar"><span></span><span></span><span></span><b>starvius://live-system</b><em class="console-live">● live</em></div>
    <div class="console-flow">
      <div class="cf-node" data-n="0">${icon('browser', 18)}<span>Website</span></div>
      <div class="cf-wire"><i></i></div>
      <div class="cf-node" data-n="1">${icon('user', 18)}<span>CRM</span></div>
      <div class="cf-wire"><i></i></div>
      <div class="cf-node" data-n="2">${icon('stock', 18)}<span>Stock</span></div>
      <div class="cf-wire"><i></i></div>
      <div class="cf-node" data-n="3">${icon('pulse', 18)}<span>Dashboard</span></div>
    </div>
    <div class="console-log" data-log></div>
    <div class="console-stats">
      <div><small>Manual steps</small><b data-stat-a>0</b></div>
      <div><small>Hours saved / wk</small><b data-stat-b>0</b></div>
      <div><small>Errors</small><b class="ok">0</b></div>
    </div>
  </div>`;
}

function finder() {
  return `<section class="section finder-sec" id="start"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Where to start')}<h2>What would you like to <span class="grad">make easier?</span></h2><p class="lede-sm">Pick the one that sounds most like your business — we’ll show you how it could work.</p></div>
    <div class="finder reveal" data-finder>
      <div class="finder-tabs" role="tablist" aria-label="Starting points">${starts
        .map((s, i) => `<button role="tab" id="ft-${s.id}" aria-controls="fp-${s.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon(s.icon, 20)}<span>${esc(s.label)}</span></button>`)
        .join('')}</div>
      <div class="finder-panels">${starts
        .map((s, i) => {
          const sv = svc(s.service);
          return `<div class="finder-panel" role="tabpanel" id="fp-${s.id}" aria-labelledby="ft-${s.id}"${i === 0 ? '' : ' hidden'}>
          <div class="fp-copy"><h3>${esc(s.label)}</h3><p>${esc(s.text)}</p><a class="btn btn-ghost btn-sm" href="${servicePath(sv)}">${esc(sv.name)} ${icon('arrow', 16)}</a></div>
          <ol class="fp-flow">${s.flow.map((f, j) => `<li style="--i:${j}"><span>${j + 1}</span>${esc(f)}</li>`).join('')}</ol>
        </div>`;
        })
        .join('')}</div>
    </div></div></section>`;
}

function automationDemo() {
  const nodes = [
    ['browser', 'Web form', 'New enquiry from website'],
    ['user', 'CRM', 'Customer record created'],
    ['mail', 'Email', 'Confirmation sent to customer'],
    ['calendar', 'Tasks', 'Follow-up assigned to you'],
    ['pulse', 'Dashboard', 'Pipeline updated'],
  ];
  return `<section class="section auto-sec" id="automation"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Interactive demo')}<h2>Watch one enquiry <span class="grad">run itself.</span></h2>
      <p class="lede-sm">This is what “automation” actually means. Press run and follow a single website enquiry through five systems — no copy-and-paste, no forgotten follow-ups.</p>
      <div class="auto-compare"><div><small>Done by hand</small><b>~12 min</b><span>per enquiry</span></div><div class="hl"><small>Automated</small><b data-auto-time>—</b><span>per enquiry</span></div></div>
      <a class="link" href="/services/automation-ai">Automation & AI services ${icon('arrow', 16)}</a>
    </div>
    <div class="auto reveal" data-auto>
      <div class="auto-head"><span>${icon('bolt', 16)} workflow: new-enquiry.flow</span><button class="btn btn-primary btn-sm" type="button" data-auto-run>${icon('play', 14)} Run workflow</button></div>
      <ol class="auto-nodes">${nodes.map(([ic, n, d], i) => `<li class="an" data-an="${i}"><span class="an-ico">${icon(ic, 20)}</span><div><b>${n}</b><small>${d}</small></div><span class="an-state">${icon('check', 14)}</span></li>`).join('')}</ol>
      <pre class="auto-log" data-auto-log aria-live="polite">$ ready — press “Run workflow”</pre>
    </div>
  </div></section>`;
}

function calculator() {
  return `<section class="section calc-sec" id="calculator"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Admin cost calculator')}<h2>What is manual admin <span class="grad">costing you?</span></h2><p class="lede-sm">Time is money. Move the sliders to estimate what repetitive admin costs your business each year — and what automation could give back.</p></div>
    <div class="calc reveal" data-calc>
      <div class="calc-inputs">
        <label><span>People doing admin <output data-o="staff">3</output></span><input type="range" min="1" max="25" value="3" data-i="staff"></label>
        <label><span>Hours each per week on repetitive tasks <output data-o="hours">6</output></span><input type="range" min="1" max="30" value="6" data-i="hours"></label>
        <label><span>Average hourly cost <output data-o="rate">£15</output></span><input type="range" min="11" max="60" value="15" data-i="rate"></label>
        <label><span>Share that could be automated <output data-o="pct">40%</output></span><input type="range" min="10" max="80" step="5" value="40" data-i="pct"></label>
      </div>
      <div class="calc-out">
        <div class="co-main"><small>Manual admin costs you about</small><b data-r="cost">£0</b><span>per year</span></div>
        <div class="co-row"><div><small>Hours you could get back</small><b data-r="hrs">0</b><span>per year</span></div><div><small>Potential value</small><b class="cy" data-r="save">£0</b><span>per year</span></div></div>
        <div class="co-bar" aria-hidden="true"><span data-r="bar"></span></div>
        <p class="co-note">An illustrative estimate based on 48 working weeks — not a quote. Every business is different; we’ll look at yours properly in a free consultation.</p>
        <a class="btn btn-primary btn-block" href="/contact?topic=automation">Get a real estimate ${arrow}</a>
      </div>
    </div>
  </div></section>`;
}

export function home() {
  const hero = `<section class="hero" data-hero>
    <canvas class="hero-canvas" data-stars aria-hidden="true"></canvas>
    <div class="hero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="badge reveal"><span class="badge-dot"></span>UK-based business technology & digital systems consultancy</p>
        <h1 class="hero-h1">Digital systems that <span class="rotator" data-rotator aria-live="off"><span class="rot-word grad">actually work.</span></span></h1>
        <p class="lede reveal">Time is money. We build systems that save both — websites, POS & stock, automation and AI that finally work together, set up in plain English for UK small businesses and freelancers.</p>
        <div class="actions reveal"><a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="#automation">${icon('play', 16)} See it in action</a></div>
        <ul class="hero-trust reveal"><li>${icon('check', 16)}No long contracts</li><li>${icon('check', 16)}Clear, fixed scope</li><li>${icon('check', 16)}Reply within 24h</li></ul>
      </div>
      <div class="hero-visual">${heroConsole()}</div>
    </div>
    <a class="scroll-cue" href="#start" aria-label="Scroll to content"><span></span></a>
  </section>`;

  const marquee = `<section class="marquee-sec" aria-label="Tools and platforms we set up and connect"><p class="marquee-label">Tools & platforms we set up and connect</p>
    <div class="marquee"><div class="marquee-track">${[...tools, ...tools].map((t) => `<span>${esc(t)}</span>`).join('<i>✦</i>')}</div></div></section>`;

  const problem = `<section class="section problem-sec"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('The real problem')}<h2>It’s not effort. It’s <span class="grad">disconnected systems.</span></h2></div>
    <div class="reveal"><p class="big-p">Most businesses don’t struggle for lack of effort — they struggle because their systems don’t work together. Tools added over time, never properly connected. Details typed twice. Figures nobody quite trusts.</p>
    <p>We set up the right digital tools, automate the manual work that slows you down and build systems that support how you actually run your business — from back-office processes to customer-facing platforms. Simply, reliably and with room to grow.</p>
    <div class="vs"><div class="vs-col vs-bad"><h3>${icon('x', 16)} Before</h3><ul><li>Spreadsheets, sticky notes & group chats</li><li>Same data typed into 3 places</li><li>Stock counts you can’t trust</li><li>Leads lost in an inbox</li></ul></div>
    <div class="vs-col vs-good"><h3>${icon('check', 16)} After Starvius</h3><ul><li>One connected system</li><li>Enter it once, it flows everywhere</li><li>Live stock & sales dashboards</li><li>Every enquiry followed up automatically</li></ul></div></div></div>
  </div></section>`;

  const svcs = `<section class="section svc-sec" id="services"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow('Technology solutions')}<h2>Business systems <span class="grad">built for growth.</span></h2></div><p class="lede-sm">We don’t just provide services — we engineer the complete digital ecosystem your business needs to run efficiently and scale.</p></div>
    <div class="svc-grid">${services.map(serviceCard).join('')}
      <a class="svc-card svc-card-feature reveal" data-spot href="${retailPath}" style="--d:350ms"><span class="svc-num">★</span><span class="svc-ico">${icon('cart', 26)}</span><h3>Retail & grocery systems</h3><p>Complete POS, inventory and stock control — with a till demo you can try right now.</p><span class="svc-go">Try the till ${icon('arrowUp', 16)}</span></a>
      <a class="svc-card svc-card-feature reveal" data-spot href="${RS.path}" style="--d:420ms"><span class="svc-num">★</span><span class="svc-ico">${icon('building', 26)}</span><h3>Recruitment systems</h3><p>Bespoke applicant tracking built around your hiring pipeline — with great candidate experience.</p><span class="svc-go">Try the pipeline ${icon('arrowUp', 16)}</span></a>
    </div></div></section>`;

  const work = `<section class="section work-sec" id="work"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow('Client success stories')}<h2>Real organisations. <span class="grad">Real systems.</span></h2></div><a class="btn btn-ghost btn-sm" href="/case-studies">All case studies ${icon('arrow', 16)}</a></div>
    <div class="proj-grid">${projects.map(projectCard).join('')}</div>
    <figure class="quote reveal">${icon('quote', 34)}<blockquote><p>${esc(projects[0].quote)}</p></blockquote><figcaption>— ${esc(projects[0].quoteBy)}, Rotherham</figcaption></figure>
  </div></section>`;

  const who = `<section class="section who-sec"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Industries we support')}<h2>Specialised systems for <span class="grad">specific sectors.</span></h2></div>
    <div class="who-grid">${sectors.map(([ic, t, d, h], i) => `<a class="who reveal" data-spot href="${h}" style="--d:${i * 70}ms"><span class="who-ico">${icon(ic, 24)}</span><h3>${t}</h3><p>${d}</p><span class="link">Explore ${icon('arrow', 14)}</span></a>`).join('')}</div>
  </div></section>`;

  const process = `<section class="section process-sec"><div class="wrap split">
    <div class="split-intro reveal sticky">${eyebrow('How we work')}<h2>A clear path from <span class="grad">chaos to clarity.</span></h2><p class="lede-sm">No guesswork, no jargon, no surprise invoices. Just a structured path to systems that work.</p><a class="btn btn-primary btn-sm" href="/contact">Start with step one ${icon('arrow', 16)}</a></div>
    ${stepsList()}
  </div></section>`;

  const why = `<section class="section why-sec"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Why Starvius')}<h2>Engineering thinking. <span class="grad">Small-business reality.</span></h2><p class="lede-sm">Every solution is built around efficiency, structure and scalability — and we never sell subscriptions you don’t need.</p></div>
    <div class="why-grid">${reasons.map(([ic, t, d], i) => `<div class="why reveal" data-spot style="--d:${i * 60}ms"><span class="why-ico">${icon(ic, 22)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    <div class="areas reveal"><span>${icon('pin', 18)} Serving South Yorkshire:</span>${towns.map((t) => `<a href="${townPath(t)}">${t.name}</a>`).join('')}<span class="muted">+ remote across the UK</span></div>
  </div></section>`;

  const freelancers = `<section class="section aud-sec"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow('Freelancers & self-employed')}<h2>Work for yourself? <span class="grad">We’ve got you.</span></h2></div><a class="btn btn-ghost btn-sm" href="${audienceHub.path}">All freelancer websites ${icon('arrow', 16)}</a></div>
    <div class="aud-strip reveal">${audiences.map((a) => `<a href="${audiencePath(a)}" style="--ac:${a.accent}">${icon(a.icon, 18)}<span>${esc(a.short)}</span></a>`).join('')}</div>
    <p class="lede-sm reveal" style="margin-top:22px">Portfolios that book shoots, press kits that land gigs, booking sites that fill the diary and quote forms that win jobs — at a price that works for one-person businesses.</p>
  </div></section>`;
  const guideTeaser = `<section class="section"><div class="wrap"><div class="sec-head sec-head-row reveal"><div>${eyebrow('Free guides')}<h2>Straight answers, <span class="grad">no jargon.</span></h2></div><a class="btn btn-ghost btn-sm" href="/guides">All guides ${icon('arrow', 16)}</a></div>
    <div class="guide-grid">${guides.slice(0, 3).map(guideCard).join('')}</div></div></section>`;
  const advisers = `<section class="section aud-sec"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow('Consultants & advisers')}<h2>A website that wins clients. <span class="grad">A CRM that keeps them.</span></h2></div><a class="btn btn-ghost btn-sm" href="${consultantHub.path}">Website + CRM for consultants ${icon('arrow', 16)}</a></div>
    <div class="aud-strip reveal">${consultants.map((c) => `<a href="${consultantPath(c)}" style="--ac:${c.accent}">${icon(c.icon, 18)}<span>${esc(c.short)}</span></a>`).join('')}<a href="${RS.path}" style="--ac:#7B8CFF">${icon('building', 18)}<span>Recruitment systems</span></a></div>
  </div></section>`;
  const inds = `<section class="section aud-sec"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow('Industries')}<h2>Whatever you do, <span class="grad">we know how it works.</span></h2></div><a class="btn btn-ghost btn-sm" href="${industryHub.path}">All ${industries.length} industries ${icon('arrow', 16)}</a></div>
    <nav class="ind-jump reveal" aria-label="Industries">${categories.map((c) => `<a href="${industryHub.path}#${c.id}" style="--ac:${c.accent}">${icon(c.icon, 18)}<span>${esc(c.name)}</span><small>${industries.filter((x) => x.cat === c.id).length}</small></a>`).join('')}</nav>
    <div class="aud-strip reveal" style="margin-top:14px">${['car-washes-valeting', 'garages-mechanics', 'mot-centres', 'restaurants-takeaways', 'dental-practices', 'plumbers-heating-engineers', 'cleaning-companies', 'logistics-couriers'].map((id) => industries.find((x) => x.id === id)).map((x) => `<a href="${industryPath(x)}" style="--ac:${catOf(x).accent}">${icon(x.icon, 18)}<span>${esc(x.short)}</span></a>`).join('')}</div>
  </div></section>`;
  return hero + marquee + finder() + problem + svcs + inds + freelancers + advisers + automationDemo() + work + calculator() + who + process + why + guideTeaser + faqBlock(faqs) + ctaBand();
}

// ── SERVICES INDEX ──────────────────────────────────────────
export function servicesIndex() {
  return pageHero({
    trail: [['Services']],
    eb: 'Our services',
    h1: 'Everything your business runs on, <span class="grad">connected.</span>',
    lede: 'Five pillars, one goal: technology that reduces friction, saves time and supports sustainable growth. Use one service or combine them — we’ll only recommend what you need.',
    actions: `<a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="${retailPath}">Retail systems</a>`,
  }) + `<section class="section"><div class="wrap"><div class="svc-grid">${services.map(serviceCard).join('')}
    <a class="svc-card svc-card-feature reveal" data-spot href="${retailPath}"><span class="svc-num">★</span><span class="svc-ico">${icon('cart', 26)}</span><h3>Retail & grocery systems</h3><p>Our complete package for shops: POS, stock, click & collect and reporting.</p><span class="svc-go">Explore ${icon('arrowUp', 16)}</span></a>
    <a class="svc-card svc-card-feature reveal" data-spot href="${RS.path}"><span class="svc-num">★</span><span class="svc-ico">${icon('building', 26)}</span><h3>Recruitment systems</h3><p>Bespoke applicant tracking: vacancies, candidates, interviews and onboarding.</p><span class="svc-go">Explore ${icon('arrowUp', 16)}</span></a>
    <a class="svc-card svc-card-feature reveal" data-spot href="${consultantHub.path}"><span class="svc-num">★</span><span class="svc-ico">${icon('connect', 26)}</span><h3>Consultant CRMs</h3><p>Websites and CRMs for consultants, advisers, brokers and agents.</p><span class="svc-go">Explore ${icon('arrowUp', 16)}</span></a></div></div></section>
    <section class="section eco-sec"><div class="wrap split"><div class="split-intro reveal">${eyebrow('How it fits together')}<h2>One ecosystem, <span class="grad">not isolated tools.</span></h2><p class="lede-sm">Each service plugs into the others. Hover a pillar to see how it connects.</p></div>
    <div class="eco reveal" data-eco aria-hidden="true"><svg viewBox="0 0 400 400" class="eco-lines"></svg><div class="eco-core"><span class="logo"><span class="logo-a">S</span><span class="logo-dot">.</span></span></div>${services.map((s, i) => `<a tabindex="-1" class="eco-node" href="${servicePath(s)}" style="--a:${i * 72 - 90}deg">${icon(s.icon, 20)}<span>${esc(s.short)}</span></a>`).join('')}</div></div></section>
    ${faqBlock(faqs.slice(0, 4))}${ctaBand()}`;
}

// ── SERVICE DETAIL ──────────────────────────────────────────
export function svcFaqList(s) {
  return [
    [`Who is ${s.name.toLowerCase()} best for?`, `UK small and medium-sized businesses, start-ups, charities and churches that want ${s.summary.charAt(0).toLowerCase() + s.summary.slice(1).replace(/\.$/, '')}. If you’re unsure, a free consultation will tell you quickly whether it’s a fit.`],
    ['Do you work with my existing systems?', 'Yes. We start by auditing what you already use and only replace things when there’s a clear reason. Often the best answer is connecting tools you already pay for.'],
    ['How is it priced?', 'Every project gets a clear, written scope and fixed quote before work starts. No long contracts, no hidden fees — and the first consultation is free.'],
    ['What happens after launch?', 'We train the people who’ll use it and offer flexible ongoing support. You own the deliverables once paid for, so you’re never locked in.'],
  ];
}

export function serviceDetail(s) {
  const rel = s.related.map(svc);
  const proj = s.id === 'business-systems' || s.id === 'automation-ai' ? null : projects[0];
  const aside = `<div class="svc-hero-art reveal" data-spot aria-hidden="true"><div class="sha-ring"></div><div class="sha-ring r2"></div><span class="sha-ico">${icon(s.icon, 64)}</span>${s.outcomes.map((o, i) => `<span class="sha-chip c${i}" style="--i:${i}">${icon('check', 12)}${esc(o)}</span>`).join('')}</div>`;
  const sFaqs = svcFaqList(s);
  return pageHero({
    trail: [['Services', '/services'], [s.name]],
    eb: s.name,
    h1: s.headline,
    lede: esc(s.intro),
    actions: `<a class="btn btn-primary magnetic" href="/contact?service=${s.id}">Talk to us about this ${arrow}</a><a class="btn btn-ghost" href="#included">What’s included</a>`,
    aside,
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Sound familiar?')}<h2>Signs you need <span class="grad">this.</span></h2><p class="lede-sm">If any of these ring a bell, we can help.</p></div>
    <ul class="pain-list reveal">${s.pains.map((p) => `<li data-spot>${icon('bolt', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>
  </div></section>
  <section class="section" id="included"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('What we build')}<h2>We don’t just hand you a login. <span class="grad">We build it properly.</span></h2></div>
    <div class="inc-grid">${s.includes.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${i * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  </div></section>
  <section class="section scen-sec"><div class="wrap"><div class="scen reveal" data-spot>
    <div>${eyebrow('A real-world example')}<h2>${esc(s.scenario.q)}</h2></div>
    <div><p class="big-p">${esc(s.scenario.a)}</p><ul class="chips">${s.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>
  </div></div></section>
  <section class="section process-sec"><div class="wrap split"><div class="split-intro reveal sticky">${eyebrow('How it works')}<h2>From first chat to <span class="grad">up and running.</span></h2></div>${stepsList()}</div></section>
  ${proj ? `<section class="section"><div class="wrap"><div class="sec-head sec-head-row reveal"><div>${eyebrow('Proof')}<h2>See it in <span class="grad">practice.</span></h2></div></div><div class="proj-grid one">${projectCard(proj, 0)}</div></div></section>` : ''}
  <section class="section rel-sec"><div class="wrap"><div class="sec-head reveal">${eyebrow('Works well with')}<h2>Related <span class="grad">services.</span></h2></div>
    <div class="rel-grid">${rel.map((r, i) => serviceCard(r, services.indexOf(r))).join('')}${s.id === 'business-systems' ? `<a class="svc-card svc-card-feature reveal" data-spot href="${retailPath}"><span class="svc-num">★</span><span class="svc-ico">${icon('cart', 26)}</span><h3>Retail & grocery</h3><p>Our complete package for shops — try the till demo.</p><span class="svc-go">Explore ${icon('arrowUp', 16)}</span></a>` : ''}</div></div></section>
  ${faqBlock(sFaqs)}${ctaBand(`Ready to talk about <span class="grad">${esc(s.short.toLowerCase())}?</span>`)}`;
}

// ── RETAIL ──────────────────────────────────────────────────
export function retailPage() {
  const till = `<div class="till reveal" data-till>
    <div class="till-top"><span>${icon('cart', 16)} Corner Shop POS</span><span class="till-demo">DEMO</span></div>
    <div class="till-grid">
      <div class="till-items">${[
        ['Milk 2L', 1.65, 9, 4], ['Bread loaf', 1.35, 7, 3], ['Eggs ×12', 3.2, 6, 3], ['Coffee 250g', 4.5, 5, 2], ['Bananas', 0.95, 12, 4], ['Orange juice', 2.1, 8, 3],
      ].map(([n, p, q, min], i) => `<button type="button" class="till-item" data-item="${i}" data-name="${n}" data-price="${p}" data-stock="${q}" data-min="${min}"><b>${n}</b><span>£${p.toFixed(2)}</span><small><i data-q>${q}</i> in stock</small><span class="till-bar"><span></span></span></button>`).join('')}</div>
      <div class="till-side">
        <div class="till-total"><small>Today’s takings</small><b data-takings>£0.00</b><small><span data-sales>0</span> sales</small></div>
        <div class="till-alerts" data-alerts aria-live="polite"><p class="muted">Tap a product to make a sale. Watch stock update — and see what happens when it runs low.</p></div>
        <button class="btn btn-ghost btn-sm btn-block" type="button" data-till-reset>${icon('reset', 14)} Reset demo</button>
      </div>
    </div></div>`;
  return pageHero({
    trail: [['Services', '/services'], ['Retail & grocery']],
    eb: 'Retail solutions',
    h1: 'Smart POS & stock management for <span class="grad">retail & grocery.</span>',
    lede: 'Stop guessing with your inventory. We implement cloud-based systems that give you real-time control over stock, sales and margins — so you can focus on growing your shop.',
    actions: `<a class="btn btn-primary magnetic" href="/contact?service=retail">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="#till">${icon('play', 16)} Try the till</a>`,
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Running a shop shouldn’t feel chaotic')}<h2>Still relying on memory and <span class="grad">manual counts?</span></h2><p class="lede-sm">If your systems are disconnected, you’re probably facing these every day.</p></div>
    <ul class="pain-list pain-2 reveal">${R.pains.map((p) => `<li data-spot>${icon('x', 16)}<span>${esc(p)}</span></li>`).join('')}</ul>
  </div></section>
  <section class="section till-sec" id="till"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Interactive demo')}<h2>Make a sale. <span class="grad">Watch the stock move.</span></h2><p class="lede-sm">Every sale updates stock instantly. When something drops below its minimum, the system raises a low-stock alert and drafts a reorder — exactly what we set up in real shops.</p></div>
    ${till}
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('We build systems that give you control')}<h2>Everything you need, <span class="grad">nothing you don’t.</span></h2></div>
    <div class="why-grid">${R.pillars.map(([ic, t, d], i) => `<div class="why reveal" data-spot style="--d:${i * 60}ms"><span class="why-ico">${icon(ic, 22)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Complete system breakdown')}<h2>Everything included in your <span class="grad">retail transformation.</span></h2></div>
    <div class="inc-grid inc-4">${R.breakdown.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${(i % 4) * 60}ms"><span class="inc-n">${String(i + 1).padStart(2, '0')}</span><h3>${n}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Time is money')}<h2>Manual systems <span class="grad">cost both.</span></h2><p class="lede-sm">Modern retail isn’t just about selling — it’s about efficiency. We stop the revenue leaks and give you the data to negotiate better with suppliers.</p></div>
    <div class="reveal"><div class="benefits">${R.benefits.map((b) => `<span>${icon('check', 16)}${b}</span>`).join('')}</div>
    <h3 class="sub-h">Who we support</h3><ul class="chips">${R.who.map((w) => `<li>${w}</li>`).join('')}</ul></div>
  </div></section>
  <section class="section process-sec"><div class="wrap split"><div class="split-intro reveal sticky">${eyebrow('Implementation process')}<h2>We handle the <span class="grad">technical heavy lifting.</span></h2></div>${stepsList(R.process)}</div></section>
  ${faqBlock(R.faqs)}${ctaBand('Ready for a shop that <span class="grad">runs itself?</span>')}`;
}

// ── CASE STUDIES ────────────────────────────────────────────
export function workIndex() {
  return pageHero({
    trail: [['Case studies']],
    eb: 'Portfolio',
    h1: 'Client <span class="grad">success stories.</span>',
    lede: 'Real organisations, real systems. From a church broadcasting every Sunday to a healthcare start-up launching from scratch — here’s the work behind the words.',
  }) + `<section class="section"><div class="wrap"><div class="proj-grid">${projects.map(projectCard).join('')}</div>
    <figure class="quote reveal">${icon('quote', 34)}<blockquote><p>${esc(projects[0].quote)}</p></blockquote><figcaption>— ${esc(projects[0].quoteBy)}</figcaption></figure></div></section>${ctaBand('Could your organisation be <span class="grad">next?</span>')}`;
}

export function projectPage(p) {
  const other = projects.find((x) => x.id !== p.id);
  return `<section class="phero case-hero"><div class="phero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div><div class="wrap">
    ${crumbs([['Case studies', '/case-studies'], [p.name]])}
    <div class="phero-grid"><div class="phero-copy">${eyebrow('Case study · ' + esc(p.sector))}<h1 class="h1">${esc(p.name)}</h1><p class="lede">${esc(p.description)}</p>
      <div class="actions"><a class="btn btn-primary magnetic" href="/contact">Discuss a similar project ${arrow}</a><a class="btn btn-ghost" href="${p.url}" target="_blank" rel="noopener">Visit the live site ${icon('arrowUp', 16)}</a></div>
      <dl class="case-facts"><div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div><div><dt>Location</dt><dd>${esc(p.location)}</dd></div><div><dt>Status</dt><dd>${esc(p.status)}</dd></div></dl></div>
      <div class="phero-aside">${mock(p, true)}</div></div></div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('The challenge')}<h2>Where they <span class="grad">started.</span></h2></div>
    <div class="reveal"><p class="big-p">${esc(p.challenge)}</p><ul class="pain-list pain-2">${p.pains.map((x) => `<li data-spot>${icon('bolt', 16)}<span>${esc(x)}</span></li>`).join('')}</ul></div>
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('The solution')}<h2>What we <span class="grad">built.</span></h2></div>
    <div class="sol-grid">${p.solution.map(([t, items], i) => `<div class="sol reveal" data-spot style="--d:${i * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(t)}</h3><ul>${items.map((x) => `<li>${icon('check', 14)}${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow(p.status === 'Live' ? 'The outcome' : 'What’s delivered')}<h2>The <span class="grad">result.</span></h2></div>
    <div class="reveal"><div class="benefits">${p.outcomes.map((o) => `<span>${icon('check', 16)}${esc(o)}</span>`).join('')}</div>
    ${p.quote ? `<figure class="quote quote-sm">${icon('quote', 28)}<blockquote><p>${esc(p.quote)}</p></blockquote><figcaption>— ${esc(p.quoteBy)}</figcaption></figure>` : ''}</div>
  </div></section>
  <section class="section"><div class="wrap"><a class="next-case reveal" data-spot href="${projectPath(other)}"><small>Next case study</small><b>${esc(other.name)}</b><span>${esc(other.caption)}</span><span class="nc-go">${icon('arrow', 28)}</span></a></div></section>
  ${ctaBand('Need a structured digital setup for <span class="grad">your organisation?</span>', 'Whether you’re a church, a retailer or a growing business, we design systems that fit — combining reliable infrastructure with training for your team.')}`;
}

// ── ABOUT ───────────────────────────────────────────────────
export function about() {
  const beliefs = ['Technology should serve the business, not the other way around.', 'Automation is for everyone, not just big enterprises.', 'Data ownership and security are non-negotiable.', 'Systems should be built to scale, preventing future rewrites.'];
  const impact = [['clock', 'Time saved', 'Automating repetitive admin gives your team hours back to focus on high-value work.'], ['shield', 'Errors reduced', 'Manual data entry is the biggest source of business error. Connected systems remove the “fat finger” problem.'], ['pulse', 'Data-driven', 'You can’t improve what you can’t measure. Dashboards show the real health of your business.'], ['rocket', 'Sustainable growth', 'Grow revenue without growing headcount at the same rate. Systems give you leverage.']];
  return pageHero({
    trail: [['About']],
    eb: 'Our mission',
    h1: 'Building the digital backbone behind <span class="grad">growing businesses.</span>',
    lede: 'We don’t just build websites. We build the integrated systems, automations and infrastructure that let businesses scale without breaking.',
    actions: `<a class="btn btn-primary magnetic" href="/contact">Start the conversation ${arrow}</a>`,
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('The disconnected reality')}<h2>We exist to <span class="grad">fix that.</span></h2></div>
    <div class="reveal"><p class="big-p">Disconnected tools. Manual processes. Inefficient workflows. Technology added over time but never properly structured.</p><p>Starvius is a UK-based business technology & digital systems consultancy helping SMEs modernise their operations through structured digital infrastructure, automation and intelligent systems. Our goal is simple: make technology reduce friction, save time and support sustainable growth.</p>
    <ul class="chips"><li>Centralised data</li><li>Automated workflows</li><li>Secure infrastructure</li><li>Scalable growth</li></ul></div>
  </div></section>
  <section class="section founder-sec"><div class="wrap"><div class="founder reveal" data-spot>
    <div class="founder-art" aria-hidden="true"><div class="fa-grid"></div><span class="fa-init">JN</span><span class="fa-tag">Founder</span></div>
    <div class="founder-copy">${eyebrow('Meet the founder')}<h2>Jaan <span class="grad">Nelson.</span></h2>
      <p class="big-p">Starvius was founded by Jaan Nelson, who comes from an engineering background with a deep interest in how systems function, scale and integrate.</p>
      <blockquote class="pull">“Engineering teaches you to think structurally. Technology teaches you to think dynamically. Business requires both.”</blockquote>
      <p>Starvius bridges the gap between structured engineering thinking and practical business technology — helping SMEs access well-built digital systems without needing enterprise budgets. Rather than selling isolated services, the goal is to design complete digital ecosystems that support real growth.</p>
      <a class="btn btn-ghost btn-sm" href="${site.founderLinkedIn}" target="_blank" rel="noopener">${icon('linkedin', 16)} Connect on LinkedIn</a></div>
  </div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('The systems-first approach')}<h2>Great marketing without great systems is just a <span class="grad">faster way to burn out.</span></h2></div>
    <div class="why-grid four">${impact.map(([ic, t, d], i) => `<div class="why reveal" data-spot style="--d:${i * 60}ms"><span class="why-ico">${icon(ic, 22)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="section process-sec"><div class="wrap split"><div class="split-intro reveal sticky">${eyebrow('Our methodology')}<h2>No guesswork. <span class="grad">Just structure.</span></h2><p class="lede-sm">We never sell unnecessary subscriptions. If you don’t need it, we won’t recommend it.</p></div>${stepsList([['Diagnose', 'We audit your current tools, workflows and bottlenecks to see exactly where efficiency is being lost.'], ['Design', 'We architect a solution stack — the right software, integrations and automations for your needs.'], ['Implement', 'We build the infrastructure, migrate your data, connect the APIs and test thoroughly for stability.'], ['Support & evolve', 'We train your team and keep optimising so your systems grow as you grow.']])}</div></section>
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Our core beliefs')}<h2>What we <span class="grad">stand for.</span></h2></div>
    <ol class="beliefs reveal">${beliefs.map((b, i) => `<li><span>0${i + 1}</span>${b}</li>`).join('')}</ol></div></section>
  <section class="section who-sec"><div class="wrap"><div class="sec-head reveal">${eyebrow('Who we work with')}<h2>Our expertise is <span class="grad">best suited for…</span></h2></div>
    <div class="who-grid">${sectors.map(([ic, t, d, h], i) => `<a class="who reveal" data-spot href="${h}" style="--d:${i * 70}ms"><span class="who-ico">${icon(ic, 24)}</span><h3>${t}</h3><p>${d}</p><span class="link">Learn more ${icon('arrow', 14)}</span></a>`).join('')}</div></div></section>
  ${ctaBand()}`;
}

// ── CONTACT ─────────────────────────────────────────────────
export function contact() {
  const opts = [...services.map((s) => [s.id, s.name]), ['retail', 'Retail & grocery systems'], ['not-sure', 'Not sure yet']];
  return `<section class="phero contact-hero"><div class="phero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div><div class="wrap">
    ${crumbs([['Contact']])}
    <div class="contact-grid">
      <div class="contact-copy">${eyebrow('Let’s connect')}<h1 class="h1">Let’s grow your business, <span class="grad">properly.</span></h1>
        <p class="lede">Tell us a little about your business and what’s slowing you down — even if it’s still taking shape. We’ll get back to you within 24 hours. The first consultation is free.</p>
        <div class="contact-cards">
          <a class="cc" data-spot href="mailto:${site.email}"><span class="cc-ico">${icon('mail', 22)}</span><span><small>Email us</small><b>${site.email}</b></span></a>
          <a class="cc" data-spot href="tel:${site.tel}"><span class="cc-ico">${icon('phone', 22)}</span><span><small>Call us</small><b>${site.phone}</b></span></a>
          <div class="cc"><span class="cc-ico">${icon('pin', 22)}</span><span><small>Based in</small><b>South Yorkshire · UK-wide</b></span></div>
        </div>
        <ol class="next-steps"><li><b>1.</b> We read your message and reply within 24 hours.</li><li><b>2.</b> A free, no-pressure call to understand your business.</li><li><b>3.</b> A clear written plan and fixed quote — you decide.</li></ol>
      </div>
      <form class="form" data-form novalidate action="${site.formEndpoint || '#'}" method="post">
        <div class="form-head"><h2>Send us a message</h2><p class="form-step"><span data-form-progress></span></p></div>
        <input type="hidden" name="_subject" value="New enquiry from starvius.co.uk">
        <div class="hp" aria-hidden="true"><label>Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
        <fieldset class="chips-field"><legend>What can we help with?</legend><div class="chip-opts">${opts.map(([id, n]) => `<label class="chip-opt"><input type="checkbox" name="services" value="${id}"><span>${esc(n)}</span></label>`).join('')}</div></fieldset>
        <div class="fgrid">
          <div class="field"><input id="f-name" name="name" type="text" autocomplete="name" placeholder=" " required maxlength="120"><label for="f-name">Full name *</label><span class="err" data-err="name"></span></div>
          <div class="field"><input id="f-email" name="email" type="email" autocomplete="email" placeholder=" " required maxlength="254"><label for="f-email">Email address *</label><span class="err" data-err="email"></span></div>
          <div class="field"><input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder=" " maxlength="40"><label for="f-phone">Phone number</label></div>
          <div class="field"><input id="f-company" name="company" type="text" autocomplete="organization" placeholder=" " maxlength="160"><label for="f-company">Business name</label></div>
          <div class="field"><select id="f-budget" name="budget"><option value="">Prefer not to say</option><option>Under £1,000</option><option>£1,000 – £3,000</option><option>£3,000 – £7,500</option><option>£7,500+</option></select><label for="f-budget" class="static">Rough budget</label></div>
          <div class="field"><select id="f-time" name="timeline"><option value="">Flexible</option><option>As soon as possible</option><option>Within 1 month</option><option>1–3 months</option><option>Just exploring</option></select><label for="f-time" class="static">Timeline</label></div>
        </div>
        <div class="field"><textarea id="f-msg" name="message" rows="5" placeholder=" " required maxlength="5000"></textarea><label for="f-msg">Tell us about your project *</label><span class="counter"><span data-count>0</span>/5000</span><span class="err" data-err="message"></span></div>
        <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I consent to Starvius storing my information to respond to my enquiry, as described in the <a href="/privacy-policy">privacy policy</a>. *</span></label>
        <span class="err" data-err="consent"></span>
        <button class="btn btn-primary btn-block btn-lg magnetic" type="submit" data-submit><span>Send message</span>${arrow}</button>
        <p class="form-status" role="status" aria-live="polite" data-status></p>
        <p class="form-note">${icon('lock', 14)} Please don’t include passwords or API keys. We never share your details.</p>
      </form>
    </div></div></section>`;
}

// ── TOWN PAGES ──────────────────────────────────────────────
export function townPage(t) {
  const proj = t.project ? projects.find((p) => p.id === t.project) : null;
  const others = towns.filter((x) => x.id !== t.id);
  return pageHero({
    trail: [[t.name]],
    eb: `${t.name}, South Yorkshire`,
    h1: `Business technology consultancy in <span class="grad">${t.name}.</span>`,
    lede: `Helping ${t.name} businesses streamline operations, automate workflows and build scalable digital systems — websites, POS & stock, automation, AI and local SEO. Local expertise for local growth.`,
    actions: `<a class="btn btn-primary magnetic" href="/contact?area=${t.id}">Book a consultation in ${t.name} ${arrow}</a><a class="btn btn-ghost" href="#local">What we do locally</a>`,
    aside: `<div class="radar reveal" aria-hidden="true"><div class="radar-sweep"></div><span class="radar-ring"></span><span class="radar-ring r2"></span><span class="radar-ring r3"></span><span class="radar-center">${icon('pin', 20)}<b>${t.name}</b></span>${t.nearby.slice(0, 6).map((n, i) => `<span class="radar-pt" style="--a:${i * 60 + 20}deg;--r:${26 + (i % 3) * 8}%">${n}</span>`).join('')}</div>`,
  }) + `
  <section class="section" id="local"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow(`Modernising ${t.name} businesses`)}<h2>The digital backbone ${t.name} <span class="grad">runs on.</span></h2></div>
    <div class="reveal"><p class="big-p">${esc(t.lead)}</p><p>We don’t just offer “IT support” — we engineer systems that make your business run faster, cheaper and with fewer errors. Face-to-face consultations are available in ${t.name}, with remote support whenever you need it.</p></div>
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('How we help')}<h2>Built for ${t.name}’s <span class="grad">businesses.</span></h2></div>
    <div class="inc-grid three">${t.focus.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${i * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Services in ' + t.name)}<h2>Everything you need, <span class="grad">close to home.</span></h2></div><div class="svc-grid">${services.map(serviceCard).join('')}</div></div></section>
  ${proj ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Local work')}<h2>Proof, <span class="grad">right here.</span></h2></div><div class="proj-grid one">${projectCard(proj, 0)}</div></div></section>` : ''}
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Why Starvius in ' + t.name)}<h2>Local expertise, <span class="grad">no jargon.</span></h2></div>
    <div class="reveal"><ul class="benefits col">${['Deep understanding of the South Yorkshire business landscape', `Face-to-face consultations available in ${t.name}`, 'Tailored solutions for retail, service and community sectors', 'Clear, practical business technology advice in plain English'].map((b) => `<span>${icon('check', 16)}${b}</span>`).join('')}</ul>
    <h3 class="sub-h">Also serving</h3><ul class="chips">${t.nearby.map((n) => `<li>${n}</li>`).join('')}</ul>
    <h3 class="sub-h">Other areas</h3><p class="area-links">${others.map((o) => `<a class="link" href="${townPath(o)}">${o.name} ${icon('arrow', 14)}</a>`).join('')}<a class="link" href="/south-yorkshire">All of South Yorkshire ${icon('arrow', 14)}</a></p>
    <h3 class="sub-h">Industries we serve in ${t.name}</h3><p class="area-links">${['garages-mechanics', 'car-washes-valeting', 'restaurants-takeaways', 'cleaning-companies'].map((id) => industries.find((x) => x.id === id)).map((x) => `<a class="link" href="${industryPath(x)}">${esc(x.short)} ${icon('arrow', 14)}</a>`).join('')}<a class="link" href="${industryHub.path}">All industries ${icon('arrow', 14)}</a></p>
    <h3 class="sub-h">Freelancers in ${t.name}</h3><p class="area-links">${audiences.slice(0, 4).map((a) => `<a class="link" href="${audiencePath(a)}">${esc(a.short)} ${icon('arrow', 14)}</a>`).join('')}</p></div></div></section>
  ${faqBlock([[`Do you visit businesses in ${t.name}?`, `Yes. We’re based in South Yorkshire and face-to-face consultations in ${t.name} can be arranged. Plenty of work can also be done remotely if that suits you better.`], ...faqs.slice(1, 4)])}
  ${ctaBand(`Let’s talk about your ${t.name} <span class="grad">business.</span>`)}`;
}
export const townFaqs = (t) => [[`Do you visit businesses in ${t.name}?`, `Yes. We’re based in South Yorkshire and face-to-face consultations in ${t.name} can be arranged. Plenty of work can also be done remotely if that suits you better.`], ...faqs.slice(1, 4)];

// ── LEGAL ───────────────────────────────────────────────────
export function legal(kind) {
  const d = kind === 'privacy' ? privacy : terms;
  const title = kind === 'privacy' ? 'Privacy policy' : 'Terms of service';
  const id = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return pageHero({ trail: [[title]], eb: 'Legal', h1: title, lede: `${esc(d.intro)} <span class="muted">Last updated ${d.updated}.</span>` }) +
    `<section class="section"><div class="wrap legal">
      <nav class="toc" aria-label="On this page"><p>On this page</p><ol>${d.sections.map(([t], i) => `<li><a href="#${id(t)}">${kind === 'terms' ? i + 1 + '. ' : ''}${esc(t)}</a></li>`).join('')}</ol></nav>
      <article class="prose">${d.sections.map(([t, h], i) => `<section id="${id(t)}"><h2>${kind === 'terms' ? i + 1 + '. ' : ''}${esc(t)}</h2>${h}</section>`).join('')}</article>
    </div></section>`;
}

// ── 404 ─────────────────────────────────────────────────────
export function notFound() {
  return `<section class="phero nf"><div class="phero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div><div class="wrap nf-inner">
    <p class="nf-code glitch" data-text="404">404</p><h1 class="h1">This star has <span class="grad">drifted off.</span></h1>
    <p class="lede">The page you’re after might have moved, or the link has a typo. Let’s get you back on course.</p>
    <div class="actions"><a class="btn btn-primary" href="/">Back home ${arrow}</a><a class="btn btn-ghost" href="/services">Explore services</a><button class="btn btn-ghost" type="button" data-cmd-open>${icon('search', 16)} Search</button></div>
  </div></section>`;
}

// ═════════════════════════════════════════════════════════
//  WHO WE HELP · PACKAGES · GUIDES · SOUTH YORKSHIRE
// ═════════════════════════════════════════════════════════

function audienceCard(a, i) {
  return `<a class="aud-card reveal" data-spot href="${audiencePath(a)}" style="--d:${(i % 4) * 70}ms;--ac:${a.accent}">
    <span class="aud-ico">${icon(a.icon, 24)}</span><h3>${esc(a.name)}</h3><p>${esc(a.lede.split('. ')[0])}.</p>
    <span class="svc-go">See how ${icon('arrowUp', 16)}</span></a>`;
}

function guideCard(g, i) {
  return `<a class="guide-card reveal" data-spot href="${guidePath(g)}" style="--d:${(i % 3) * 70}ms">
    <div class="gc-top"><span class="gc-ico">${icon(g.icon, 22)}</span><span class="pill">${esc(g.category)}</span></div>
    <h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p>
    <span class="gc-meta">${icon('clock', 14)} ${g.mins} min read <span class="link">Read ${icon('arrow', 14)}</span></span></a>`;
}

export function packagesBlock(head = true) {
  return `<section class="section pkg-sec" id="packages"><div class="wrap">
    ${head ? `<div class="sec-head reveal">${eyebrow('Packages')}<h2>Clear packages. <span class="grad">Fixed quotes.</span></h2><p class="lede-sm">Every project gets a written scope and a fixed price before work starts — no long contracts, no surprise invoices.</p></div>` : ''}
    <div class="pkg-grid">${packages.map((p, i) => `<div class="pkg reveal${p.featured ? ' pkg-feat' : ''}" data-spot style="--d:${i * 80}ms">
      <span class="pill${p.featured ? ' pill-cy' : ''}">${esc(p.tag)}</span><h3>${esc(p.name)}</h3>
      <p class="pkg-price">${p.price ? esc(p.price) : 'Fixed quote'}</p><p class="pkg-blurb">${esc(p.blurb)}</p>
      <ul>${p.items.map((x) => `<li>${icon('check', 15)}${esc(x)}</li>`).join('')}</ul>
      <a class="btn ${p.featured ? 'btn-primary' : 'btn-ghost'} btn-block" href="/contact?package=${p.id}">Get a quote ${icon('arrow', 16)}</a></div>`).join('')}</div>
    <p class="pkg-note reveal">${icon('shield', 16)} Free first consultation · You own everything once paid · Hosting & support options available</p>
  </div></section>`;
}

function blueprint(a) {
  return `<div class="bp reveal" data-spot style="--ac:${a.accent}" aria-label="Typical pages on a website for ${esc(a.short.toLowerCase())}">
    <div class="bp-head"><span>${icon('grid', 16)} site-blueprint.map</span><span class="bp-tag">${esc(a.short)}</span></div>
    <div class="bp-root"><span>${icon('browser', 16)} yourname.co.uk</span></div>
    <ul class="bp-tree">${a.pages.map((p, i) => `<li style="--i:${i}"><span>${esc(p)}</span></li>`).join('')}</ul>
    <div class="bp-foot">${icon('check', 14)} Mobile-first · SEO-ready · Editable by you</div></div>`;
}

export function audiencesHubPage() {
  return pageHero({
    trail: [['Who we help']],
    eb: 'Freelancers & self-employed',
    h1: 'Websites for people who <span class="grad">work for themselves.</span>',
    lede: 'Photographers, musicians, stylists, trades, coaches, creatives and event suppliers — you’re great at what you do, but clients still need to find you, trust you and book you. We build fast, beautiful websites that do exactly that, at a price that makes sense for one-person businesses.',
    actions: `<a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="#packages">See packages</a>`,
  }) + `
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Pick your field')}<h2>Built around <span class="grad">how you work.</span></h2><p class="lede-sm">Every field needs something different — a booking calendar for a barber, a press kit for a DJ, a quote form for a plumber.</p></div>
    <div class="aud-grid">${audiences.map(audienceCard).join('')}</div></div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Why your own website')}<h2>Social media is rented. <span class="grad">Your website is owned.</span></h2></div>
    <div class="reveal"><p class="big-p">Instagram, directories and marketplaces are great for being seen — but you don’t control the algorithm, the fees or your reviews.</p>
      <div class="vs"><div class="vs-col vs-bad"><h3>${icon('x', 16)} Platform only</h3><ul><li>Reach depends on an algorithm</li><li>Competitors one swipe away</li><li>Fees & rules can change overnight</li><li>Bookings stuck in DMs</li></ul></div>
      <div class="vs-col vs-good"><h3>${icon('check', 16)} Your own site</h3><ul><li>Found on Google for your services</li><li>Your work, reviews & prices in one place</li><li>Bookings, deposits & enquiries 24/7</li><li>A brand you own and control</li></ul></div></div></div>
  </div></section>
  ${packagesBlock()}
  <section class="section"><div class="wrap"><div class="sec-head sec-head-row reveal"><div>${eyebrow('Free guides')}<h2>Learn before <span class="grad">you spend.</span></h2></div><a class="btn btn-ghost btn-sm" href="/guides">All guides ${icon('arrow', 16)}</a></div>
    <div class="guide-grid">${guides.slice(0, 3).map(guideCard).join('')}</div></div></section>
  ${faqBlock([
    ['I’m just starting out — is a website worth it?', 'Often, yes. A simple, professional site makes you look established, gives clients one link with everything they need and starts building your presence on Google from day one.'],
    ['Can I update it myself?', 'Yes. We build sites you can update day-to-day — new photos, prices, gigs or projects — and we show you how.'],
    ['Do you work with people outside South Yorkshire?', 'Yes. We’re based in South Yorkshire but work with freelancers and small businesses across the UK, mostly remotely.'],
    ['How long does it take?', 'A focused freelancer site is usually a matter of weeks, depending on how quickly content and photos are ready. You’ll get a timeline with your quote.'],
  ])}${ctaBand('Ready to look as good online <span class="grad">as your work?</span>')}`;
}

export function audiencePage(a) {
  const g = guides.find((x) => x.id === a.guide);
  const others = audiences.filter((x) => x.id !== a.id).slice(0, 3);
  return pageHero({
    trail: [['Who we help', audienceHub.path], [a.name]],
    eb: 'Websites for ' + a.short.toLowerCase(),
    h1: a.h1,
    lede: esc(a.lede),
    actions: `<a class="btn btn-primary magnetic" href="/contact?for=${a.id}">Get a free consultation ${arrow}</a><a class="btn btn-ghost" href="#needs">What you get</a>`,
    aside: blueprint(a),
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Sound familiar?')}<h2>What’s holding <span class="grad">you back.</span></h2></div>
    <ul class="pain-list reveal">${a.pains.map((p) => `<li data-spot>${icon('bolt', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>
  </div></section>
  <section class="section" id="needs"><div class="wrap"><div class="sec-head reveal">${eyebrow('What your site needs')}<h2>Everything ${esc(a.short.toLowerCase())} <span class="grad">need to win clients.</span></h2></div>
    <div class="inc-grid three">${a.needs.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${(i % 3) * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section scen-sec"><div class="wrap"><div class="scen reveal" data-spot>
    <div>${eyebrow('Common question')}<h2>${esc(a.example.q)}</h2></div><div><p class="big-p">${esc(a.example.a)}</p></div>
  </div></div></section>
  ${packagesBlock()}
  ${g ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Free guide')}<h2>Read this <span class="grad">first.</span></h2></div><div class="guide-grid one">${guideCard(g, 0)}</div></div></section>` : ''}
  ${faqBlock([...a.faqs, ['How much does it cost?', 'Every project gets a fixed, written quote after a free consultation. See our packages above or read our guide to UK website costs.']])}
  ${a.id === 'tradespeople' ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Your trade')}<h2>Pages for <span class="grad">your trade.</span></h2></div><div class="aud-grid">${industries.filter((y) => y.cat === 'home').map(industryCard).join('')}</div></div></section>` : ''}
  <section class="section rel-sec"><div class="wrap"><div class="sec-head reveal">${eyebrow('We also help')}<h2>Other <span class="grad">freelancers.</span></h2></div><div class="aud-grid three">${others.map(audienceCard).join('')}</div></div></section>
  ${ctaBand(`Let’s build your <span class="grad">${esc(a.short.toLowerCase())} website.</span>`)}`;
}
export const audienceFaqs = (a) => [...a.faqs, ['How much does it cost?', 'Every project gets a fixed, written quote after a free consultation. See our packages above or read our guide to UK website costs.']];

export function packagesPage() {
  return pageHero({
    trail: [['Packages']],
    eb: 'Packages & pricing',
    h1: 'Simple packages. <span class="grad">Honest prices.</span>',
    lede: 'Whether you’re a freelancer who needs a stunning portfolio or a shop that needs its till, stock and website talking to each other — there’s a package that fits. Every quote is fixed and agreed in writing before we start.',
  }) + packagesBlock(false) + `
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Every package includes')}<h2>The things that <span class="grad">always matter.</span></h2></div>
    <div class="reveal"><div class="benefits">${['Free first consultation', 'Fixed written quote', 'Mobile-first design', 'Fast loading & SEO foundations', 'Secure HTTPS', 'Training & handover', 'You own it on full payment', 'No long contracts'].map((b) => `<span>${icon('check', 16)}${b}</span>`).join('')}</div>
    <p class="muted" style="margin-top:20px">Not sure which fits? Read <a class="link" href="/guides/how-much-does-a-website-cost-uk">how much a website costs in the UK ${icon('arrow', 14)}</a></p></div></div></section>
  ${faqBlock([
    ['Why don’t you show exact prices for everything?', 'Because a one-page portfolio and an online shop connected to your till are very different jobs. After a free consultation you get a fixed, written quote — and that price doesn’t change unless the scope does.'],
    ['Do you charge monthly?', 'Builds are a one-off project price. Hosting, maintenance and support are optional and agreed separately, with no lock-in.'],
    ['Can I pay in stages?', 'A deposit is typically required before work starts, with the balance on completion. Staged payments can be agreed for larger projects.'],
    ['What do I need to provide?', 'Your logo (if you have one), photos of your work and a rough idea of your services. We can help with writing and structure.'],
  ])}${ctaBand()}`;
}

export function guidesIndex() {
  return pageHero({
    trail: [['Guides']],
    eb: 'Free guides',
    h1: 'Straight answers for <span class="grad">small businesses.</span>',
    lede: 'Plain-English guides on websites, pricing, local SEO and getting more clients — for freelancers, sole traders and small businesses across the UK.',
  }) + `<section class="section"><div class="wrap"><div class="guide-grid">${guides.map(guideCard).join('')}</div></div></section>${ctaBand('Prefer to just <span class="grad">ask us?</span>')}`;
}

export function guidePage(g) {
  const auds = g.audience.map((id) => audiences.find((a) => a.id === id)).filter(Boolean);
  const more = guides.filter((x) => x.id !== g.id).slice(0, 3);
  const date = new Date(g.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return `<section class="phero guide-hero"><div class="phero-bg" aria-hidden="true"><div class="grid-bg"></div><div class="orb orb-1"></div><div class="orb orb-2"></div></div><div class="wrap">
    ${crumbs([['Guides', '/guides'], [g.category]])}
    <div class="phero-grid solo"><div class="phero-copy">${eyebrow(esc(g.category) + ' guide')}<h1 class="h1 h1-guide">${esc(g.title)}</h1><p class="lede">${esc(g.desc)}</p>
    <p class="byline"><span class="by-av">JN</span><span>By <a href="/about-us">Jaan Nelson</a>, founder of Starvius<br><small><time datetime="${g.date}">${date}</time> · ${g.mins} min read</small></span></p></div></div></div></section>
  <section class="section article-sec"><div class="wrap article-grid">
    <article class="prose article">
      <div class="takeaways"><h2>${icon('bolt', 18)} Key takeaways</h2><ul>${g.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      ${g.body}
    </article>
    <aside class="article-side"><div class="side-card" data-spot><p class="eyebrow"><span class="eb-dot"></span>Need a hand?</p><h3>Free, no-pressure consultation</h3><p>Tell us what you need and get a fixed quote — no jargon.</p><a class="btn btn-primary btn-block" href="/contact">Talk to us ${icon('arrow', 16)}</a></div>
      ${auds.length || (g.consultants || []).length || (g.industries || []).length ? `<div class="side-card"><h3>Built for</h3><ul class="side-links">${auds.map((a) => `<li><a href="${audiencePath(a)}">${icon(a.icon, 16)}${esc(a.name)}</a></li>`).join('')}${(g.consultants || []).map((id) => consultants.find((c) => c.id === id)).filter(Boolean).map((c) => `<li><a href="${consultantPath(c)}">${icon(c.icon, 16)}${esc(c.name)}</a></li>`).join('')}${/recruit|applicant/.test(g.id) ? `<li><a href="${RS.path}">${icon('user', 16)}Recruitment systems</a></li>` : ''}${(g.industries || []).map((id) => industries.find((x) => x.id === id)).filter(Boolean).map((x) => `<li><a href="${industryPath(x)}">${icon(x.icon, 16)}${esc(x.name)}</a></li>`).join('')}</ul></div>` : ''}
    </aside>
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Keep reading')}<h2>More <span class="grad">guides.</span></h2></div><div class="guide-grid">${more.map(guideCard).join('')}</div></div></section>
  ${ctaBand()}`;
}

export function regionHub() {
  return pageHero({
    trail: [['South Yorkshire']],
    eb: 'South Yorkshire',
    h1: 'Business technology across <span class="grad">South Yorkshire.</span>',
    lede: 'Starvius is based in South Yorkshire and works with businesses, freelancers and community organisations in Doncaster, Rotherham, Sheffield and Barnsley — with face-to-face consultations locally and remote support across the UK.',
    actions: `<a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${arrow}</a>`,
  }) + `
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Choose your area')}<h2>Local help, <span class="grad">close to home.</span></h2></div>
    <div class="who-grid">${towns.map((t, i) => `<a class="who reveal" data-spot href="${townPath(t)}" style="--d:${i * 70}ms"><span class="who-ico">${icon('pin', 24)}</span><h3>${t.name}</h3><p>${esc(t.focus.map(([n]) => n).join(' · '))}</p><span class="link">Explore ${icon('arrow', 14)}</span></a>`).join('')}</div></div></section>
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('What we do locally')}<h2>One partner for <span class="grad">every system.</span></h2></div>
    <div class="reveal"><p class="big-p">Websites, online shops, booking systems, POS and stock, automation, AI and local SEO — set up properly and explained in plain English.</p>
    <ul class="chips">${services.map((s) => `<li><a href="${servicePath(s)}">${esc(s.name)}</a></li>`).join('')}<li><a href="${retailPath}">Retail & grocery</a></li><li><a href="${audienceHub.path}">Freelancer websites</a></li><li><a href="${consultantHub.path}">Consultant CRMs</a></li><li><a href="${RS.path}">Recruitment systems</a></li><li><a href="${industryHub.path}">All industries</a></li></ul></div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Local work')}<h2>Proof, <span class="grad">right here.</span></h2></div><div class="proj-grid one">${projectCard(projects[0], 0)}</div></div></section>
  ${ctaBand('Let’s talk about your <span class="grad">South Yorkshire business.</span>')}`;
}


// ═════════════════════════════════════════════════════════
//  CONSULTANTS · RECRUITMENT SYSTEMS
// ═════════════════════════════════════════════════════════
const candMsgsATS = ['Thanks for applying! We’ll be in touch within 3 working days.', 'Good news — your application is being reviewed by the team.', 'You’re invited to interview. Choose a time that suits you →', 'Congratulations! We’d love to offer you the role.', 'Next steps: references and your right-to-work check.', 'Welcome aboard! Here’s everything for your first day.'];
const candMsgsAgency = ['Thanks for registering — a consultant will call you shortly.', 'Great chat! We’ll match you with suitable roles.', 'With your consent, we’ve shared your CV with the client.', 'Interview confirmed — here are the details and tips.', 'You’ve got an offer! Let’s talk it through.', 'Congratulations on your new role — good luck!'];

export function crmDemo({ title, stages, leads, newLead, flow, candidate = false, msgs = null, kind = 'enquiry' }) {
  const acts = stages.map((st, i) => (i === 0 ? flow[1] || 'Instant acknowledgement sent' : `${st}: ${['next step scheduled and owner notified', 'reminder set if nothing happens in 3 days', 'contact updated automatically', 'task created for you'][i % 4]}`));
  const cfg = { stages, acts, newLead, flow0: flow[0], msgs: candidate ? msgs : null, kind };
  return `<div class="crm reveal${candidate ? ' crm-cand' : ''}" data-crm="${esc(JSON.stringify(cfg))}">
    <div class="crm-head"><span>${icon('connect', 16)} ${esc(title)}</span><button type="button" class="btn btn-primary btn-sm" data-crm-new>${icon('plus', 14)} New ${{ candidate: 'application', job: 'booking' }[kind] || 'enquiry'}</button></div>
    <div class="crm-body">
      <div class="crm-board" role="list">${stages.map((st, i) => `<div class="crm-col" data-col="${i}" role="listitem"><div class="crm-col-h"><b>${esc(st)}</b><span data-count>0</span></div><div class="crm-cards">${leads.filter((l) => l[2] === i).map(([n, d]) => `<button type="button" class="crm-card" data-stage="${i}"><b>${esc(n)}</b><small>${esc(d)}</small><span class="crm-next">Move on ${icon('arrow', 12)}</span></button>`).join('')}</div></div>`).join('')}</div>
      <div class="crm-side">
        ${candidate ? `<div class="phone" aria-live="polite"><div class="phone-top"><span></span></div><p class="phone-label">What the candidate sees</p><div class="phone-msgs" data-cand><div class="pm pm-sys">Messages appear here as the candidate moves through your pipeline.</div></div></div>` : ''}
        <div class="crm-log-wrap"><p class="crm-log-h">${icon('bolt', 14)} Automation log</p><ol class="crm-log" data-crm-log aria-live="polite"><li class="muted">Click a card to move it on, or add a new ${{ candidate: 'application', job: 'booking' }[kind] || 'enquiry'}.</li></ol></div>
      </div>
    </div>
  </div>`;
}

function consultantCard(c, i) {
  return `<a class="aud-card reveal" data-spot href="${consultantPath(c)}" style="--d:${(i % 4) * 70}ms;--ac:${c.accent}">
    <span class="aud-ico">${icon(c.icon, 24)}</span><h3>${esc(c.name)}</h3><p>${esc(c.tagline)}</p>
    <span class="svc-go">Website + CRM ${icon('arrowUp', 16)}</span></a>`;
}

function flowCard(c) {
  return `<div class="bp flowcard reveal" style="--ac:${c.accent}" aria-label="How an enquiry is handled">
    <div class="bp-head"><span>${icon('bolt', 16)} enquiry-flow.auto</span><span class="bp-tag">${esc(c.short)}</span></div>
    <ol class="fc-steps">${c.flow.map((f, i) => `<li style="--i:${i}"><span class="fc-n">${i + 1}</span><span>${esc(f)}</span></li>`).join('')}</ol>
    <div class="bp-foot">${icon('check', 14)} Nothing slips through · every step logged</div></div>`;
}

export function consultantsHubPage() {
  return pageHero({
    trail: [['Consultants & advisers']],
    eb: 'Consultants & advisers',
    h1: 'A website that wins clients. <span class="grad">A CRM that keeps them.</span>',
    lede: 'Consultants and advisers win work on trust and lose it on follow-up. We build websites that prove your expertise and CRMs that capture every enquiry, move it through your pipeline and remind you before anything slips — tailored to how your profession actually works.',
    actions: `<a class="btn btn-primary magnetic" href="/contact?for=consultant">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="#types">Find your profession</a>`,
  }) + `
  <section class="section" id="types"><div class="wrap"><div class="sec-head reveal">${eyebrow('Who we help')}<h2>Built around <span class="grad">your profession.</span></h2><p class="lede-sm">Each page shows your pipeline, how enquiries are handled and — for regulated professions — what your website must include.</p></div>
    <div class="aud-grid">${consultants.map(consultantCard).join('')}<a class="aud-card reveal" data-spot href="${RS.path}" style="--ac:#7B8CFF"><span class="aud-ico">${icon('building', 24)}</span><h3>In-house hiring teams</h3><p>Bespoke recruitment systems (ATS)</p><span class="svc-go">See recruitment systems ${icon('arrowUp', 16)}</span></a></div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('How it fits together')}<h2>Website, CRM and automation — <span class="grad">one system.</span></h2></div>
    <ol class="sys-flow reveal">${[['browser', 'Website', 'Proves your expertise and captures enquiries with the right questions.'], ['bolt', 'Instant reply', 'An acknowledgement and booking link goes out in seconds.'], ['connect', 'CRM pipeline', 'Every enquiry has a stage, an owner and a next step.'], ['calendar', 'Reminders & renewals', 'Follow-ups, reviews and renewals are scheduled automatically.'], ['pulse', 'Reporting', 'See which sources bring your best clients.']].map(([ic, t, d], i) => `<li style="--i:${i}"><span class="sf-ico">${icon(ic, 22)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
  </div></section>
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Why speed matters')}<h2>The first to reply <span class="grad">usually wins.</span></h2></div>
    <div class="reveal"><p class="big-p">Lead-response research consistently finds that replying within minutes makes you far more likely to reach and qualify an enquiry than replying even half an hour later — yet most firms take hours or days.</p><p>An instant, personal-sounding acknowledgement and a booking link mean you’re first, even when you’re with a client. <a class="link" href="/guides/speed-to-lead-enquiry-handling">Read the enquiry-handling guide ${icon('arrow', 14)}</a></p></div></div></section>
  ${faqBlock([
    ['Do you build the CRM from scratch?', 'It depends. Sometimes the best answer is configuring an existing CRM; sometimes a tailored system on Microsoft 365 / Power Platform or a custom web app fits better. We recommend what suits your size, budget and process.'],
    ['Can you work with regulated firms?', 'Yes. We build the required disclosures and structures into your website and keep sensitive data in secure systems. Final wording on regulated promotions should be approved by your compliance support.'],
    ['Can you connect my website to my CRM?', 'Yes — that’s the point. Website enquiries flow straight into your pipeline with the source recorded.'],
    ['Can you migrate data from spreadsheets?', 'Yes. We clean, de-duplicate and import your existing contacts and history.'],
  ])}${ctaBand('Let’s map your <span class="grad">client pipeline.</span>')}`;
}

export function consultantFaqs(c) { return [...c.faqs, ['How much does a website and CRM cost?', 'Every project gets a fixed, written quote after a free consultation, based on what you need — a website, a CRM, or both connected.']]; }

export function consultantPage(c) {
  const g = guides.find((x) => x.id === c.guide);
  const others = consultants.filter((x) => x.id !== c.id).slice(0, 3);
  return pageHero({
    trail: [['Consultants & advisers', consultantHub.path], [c.name]],
    eb: 'Website + CRM for ' + c.short.toLowerCase(),
    h1: c.h1,
    lede: esc(c.lede),
    actions: `<a class="btn btn-primary magnetic" href="/contact?for=${c.id}">Get a free consultation ${arrow}</a><a class="btn btn-ghost" href="#crm">${icon('play', 16)} See your CRM</a>`,
    aside: flowCard(c),
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Sound familiar?')}<h2>Where clients <span class="grad">slip away.</span></h2></div>
    <ul class="pain-list reveal">${c.pains.map((p) => `<li data-spot>${icon('bolt', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Your website')}<h2>A website that <span class="grad">wins the first call.</span></h2></div>
    <div class="inc-grid">${c.website.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${(i % 2) * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section crm-sec" id="crm"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Your CRM · live demo')}<h2>How a CRM works <span class="grad">for ${esc(c.short.toLowerCase())}.</span></h2><p class="lede-sm">This is a typical pipeline for your profession. Click a card to move it to the next stage, or add a new ${c.candidate ? 'candidate' : 'enquiry'} — and watch what the system does for you.</p></div>
    ${crmDemo({ title: c.short.toLowerCase().replace(/ /g, '-') + '.pipeline', stages: c.stages, leads: c.leads, newLead: c.newLead, flow: c.flow, candidate: !!c.candidate, msgs: candMsgsAgency, kind: c.candidate ? 'candidate' : 'enquiry' })}
  </div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal sticky">${eyebrow('Enquiry handling')}<h2>Every enquiry, <span class="grad">handled the same way.</span></h2><p class="lede-sm">Consistent, fast and logged — even when you’re with a client.</p></div>
    <div class="reveal">${stepsList(c.flow.map((f, i) => [['Capture', 'Acknowledge', 'Qualify', 'Progress', 'Follow up', 'Review'][i] || 'Step', f]))}
      <h3 class="sub-h">Automations we typically set up</h3><ul class="chips">${c.automations.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      <h3 class="sub-h">Connects with</h3><ul class="chips">${c.integrations.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
  </div></section>
  ${c.compliance ? `<section class="section"><div class="wrap"><div class="comp reveal" data-spot><div><span class="comp-ico">${icon('shield', 26)}</span>${eyebrow('Compliance built in')}<h2>Rules your website <span class="grad">must follow.</span></h2></div><div><ul>${c.compliance.map((x) => `<li>${icon('check', 16)}<span>${esc(x)}</span></li>`).join('')}</ul><p class="muted comp-note">This is practical guidance, not legal or compliance advice. We build the structure; your compliance support approves final wording.${g && /compliance|requirements|crm-vs-ats/.test(g.id) ? ` <a class="link" href="${guidePath(g)}">Read the full guide ${icon('arrow', 14)}</a>` : ''}</p></div></div></div></section>` : ''}
  ${g ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Free guide')}<h2>Read this <span class="grad">first.</span></h2></div><div class="guide-grid one">${guideCard(g, 0)}</div></div></section>` : ''}
  ${faqBlock(consultantFaqs(c))}
  <section class="section rel-sec"><div class="wrap"><div class="sec-head reveal">${eyebrow('We also help')}<h2>Other <span class="grad">consultants & advisers.</span></h2></div><div class="aud-grid three">${others.map(consultantCard).join('')}</div></div></section>
  ${ctaBand(`Let’s build your <span class="grad">website & CRM.</span>`)}`;
}

export function recruitmentPage() {
  const R2 = RS;
  return pageHero({
    trail: [['Services', '/services'], ['Recruitment systems']],
    eb: 'Recruitment systems',
    h1: 'Hiring software built around <span class="grad">your pipeline.</span>',
    lede: 'Bespoke recruitment and applicant tracking systems that fit how you actually hire — vacancy approvals, quick mobile applications, screening, interviews, offers and onboarding — with a candidate experience people remember for the right reasons.',
    actions: `<a class="btn btn-primary magnetic" href="/contact?service=recruitment">Talk about your hiring process ${arrow}</a><a class="btn btn-ghost" href="#ats">${icon('play', 16)} Try the pipeline</a>`,
    aside: `<div class="bp flowcard reveal" style="--ac:#7B8CFF"><div class="bp-head"><span>${icon('user', 16)} hiring-pipeline.map</span><span class="bp-tag">ATS</span></div><ol class="fc-steps">${['Vacancy approved', 'Published to careers site & job boards', 'Quick apply on mobile', 'Screened & shortlisted', 'Interview self-booked', 'Offer, checks & onboarding'].map((f, i) => `<li style="--i:${i}"><span class="fc-n">${i + 1}</span><span>${f}</span></li>`).join('')}</ol><div class="bp-foot">${icon('check', 14)} Candidates updated at every stage</div></div>`,
  }) + `
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Who it’s for')}<h2>For anyone who <span class="grad">hires regularly.</span></h2></div>
    <div class="who-grid">${R2.who.map(([ic, t, d], i) => `<div class="who reveal" data-spot style="--d:${i * 70}ms"><span class="who-ico">${icon(ic, 24)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Sound familiar?')}<h2>Hiring shouldn’t <span class="grad">feel like admin.</span></h2></div>
    <ul class="pain-list pain-2 reveal">${R2.pains.map((p) => `<li data-spot>${icon('bolt', 16)}<span>${esc(p)}</span></li>`).join('')}</ul></div></section>
  <section class="section crm-sec" id="ats"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Live demo')}<h2>Move a candidate — <span class="grad">see what they see.</span></h2><p class="lede-sm">Click a candidate to move them on. The automation log shows what the system does; the phone shows the message the candidate receives at each step.</p></div>
    ${crmDemo({ title: 'vacancies.pipeline', stages: R2.stages, leads: R2.leads, newLead: R2.newLead, flow: ['Application received from careers site', 'Instant confirmation sent to candidate'], candidate: true, msgs: candMsgsATS, kind: 'candidate' })}
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Features')}<h2>Everything from vacancy <span class="grad">to first day.</span></h2></div>
    <div class="inc-grid inc-4">${R2.features.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${(i % 4) * 60}ms"><span class="inc-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Candidate experience')}<h2>Designed for <span class="grad">the people applying.</span></h2><p class="lede-sm">Every extra click loses good applicants. <a class="link" href="/guides/applicant-tracking-system-guide">See the research ${icon('arrow', 14)}</a></p></div>
    <div class="why-grid">${R2.cx.map(([t, d], i) => `<div class="why reveal" data-spot style="--d:${(i % 3) * 60}ms"><span class="why-ico">${icon(['bolt', 'key', 'chat', 'calendar', 'user', 'heart'][i], 22)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Hiring managers')}<h2>Less chasing, <span class="grad">faster decisions.</span></h2></div>
    <div class="reveal"><div class="benefits col">${R2.hm.map((b) => `<span>${icon('check', 16)}${b}</span>`).join('')}</div>
    <h3 class="sub-h">Data protection built in</h3><p class="muted">Consent, access controls, retention periods and deletion schedules are designed in from day one, in line with UK GDPR and the ICO’s recruitment guidance. For agencies, consent-before-submission and record-keeping under the Conduct Regulations are built into the workflow.</p></div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('How we build it')}<h2>The right platform <span class="grad">for you.</span></h2></div>
    <div class="pkg-grid">${R2.platforms.map(([t, d], i) => `<div class="pkg reveal${i === 0 ? ' pkg-feat' : ''}" data-spot style="--d:${i * 80}ms"><span class="pill${i === 0 ? ' pill-cy' : ''}">${['Most popular', 'Full control', 'Fastest start'][i]}</span><h3>${t}</h3><p class="pkg-blurb">${d}</p></div>`).join('')}</div></div></section>
  <section class="section process-sec"><div class="wrap split"><div class="split-intro reveal sticky">${eyebrow('Process')}<h2>From whiteboard <span class="grad">to live system.</span></h2></div>${stepsList(R2.process)}</div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Free guides')}<h2>Learn more about <span class="grad">recruitment tech.</span></h2></div><div class="guide-grid">${guides.filter((x) => ['applicant-tracking-system-guide', 'recruitment-agency-crm-vs-ats', 'what-is-a-crm-for-consultants'].includes(x.id)).map(guideCard).join('')}</div></div></section>
  ${faqBlock(R2.faqs)}${ctaBand('Let’s map your <span class="grad">hiring pipeline.</span>')}`;
}


// ═════════════════════════════════════════════════════════
//  INDUSTRIES
// ═════════════════════════════════════════════════════════
function industryCard(x, i) {
  const c = catOf(x);
  return `<a class="aud-card ind-card reveal" data-spot href="${industryPath(x)}" style="--d:${(i % 4) * 60}ms;--ac:${c.accent}">
    <span class="aud-ico">${icon(x.icon, 22)}</span><h3>${esc(x.name)}</h3><p>${esc(x.flow[0])}…</p>
    <span class="svc-go">See how ${icon('arrowUp', 16)}</span></a>`;
}

export function industriesHubPage() {
  return pageHero({
    trail: [['Industries']],
    eb: 'Industries we serve',
    h1: 'Built for <span class="grad">how your industry works.</span>',
    lede: 'A car wash, a dental practice and a haulier need very different websites and systems. Pick your industry to see what we’d build — including a live demo of your day-to-day workflow.',
    actions: `<a class="btn btn-primary magnetic" href="/contact">Book a free consultation ${arrow}</a><a class="btn btn-ghost" href="#automotive">Jump to automotive</a>`,
  }) + `
  <section class="section ind-jump-sec"><div class="wrap"><nav class="ind-jump reveal" aria-label="Industry categories">${categories.map((c) => `<a href="#${c.id}" style="--ac:${c.accent}">${icon(c.icon, 18)}<span>${esc(c.name)}</span><small>${industries.filter((x) => x.cat === c.id).length}</small></a>`).join('')}<a href="${retailPath}" style="--ac:#00D4FF">${icon('cart', 18)}<span>Retail & grocery</span><small>★</small></a></nav></div></section>
  ${categories.map((c) => `<section class="section ind-cat" id="${c.id}"><div class="wrap">
    <div class="sec-head sec-head-row reveal"><div>${eyebrow(esc(c.name))}<h2>${esc(c.name)}</h2><p class="lede-sm">${esc(c.blurb)}</p></div></div>
    <div class="aud-grid">${industries.filter((x) => x.cat === c.id).map(industryCard).join('')}${c.id === 'home' ? `<a class="aud-card reveal" data-spot href="/websites-for/tradespeople" style="--ac:${c.accent}"><span class="aud-ico">${icon('tool', 22)}</span><h3>Other trades</h3><p>Our general guide to tradesperson websites…</p><span class="svc-go">See how ${icon('arrowUp', 16)}</span></a>` : ''}</div>
  </div></section>`).join('')}
  <section class="section"><div class="wrap split"><div class="split-intro reveal">${eyebrow('Not listed?')}<h2>Your industry <span class="grad">isn’t here?</span></h2></div>
    <div class="reveal"><p class="big-p">We work with businesses of every kind. The approach is always the same: understand how work flows through your business, then build the website and systems around it.</p><div class="actions"><a class="btn btn-primary" href="/contact">Tell us about your business ${arrow}</a><a class="btn btn-ghost" href="${audienceHub.path}">Freelancers</a><a class="btn btn-ghost" href="${consultantHub.path}">Consultants</a></div></div></div></section>
  ${ctaBand()}`;
}

export function industryFaqs(x) { return [...x.faqs, ['How much does it cost?', 'Every project gets a fixed, written quote after a free consultation — a website, booking or business systems, or all of them connected.']]; }

export function industryPage(x) {
  const c = catOf(x);
  const siblings = industries.filter((y) => y.cat === x.cat && y.id !== x.id).slice(0, 3);
  const g = x.guide ? guides.find((y) => y.id === x.guide) : null;
  const proj = x.project ? projects.find((p) => p.id === x.project) : null;
  const card = { ...x, accent: c.accent };
  return pageHero({
    trail: [['Industries', industryHub.path], [c.name, industryHub.path + '#' + c.id], [x.name]],
    eb: 'Websites & systems for ' + x.short.toLowerCase(),
    h1: x.h1,
    lede: esc(x.lede),
    actions: `<a class="btn btn-primary magnetic" href="/contact?industry=${x.id}">Get a free consultation ${arrow}</a><a class="btn btn-ghost" href="#workflow">${icon('play', 16)} See it working</a>`,
    aside: flowCard(card),
  }) + `
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal">${eyebrow('Sound familiar?')}<h2>What’s costing you <span class="grad">customers.</span></h2></div>
    <ul class="pain-list reveal">${x.pains.map((p) => `<li data-spot>${icon('bolt', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>
  </div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Your website')}<h2>What a great ${esc(x.short.toLowerCase())} website <span class="grad">needs.</span></h2></div>
    <div class="inc-grid three">${x.needs.map(([n, d], i) => `<div class="inc reveal" data-spot style="--d:${(i % 3) * 70}ms"><span class="inc-n">0${i + 1}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Behind the scenes')}<h2>The systems that <span class="grad">run your day.</span></h2></div>
    <div class="why-grid four">${x.systems.map(([n, d], i) => `<div class="why reveal" data-spot style="--d:${i * 60}ms"><span class="why-ico">${icon(['calendar', 'connect', 'bolt', 'pulse'][i % 4], 22)}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section crm-sec" id="workflow"><div class="wrap">
    <div class="sec-head reveal">${eyebrow('Live demo')}<h2>Your workflow, <span class="grad">running itself.</span></h2><p class="lede-sm">A typical day for ${esc(x.short.toLowerCase())}. Click a card to move it to the next stage, or add a new booking — and watch the automations kick in.</p></div>
    ${crmDemo({ title: x.id + '.workflow', stages: x.stages, leads: x.leads, newLead: x.newLead, flow: x.flow, kind: 'job' })}
  </div></section>
  <section class="section"><div class="wrap split">
    <div class="split-intro reveal sticky">${eyebrow('Customer journey')}<h2>Every customer, <span class="grad">looked after.</span></h2></div>
    <div class="reveal">${stepsList(x.flow.map((f, i) => [['Book', 'Confirm', 'Update', 'Complete', 'Return'][i] || 'Step', f]))}
      <h3 class="sub-h">Automations we typically set up</h3><ul class="chips">${x.automations.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
  </div></section>
  ${x.compliance ? `<section class="section"><div class="wrap"><div class="comp reveal" data-spot><div><span class="comp-ico">${icon('shield', 26)}</span>${eyebrow('Rules to know')}<h2>Built to <span class="grad">the rules.</span></h2></div><div><ul>${x.compliance.map((y) => `<li>${icon('check', 16)}<span>${esc(y)}</span></li>`).join('')}</ul><p class="muted comp-note">Practical guidance, not legal advice — we build the structure, and you or your adviser approve final wording.${g ? ` <a class="link" href="${guidePath(g)}">Read the full guide ${icon('arrow', 14)}</a>` : ''}</p></div></div></div></section>` : ''}
  ${proj ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Our work')}<h2>Done it <span class="grad">before.</span></h2></div><div class="proj-grid one">${projectCard(proj, 0)}</div></div></section>` : ''}
  ${g ? `<section class="section"><div class="wrap"><div class="sec-head reveal">${eyebrow('Free guide')}<h2>Worth a <span class="grad">read.</span></h2></div><div class="guide-grid one">${guideCard(g, 0)}</div></div></section>` : ''}
  ${faqBlock(industryFaqs(x))}
  ${siblings.length ? `<section class="section rel-sec"><div class="wrap"><div class="sec-head reveal">${eyebrow(esc(c.name))}<h2>Related <span class="grad">industries.</span></h2></div><div class="aud-grid three">${siblings.map(industryCard).join('')}</div></div></section>` : ''}
  ${ctaBand(`Let’s build your <span class="grad">${esc(x.short.toLowerCase())} website.</span>`)}`;
}
