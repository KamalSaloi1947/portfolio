/* A pan-and-zoom canvas that draws Kamal's "Dinner loop · who does what" board,
   with its exact positions, words and hand-offs. */
const B = {
  frames: [['Set up', -24, -60, 1228, 1060], ['Before the dinner', 1220, -60, 1452, 1060], ['At the dinner', 2708, -60, 232, 1060], ['After', 2980, -60, 772, 1060]],
  texts: [
    { x: -300, y: -300, size: 'title', t: 'Dinner loop · who does what' },
    { x: -300, y: -232, w: 1100, t: 'Four parties run a dinner loop. The marketing manager (purple) builds the loop from a template, plans 7 campaigns, and reads the impact. She doesn\'t go to the dinner. Salespeople (blue) nominate guests, host a table with their brief, and follow up. Campaign ops (green), DelightLoop\'s own team, gets the print files and shipments ready. Partner ops (orange), the print and warehouse partner, prints, packs and ships the kit, and later ships each guest the gift they picked. Dashed arrows are hand-offs.' },
    { x: -300, y: 68, w: 240, lane: 'p', t: '**Marketing manager**\nCamila Reyes · not at the dinner · desktop' },
    { x: -300, y: 408, w: 240, lane: 's', t: '**Salesperson**\nRiya Shah, Tom Becker, Alex Lee · hosts from the event · mobile' },
    { x: -300, y: 628, w: 240, lane: 'o', t: '**Campaign ops**\nDelightLoop\'s own team · Stockroom' },
    { x: -300, y: 848, w: 240, lane: 'w', t: '**Partner ops**\nthe print and warehouse partner' },
  ],
  shapes: {
    e9: ['p', 'pill', 0, -10, 184, 76, 'From the dinner\nSave and review loop'],
    e10: ['p', 'pill', 0, 130, 184, 76, 'From Loops\nNew loop → Dinner'],
    e11: ['p', 'r', 244, 120, 184, 112, 'Attach a dinner\nor create one · venue and hosts come from the event'],
    e12: ['p', 'r', 488, 60, 184, 112, 'Pick the loop goal\ne.g. 16 attended · each campaign has its own goal too'],
    e14: ['p', 'r', 732, 60, 184, 112, 'Build the audience\nyour list + nominations to approve first · Enrich'],
    e13: ['p', 'r', 976, 60, 184, 161, 'Plan\nPre 2 · During 3 · Post 2 · Delight choice on, Thank-you gift · venue off · 4 Surfaces'],
    e16: ['p', 'r', 1488, 60, 184, 76, 'Review the queue\nnominations, replacements'],
    e18: ['p', 'r', 1976, 60, 184, 96, 'Launch the loop\nonce · each campaign starts on its date'],
    e19: ['p', 'r', 2220, 60, 184, 185, 'Seating locks Fri, Feb 12\nadd or edit tables here, syncs to the event · at lock the venue gets the plan, each host their brief'],
    e66: ['p', 'r', 2464, 60, 184, 161, 'Dinner kit\nseat cards with QR · letters · ships from Stockroom'],
    e20: ['p', 'r', 2732, 60, 184, 96, 'Watch it live\ncheck-ins and gift picks land in the loop'],
    e21: ['p', 'r', 3004, 60, 184, 96, 'Post campaigns\nThank-you summary · We missed you'],
    e22: ['p', 'r', 3248, 60, 184, 112, 'Read the impact\nattended vs goal, pipeline, new accounts'],
    e23: ['p', 'r', 3492, 60, 184, 112, 'Final report\nDownload PDF · Camila emails it to leadership herself'],
    e24: ['s', 'r', 1244, 400, 184, 76, 'Nomination task\nemail, no signup'],
    e25: ['s', 'r', 1488, 400, 184, 137, 'Pick from suggestions\n2–3 from their CRM, why they\'re close · one-click Nominate'],
    e26: ['s', 'r', 1732, 400, 184, 137, 'Send your own link\nSurface link + ready email, LinkedIn, WhatsApp · opens the app'],
    e27: ['s', 'r', 1976, 400, 184, 76, 'Guest says no\nseat reopens'],
    e28: ['s', 'r', 2220, 400, 184, 137, 'Get your brief\nemail at lock · Download PDF · see the full table'],
    e67: ['s', 'r', 2464, 400, 184, 137, 'Letter goes in your name\ntemplate signed by the host · no writing task'],
    e29: ['s', 'r', 2732, 400, 184, 137, 'Host your table\ncheck guests in on your phone · seat card QR opens Pick your gift'],
    e30: ['s', 'r', 3004, 400, 184, 76, 'Follow up as yourself\nthank-you from you'],
    e31: ['s', 'r', 3248, 400, 184, 76, 'Book the meeting\ncounts in impact'],
    e69: ['o', 'r', 2464, 620, 184, 112, 'Print files ready\nseat cards · letters · host briefs'],
    e70: ['o', 'r', 2732, 620, 184, 112, 'Event Ship to Mooo\ntracked in Stockroom · arrives Feb 17 · host signs'],
    e78: ['o', 'r', 3004, 620, 184, 112, 'Gift order placed\nthe one each guest picked at the table'],
    e80: ['w', 'r', 2464, 840, 184, 96, 'Print and pack\nletters, place cards, the kit'],
    e81: ['w', 'r', 2732, 840, 184, 76, 'Ship to the venue\nships Feb 15'],
    e82: ['w', 'r', 3004, 840, 184, 96, 'Gift ships home\nwith the thank-you'],
  },
  // from, fromSide, to, toSide, dashed, label, both heads
  arrows: [
    ['e10', 'right', 'e11', 'left'], ['e9', 'right', 'e12', 'left'], ['e11', 'right', 'e12', 'left'], ['e12', 'right', 'e14', 'left'], ['e14', 'right', 'e13', 'left'],
    ['e13', 'right', 'e16', 'left'], ['e16', 'right', 'e18', 'left'], ['e18', 'right', 'e19', 'left'], ['e19', 'right', 'e66', 'left'], ['e66', 'right', 'e20', 'left'],
    ['e20', 'right', 'e21', 'left'], ['e21', 'right', 'e22', 'left'], ['e22', 'right', 'e23', 'left'],
    ['e24', 'right', 'e25', 'left'], ['e25', 'right', 'e26', 'left'], ['e26', 'right', 'e27', 'left'], ['e28', 'right', 'e67', 'left'], ['e67', 'right', 'e29', 'left'],
    ['e29', 'right', 'e30', 'left'], ['e30', 'right', 'e31', 'left'], ['e69', 'right', 'e70', 'left'], ['e70', 'right', 'e78', 'left'],
    ['e27', 'bottom', 'e25', 'bottom', 1, 'nominate one more'], ['e14', 'bottom', 'e24', 'left', 1, 'task'], ['e25', 'top', 'e16', 'bottom', 1, 'nominations up, approvals down', 1],
    ['e19', 'bottom', 'e28', 'top', 1, 'brief by email at lock'], ['e21', 'bottom', 'e30', 'top', 1, 'sent as the seller'], ['e31', 'top', 'e22', 'bottom', 1, 'meeting held'],
    ['e66', 'bottom', 'e67', 'top', 1, 'letter in your name', 1], ['e67', 'bottom', 'e69', 'top', 1, 'letters to print'],
    ['e80', 'right', 'e81', 'left'], ['e69', 'bottom', 'e80', 'top', 1, 'print files'], ['e70', 'bottom', 'e81', 'top', 1, 'pickup booked'], ['e78', 'bottom', 'e82', 'top', 1, 'order'],
  ],
};

