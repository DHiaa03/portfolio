(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const rnd = (n) => { const x = Math.sin(n * 91.7 + 4.1) * 43758.5453; return x - Math.floor(x); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 860px)');
  const dpr = () => Math.min(devicePixelRatio || 1, 1.5);
  const press = (list, i) => list.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  const seen = (r) => r.bottom > 0 && r.top < innerHeight;
  const mouse = { x: -1e4, y: -1e4, power: 0 };
  let W = innerWidth, H = innerHeight, now = 0, dt = 0;

  /* ---------- sound: off until asked for ---------- */
  let audio = null, soundOn = false;
  const NOTES = [196, 220, 261.6, 293.7, 329.6, 392, 440, 523.3];
  function pluck(i, vol = .1) {
    if (!soundOn) return;
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(), f = audio.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = NOTES[((i % 8) + 8) % 8];
    f.type = 'lowpass'; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(300, t + .7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
    o.connect(f).connect(g).connect(audio.destination); o.start(t); o.stop(t + 1);
  }
  $('#sound').onclick = (e) => {
    soundOn = !soundOn;
    if (soundOn) { audio ||= new AudioContext(); audio.resume(); pluck(4); }
    e.currentTarget.setAttribute('aria-pressed', soundOn);
    if (!soundOn) $('#soundWave').setAttribute('d', 'M1 5H19');
  };
  function soundWave() {
    if (!soundOn) return;
    let d = 'M1 5';
    for (let x = 2; x <= 19; x++) d += `L${x} ${(5 + Math.sin(x * .9 + (calm ? 0 : now * 7)) * 3.4 * Math.sin((x - 1) / 18 * Math.PI)).toFixed(2)}`;
    $('#soundWave').setAttribute('d', d);
  }

  /* ---------- hero ---------- */
  const DEMOS = [
    { q: 'What do you actually do?', a: 'Full-stack developer and creative technologist',
      s: ['Reading 15 projects', 'Only websites? No, there are 3D worlds too', 'Only 3D? No, there is AI and automation', 'Putting it all together'] },
    { q: 'Which project should I open first?', a: 'Kasumi, a floating citadel in 3D',
      s: ['Sorting 15 projects', 'Four of them have a live demo', 'One has 25 houses and 65 bridges', 'And you can walk its streets at night'] },
    { q: 'Are you available for work?', a: 'Yes. Email me and let’s talk',
      s: ['Full-time, freelance and internships', 'In Algeria, from Bouira', 'Or remotely, anywhere in the world', 'In English or French'] },
  ];
  const AT = [0, .2, .53, .76, 1], LENGTH = 6.2, HOLD = 5;
  const demo = { i: 0, t: 0, shown: 0, comb: 0 }, demoTabs = $$('#demoTabs button');
  function startDemo(i) {
    Object.assign(demo, { i, t: calm ? LENGTH : 0, shown: 0 });
    press(demoTabs, i);
    $('#demoQuestion').textContent = DEMOS[i].q; $('#demoSteps').replaceChildren(); $('#demoLabel').textContent = 'Thinking';
  }
  demoTabs.forEach((b, i) => b.onclick = () => { startDemo(i); pluck(i + 2); });
  function hero() {
    const r = $('#hero').getBoundingClientRect(), cover = $('#signs').getBoundingClientRect().top;
    if (cover <= 0) return;
    if (!calm) demo.t += dt;
    const p = clamp(demo.t / LENGTH), d = DEMOS[demo.i], list = $('#demoSteps');
    while (demo.shown < 5 && p >= AT[demo.shown]) {
      $$('li', list).forEach((l) => l.className = '');
      const li = document.createElement('li'), end = demo.shown === 4;
      li.textContent = end ? d.a : d.s[demo.shown]; li.className = end ? 'done' : 'now';
      if (end) { list.firstChild.remove(); $('#demoLabel').textContent = 'Answer'; }
      list.append(li); demo.shown++; pluck(demo.shown, .05);
    }
    $('#demoBar').style.transform = `scaleX(${p})`;
    if (!calm && demo.t > LENGTH + HOLD) startDemo((demo.i + 1) % 3);
    const goal = ss(.18, .85, p);
    demo.comb = calm ? .45 : goal < demo.comb ? Math.max(goal, demo.comb - dt * 1.1) : goal;
    const out = clamp(1 - cover / H);
    $('#heroCopy').style.opacity = 1 - ss(.15, .75, out);
    Tex.tangle($('#heroCanvas'), Math.min(dpr(), 1.25), {
      uSeed: 5.3, uTime: calm ? 0 : now, uComb: demo.comb, uFreq: 150, uGroove: .66, uWide: .17,
      uPal: ['#93d152', '#14905a', '#f9b233', '#f58446', '#0c6d45', '#cfe765'],
      uRow: ['#f2604a', '#f7a02a', '#d9c232', '#4da548', '#06361f'],
      uMouse: [(mouse.x - W / 2) / H, (H / 2 - mouse.y + r.top) / H, mouse.power],
    });
  }

  /* ---------- thinking: 29 signs of three strands each, then 5, then 1 ---------- */
  const N = 87, SIGNS = 29, WIN = 52, KEEP = { 22: [.575, .535], 42: [.6, .6], 52: [.632, .665], 58: [.655, .735], 70: [.685, .815] };
  const BANDS = ['#ee5a3c', '#f6a623', '#1d9e62', '#4a7dff', '#f277b4'];
  const lines = Array.from({ length: N }, (_, i) => ({
    i, keep: KEEP[i], colour: BANDS[Math.min(4, Math.floor(i / N * 5))], len: .84 + rnd(i) * .2 + (rnd(i + 200) > .5 ? .1 : 0), stub: .15 + rnd(i + 50) * .06,
    drop: i === WIN ? 9 : KEEP[i] ? .69 + rnd(i) * .05 : .285 + rnd(Math.floor(i / 3) + 9) * .165 + rnd(i) * .012,
  }));
  const CHIPS = [
    { t: 'B, a flat hand', why: 'the fingers are folded', x: .53, y: .465, line: 6, from: 0, die: .3 },
    { t: 'L, thumb and index', why: 'no finger points up', x: .66, y: .557, line: 27, from: 0, die: .34 },
    { t: 'V, two fingers', why: 'none are raised', x: .583, y: .81, line: 62, from: 0, die: .385 },
    { t: 'Y, thumb and little finger', why: 'the little finger is down', x: .686, y: .9, line: 80, from: 0, die: .42 },
    { t: 'S, thumb across the front', why: 'the thumb is at the side', x: .47, y: .525, line: 22, from: .53, die: .665 },
    { t: 'T, thumb tucked in', why: 'the thumb is outside', x: .527, y: .815, line: 70, from: .53, die: .69 },
  ].map((c) => {
    const el = document.createElement('div'); el.className = 'chip';
    el.innerHTML = `<s>${c.t}</s><em>${c.why}</em>`;
    el.style.cssText = `left:${c.x * 100}%;top:${c.y * 100}%;--c:${lines[c.line].colour}`;
    $('#chips').append(el); return { ...c, el };
  });
  const captions = $$('#captions > div'), STEPS = [0, .27, .5, .74, 1.2];
  const think = { q: 0, grow: 0, count: SIGNS };
  function thinking() {
    const r = $('#signs').getBoundingClientRect(); if (!seen(r)) return;
    const target = clamp(-r.top / (r.height - H));
    think.q = calm ? target : mix(think.q, target, 1 - Math.exp(-dt * 9));
    if (r.top > H * .6) think.grow = 0; else if (r.top < H * .32) think.grow = calm ? 1 : clamp(think.grow + dt / 1.5);
    const q = think.q, grow = ss(0, 1, think.grow);
    $('#stage').style.borderRadius = r.top > 0 ? '' : '0';

    captions.forEach((el, i) => {
      const a = (i ? ss(STEPS[i] - .003, STEPS[i] + .025, q) : 1) * (1 - ss(STEPS[i + 1] - .03, STEPS[i + 1] - .005, q));
      el.style.opacity = a; el.style.visibility = a > .01 ? 'visible' : 'hidden';
      el.style.transform = `translateY(${(i && q < STEPS[i] + .1 ? 1 - a : a - 1) * 18}px)`;
    });

    const c = $('#linesCanvas'), k = dpr(), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
    const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
    const doubt = ss(.45, .54, q), hold = ss(.73, .82, q), off = c.getBoundingClientRect().top;
    const yAt = (l, x) => {
      const trunk = .655 + (l.i / (N - 1) - .5) * .07, end = .4 + l.i / (N - 1) * .555;
      let y = mix(trunk, end, ss(.13, .6, x)) + Math.sin(x * 5 + l.i * .5) * .003 * x;
      if (l.keep) {
        y = mix(y, mix(l.keep[0], l.keep[1], ss(-.1, .62, x)) + Math.sin(x * 4 + l.i) * .004, doubt);
        if (l.i === WIN) y = mix(y, .656, hold);
      }
      let py = y * h; const dx = x * w - mouse.x, dy = py - (mouse.y - off);
      return py + Math.sign(dy || 1) * 16 * mouse.power * Math.exp(-(dx * dx + dy * dy) / 5200);
    };
    const alive = new Set();
    for (const l of lines) {
      const gone = ss(l.drop, l.drop + .045, q); if (gone < .5) alive.add(Math.floor(l.i / 3));
      const to = Math.min(grow * 1.12, l.len + (l.keep ? doubt : 0)) * (1 - gone);
      if (to > .005) {
        g.beginPath();
        for (let x = 0; x <= to + .012; x += .012) { const xx = Math.min(x, to); xx ? g.lineTo(xx * w, yAt(l, xx)) : g.moveTo(0, yAt(l, 0)); }
        g.strokeStyle = l.colour; g.globalAlpha = mix(.85, .35, gone); g.lineWidth = mix(1.15, l.keep ? 1.9 : 1.15, doubt);
        g.stroke();
        if (l.i === WIN && hold > 0) {
          g.globalAlpha = hold; g.lineWidth = 6.5; g.strokeStyle = '#0d6b41'; g.stroke();
          g.setLineDash([5, 5]); g.lineWidth = 3; g.strokeStyle = '#7fd6a2'; g.stroke(); g.setLineDash([]);
        }
      }
      if (hold > 0 && l.i !== WIN) {
        const y = (.656 + (l.i / (N - 1) - .5) * .125) * h, x1 = l.stub * w * hold;
        const f = g.createLinearGradient(0, 0, x1 + 1, 0); f.addColorStop(.55, l.colour); f.addColorStop(1, l.colour + '00');
        g.globalAlpha = .75; g.strokeStyle = f; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, y);
        g.quadraticCurveTo(x1 * .7, y, x1, mix(y, .656 * h, .12)); g.stroke();
      }
    }
    // small beads walk back along the survivors, right to left
    [42, 22, 70].forEach((i, n) => {
      const t = (q - .53 - n * .02) / .15; if (t <= 0 || t >= 1) return;
      const x = 1 - t; g.globalAlpha = Math.min(1, t * 8, (1 - t) * 8);
      g.beginPath(); g.arc(x * w, yAt(lines[i], x), 5.5, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#06301f'; g.stroke();
    });
    g.globalAlpha = 1;

    const live = alive.size;
    if (live !== think.count) { if (live < think.count) pluck(live, .035); think.count = live; $('#count').textContent = live; $('#countLabel').textContent = live === 1 ? 'sign left' : 'signs still possible'; }
    for (const c of CHIPS) {
      const inn = c.from ? ss(c.from, c.from + .02, q) : ss(c.x * .9 + .06, c.x * .9 + .2, think.grow), strike = ss(c.die, c.die + .018, q), out = ss(c.die + .055, c.die + .08, q);
      const a = inn * (1 - out);
      c.el.style.opacity = a; c.el.style.visibility = a > .01 ? 'visible' : 'hidden';
      c.el.style.setProperty('--strike', strike * 100 + '%'); c.el.style.setProperty('--open', ss(c.die + .012, c.die + .035, q) * 320 + 'px');
      if (c.from) c.el.style.top = yAt(lines[c.line], c.x) + 'px';
    }
    const badge = ss(.79, .84, q);
    $('#held').style.cssText = `opacity:${badge};transform:translate(${(1 - badge) * -50}px,-50%) scale(${mix(.9, 1, badge)})`;
  }

  /* ---------- projects: one slider, fifteen stops ---------- */
  // kind: 0 web, 1 3D & motion, 2 AI & data, 3 automation (same order as the tabs)
  const PROJECTS = [
    { name: "Black Elegance", kind: 0, stack: "React, React Router, Docker", text: "A fashion e-commerce storefront with a separate frontend and backend.", live: "https://e-com-ten-zeta.vercel.app/", repo: "e_com" },
    { name: "Clinic Hamani", kind: 0, stack: "Next.js, TypeScript", text: "A prototype directory for exploring medical specialties and sample doctor profiles.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7453462624542814208/", repo: "clinic_hamani" },
    { name: "AbleNest", kind: 0, stack: "JavaScript, Vite", text: "A care interface prototype with a dedicated screen for sharing a profile in urgent situations.", repo: "special-needs-ppl" },
    { name: "Dahba9 AI", kind: 0, stack: "JavaScript, PHP", text: "A minimal browser interface for sending questions to an AI service through a PHP backend.", repo: "dahba9_ai" },
    { name: "Personal portfolio", kind: 0, stack: "Next.js, Three.js, GSAP", text: "My portfolio website and experiments with interactive design.", repo: "portfolio" },
    { name: "Kasumi", kind: 1, stack: "Blender, Three.js", text: "Explore a floating citadel with 25 houses and 65 bridges. Fly above its rooftops or walk the streets at night.", live: "https://kasumi-citadel.vercel.app/", repo: "kasumi-citadel" },
    { name: "MRI simulator", kind: 1, stack: "TypeScript, React, Three.js, Blender", text: "A virtual MRI scanner in the browser. It simulates the signal, reconstructs the image and teaches the physics in ten lessons.", live: "https://mri-simulator-azure.vercel.app/", post: "https://www.linkedin.com/feed/update/urn:li:activity:7541910042271375360/", repo: "mri-simulator" },
    { name: "Over Knit", kind: 1, stack: "React, Vite, Tailwind CSS", text: "A fashion lookbook where scrolling moves through nine video clips across five scenes.", live: "https://overknit-scroll.vercel.app/", repo: "interactive-scroll-site" },
    { name: "LGPSM", kind: 1, stack: "React, TypeScript", text: "A fashion landing page with an interactive spotlight that reveals a second image under the cursor.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7497594950885203968/", repo: "hero-" },
    { name: "ASL recognition", kind: 2, stack: "TensorFlow, FastAPI, Docker", text: "A CNN classifies 29 hand signs. Tests with real photos exposed sensitivity to lighting and backgrounds.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7498684610684563456/", repo: "sign_language_cnn" },
    { name: "NexGen Product AI", kind: 2, stack: "Generative AI, Product management", text: "A workspace for managing product information and generating marketing content.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7410309871981613056/" },
    { name: "Network intrusion detection", kind: 2, stack: "Python, Scikit-learn, FastAPI", text: "A four-layer neural network classifies network traffic using 41 features from NSL-KDD.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7480957251021606913/", repo: "CYBER_MODEL" },
    { name: "Symptom classifier", kind: 2, stack: "ID3, Python, PHP", text: "A learning project that passes sample symptoms from a web interface to a locally trained decision tree.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7469099331430780928/", repo: "first-model-app" },
    { name: "Daily team dispatch", kind: 3, stack: "n8n, Google Sheets, Gmail", text: "Every morning at 8, a workflow reads the task sheet and sends each team member a personal briefing.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7432014549748277248/" },
    { name: "Telegram assistant", kind: 3, stack: "Telegram, AI integration", text: "An automated workflow connects Telegram messages to an AI model and returns conversational replies.", post: "https://www.linkedin.com/feed/update/urn:li:activity:7443717613190283264/" },
  ];
  const PAL = [
    { at: .3, a: ['#1f5f9e', '#2a6fb5', '#174a80', '#3b86c9', '#1b5590'], b: ['#8fc6de', '#a9d5e6', '#d5d9d8', '#6fb1d3', '#9fcfe2'], accent: '#f0a024', dial: '#4a7dff' },
    { at: .42, a: ['#157048', '#1e8a57', '#0f5a3a', '#2b9c66', '#17774c'], b: ['#8ccb4c', '#a9d65a', '#d9dfa6', '#6db748', '#bfe070'], accent: '#ee5a3c', dial: '#167a6a' },
    { at: .68, a: ['#157048', '#1e8a57', '#0f5a3a', '#2b9c66', '#17774c'], b: ['#e0b83a', '#a9d65a', '#f0d774', '#8cc24a', '#e8c74e'], accent: '#ee5a3c', dial: '#1d9e62' },
    { at: .94, a: ['#a3205f', '#c23a78', '#7f164c', '#d65590', '#92205a'], b: ['#f6a94a', '#f7c06a', '#f08bb8', '#ee7a45', '#f9cf8a'], accent: '#4a7dff', dial: '#e2558f' },
  ];
  const toRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  PAL.forEach((p) => { p.fa = p.a.flatMap(toRgb); p.fb = p.b.flatMap(toRgb); p.fc = toRgb(p.accent); p.fd = toRgb(p.dial); });
  const lerpArr = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  const effortTabs = $$('#effortTabs button'), range = $('#range'), LAST = PROJECTS.length - 1;
  const effort = { p: .12, goal: .12, i: -1, met: false };
  const link = (href, text) => { const a = document.createElement('a'); a.href = href; a.textContent = text; a.target = '_blank'; a.rel = 'noreferrer'; return a; };
  function show(i) {
    if (i === effort.i) return;
    effort.i = i; const p = PROJECTS[i];
    press(effortTabs, p.kind); range.value = i; range.setAttribute('aria-valuetext', p.name);
    $('#projectName').textContent = p.name; $('#projectText').textContent = p.text;
    $('#oIndex').textContent = `${i + 1} of ${PROJECTS.length}`; $('#oStack').textContent = p.stack;
    $('#oLinks').replaceChildren(...[p.live && link(p.live, 'Live demo'), p.post && link(p.post, 'View post'), p.repo && link('https://github.com/DHiaa03/' + p.repo, 'Code')].filter(Boolean));
  }
  function pick(i) { effort.met = true; effort.goal = i / LAST; show(i); pluck(i, .06); }
  effortTabs.forEach((b, k) => b.onclick = () => pick(PROJECTS.findIndex((p) => p.kind === k)));
  range.oninput = () => pick(+range.value);
  $$('[data-project]').forEach((a) => a.addEventListener('click', () => pick(PROJECTS.findIndex((p) => p.name === a.dataset.project))));
  show(5);
  function effortView() {
    const r = $('#projects').getBoundingClientRect(); if (!seen(r)) return;
    if (!effort.met && r.top < H * .2) { effort.met = true; effort.goal = effort.i / LAST; }
    effort.p = calm ? effort.goal : mix(effort.p, effort.goal, 1 - Math.exp(-dt * 5));
    const p = effort.p;
    let i = 0; while (i < 2 && p > PAL[i + 1].at) i++;
    const t = ss(PAL[i].at, PAL[i + 1].at, p), A = PAL[i], B = PAL[i + 1];
    $('#slider').style.setProperty('--p', p);
    $('#slider').style.setProperty('--c', `rgb(${lerpArr(A.fd, B.fd, t).map((v) => v * 255 | 0)})`);
    Tex.weave($('#effortCanvas'), dpr(), {
      uSeed: 2, uTime: calm ? 0 : now, uUnit: H, uCell: mix(.044, .0135, ss(0, 1, p)) * Math.max(W, 900), uW: mix(.22, .49, ss(.08, .95, p)), uTwist: 2.1,
      uBend: mix(1, .5, p), uA: lerpArr(A.fa, B.fa, t), uB: lerpArr(A.fb, B.fb, t), uAccent: lerpArr(A.fc, B.fc, t),
    });
  }

  /* ---------- proof ---------- */
  const TINT = ['#f26a3d', '#e9a21d', '#4a7dff', '#f08bb8'];
  const WHY = ['Kasumi: fly above its rooftops or walk the streets at night.', 'Black Elegance: built with React, React Router and Docker.', 'ASL recognition: real photos exposed its sensitivity to lighting.', 'Daily team dispatch: n8n, Google Sheets and Gmail.'];
  const claims = $$('.claims [data-c]'), clauses = $$('.source li[data-s]');
  claims.forEach((b, i) => { b.style.setProperty('--c', TINT[i]); b.onclick = () => pull(i); b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pull(i); } }; });
  clauses.forEach((l, i) => l.onclick = () => pull(i));
  let pulled = 1, tug = 0;
  function pull(i, quiet) {
    pulled = i; press(claims, i); clauses.forEach((l, j) => l.classList.toggle('on', i === j));
    $('#why').textContent = WHY[i]; $('#why').style.setProperty('--c', TINT[i]);
    if (!quiet) { tug = 1; pluck(i * 2, .12); }
  }
  pull(1, true);
  $('#threads').innerHTML = TINT.map((c) => `<g><path stroke="#06301f"/><path stroke="${c}"/><circle r="5" fill="${c}"/><circle r="5" fill="${c}"/></g>`).join('');
  const groups = $$('#threads g');
  function proof() {
    const box = $('#sewn').getBoundingClientRect(); if (!seen(box)) return;
    tug = calm ? 0 : tug * Math.exp(-dt * 4);
    const a = $('.answer').getBoundingClientRect(), s = $('.source').getBoundingClientRect(), stacked = small.matches;
    let last = -99;
    groups.forEach((g, i) => {
      const rects = claims[i].getClientRects(), l = clauses[i].getBoundingClientRect();
      let y1 = rects[Math.min(1, rects.length - 1)]; y1 = y1.top + y1.height / 2 - box.top;
      y1 = Math.max(y1, last + 26); last = y1;
      const x1 = a.right - box.left, x2 = s.left - box.left, y2 = l.top + l.height / 2 - box.top, on = i === pulled;
      const wob = on ? Math.sin(now * 34) * tug * 16 : 0, m = (x1 + x2) / 2;
      const d = `M${x1} ${y1}C${m} ${y1 + wob} ${m} ${y2 + wob} ${x2} ${y2}`;
      const [p0, p1, c0, c1] = g.children;
      p0.setAttribute('d', d); p1.setAttribute('d', d);
      p0.style.strokeWidth = on ? 6 : 0; p1.style.strokeWidth = on ? 4 : 1.7;
      c0.setAttribute('cx', x1); c0.setAttribute('cy', y1); c1.setAttribute('cx', x2); c1.setAttribute('cy', y2);
      g.style.display = stacked ? 'none' : '';
    });
  }

  /* ---------- uses ---------- */
  const CLOTH = { uA: ['#f26a45', '#f28dbd', '#f6c832', '#6f97f2', '#22b368'], uB: ['#f28dbd', '#6f97f2', '#f26a45', '#f28dbd', '#f6c832'] };
  const uses = { q: 0 };
  function usesView() {
    const r = $('#skills').getBoundingClientRect(); if (!seen(r)) return;
    const tile = $('#tile'), grid = $('#usesGrid'), tw = tile.offsetWidth, th = tile.offsetHeight;
    let s = 1, e = 1;
    if (!small.matches) {
      const target = clamp(-r.top / (r.height - H)); uses.q = calm ? target : mix(uses.q, target, 1 - Math.exp(-dt * 9));
      const s0 = Math.max(W / tw, H / th) * 1.005; e = ss(.14, .8, uses.q); s = Math.pow(s0, 1 - e);
      const cx = tile.offsetLeft + tw / 2, cy = tile.offsetTop + th / 2, k = s0 > 1 ? (s - 1) / (s0 - 1) : 0;
      grid.style.transformOrigin = `${cx}px ${cy}px`;
      grid.style.transform = `translate(${(W / 2 - cx) * k}px,${(H / 2 - cy) * k}px) scale(${s})`;
      $('#guess').style.opacity = 1 - ss(.12, .28, uses.q);
      const t = ss(.68, .82, uses.q); $('#together').style.opacity = t; $('#together').style.transform = `translateY(${(1 - t) * 20}px)`;
    }
    const v = Math.max(W, 700), cell = v * Math.pow(.37, 1 - e) * Math.pow(.0165, e);
    const scale = Math.min(dpr() * s, 1700 / tw, 2000 / th);
    Tex.weave($('#usesCanvas'), scale, { ...CLOTH, uSeed: 4, uUnit: H / s, uCell: cell / s, uBend: mix(.12, 1, e), uFocus: 1, uGroup: 2, uOff: [-.35, .62], uTwist: mix(2.6, 1.25, e), uTime: 0 });
  }

  const ART = {
    contracts(g, w, h, t) {
      const n = 34, X = (w - Math.min(w, h * 1.85)) / 2, bw = w - 2 * X;
      [['#ee5a3c', 0], ['#2457e0', 1]].forEach(([c, f]) => {
        g.strokeStyle = c;
        for (let i = 0; i <= n; i++) {
          const k = i / n, j = clamp(k + Math.sin(t + k * 6) * .05 * Math.min(1, t));
          const L = f ? [0, k * h, j * bw, h] : [0, (1 - k) * h, j * bw, 0], R = f ? [bw, (1 - k) * h, (1 - j) * bw, 0] : [bw, k * h, (1 - j) * bw, h];
          for (const [a, b, d, e] of [L, R]) { g.beginPath(); g.moveTo(X + a, b); g.lineTo(X + d, e); g.stroke(); }
        }
      });
    },
    code(g, w, h, t) {
      const n = 64, rx = Math.min(w * .42, h * .72), ry = h * .07, tw = 2.75 + Math.sin(t * .8) * .35 * Math.min(1, t);
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + t * .25; g.strokeStyle = i % 3 ? '#ff8a12' : '#b8327a';
        g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * rx, ry + Math.sin(a) * ry); g.lineTo(w / 2 + Math.cos(a + tw) * rx, h - ry + Math.sin(a + tw) * ry); g.stroke();
      }
    },
    maths(g, w, h, t) {
      const n = 120, r = Math.min(w, h) / 2 - 1, m = 2 + Math.sin(t * .4) * .5 * Math.min(1, t);
      const at = (a) => [w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r];
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2; g.strokeStyle = i % 120 < 62 ? '#2457e0' : '#1b7f63';
        g.beginPath(); g.moveTo(...at(a + 1.1)); g.lineTo(...at(a * m + 1.1)); g.stroke();
      }
    },
    plans(g, w, h, t) {
      const R = Math.min(w, h) / 2 - 1;
      const poly = (n, r, a) => { g.beginPath(); for (let i = 0; i <= n; i++) g.lineTo(w / 2 + Math.cos(a + i / n * 6.28318) * r, h / 2 + Math.sin(a + i / n * 6.28318) * r); g.stroke(); };
      g.strokeStyle = '#f05a30'; for (let i = 0; i < 34; i++) poly(3, R * (1.02 - i * .03), -1.66 + i * .009 - t * .2);
      g.strokeStyle = '#14764a'; for (let i = 0; i < 30; i++) poly(5, R * (1 - i * .032), .62 + i * .016 + t * .2);
    },
  };
  const arts = $$('[data-art]').map((c) => { const o = { c, t: 0, hot: false, w: 0, h: 0 }, card = c.parentElement; card.onpointerenter = () => { o.hot = true; }; card.onpointerleave = () => { o.hot = false; }; return o; });
  function drawArt() {
    for (const o of arts) {
      const w = o.c.clientWidth, h = o.c.clientHeight, sized = w !== o.w || h !== o.h;
      if (!w || (!sized && (!o.hot || calm)) || !seen($('#skills').getBoundingClientRect())) continue;
      if (sized) { o.w = w; o.h = h; o.c.width = w * 2; o.c.height = h * 2; } else o.t += dt;
      const g = o.c.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, w, h); g.lineWidth = .85; ART[o.c.dataset.art](g, w, h, o.t);
    }
  }

  /* ---------- notes: drawn once per size ---------- */
  const NOTE = {
    plum: { uSeed: 8.2, uPal: ['#e8588f', '#7a1450', '#e9b04a', '#f0884a', '#5a0f3e', '#d8407c'] },
    sea: { uSeed: 11.4, uPal: ['#2f9fd0', '#0f6e62', '#8f7fe0', '#3a6fe0', '#0b4f55', '#4cc0d8'] },
    meadow: { uSeed: 5.3, uComb: .33, uPal: ['#7fc241', '#0f7a4a', '#f3a51f', '#ee7434', '#0a5a38', '#b9d64a'] },
  };
  function notes(force) {
    if (!force && !seen($('#featured').getBoundingClientRect())) return;
    for (const c of $$('[data-note]')) {
      const key = c.clientWidth + 'x' + c.clientHeight; if (c.dataset.size === key) continue; c.dataset.size = key;
      if (c.dataset.note === 'weave') Tex.weave(c, 2, { ...CLOTH, uSeed: 4, uCell: 25, uGroup: 2, uBend: .9, uOff: [3, 1] });
      else Tex.tangle(c, 2, { uFreq: 95, uWide: .25, uGroove: .66, uRow: ['#f2604a', '#f7a02a', '#b9c93a', '#4da548', '#06361f'], ...NOTE[c.dataset.note] });
    }
  }

  const cover = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('combed', e.isIntersecting)), { threshold: .55 });
  $$('.has-img').forEach((p) => cover.observe(p));

  /* ---------- build: strings you can pluck ---------- */
  const strings = $$('[data-string]').map((c, i) => ({ c, i, amp: 0, x: .5, t: 0, side: 0, met: false }));
  function drawStrings() {
    for (const s of strings) {
      const r = s.c.getBoundingClientRect(); if (!seen(r)) { s.met = false; s.side = 0; continue; }
      const mid = r.top + r.height / 2, side = Math.sign(mouse.y - mid);
      if (!s.met && mid < H * .92) { s.met = true; s.amp = 16; s.t = 0; s.x = .35 + rnd(s.i) * .4; }
      if (s.side && side && side !== s.side && mouse.x > 0) { s.amp = 30; s.t = 0; s.x = clamp(mouse.x / W, .05, .95); pluck(s.i * 2, .13); }
      s.side = side; s.t += dt; s.amp *= Math.exp(-dt * 2.1);
      const w = s.c.clientWidth, h = s.c.clientHeight, k = dpr();
      if (s.c.width !== Math.round(w * k)) { s.c.width = Math.round(w * k); s.c.height = Math.round(h * k); }
      const g = s.c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
      const bend = calm ? 0 : s.amp * Math.cos(s.t * 26);
      g.beginPath(); g.moveTo(0, h / 2); g.quadraticCurveTo(s.x * w, h / 2 + bend * 2, w, h / 2);
      g.lineWidth = 5; g.strokeStyle = s.c.dataset.string; g.stroke();
      g.setLineDash([2, 5]); g.strokeStyle = 'rgba(0,30,15,.42)'; g.stroke(); g.setLineDash([]);
    }
  }
  const K = (s) => `<span class="k">${s}</span>`, S = (s) => `<span class="s">"${s}"</span>`;
  const CODE = [
    `${K('from')} bouira ${K('import')} Developer\n\nmouhamed = Developer(\n    name=${S('Mouhamed Hamani')},\n    builds=[${S('web')}, ${S('3d')}, ${S('ai')}, ${S('automation')}],\n    speaks=[${S('English')}, ${S('French')}],\n)\n\n${K('for')} offer ${K('in')} [${S('full-time')}, ${S('freelance')}, ${S('internship')}]:\n    mouhamed.open_to(offer, remote=${K('True')})\n\nmouhamed.email(${S('mouhamedhamani492@gmail.com')})`,
    `${K('import')} { Developer } ${K('from')} ${S('bouira')};\n\n${K('const')} mouhamed = ${K('new')} Developer({\n  name: ${S('Mouhamed Hamani')},\n  builds: [${S('web')}, ${S('3d')}, ${S('ai')}, ${S('automation')}],\n  speaks: [${S('English')}, ${S('French')}],\n});\n\n${K('for')} (${K('const')} offer ${K('of')} [${S('full-time')}, ${S('freelance')}, ${S('internship')}]) {\n  mouhamed.openTo(offer, { remote: ${K('true')} });\n}\n\nmouhamed.email(${S('mouhamedhamani492@gmail.com')});`,
  ];
  const codeTabs = $$('#codeTabs button');
  const showCode = (i) => { press(codeTabs, i); $('#codeBody').innerHTML = CODE[i]; };
  codeTabs.forEach((b, i) => b.onclick = () => { showCode(i); pluck(i + 3); }); showCode(0);
  function copier(button, source) {
    const label = button.textContent;
    button.onclick = async () => {
      try { await navigator.clipboard.writeText(source.textContent); button.textContent = 'Copied'; } catch { button.textContent = 'Press Ctrl+C'; getSelection().selectAllChildren(source); }
      setTimeout(() => { button.textContent = label; }, 1600);
    };
  }
  copier($('#copy'), $('#codeBody')); copier($('#copyMail'), $('.mail a'));

  /* ---------- end: the tangle combs out into the name ---------- */
  const end = { comb: 0, key: '' };
  function wordmark(c) {
    const w = c.clientWidth, h = c.clientHeight, key = w + 'x' + h + document.fonts.status; if (key === end.key) return; end.key = key;
    const m = document.createElement('canvas'), k = Math.min(1, 1600 / w); m.width = w * k; m.height = h * k;
    const g = m.getContext('2d'); g.scale(k, k); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff';
    const font = (s) => `600 ${s}px "Schibsted Grotesk", sans-serif`;
    g.font = font(100); const size = w * .775 / g.measureText('Hamani').width * 100;
    g.font = font(size); g.textAlign = 'center'; g.fillText('Hamani', w / 2, h - H * .445); Tex.setText(m);
  }
  function endView() {
    const el = $('#contact'), r = el.getBoundingClientRect(); if (!seen(r)) return;
    const c = $('#endCanvas'); wordmark(c);
    const p = clamp(1 - (r.bottom - H) / (r.height - H)), goal = ss(.2, 1, p);
    end.comb = calm ? goal : mix(end.comb, goal, 1 - Math.exp(-dt * 3));
    Tex.tangle(c, Math.min(dpr(), 1), {
      uSeed: 14.6, uTime: calm ? 0 : now, uUnit: H, uComb: end.comb, uFreq: small.matches ? 170 : 74, uGroove: .36, uWide: .19, uDark: 1,
      uPal: ['#c98ae0', '#f09a26', '#5f86ee', '#f07aa6', '#2f8f9a', '#ee6a3c'], uRow: ['#000000', '#000000', '#000000', '#000000', '#000000'],
      uMouse: [(mouse.x - W / 2) / H, (r.top + r.height / 2 - mouse.y) / H, mouse.power],
    });
  }

  /* ---------- nav, ask, loop ---------- */
  const links = $$('.nav nav a').map((a) => ({ a, s: $(a.getAttribute('href')) }));
  function nav() {
    let on = null; for (const l of links) if (l.s.getBoundingClientRect().top <= H * .45) on = l;
    if ($('#contact').getBoundingClientRect().top < H * .2) on = null;
    for (const l of links) if (l.a.classList.toggle('on', l === on)) l.a.setAttribute('aria-current', 'true'); else l.a.removeAttribute('aria-current');
    $('#navProgress').style.clipPath = `inset(0 ${(1 - clamp(scrollY / (document.documentElement.scrollHeight - H))) * 100}% 0 0)`;
  }
  $$('[data-ask]').forEach((b) => b.onclick = () => { scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); startDemo((demo.i + 1) % 3); demoTabs[demo.i].focus({ preventScroll: true }); });
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.goal = calm ? 0 : 1; } });
  document.documentElement.addEventListener('pointerleave', () => { mouse.goal = 0; });
  addEventListener('resize', () => { W = innerWidth; H = innerHeight; });

  startDemo(0);
  let prev = performance.now();
  function frame(t) {
    dt = Math.min(.05, (t - prev) / 1000); prev = t; now += dt; W = document.documentElement.clientWidth; H = innerHeight;
    mouse.power = mix(mouse.power, mouse.goal || 0, 1 - Math.exp(-dt * 5));
    nav(); soundWave(); hero(); thinking(); effortView(); proof(); usesView(); drawArt(); notes(); drawStrings(); endView();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
