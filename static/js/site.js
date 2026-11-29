/* Starvius — interactions. Vanilla JS, no dependencies. */
(() => {
  'use strict';
  const d = document, w = window, root = d.documentElement;
  root.classList.add('js');
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = w.matchMedia('(pointer: fine)').matches;
  const CFG = w.STARVIUS || {};
  const gbp = (n) => '£' + Math.round(n).toLocaleString('en-GB');

  /* ── Nav state + scroll progress ─────────────────────── */
  const nav = $('[data-nav]');
  const bar = $('.progress span');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = w.scrollY, h = root.scrollHeight - innerHeight;
      nav && nav.classList.toggle('scrolled', y > 10);
      bar && bar.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ── Mobile menu ─────────────────────────────────────── */
  const burger = $('[data-burger]'), mm = $('[data-mobile]');
  const setMenu = (open) => {
    if (!burger) return;
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mm.hidden = !open; d.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.add('scrolled'); else onScroll();
  };
  burger && burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mm && mm.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  addEventListener('resize', () => innerWidth > 960 && burger && burger.getAttribute('aria-expanded') === 'true' && setMenu(false));

  /* ── Split headline words ────────────────────────────── */
  $$('.split-words').forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) frag.append(t);
            else { const s = d.createElement('span'); s.className = 'w'; s.style.setProperty('--wi', i++); s.textContent = t; frag.append(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('grad')) walk(n);
        else if (n.nodeType === 1) { n.classList.add('w'); n.style.setProperty('--wi', i++); n.style.display = 'inline-block'; }
      });
    };
    walk(el);
  });

  /* ── Reveal on scroll ────────────────────────────────── */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach((el) => io.observe(el));
  const stepIO = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
  $$('.step').forEach((el) => stepIO.observe(el));

  /* ── Spotlight cards + magnetic buttons ──────────────── */
  if (fine) {
    d.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('[data-spot]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px');
    }, { passive: true });
    if (!reduce) $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ── Hero: rotating word ─────────────────────────────── */
  const rot = $('[data-rotator]');
  if (rot && !reduce) {
    const words = ['actually work.', 'talk to each other.', 'save you time.', 'run themselves.', 'grow with you.'];
    let k = 0;
    setInterval(() => {
      const cur = $('.rot-word', rot);
      cur.classList.add('out');
      setTimeout(() => { k = (k + 1) % words.length; cur.textContent = words[k]; cur.classList.remove('out'); cur.classList.add('in'); setTimeout(() => cur.classList.remove('in'), 600); }, 420);
    }, 2800);
  }

  /* ── Hero: constellation canvas ──────────────────────── */
  const cv = $('[data-stars]');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let W, H, dpr, pts = [], mouse = { x: -9999, y: -9999 }, raf, visible = true;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor((W * H) / 13000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.6 + 0.4, t: Math.random() * 6.28 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = 130;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy; p.t += 0.02;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = mouse.x - p.x, dy = mouse.y - p.y, dm = Math.hypot(dx, dy);
        if (dm < 180) { p.x += dx * 0.004; p.y += dy * 0.004; }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < L) { ctx.strokeStyle = `rgba(0,212,255,${(1 - dd / L) * 0.22})`; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        if (dm < 200) { ctx.strokeStyle = `rgba(0,212,255,${(1 - dm / 200) * 0.5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        const a = 0.5 + Math.sin(p.t) * 0.35;
        ctx.fillStyle = `rgba(${p.r > 1.5 ? '0,212,255' : '220,235,255'},${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener('resize', () => { size(); });
    const hero = $('[data-hero]');
    hero.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw(); }).observe(cv);
    d.addEventListener('visibilitychange', () => { visible = !d.hidden; cancelAnimationFrame(raf); if (visible) draw(); });
  }

  /* ── Hero: live console ──────────────────────────────── */
  const con = $('[data-console]');
  if (con) {
    const nodes = $$('.cf-node', con), wires = $$('.cf-wire', con), log = $('[data-log]', con);
    const sa = $('[data-stat-a]', con), sb = $('[data-stat-b]', con);
    const events = [
      ['New booking from website', 'CRM record created', 'Calendar slot reserved', 'Confirmation emailed'],
      ['Till sale · 2× coffee', 'Stock 12 → 10', 'Low-stock check passed', 'Dashboard updated'],
      ['Enquiry: “Do you deliver?”', 'AI tagged: delivery', 'Routed to sales', 'Reply drafted for review'],
      ['Supplier invoice received', 'Matched to order #1042', 'Sent to accounts', 'Weekly report refreshed'],
    ];
    let e = 0, hrs = 0;
    const time = () => new Date().toLocaleTimeString('en-GB', { hour12: false });
    const push = (html) => { const p = d.createElement('p'); p.innerHTML = html; log.append(p); while (log.children.length > 6) log.firstChild.remove(); };
    const run = () => {
      const ev = events[e++ % events.length];
      nodes.forEach((n) => n.classList.remove('on')); wires.forEach((x) => x.classList.remove('on'));
      ev.forEach((step, i) => setTimeout(() => {
        nodes[i] && nodes[i].classList.add('on');
        if (wires[i - 1]) { wires[i - 1].classList.remove('on'); void wires[i - 1].offsetWidth; wires[i - 1].classList.add('on'); }
        push(`<span>${time()}</span> ${i === 0 ? '<em>→</em>' : '<b>✓</b>'} ${step}`);
      }, i * (reduce ? 0 : 650)));
      hrs += 0.4; sa.textContent = '0'; sb.textContent = hrs.toFixed(1);
    };
    run(); setInterval(run, reduce ? 6000 : 3600);
    if (fine && !reduce) {
      const hv = $('.hero-visual');
      hv && hv.addEventListener('pointermove', (ev) => { const r = hv.getBoundingClientRect(); con.style.setProperty('--ry', ((ev.clientX - r.left) / r.width - 0.5) * 10 + 'deg'); con.style.setProperty('--rx', -((ev.clientY - r.top) / r.height - 0.5) * 8 + 'deg'); });
      hv && hv.addEventListener('pointerleave', () => { con.style.removeProperty('--ry'); con.style.removeProperty('--rx'); });
    }
  }

  /* ── Finder tabs (ARIA tabs w/ arrow keys) ───────────── */
  $$('[data-finder]').forEach((f) => {
    const tabs = $$('[role=tab]', f);
    const select = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      focus && t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ── Automation demo ─────────────────────────────────── */
  const au = $('[data-auto]');
  if (au) {
    const btn = $('[data-auto-run]', au), items = $$('.an', au), out = $('[data-auto-log]', au), t = $('[data-auto-time]');
    const lines = ['POST /enquiry  {name:"Sam", service:"bookings"}', 'crm.contacts.create → id 8f2a', 'email.send → sam@example.com  “Thanks — we’ll be in touch”', 'tasks.create → “Call Sam” · due tomorrow 10:00', 'dashboard.pipeline +1 lead'];
    let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return; busy = true; btn.disabled = true;
      items.forEach((x) => x.classList.remove('busy', 'done'));
      out.textContent = '$ run new-enquiry.flow\n';
      const t0 = performance.now(), step = reduce ? 60 : 700;
      items.forEach((it, i) => {
        setTimeout(() => it.classList.add('busy'), i * step);
        setTimeout(() => {
          it.classList.remove('busy'); it.classList.add('done');
          out.textContent += `  ✓ ${lines[i]}\n`; out.scrollTop = out.scrollHeight;
          if (i === items.length - 1) {
            const s = ((performance.now() - t0) / 1000).toFixed(1);
            out.textContent += `\n✔ completed in ${s}s · 0 manual steps · 0 errors`;
            t && (t.textContent = s + ' s');
            busy = false; btn.disabled = false; btn.lastChild.textContent = ' Run again';
          }
        }, i * step + step * 0.85);
      });
    });
  }

  /* ── Calculator ──────────────────────────────────────── */
  const calc = $('[data-calc]');
  if (calc) {
    const ins = Object.fromEntries($$('[data-i]', calc).map((i) => [i.dataset.i, i]));
    const o = (k) => $(`[data-o="${k}"]`, calc), r = (k) => $(`[data-r="${k}"]`, calc);
    const anim = new Map();
    const tween = (el, to, fmt) => {
      const from = anim.get(el) || 0; anim.set(el, to);
      if (reduce) { el.textContent = fmt(to); return; }
      const t0 = performance.now();
      const tick = (now) => { const p = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(from + (to - from) * e); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const upd = () => {
      const s = +ins.staff.value, h = +ins.hours.value, rate = +ins.rate.value, pct = +ins.pct.value / 100;
      Object.values(ins).forEach((i) => i.style.setProperty('--fill', ((i.value - i.min) / (i.max - i.min)) * 100 + '%'));
      o('staff').textContent = s; o('hours').textContent = h; o('rate').textContent = '£' + rate; o('pct').textContent = Math.round(pct * 100) + '%';
      const hours = s * h * 48, cost = hours * rate;
      tween(r('cost'), cost, gbp); tween(r('hrs'), hours * pct, (n) => Math.round(n).toLocaleString('en-GB')); tween(r('save'), cost * pct, gbp);
      r('bar').style.width = pct * 100 + '%';
    };
    Object.values(ins).forEach((i) => i.addEventListener('input', upd)); upd();
  }

  /* ── Till demo ───────────────────────────────────────── */
  const till = $('[data-till]');
  if (till) {
    const items = $$('.till-item', till), alerts = $('[data-alerts]', till), tk = $('[data-takings]', till), sales = $('[data-sales]', till);
    const init = items.map((b) => +b.dataset.stock);
    let total = 0, count = 0;
    const alert = (cls, title, msg) => { if (alerts.querySelector('.muted')) alerts.innerHTML = ''; const a = d.createElement('div'); a.className = 'alert ' + cls; a.innerHTML = `<b>${title}</b>${msg}`; alerts.prepend(a); while (alerts.children.length > 6) alerts.lastChild.remove(); };
    const paint = (b, q, max) => { $('[data-q]', b).textContent = q; $('.till-bar span', b).style.width = (q / max) * 100 + '%'; b.classList.toggle('low', q > 0 && q <= +b.dataset.min); b.classList.toggle('out', q === 0); b.setAttribute('aria-label', `${b.dataset.name}, £${(+b.dataset.price).toFixed(2)}, ${q} in stock`); };
    items.forEach((b, i) => {
      paint(b, init[i], init[i]);
      b.addEventListener('click', () => {
        let q = +$('[data-q]', b).textContent;
        if (q === 0) { alert('bad', 'Sale blocked', `${b.dataset.name} is out of stock — the till won’t oversell.`); return; }
        q--; total += +b.dataset.price; count++;
        paint(b, q, init[i]);
        b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
        tk.textContent = '£' + total.toFixed(2); sales.textContent = count;
        if (q === +b.dataset.min) alert('warn', 'Low stock alert', `${b.dataset.name}: ${q} left. Reorder of ${init[i] * 2} drafted for supplier.`);
        else if (q === 0) alert('bad', 'Out of stock', `${b.dataset.name} sold out. Removed from online shop automatically.`);
        else alert('ok', `Sold · £${(+b.dataset.price).toFixed(2)}`, `${b.dataset.name} → ${q} left in stock.`);
      });
    });
    $('[data-till-reset]', till).addEventListener('click', () => { total = 0; count = 0; tk.textContent = '£0.00'; sales.textContent = '0'; items.forEach((b, i) => paint(b, init[i], init[i])); alerts.innerHTML = '<p class="muted">Demo reset. Tap a product to make a sale.</p>'; });
  }

  /* ── Ecosystem diagram ───────────────────────────────── */
  const eco = $('[data-eco]');
  if (eco) {
    const svg = $('svg', eco), nodes = $$('.eco-node', eco);
    const draw = () => {
      const R = eco.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`); svg.innerHTML = '';
      const c = nodes.map((n) => { const r = $('.ico', n).getBoundingClientRect(); return [r.left - R.left + r.width / 2, r.top - R.top + r.height / 2]; });
      c.forEach((a, i) => c.forEach((b, j) => { if (j <= i) return; const l = d.createElementNS('http://www.w3.org/2000/svg', 'line'); l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); l.dataset.a = i; l.dataset.b = j; svg.append(l); }));
      c.forEach((a, i) => { const l = d.createElementNS('http://www.w3.org/2000/svg', 'line'); l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', R.width / 2); l.setAttribute('y2', R.height / 2); l.dataset.a = i; svg.append(l); });
    };
    nodes.forEach((n, i) => { n.addEventListener('pointerenter', () => $$('line', svg).forEach((l) => l.classList.toggle('hot', l.dataset.a == i || l.dataset.b == i))); n.addEventListener('pointerleave', () => $$('line', svg).forEach((l) => l.classList.remove('hot'))); });
    draw(); addEventListener('resize', draw);
  }


  /* ── CRM / ATS pipeline demo ─────────────────────────── */
  $$('[data-crm]').forEach((crm) => {
    let cfg; try { cfg = JSON.parse(crm.dataset.crm); } catch (e) { return; }
    const log = $('[data-crm-log]', crm), cand = $('[data-cand]', crm), cols = $$('.crm-col', crm), last = cfg.stages.length - 1;
    const time = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const count = () => cols.forEach((c) => ($('[data-count]', c).textContent = $$('.crm-card', c).length));
    const say = (html, cls = '') => { const m = $('.muted', log); m && m.remove(); const li = d.createElement('li'); li.className = cls; li.innerHTML = `<span>${time()}</span> ${html}`; log.prepend(li); while (log.children.length > 7) log.lastChild.remove(); };
    const tell = (i, name) => { if (!cand || !cfg.msgs) return; const s0 = $('.pm-sys', cand); s0 && s0.remove(); const b = d.createElement('div'); b.className = 'pm'; b.innerHTML = `<small>${name.split(' ')[0]}, ${time()}</small>${cfg.msgs[i] || ''}`; cand.append(b); while (cand.children.length > 4) cand.firstChild.remove(); cand.scrollTop = cand.scrollHeight; };
    const place = (card, i, animate) => {
      card.dataset.stage = i; $('.crm-cards', cols[i]).prepend(card);
      card.classList.toggle('won', i === last);
      if (animate && !reduce) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); }
      count();
    };
    const move = (card) => {
      const i = +card.dataset.stage, name = $('b', card).textContent;
      if (i >= last) { say(`<b>${name}</b> is complete — moved to reporting.`, 'ok'); card.classList.add('done-out'); setTimeout(() => { card.remove(); count(); }, reduce ? 0 : 350); return; }
      place(card, i + 1, true);
      say(`<b>${name}</b> → ${cfg.stages[i + 1]}`, 'mv');
      setTimeout(() => say(`${icoCheck} ${cfg.acts[i + 1]}`, 'ok'), reduce ? 0 : 350);
      tell(i + 1, name);
    };
    const icoCheck = '<i class="ck">✓</i>';
    crm.addEventListener('click', (e) => { const c = e.target.closest('.crm-card'); if (c) move(c); });
    $('[data-crm-new]', crm).addEventListener('click', () => {
      const [n, det] = cfg.newLead; const b = d.createElement('button'); b.type = 'button'; b.className = 'crm-card';
      b.innerHTML = `<b>${n}</b><small>${det}</small><span class="crm-next">Move on →</span>`;
      place(b, 0, true);
      say(`<b>New ${{ candidate: 'application', job: 'booking' }[cfg.kind] || 'enquiry'}:</b> ${n}`, 'mv');
      setTimeout(() => say(`${icoCheck} ${cfg.flow0}`, 'ok'), reduce ? 0 : 300);
      setTimeout(() => say(`${icoCheck} ${cfg.acts[0]}`, 'ok'), reduce ? 0 : 650);
      tell(0, n);
    });
    count();
  });

  /* ── Command palette ─────────────────────────────────── */
  const cmd = $('[data-cmd]');
  if (cmd) {
    const input = $('[data-cmd-input]', cmd), list = $('[data-cmd-list]', cmd);
    const idx = CFG.search || [];
    let act = 0, res = [], last;
    if (/Mac|iP(hone|ad)/.test(navigator.platform || navigator.userAgent)) $$('[data-mod]').forEach((k) => (k.textContent = '⌘'));
    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      res = idx.filter(([n, , t]) => !q || (n + ' ' + t).toLowerCase().includes(q) || q.split(/\s+/).every((p) => (n + ' ' + t).toLowerCase().includes(p)));
      act = Math.min(act, Math.max(0, res.length - 1));
      list.innerHTML = res.length ? res.map(([n, h, t], i) => `<li role="option" aria-selected="${i === act}" class="${i === act ? 'active' : ''}"><a href="${h}"><span>${n}</span><small>${t}</small></a></li>`).join('') : '<li class="empty">No results — try “retail”, “SEO” or “Sheffield”.</li>';
    };
    const open = () => { last = d.activeElement; cmd.hidden = false; input.value = ''; act = 0; renderList(); setTimeout(() => input.focus(), 20); d.body.style.overflow = 'hidden'; };
    const close = () => { cmd.hidden = true; d.body.style.overflow = ''; last && last.focus && last.focus(); };
    $$('[data-cmd-open]').forEach((b) => b.addEventListener('click', open));
    $$('[data-cmd-close]', cmd).forEach((b) => b.addEventListener('click', close));
    input.addEventListener('input', () => { act = 0; renderList(); });
    list.addEventListener('click', (e) => e.target.closest('a') && close());
    d.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.hidden ? open() : close(); return; }
      if (e.key === '/' && cmd.hidden && !/input|textarea|select/i.test(d.activeElement.tagName)) { e.preventDefault(); open(); return; }
      if (cmd.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { e.preventDefault(); act = (act + 1) % Math.max(res.length, 1); renderList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); act = (act - 1 + res.length) % Math.max(res.length, 1); renderList(); }
      else if (e.key === 'Enter' && res[act]) { e.preventDefault(); location.href = res[act][1]; close(); }
      else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
    });
  }

  /* ── Contact form ────────────────────────────────────── */
  const form = $('[data-form]');
  if (form) {
    const F = form.elements;
    const params = new URLSearchParams(location.search);
    const pre = params.get('service') || (params.get('topic') === 'automation' ? 'automation-ai' : null);
    if (pre) { const c = form.querySelector(`input[name=services][value="${pre}"]`); c && (c.checked = true); }
    const area = params.get('area');
    const msg = F.message, cnt = $('[data-count]', form), status = $('[data-status]', form), prog = $('[data-form-progress]', form);
    if (area && !msg.value) msg.value = `Hi, I run a business in ${area.charAt(0).toUpperCase() + area.slice(1)} and I’d like to talk about…`;
    const forWho = { consultant: 'a consultant / adviser', 'business-consultants': 'a business consultant', 'recruitment-consultants': 'a recruitment consultant', 'mortgage-advisers': 'a mortgage adviser', 'insurance-brokers': 'an insurance broker', 'financial-advisers': 'a financial adviser', 'accountants-bookkeepers': 'an accountant / bookkeeper', 'hr-consultants': 'an HR consultant', 'marketing-consultants': 'a marketing consultant', 'estate-letting-agents': 'an estate / letting agent', 'health-safety-consultants': 'a health & safety consultant', photographers: 'a photographer', 'musicians-djs': 'a musician / DJ', 'hair-beauty': 'in hair & beauty', tradespeople: 'a tradesperson', 'personal-trainers-coaches': 'a personal trainer / coach', creatives: 'a freelance creative', 'events-weddings': 'an event / wedding supplier' }[params.get('for')];
    if (forWho && !msg.value) { msg.value = /consult|advis|agent|broker|accountant/.test(forWho) ? `Hi, I’m ${forWho} and I’m interested in a website and CRM that…` : `Hi, I’m ${forWho} and I’m looking for a website that…`; const c = form.querySelector('input[name=services][value="digital-infrastructure"]'); c && (c.checked = true); }
    const ind = params.get('industry');
    if (ind && !msg.value) { const hit = (CFG.search || []).find((r) => r[1] === '/industries/' + ind); if (hit) msg.value = `Hi, our business is in ${hit[0].toLowerCase()} and we’re interested in…`; }
    const pkg = params.get('package');
    if (pkg && !msg.value) msg.value = `Hi, I’m interested in the ${pkg.charAt(0).toUpperCase() + pkg.slice(1)} package. My business is…`;
    const req = ['name', 'email', 'message', 'consent'];
    const progress = () => { const n = req.filter((k) => (F[k].type === 'checkbox' ? F[k].checked : F[k].value.trim())).length; prog.textContent = `${n}/${req.length} required`; };
    const setErr = (k, m) => { const e = $(`[data-err="${k}"]`, form); e && (e.textContent = m || ''); const f = F[k].closest('.field'); f && f.classList.toggle('invalid', !!m); F[k].setAttribute('aria-invalid', !!m); };
    const validate = (k) => {
      const v = F[k].type === 'checkbox' ? F[k].checked : F[k].value.trim();
      let m = '';
      if (!v) m = k === 'consent' ? 'Please tick to let us reply to you.' : 'This field is required.';
      else if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Please enter a valid email address.';
      else if (k === 'message' && v.length < 10) m = 'A little more detail helps — at least 10 characters.';
      setErr(k, m); return !m;
    };
    msg.addEventListener('input', () => (cnt.textContent = msg.value.length));
    cnt.textContent = msg.value.length;
    form.addEventListener('input', progress); form.addEventListener('change', progress); progress();
    req.forEach((k) => F[k].addEventListener('blur', () => F[k].value && validate(k)));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ok = req.map(validate).every(Boolean);
      if (!ok) { status.className = 'form-status bad'; status.textContent = 'Please check the highlighted fields.'; form.querySelector('[aria-invalid=true]')?.focus(); return; }
      if (F._gotcha.value) return;
      const btn = $('[data-submit]', form), label = btn.firstElementChild;
      if (!CFG.form) {
        status.className = 'form-status info';
        status.innerHTML = `Thanks! The online form is being connected — your message hasn’t been sent yet. Please email <a href="mailto:${CFG.email}?subject=Website%20enquiry&body=${encodeURIComponent(msg.value)}">${CFG.email}</a> and we’ll reply within 24 hours.`;
        return;
      }
      btn.disabled = true; label.textContent = 'Sending…';
      try {
        const fd = new FormData(form); fd.set('services', $$('input[name=services]:checked', form).map((c) => c.value).join(', '));
        const res = await fetch(CFG.form, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); progress(); cnt.textContent = '0';
        status.className = 'form-status ok'; status.textContent = '✓ Message sent. Thanks — we’ll get back to you within 24 hours.';
        label.textContent = 'Sent ✓';
      } catch (err) {
        status.className = 'form-status bad';
        status.innerHTML = `Sorry, something went wrong. Please try again or email <a href="mailto:${CFG.email}">${CFG.email}</a>.`;
        label.textContent = 'Send message';
      } finally { btn.disabled = false; status.focus?.(); }
    });
  }

  /* ── Legal TOC highlight ─────────────────────────────── */
  const toc = $$('.toc a');
  if (toc.length) {
    const tio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) toc.forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id)); }), { rootMargin: '-20% 0px -70% 0px' });
    $$('.prose section[id]').forEach((s) => tio.observe(s));
  }

  /* ── Easter egg: type "star" for a shooting star ─────── */
  let buf = '';
  const shoot = () => { if (reduce) return; for (let i = 0; i < 3; i++) setTimeout(() => { const s = d.createElement('div'); s.className = 'shoot'; s.style.top = Math.random() * 40 + 'vh'; s.style.left = 70 + Math.random() * 30 + 'vw'; d.body.append(s); setTimeout(() => s.remove(), 1200); }, i * 220); };
  d.addEventListener('keydown', (e) => { if (/input|textarea/i.test(e.target.tagName)) return; buf = (buf + e.key.toLowerCase()).slice(-4); if (buf === 'star') shoot(); });
})();