const CSS = `
.cv-wrap{position:relative;height:580px;border-radius:22px;overflow:hidden;background-color:var(--tray);touch-action:none;cursor:grab;
  background-image:radial-gradient(circle,color-mix(in srgb,var(--muted) 28%,transparent) 1px,transparent 1.2px)}
.cv-wrap.drag{cursor:grabbing}
.cv-world{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.cv-frame{position:absolute;border-radius:10px;border:1px solid color-mix(in srgb,var(--muted) 22%,transparent);background:color-mix(in srgb,var(--bg) 60%,transparent)}
.cv-frame b{position:absolute;left:4px;top:-34px;font:500 22px Inter;color:var(--ink2);white-space:nowrap}
.cv-text{position:absolute;font:400 15px/1.4 Inter;color:var(--ink2);white-space:pre-wrap}
.cv-text.title{font:600 44px/1.1 Inter;letter-spacing:-.03em;color:var(--ink);white-space:nowrap}
.cv-text.lane{font-size:14px;cursor:default;transition:color .2s}
.cv-text b{color:var(--ink);font-weight:600}
.cv-shape{position:absolute;display:grid;place-items:center;text-align:center;padding:8px 12px;border-radius:10px;font:400 14px/1.3 Inter;color:#1E1A2E;white-space:pre-wrap;
  opacity:0;transform:scale(.96);transition:opacity .45s cubic-bezier(.23,1,.32,1),transform .45s cubic-bezier(.23,1,.32,1),filter .25s,box-shadow .25s}
.cv-shape.pill{border-radius:999px}
.cv-shape.p{background:#B3A2F4}.cv-shape.s{background:#93ADF4}.cv-shape.o{background:#97D3A2}.cv-shape.w{background:#F4C79A}
.cv-on .cv-shape{opacity:1;transform:none}
.cv-focus .cv-shape{filter:grayscale(.85) opacity(.35)}
.cv-focus .cv-shape.hl{filter:none;box-shadow:0 0 0 3px var(--ink)}
.cv-svg{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.cv-svg path{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.cv-svg path.d{stroke:#7C5CE0;stroke-dasharray:6 6}
.cv-svg path.h{stroke-dasharray:none}
.cv-svg rect{fill:var(--tray)}
.cv-svg text{font:400 14px Inter;fill:#7C5CE0}
.cv-ui{position:absolute;right:14px;bottom:14px;display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px;background:var(--bg);box-shadow:0 0 0 1px var(--line),0 6px 20px rgba(0,0,0,.08);font:500 13px Inter;color:var(--ink)}
.cv-ui button{all:unset;cursor:pointer;min-width:30px;height:30px;padding:0 6px;border-radius:8px;display:grid;place-items:center;transition:background .15s}
.cv-ui button:hover{background:var(--tray)}
.cv-ui span{min-width:46px;text-align:center;color:var(--muted)}
.cv-hint{position:absolute;left:16px;bottom:18px;font:400 13px Inter;color:var(--muted);pointer-events:none}
@media (max-width:760px){.cv-wrap{height:440px;border-radius:16px;touch-action:pan-y}.cv-hint{top:12px;bottom:auto;left:12px;font-size:12px}.cv-ui{right:10px;bottom:10px}}`;

