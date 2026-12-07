/* Shared bits for the three homepage directions: springs, liquid glass, clock. */

/* A critically-damped-ish spring, Apple feel: fast, no wobble unless asked. */
export function spring({ stiffness = 320, damping = 30, mass = 1, value = 0 } = {}) {
  let x = value, v = 0, target = value, raf = 0, last = 0;
  const subs = new Set();
  const step = (t) => {
    const dt = Math.min(0.032, (t - last) / 1000 || 0.016);
    last = t;
    const f = -stiffness * (x - target) - damping * v;
    v += (f / mass) * dt;
    x += v * dt;
    subs.forEach((fn) => fn(x));
    if (Math.abs(v) < 0.001 && Math.abs(x - target) < 0.001) { x = target; subs.forEach((fn) => fn(x)); raf = 0; return; }
    raf = requestAnimationFrame(step);
  };
  return {
    set(t) { target = t; if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } },
    jump(t) { target = x = t; v = 0; subs.forEach((fn) => fn(x)); },
    get: () => x,
    on(fn) { subs.add(fn); fn(x); return () => subs.delete(fn); },
  };
}

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Liquid glass: an SVG displacement map that bends what's behind the edges,
   like Apple's glass. Chrome supports url() inside backdrop-filter. */
let glassId = 0;
export function liquidGlass(el, { radius = 24, bezel = 18, strength = 28, blur = 2, saturate = 1.7 } = {}) {
  const make = () => {
    const w = Math.max(2, Math.round(el.offsetWidth)), h = Math.max(2, Math.round(el.offsetHeight));
    const r = Math.min(radius, w / 2, h / 2);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(w, h);
    const cx = w / 2, cy = h / 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = Math.abs(x + 0.5 - cx) - (cx - r), py = Math.abs(y + 0.5 - cy) - (cy - r);
      const out = Math.hypot(Math.max(px, 0), Math.max(py, 0));
      const d = out + Math.min(Math.max(px, py), 0) - r; // <0 inside
      let nx = 0, ny = 0, m = 0;
      if (d < 0 && -d < bezel) {
        const k = 1 - -d / bezel; m = k * k * (3 - 2 * k); // smoothstep: strongest at the rim
        if (px > 0 && py > 0) { const l = Math.hypot(px, py) || 1; nx = px / l; ny = py / l; }
        else if (px > py) nx = 1; else ny = 1;
        nx *= Math.sign(x + 0.5 - cx); ny *= Math.sign(y + 0.5 - cy);
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 + nx * m * 127; img.data[i + 1] = 128 + ny * m * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const id = 'lg' + ++glassId;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
    svg.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="map"/>
      <feDisplacementMap in="SourceGraphic" in2="map" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
    document.body.appendChild(svg);
    el.style.backdropFilter = `url(#${id}) blur(${blur}px) saturate(${saturate})`;
    return svg;
  };
  let svg = make();
  const ro = new ResizeObserver(() => { svg.remove(); svg = make(); });
  ro.observe(el);
}

/* Specular highlight that follows the pointer across a glass surface. */
export function specular(el) {
  el.addEventListener('pointermove', (e) => {
    const b = el.getBoundingClientRect();
    el.style.setProperty('--sx', ((e.clientX - b.left) / b.width) * 100 + '%');
    el.style.setProperty('--sy', ((e.clientY - b.top) / b.height) * 100 + '%');
  });
}

export function clock(el, tz = 'Asia/Kolkata') {
  const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz });
  const tick = () => (el.textContent = f.format(new Date()));
  tick(); setInterval(tick, 1000);
}

/* Press feel on anything clickable: 0.97, springs back. */
export function pressable(root = document) {
  root.querySelectorAll('[data-press]').forEach((el) => {
    const s = spring({ stiffness: 500, damping: 28, value: 1 });
    s.on((v) => (el.style.scale = v));
    el.addEventListener('pointerdown', () => s.set(0.97));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => el.addEventListener(t, () => s.set(1)));
  });
}

