/* Mihir Panchal portfolio: zero dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const body = document.body;
  $$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

  /* ---------- boot sequence ---------- */
  const lines = ['> npm run mihir', '  resolving creativity ......... <span class="ok">ok</span>', '  compiling 14 bespoke sites .... <span class="ok">ok</span>', '  removing templates ........... <span class="ok">0 found</span>', '  optimising for phones ........ <span class="ok">ok</span>', '<span class="ok">✓ ready in 0.9s</span>'];
  const log = $('.boot-log'), bar = $('.boot-bar span');
  const done = () => { body.classList.remove('booting'); setTimeout(() => body.classList.add('ready'), 60); };
  if (reduce || sessionStorage.getItem('booted')) { done(); }
  else {
    let i = 0;
    const step = () => {
      if (i < lines.length) { log.innerHTML += (i ? '\n' : '') + lines[i]; bar.style.width = ((i + 1) / lines.length * 100) + '%'; i++; setTimeout(step, 150 + Math.random() * 90); }
      else { sessionStorage.setItem('booted', 1); setTimeout(done, 260); }
    };
    step();
    addEventListener('keydown', done, { once: true }); addEventListener('pointerdown', done, { once: true });
  }

  /* ---------- hero canvas: interactive constellation ---------- */
  const cv = $('.hero-canvas');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, dpr, pts = [], mouse = { x: -999, y: -999 }, running = true;
    const cols = ['198,255,61', '34,211,238', '139,92,255', '255,79,163'];
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor(W * H / 12000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .6, c: cols[Math.random() * cols.length | 0] }));
    };
    size(); addEventListener('resize', size);
    cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) frame(); }).observe(cv);
    function frame() {
      if (!running || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.vx += dx / d * .06; p.vy += dy / d * .06; }
        p.vx *= .985; p.vy *= .985; p.x += p.vx + (Math.random() - .5) * .05; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = `rgba(${p.c},.9)`; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) { ctx.strokeStyle = `rgba(${a.c},${(1 - d / 120) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      if (mouse.x > 0) for (const p of pts) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < 180) { ctx.strokeStyle = `rgba(198,255,61,${(1 - d / 180) * .5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
      requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) frame(); });
    frame();
  }

  /* ---------- scramble words ---------- */
  const sc = $('.scramble');
  if (sc) {
    const words = sc.dataset.words.split('|'), chars = '!<>-_\\/[]{}—=+*^?#01';
    let wi = 0;
    const scramble = to => {
      if (reduce) { sc.textContent = to; return; }
      const from = sc.textContent, len = Math.max(from.length, to.length), q = [];
      for (let i = 0; i < len; i++) { const s = Math.random() * 14 | 0; q.push({ to: to[i] || '', s, e: s + (Math.random() * 14 | 0) }); }
      let f = 0; const tick = () => { let out = '', fin = 0; for (const c of q) { if (f >= c.e) { out += c.to; fin++; } else if (f >= c.s) out += chars[Math.random() * chars.length | 0]; else out += ''; }
        sc.textContent = out || ' '; if (fin < q.length) { f++; requestAnimationFrame(tick); } }; tick();
    };
    setInterval(() => { wi = (wi + 1) % words.length; scramble(words[wi]); }, 2600);
  }

  /* ---------- cursor ---------- */
  if (fine && !reduce) {
    const dot = $('.cursor-dot'), ring = $('.cursor-ring'); let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; });
    (function loop() { rx += (x - rx) * .18; ry += (y - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => ring.classList.toggle('hover', !!e.target.closest('a,button,input,.proj')));
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && !reduce) $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 500); });
  });

  /* ---------- spotlight + tilt ---------- */
  $$('.spot,.proj').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
  if (fine && !reduce) $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateZ(0)`; });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  /* ---------- counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = reduce ? 0 : 1600;
    const tick = t => { const k = dur ? Math.min(1, (t - t0) / dur) : 1, v = Math.round(to * (1 - Math.pow(1 - k, 4))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- progress bar, nav hide, float CTA, active link ---------- */
  const prog = $('.progress span'), nav = $('.nav'), fcta = $('.float-cta'); let lastY = 0;
  const sections = $$('main section[id]'), links = $$('.nav ul a');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle('hide', y > lastY && y > 400); lastY = y;
    fcta.classList.toggle('show', y > innerHeight * .8 && y < h - innerHeight * .6);
    let cur = ''; for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    pin();
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- pinned horizontal work gallery ---------- */
  const hs = $('[data-hscroll]'), track = $('[data-track]'), mq = matchMedia('(min-width: 960px)');
  let pinOn = false, dist = 0;
  const measure = () => {
    pinOn = mq.matches && !reduce; hs.classList.toggle('pinned', pinOn);
    if (!pinOn) { track.style.transform = ''; hs.style.removeProperty('--h'); return; }
    dist = Math.max(0, track.scrollWidth - innerWidth);
    hs.style.setProperty('--h', (innerHeight + dist) + 'px'); pin();
  };
  function pin() {
    if (!pinOn) return;
    const r = hs.getBoundingClientRect(), k = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    track.style.transform = `translate3d(${-k * dist}px,0,0)`;
  }
  addEventListener('resize', measure); addEventListener('load', measure); measure();

  /* ---------- genre filter ---------- */
  $$('[data-genre]').forEach(b => b.addEventListener('click', () => {
    const g = b.dataset.genre;
    $$('[data-genre]').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.proj[data-g]').forEach(p => p.classList.toggle('out', g !== 'all' && p.dataset.g !== g));
    measure();
    if (pinOn) { const top = hs.getBoundingClientRect().top + scrollY; if (scrollY > top) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); }
    else $('.hscroll-sticky').scrollTo({ left: 0, behavior: 'smooth' });
  }));

  /* ---------- before / after ---------- */
  const ba = $('.ba-frame'), range = $('.ba-range');
  if (ba) {
    range.addEventListener('input', () => ba.style.setProperty('--pos', range.value + '%'));
    const setPos = v => { range.value = v; ba.style.setProperty('--pos', v + '%'); $$('.ba-jump button').forEach(b => b.classList.toggle('on', +b.dataset.pos === +v)); };
    $$('.ba-jump button').forEach(b => b.addEventListener('click', () => setPos(+b.dataset.pos)));
    const hl = n => { ba.classList.toggle('hl', !!n); $$('.mk', ba).forEach(m => m.classList.toggle('on', m.dataset.n === n)); $$('.ba-legend li').forEach(l => l.classList.toggle('on', l.dataset.n === n)); };
    $$('.ba-legend li').forEach(li => { ['mouseenter', 'focus'].forEach(e => li.addEventListener(e, () => hl(li.dataset.n))); ['mouseleave', 'blur'].forEach(e => li.addEventListener(e, () => hl(null))); li.addEventListener('click', () => hl(li.dataset.n)); });
    if (!reduce) { let shown = false; new IntersectionObserver(([e]) => { if (e.isIntersecting && !shown) { shown = true; let t = 0; const a = () => { t += .02; const v = 50 + Math.sin(t * 3) * 30 * (1 - t); range.value = v; ba.style.setProperty('--pos', v + '%'); if (t < 1) requestAnimationFrame(a); else { range.value = 50; ba.style.setProperty('--pos', '50%'); } }; a(); } }, { threshold: .5 }).observe(ba); }
  }

  /* ---------- live build ---------- */
  const codeEl = $('[data-code]'), prev = $('[data-preview]');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hl = s => s.replace(/(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|("[^"\n]*")|(<\/?)([a-z0-9]+)|([a-z-]+)(?==)|([&<>])/g, (m, com, str, lt, tag, attr, ch) =>
    com ? `<span class="tk-c">${esc(com)}</span>` : str ? `<span class="tk-s">${esc(str)}</span>` : tag ? `${esc(lt)}<span class="tk-t">${tag}</span>` : attr ? `<span class="tk-a">${attr}</span>` : esc(ch));
  const steps = [
    { c: '<!-- 1. content first -->\n<h1>Northern Bakery</h1>\n<p>Sourdough, butter tarts…</p>\n', k: '' },
    { c: '\n/* 2. give it a voice */\nh1 { font: 900 2rem Unbounded;\n     color: #3b1d0e; }\n', k: 's1' },
    { c: '\n/* 3. warmth */\n.hero { background:\n  linear-gradient(#fff4e4,#ffe0c2); }\n', k: 's2' },
    { c: '\n<!-- 4. the money button -->\n<a href="tel:+17055550123">Call to order</a>\n', k: 's3' },
    { c: '\n.btn { background:#3b1d0e; color:#fff;\n  border-radius:99px; }\n', k: 's4' },
    { c: '\n<!-- 5. show the goods -->\n<div class="cards">…</div>\n', k: 's5' },
    { c: '\n/* 6. mobile-first, always */\n@media (max-width:480px) { … }\n', k: 's6' }
  ];
  let buildRun = 0;
  async function runBuild() {
    const id = ++buildRun; const sleep = ms => new Promise(r => setTimeout(r, ms));
    let text = ''; prev.className = 'preview'; codeEl.innerHTML = '';
    for (const s of steps) {
      if (reduce) text += s.c; else for (const ch of s.c) { if (id !== buildRun) return; text += ch; codeEl.innerHTML = hl(text); codeEl.parentElement.scrollTop = 1e6; await sleep(ch === '\n' ? 60 : 16); }
      codeEl.innerHTML = hl(text); if (s.k) prev.classList.add(s.k); if (!reduce) await sleep(650);
    }
  }
  if (codeEl) {
    let started = false;
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; runBuild(); } }, { threshold: .35 }).observe(codeEl.closest('.ide'));
    $('[data-replay]').addEventListener('click', runBuild);
  }

  /* ---------- toast + confetti ---------- */
  const toastEl = $('.toast'); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2200); };
  const cc = $('.confetti'), cx = cc.getContext('2d');
  function confetti(x = innerWidth / 2, y = innerHeight / 2) {
    if (reduce) return; cc.width = innerWidth; cc.height = innerHeight;
    const cols = ['#c6ff3d', '#22d3ee', '#8b5cff', '#ff4fa3', '#fff'];
    const ps = Array.from({ length: 140 }, () => ({ x, y, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 4, r: Math.random() * 6 + 3, c: cols[Math.random() * 5 | 0], a: Math.random() * 6, va: (Math.random() - .5) * .4 }));
    let f = 0; (function tick() { cx.clearRect(0, 0, cc.width, cc.height); for (const p of ps) { p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore(); } if (++f < 140) requestAnimationFrame(tick); else cx.clearRect(0, 0, cc.width, cc.height); })();
  }
  $$('[data-copy]').forEach(b => b.addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast('Email copied. Talk soon!'); } catch { toast(b.dataset.copy); }
    const r = b.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top);
  }));

  /* ---------- command palette ---------- */
  const pal = $('.palette'), pin_ = $('.pal-input'), list = $('.pal-list');
  const go = id => () => document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  const cmds = [
    ['See the work', 'jump', go('work')], ['Watch the live build', 'jump', go('build')], ['How I work', 'jump', go('process')], ['About & experience', 'jump', go('about')], ['Contact', 'jump', go('contact')],
    ['Copy email address', 'action', () => { navigator.clipboard?.writeText('mihirpanchal503@gmail.com'); toast('Email copied'); confetti(); }],
    ['Call Mihir', 'action', () => location.href = 'tel:+16478697511'],
    ['Open GitHub', 'link', () => open('https://github.com/PEPE0211', '_blank', 'noopener')],
    ['Open LinkedIn', 'link', () => open('https://www.linkedin.com/in/mihir-panchal-096a80149/', '_blank', 'noopener')],
    ['Party mode 🎉', 'fun', () => { body.classList.toggle('party'); confetti(); toast(body.classList.contains('party') ? 'Party mode ON' : 'Party mode off'); }],
    ['Confetti', 'fun', () => confetti()]
  ];
  let sel = 0, shown = cmds;
  const draw = () => { list.innerHTML = shown.map((c, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${c[0]}<small>${c[1]}</small></li>`).join('') || '<li>No match. Try “party”.</li>'; };
  const openPal = () => { if (!pal.open) { pal.showModal(); pin_.value = ''; shown = cmds; sel = 0; draw(); pin_.focus(); } };
  const run = i => { const c = shown[i]; if (!c) return; pal.close(); c[2](); };
  $$('[data-palette-open]').forEach(b => b.addEventListener('click', openPal));
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : openPal(); }
    else if (e.key === '/' && !pal.open && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPal(); }
  });
  pin_.addEventListener('input', () => { const q = pin_.value.toLowerCase(); shown = cmds.filter(c => (c[0] + c[1]).toLowerCase().includes(q)); sel = 0; draw(); });
  pin_.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { sel = Math.min(shown.length - 1, sel + 1); draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    if (e.key === 'Enter') run(sel);
  });
  list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) run(+li.dataset.i); });
  pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });

  /* ---------- konami ---------- */
  const K = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let kp = 0;
  addEventListener('keydown', e => { kp = e.key === K[kp] ? kp + 1 : 0; if (kp === K.length) { kp = 0; body.classList.add('party'); confetti(); toast('You found it. Hire me? 😄'); } });

  onScroll();
})();