const NS = 'http://www.w3.org/2000/svg';
const md = (t) => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

export function mountBoard(wrap) {
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  wrap.classList.add('cv-wrap');
  const OX = 340, OY = 360; // world offset so nothing sits at negative coords
  const world = document.createElement('div'); world.className = 'cv-world'; wrap.appendChild(world);
  B.frames.forEach(([t, x, y, w, h]) => world.insertAdjacentHTML('beforeend', `<div class="cv-frame" style="left:${x + OX}px;top:${y + OY}px;width:${w}px;height:${h}px"><b>${t}</b></div>`));
  B.texts.forEach((t) => world.insertAdjacentHTML('beforeend', `<div class="cv-text ${t.size || ''} ${t.lane ? 'lane' : ''}" ${t.lane ? `data-lane="${t.lane}"` : ''} style="left:${t.x + OX}px;top:${t.y + OY}px;${t.w ? `width:${t.w}px` : ''}">${md(t.t)}</div>`));
  const svg = document.createElementNS(NS, 'svg'); svg.classList.add('cv-svg'); svg.setAttribute('width', 4200); svg.setAttribute('height', 1300); world.appendChild(svg);
  const R = {};
  Object.entries(B.shapes).forEach(([id, [lane, kind, x, y, w, h, text]]) => {
    R[id] = { x: x + OX, y: y + OY, w, h };
    const [head, ...rest] = text.split('\n');
    world.insertAdjacentHTML('beforeend', `<div class="cv-shape ${lane} ${kind === 'pill' ? 'pill' : ''}" data-lane="${lane}" style="left:${x + OX}px;top:${y + OY}px;width:${w}px;height:${h}px;transition-delay:${(x / 3700) * 700}ms">${head}${rest.length ? '\n' + rest.join('\n') : ''}</div>`);
  });

  /* connectors: orthogonal, rounded corners, like the board */
  const pt = (r, side) => side === 'right' ? [r.x + r.w, r.y + r.h / 2] : side === 'left' ? [r.x, r.y + r.h / 2] : side === 'top' ? [r.x + r.w / 2, r.y] : [r.x + r.w / 2, r.y + r.h];
  const round = (pts, rad = 10) => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1], [cx, cy] = pts[i], [nx, ny] = pts[i + 1];
      const l1 = Math.hypot(cx - px, cy - py), l2 = Math.hypot(nx - cx, ny - cy), r = Math.min(rad, l1 / 2, l2 / 2);
      d += ` L ${cx - ((cx - px) / l1) * r} ${cy - ((cy - py) / l1) * r} Q ${cx} ${cy} ${cx + ((nx - cx) / l2) * r} ${cy + ((ny - cy) / l2) * r}`;
    }
    return d + ` L ${pts.at(-1)[0]} ${pts.at(-1)[1]}`;
  };
  const head = (x, y, side) => { const s = 7; const v = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }[side]; // direction the arrow travels into the box
    const [dx, dy] = [-v[0], -v[1]]; return `M ${x - dx * s - dy * s * .6} ${y - dy * s - dx * s * .6} L ${x} ${y} L ${x - dx * s + dy * s * .6} ${y - dy * s + dx * s * .6}`; };
  const paths = [];
  B.arrows.forEach(([a, fs, b, ts, dashed, label, both]) => {
    const [x1, y1] = pt(R[a], fs), [x2, y2] = pt(R[b], ts);
    let pts;
    if (fs === 'right' && ts === 'left') { const mx = (x1 + x2) / 2; pts = Math.abs(y1 - y2) < 1 ? [[x1, y1], [x2, y2]] : [[x1, y1], [mx, y1], [mx, y2], [x2, y2]]; }
    else if (fs === 'bottom' && ts === 'left') pts = [[x1, y1], [x1, y2], [x2, y2]];
    else if (fs === 'bottom' && ts === 'bottom') { const by = Math.max(y1, y2) + 34; pts = [[x1, y1], [x1, by], [x2, by], [x2, y2]]; }
    else { const my = (y1 + y2) / 2; pts = Math.abs(x1 - x2) < 1 ? [[x1, y1], [x2, y2]] : [[x1, y1], [x1, my], [x2, my], [x2, y2]]; }
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', round(pts)); if (dashed) p.classList.add('d'); svg.appendChild(p); paths.push(p);
    const enterSide = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[ts] === 'right' ? 'right' : ts; // arrow travels toward the box face
    const h = document.createElementNS(NS, 'path'); h.setAttribute('d', head(x2, y2, { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[ts])); h.classList.add('h'); if (dashed) h.style.stroke = '#7C5CE0'; svg.appendChild(h);
    if (both) { const h2 = document.createElementNS(NS, 'path'); h2.setAttribute('d', head(x1, y1, { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[fs])); h2.classList.add('h'); h2.style.stroke = '#7C5CE0'; svg.appendChild(h2); }
    if (label) {
      const L = p.getTotalLength(), m = p.getPointAtLength(L / 2);
      const t = document.createElementNS(NS, 'text'); t.setAttribute('x', m.x); t.setAttribute('y', m.y + 5); t.setAttribute('text-anchor', 'middle'); t.textContent = label;
      svg.appendChild(t); const bb = t.getBBox();
      const bg = document.createElementNS(NS, 'rect'); bg.setAttribute('x', bb.x - 6); bg.setAttribute('y', bb.y - 2); bg.setAttribute('width', bb.width + 12); bg.setAttribute('height', bb.height + 4); bg.setAttribute('rx', 4);
      svg.insertBefore(bg, t);
    }
  });

  /* camera: drag to pan, pinch or cmd/ctrl + scroll to zoom, horizontal scroll pans */
  let s = 0.5, tx = 0, ty = 0;
  const ui = document.createElement('div'); ui.className = 'cv-ui';
  ui.innerHTML = '<button data-z="-1" aria-label="Zoom out">−</button><span id="cvz"></span><button data-z="1" aria-label="Zoom in">+</button><button data-fit aria-label="Fit">Fit</button>';
  wrap.appendChild(ui);
  const small = matchMedia('(max-width:760px)').matches;
  wrap.insertAdjacentHTML('beforeend', `<div class="cv-hint">${small ? 'Drag sideways to move · + and − to zoom' : 'Drag to move · pinch or ⌘ scroll to zoom'}</div>`);
  const zl = ui.querySelector('#cvz');
  let anim = 0;
  const apply = () => { world.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; wrap.style.backgroundSize = `${24 * s}px ${24 * s}px`; wrap.style.backgroundPosition = `${tx}px ${ty}px`; zl.textContent = Math.round(s * 100) + '%'; };
  const to = (ns, nx, ny, ms = 380) => { cancelAnimationFrame(anim); const s0 = s, x0 = tx, y0 = ty, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 4); s = s0 + (ns - s0) * e; tx = x0 + (nx - x0) * e; ty = y0 + (ny - y0) * e; apply(); if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step); };
  const zoomAt = (f, cx, cy, ms) => { const ns = Math.min(1.6, Math.max(0.15, s * f)); to(ns, cx - (cx - tx) * (ns / s), cy - (cy - ty) * (ns / s), ms); };
  const fit = (ms) => { const W = wrap.clientWidth, H = wrap.clientHeight, bw = 4140, bh = 1400; const ns = Math.min(W / bw, H / bh) * 0.94; to(ns, (W - bw * ns) / 2, (H - bh * ns) / 2 + 10, ms); };
  const start = () => { if (small) { s = 0.3; tx = 6; ty = 30; } else { s = 0.5; tx = 10; ty = -6; } apply(); };
  start();
  ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.fit !== undefined) return fit(); zoomAt(b.dataset.z > 0 ? 1.25 : 0.8, wrap.clientWidth / 2, wrap.clientHeight / 2); });
  wrap.addEventListener('wheel', (e) => {
    const r = wrap.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); cancelAnimationFrame(anim); const ns = Math.min(1.6, Math.max(0.15, s * Math.exp(-e.deltaY * 0.01))); const cx = e.clientX - r.left, cy = e.clientY - r.top; tx = cx - (cx - tx) * (ns / s); ty = cy - (cy - ty) * (ns / s); s = ns; apply(); }
    else if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) { e.preventDefault(); cancelAnimationFrame(anim); tx -= e.shiftKey ? e.deltaY : e.deltaX; ty -= e.shiftKey ? 0 : e.deltaY; apply(); }
  }, { passive: false });
  let dn = null; const ptrs = new Map(); let pinch = null;
  wrap.addEventListener('pointerdown', (e) => { if (e.target.closest('.cv-ui')) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]); wrap.setPointerCapture(e.pointerId); cancelAnimationFrame(anim);
    if (ptrs.size === 1) dn = { x: e.clientX, y: e.clientY, tx, ty }; else { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s }; dn = null; } wrap.classList.add('drag'); });
  wrap.addEventListener('pointermove', (e) => { if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()], r = wrap.getBoundingClientRect(); const ns = Math.min(1.6, Math.max(0.15, pinch.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d)); const cx = (a[0] + b[0]) / 2 - r.left, cy = (a[1] + b[1]) / 2 - r.top; tx = cx - (cx - tx) * (ns / s); ty = cy - (cy - ty) * (ns / s); s = ns; apply(); }
    else if (dn) { tx = dn.tx + e.clientX - dn.x; ty = dn.ty + e.clientY - dn.y; apply(); } });
  const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { dn = null; wrap.classList.remove('drag'); } };
  wrap.addEventListener('pointerup', up); wrap.addEventListener('pointercancel', up);
  wrap.addEventListener('dblclick', (e) => { const r = wrap.getBoundingClientRect(); zoomAt(1.6, e.clientX - r.left, e.clientY - r.top); });

  /* hover a person to see their part */
  world.querySelectorAll('.cv-text.lane').forEach((l) => {
    l.addEventListener('pointerenter', () => { world.classList.add('cv-focus'); world.querySelectorAll(`.cv-shape[data-lane="${l.dataset.lane}"]`).forEach((x) => x.classList.add('hl')); l.style.color = 'var(--ink)'; });
    l.addEventListener('pointerleave', () => { world.classList.remove('cv-focus'); world.querySelectorAll('.cv-shape.hl').forEach((x) => x.classList.remove('hl')); l.style.color = ''; });
  });

  /* boxes settle in, connectors draw, when it scrolls into view */
  new IntersectionObserver((es, o) => es.forEach((e) => { if (!e.isIntersecting) return; o.disconnect(); world.classList.add('cv-on');
    paths.forEach((p, i) => { const L = p.getTotalLength(); p.animate([{ strokeDashoffset: L, strokeDasharray: `${L} ${L}` }, { strokeDashoffset: 0, strokeDasharray: `${L} ${L}` }], { duration: 700, delay: 300 + i * 25, easing: 'cubic-bezier(.23,1,.32,1)' }); });
    setTimeout(() => world.querySelectorAll('.cv-shape').forEach((x) => (x.style.transitionDelay = '0ms')), 1500); }), { threshold: 0.3 }).observe(wrap);
}