/* Covers. DelightLoop ones are drawn from the real product objects (place card,
   event type picker, the three Surfaces) until real screens are dropped in. */
export function cover(id) {
  switch (id) {
    case 'dinner': return `<div class="cv cv-dinner">
      <div class="tent"><div class="tent-top"></div><div class="tent-face"><span class="t-small">Executive dinner</span><span class="t-big">Hold my seat</span><span class="t-small">12 of 12 seats</span></div></div></div>`;
    case 'event': return `<div class="cv cv-event"><div class="picker">
      <span class="pk on">Dinner</span><span class="pk">Webinar<i>Soon</i></span><span class="pk">Workshop<i>Soon</i></span>
      <div class="paste"><span class="caret"></span>Paste an event link</div>
      <div class="fill"><b></b><b></b><b></b></div></div></div>`;
    case 'surfaces': return `<div class="cv cv-surf">
      <div class="pg p1"><b>After the dinner</b></div><div class="pg p2"><b>Book a meeting at the dinner</b></div><div class="pg p3"><b>Hold my seat</b><span class="btn">Hold my seat</span></div></div>`;
    case 'zenzio': return `<div class="cv cv-img"><img src="assets/zenzio-cart.webp" alt="Zenzio cart with a rain fee note" style="object-position:50% 6%"></div>`;
    case 'landeed': return `<div class="cv cv-land"><span>Landeed</span><small>Screens coming</small></div>`;
  }
}

export const COVER_CSS = `
.cv{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center}
.cv-img img{width:100%;height:100%;object-fit:cover}
.cv-dinner{background:radial-gradient(120% 90% at 30% 20%,#f3e6d3,#d9c2a3)}
.tent{transform:perspective(600px) rotateX(18deg);filter:drop-shadow(0 18px 18px rgba(60,35,10,.25))}
.tent-top{height:14px;background:linear-gradient(#e9e2d6,#fbf8f2);border-radius:3px 3px 0 0;transform-origin:bottom;transform:rotateX(55deg)}
.tent-face{width:200px;padding:18px 16px;background:#fbf8f2;display:flex;flex-direction:column;align-items:center;gap:6px;border-radius:0 0 3px 3px}
.t-big{font:italic 400 26px/1 'Instrument Serif',serif;color:#2a2118}.t-small{font:500 10px/1 Inter,sans-serif;letter-spacing:.04em;color:#8a7a66}
.cv-event{background:linear-gradient(160deg,#e8ecff,#f6efff)}
.picker{width:78%;display:flex;flex-wrap:wrap;gap:6px}
.pk{font:500 12px/1 Inter;padding:8px 10px;border-radius:8px;background:#fff;color:#9a98a3;display:flex;gap:6px;align-items:center}
.pk i{font-style:normal;font-size:10px;color:#b9b7c0}.pk.on{color:#fff;background:#6941C6}
.paste{flex-basis:100%;font:400 12px Inter;color:#9a98a3;background:#fff;border-radius:8px;padding:10px;display:flex;align-items:center;gap:6px}
.caret{width:1.5px;height:14px;background:#6941C6;animation:blink 1s steps(1) infinite}
.fill{flex-basis:100%;display:grid;gap:5px}.fill b{height:8px;border-radius:4px;background:#fff;transform-origin:left;animation:grow 2.4s cubic-bezier(.2,.8,.2,1) infinite}
.fill b:nth-child(2){width:70%;animation-delay:.2s}.fill b:nth-child(3){width:45%;animation-delay:.4s}
@keyframes grow{0%{transform:scaleX(0)}45%,100%{transform:scaleX(1)}}@keyframes blink{50%{opacity:0}}
.cv-surf{background:linear-gradient(160deg,#e6f3ec,#eef6e9)}
.pg{position:absolute;width:56%;height:62%;background:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(20,40,30,.12);padding:14px;display:flex;flex-direction:column;gap:10px;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.pg b{font:500 12px/1.3 Inter;color:#141317}.pg .btn{margin-top:auto;font:600 11px Inter;color:#fff;background:#141317;border-radius:999px;padding:8px 12px;align-self:flex-start}
.p1{transform:translate(18%,-10%) rotate(6deg)}.p2{transform:translate(8%,-4%) rotate(3deg)}.p3{transform:translate(-4%,4%) rotate(-2deg)}
.cv-land{background:repeating-linear-gradient(135deg,#efede8 0 10px,#f5f3ef 10px 20px);display:flex;flex-direction:column;gap:6px;justify-content:center;align-items:center}
.cv-land span{font:400 30px 'Instrument Serif',serif;color:#3a3732}.cv-land small{font:500 11px Inter;color:#9a958c}
`;

