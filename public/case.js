import { mountShaders } from './shader.js';
export function mountCase() {
mountShaders('.fig .frame, .shaded');
/* reveal */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });

/* hand-drawn arrows: from a note to a spot on the screen, drawn when the figure scrolls in */
const NS = 'http://www.w3.org/2000/svg';
function drawArrows(fig, animate) {
  fig.querySelector('svg.ink')?.remove();
  const svg = document.createElementNS(NS, 'svg'); svg.classList.add('ink'); fig.appendChild(svg);
  const fb = fig.getBoundingClientRect(), img = fig.querySelector('img').getBoundingClientRect();
  JSON.parse(fig.dataset.arrows).forEach((a, i) => {
    const n = document.getElementById(a.n).getBoundingClientRect();
    const ex = img.left - fb.left + (a.x / 100) * img.width, ey = img.top - fb.top + (a.y / 100) * img.height;
    const ncx = n.left - fb.left + n.width / 2, ncy = n.top - fb.top + n.height / 2;
    const above = ncy < ey;
    let sx = ncx, sy = above ? n.bottom - fb.top + 4 : n.top - fb.top - 4;
    if (Math.abs(ncy - ey) < 60) { sx = ncx < ex ? n.right - fb.left + 6 : n.left - fb.left - 6; sy = ncy; }
    const dx = ex - sx, dy = ey - sy, len = Math.hypot(dx, dy) || 1, bend = (a.bend || 1) * 0.22 * len;
    const cx = (sx + ex) / 2 - (dy / len) * bend, cy = (sy + ey) / 2 + (dx / len) * bend;
    const ang = Math.atan2(ey - cy, ex - cx), h = 10;
    const head = `M ${ex - h * Math.cos(ang - 0.5)} ${ey - h * Math.sin(ang - 0.5)} L ${ex} ${ey} L ${ex - h * Math.cos(ang + 0.5)} ${ey - h * Math.sin(ang + 0.5)}`;
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`); svg.appendChild(p);
    const hd = document.createElementNS(NS, 'path'); hd.setAttribute('d', head); svg.appendChild(hd);
    if (animate) {
      const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; hd.style.opacity = 0;
      p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 900, delay: 300 + i * 250, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
      hd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 1050 + i * 250, fill: 'forwards' });
    }
  });
}
const figs = [...document.querySelectorAll('.fig[data-arrows]')];
const fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target.classList.contains('drawn')) { e.target.classList.add('drawn'); const go = () => drawArrows(e.target, true); e.target.querySelector('img').complete ? setTimeout(go, 200) : e.target.querySelector('img').onload = go; } }), { threshold: 0.35 });
figs.forEach((f) => fio.observe(f));
addEventListener('resize', () => figs.filter((f) => f.classList.contains('drawn')).forEach((f) => drawArrows(f, false)));

/* twists strike through; steps shrink */
const tio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('on'), 400); tio.unobserve(e.target); } }), { threshold: 0.6 });
document.querySelectorAll('.twist, .steps').forEach((el) => tio.observe(el));

}