export const PROJECTS = [
  { id: 'dinner', name: 'Dinner Loop', org: 'DelightLoop', tag: 'Lead case study',
    line: 'Salespeople nominate guests from a link, with no login. When the table is full, every open invite stops.' },
  { id: 'event', name: 'Event creation', org: 'DelightLoop', tag: 'Lead case study',
    line: 'Paste a link and the event fills itself in. Paid events stay where they are sold. We only keep the records.' },
  { id: 'surfaces', name: 'Surfaces', org: 'DelightLoop',
    line: 'One dinner, three pages: hold my seat, book a meeting, and after the dinner.' },
  { id: 'zenzio', name: 'Zenzio', org: 'Food delivery',
    line: 'When it rains, the app says so, and says the whole rain fee goes to your rider.' },
  { id: 'landeed', name: 'Landeed', org: 'Property',
    line: 'Decision line to add.' },
];

/* ---------- shared dock: Home, Work, About, Email, light/dark ---------- */
const DOCK_CSS = `
.dock{position:fixed;left:50%;bottom:22px;translate:-50% 0;display:flex;align-items:flex-end;gap:4px;padding:8px;border-radius:24px;z-index:70;
  background:color-mix(in srgb,var(--bg) 16%,transparent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 0 0 1px rgba(255,255,255,.2),0 10px 40px rgba(0,0,0,.14),0 1px 2px rgba(0,0,0,.06)}
.dock::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(140px 60px at var(--sx,50%) var(--sy,0%),rgba(255,255,255,.4),transparent 70%)}
.dark .dock{box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.07),0 10px 40px rgba(0,0,0,.5)}
.dark .dock::after{background:radial-gradient(140px 60px at var(--sx,50%) var(--sy,0%),rgba(255,255,255,.08),transparent 70%)}
.dock a,.dock button{all:unset;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:var(--ink);cursor:pointer;transform-origin:50% 100%;position:relative}
.dock a:hover,.dock button:hover{background:rgba(255,255,255,.4)}
.dark .dock a:hover,.dark .dock button:hover{background:rgba(255,255,255,.08)}
.dock svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.dock .sep{width:1px;height:24px;align-self:center;background:var(--line);margin:0 4px}
.dock .tip{position:absolute;bottom:52px;left:50%;translate:-50% 4px;font:500 12px Inter,sans-serif;white-space:nowrap;padding:5px 9px;border-radius:8px;background:var(--ink);color:var(--bg);opacity:0;pointer-events:none;transition:opacity .15s,translate .2s cubic-bezier(.23,1,.32,1)}
.dock a:hover .tip,.dock button:hover .tip{opacity:1;translate:-50% 0}
.dock .sun,.dark .dock .moon{display:none}.dark .dock .sun{display:block}
html{transition:background-color .4s,color .4s}`;
const ICON = {
  home: '<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  work: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M9 6V4h6v2"/>',
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
};
export function theme(defaultDark = false) {
  const saved = localStorage.getItem('kamal-theme');
  document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : defaultDark);
}
export function mountDock({ home = '#top', work = '#work', about = '#about' } = {}) {
  document.head.insertAdjacentHTML('beforeend', `<style>${DOCK_CSS}</style>`);
  const link = (href, k, tip) => `<a href="${href}" data-press><svg viewBox="0 0 24 24">${ICON[k]}</svg><span class="tip">${tip}</span></a>`;
  document.body.insertAdjacentHTML('beforeend', `<nav class="dock" id="dock">${link(home, 'home', 'Home')}${link(work, 'work', 'Work')}${link(about, 'about', 'About')}${link('https://www.linkedin.com/in/kamal-saloi-01731b342/', 'mail', 'LinkedIn')}<span class="sep"></span>
    <button id="themeBtn" data-press><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span class="tip"></span></button></nav>`);
  const dock = document.getElementById('dock'), btn = document.getElementById('themeBtn');
  const label = () => (btn.querySelector('.tip').textContent = document.documentElement.classList.contains('dark') ? 'Light' : 'Dark');
  label();
  btn.addEventListener('click', () => { const d = document.documentElement.classList.toggle('dark'); localStorage.setItem('kamal-theme', d ? 'dark' : 'light'); label(); });
  liquidGlass(dock, { radius: 24, bezel: 16, strength: 34, blur: 1.5 }); specular(dock);
  const items = [...dock.querySelectorAll('a,button')];
  const sc = items.map((el) => { const s = spring({ stiffness: 400, damping: 30, value: 1 }); s.on((v) => (el.style.transform = `scale(${v})`)); return s; });
  dock.addEventListener('pointermove', (e) => items.forEach((el, n) => { const b = el.getBoundingClientRect(); sc[n].set(1 + 0.3 * Math.max(0, 1 - Math.abs(e.clientX - (b.left + b.width / 2)) / 110)); }));
  dock.addEventListener('pointerleave', () => sc.forEach((s) => s.set(1)));
  pressable(dock);
  dock.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } }));
}

/* the About block, same words on every version */
export const ABOUT = `<p>I'm Kamal, a product designer in Bangalore. At DelightLoop I own design across the customer app, GiftOps and the print-partner portal.</p>
<p>I think about the product, design the experience and ship the frontend myself.</p>`;

/* real work, shared by every version */
export const WORK = [
  { id: 'dinner', name: 'Dinner Loop', org: 'DelightLoop', lead: true, href: 'case-dinner-loop.html', shots: ['dl-seating.jpg', 'dl-plan.jpg', 'dl-live.jpg'],
    line: "Each seat shows that company's open pipeline from the CRM. Locking the chart again reprints only the seat cards that changed." },
  { id: 'event', name: 'Event creation', org: 'DelightLoop', lead: true, href: 'case-event-creation.html', shots: ['ev-events.jpg', 'ev-new.jpg', 'ev-link.jpg'],
    line: 'A dinner is a record, not a page. Invites, RSVPs and the guest pages all run in its Dinner Loop.' },
  { id: 'surfaces', name: 'Surfaces', org: 'DelightLoop', shots: ['sf-preview.jpg', 'sf-templates.jpg'],
    line: 'Preview any template as a real person from your audience, on desktop or mobile.' },
  { id: 'zenzio', name: 'Zenzio', org: 'Food delivery · redesign', shots: ['zz-card.jpg', 'https://www.loom.com/v1/videos/bed821b2a2bb4430a25d3438ef3957f2/thumbnail.gif'], loom: 'bed821b2a2bb4430a25d3438ef3957f2',
    line: 'The cart said ₹66, then asked for ₹129.30 at checkout. I redesigned it so every fee, and the reason for it, shows before you tap Pay.' },
  { id: 'landeed', name: 'Landeed', org: 'Property · redesign', shots: ['https://www.loom.com/v1/videos/0113df9eb41e44be9771f0b15041b72c/thumbnail.gif'], loom: '0113df9eb41e44be9771f0b15041b72c', site: 'https://landeed-omega.vercel.app/',
    line: "Search is the front door. You see what's on record for a property before anyone asks for your phone number." },
];

export const src = (s) => (s.startsWith('http') ? s : `assets/${s}`);
