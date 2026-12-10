/* Little animated objects that pop up over each letter of the footer name.
   Flat shapes, same colours as the character on the About page. */
const S = 'stroke="#141317" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
const OBJ = [
  // camera, flash goes off
  `<svg viewBox="0 0 100 100"><circle class="fx-flash" cx="72" cy="30" r="10" fill="#F2C14E"/><rect x="16" y="34" width="68" height="44" rx="8" fill="#6B3F2A" ${S}/><rect x="30" y="26" width="18" height="10" rx="3" fill="#6B3F2A" ${S}/><circle cx="50" cy="56" r="14" fill="#F3E9DA" ${S}/><circle class="fx-spin" cx="50" cy="56" r="7" fill="#6941C6"/><circle cx="72" cy="42" r="3" fill="#F2C14E"/></svg>`,
  // coffee mug, steam rises
  `<svg viewBox="0 0 100 100"><path class="fx-steam" d="M40 30 C34 24 46 18 40 10" fill="none" ${S}/><path class="fx-steam d2" d="M54 30 C48 24 60 18 54 10" fill="none" ${S}/><path d="M26 38 H66 V70 C66 80 58 86 46 86 C34 86 26 80 26 70 Z" fill="#C9B3F2" ${S}/><path d="M66 46 C80 46 80 66 66 66" fill="none" ${S}/><rect x="26" y="38" width="40" height="6" fill="#6B3F2A"/></svg>`,
  // pen writes a line
  `<svg viewBox="0 0 100 100"><path class="fx-write" d="M14 78 C24 66 30 84 40 72 C48 62 54 82 64 70" fill="none" stroke="#6941C6" stroke-width="3" stroke-linecap="round"/><g class="fx-pen"><path d="M60 22 L78 40 L46 72 L32 76 L36 62 Z" fill="#F2C14E" ${S}/><path d="M60 22 L68 14 L86 32 L78 40" fill="#6B3F2A" ${S}/></g></svg>`,
  // notebook, page turns
  `<svg viewBox="0 0 100 100"><rect x="14" y="22" width="36" height="56" rx="3" fill="#F3E9DA" ${S}/><rect x="50" y="22" width="36" height="56" rx="3" fill="#F3E9DA" ${S}/><path d="M22 36 H42 M22 46 H42 M22 56 H36" ${S}/><rect class="fx-flip" x="50" y="22" width="36" height="56" rx="3" fill="#C9B3F2" ${S}/></svg>`,
  // laptop, typing on screen
  `<svg viewBox="0 0 100 100"><rect x="20" y="22" width="60" height="40" rx="4" fill="#141317" ${S}/><rect class="fx-type" x="28" y="32" width="30" height="4" rx="2" fill="#C9B3F2"/><rect class="fx-type d2" x="28" y="42" width="40" height="4" rx="2" fill="#C9B3F2"/><rect class="fx-blink" x="28" y="52" width="3" height="5" fill="#F2C14E"/><path d="M12 66 H88 L82 76 H18 Z" fill="#6B3F2A" ${S}/></svg>`,
  // home, light turns on, chimney smoke
  `<svg viewBox="0 0 100 100"><circle class="fx-smoke" cx="68" cy="16" r="5" fill="#C9B3F2"/><rect x="62" y="24" width="10" height="16" fill="#6B3F2A" ${S}/><path d="M18 50 L50 22 L82 50" fill="#6B3F2A" ${S}/><rect x="26" y="48" width="48" height="34" fill="#F3E9DA" ${S}/><rect class="fx-light" x="34" y="56" width="12" height="12" fill="#F3E9DA" ${S}/><rect x="56" y="60" width="12" height="22" fill="#6941C6" ${S}/></svg>`,
  // headphones, notes float
  `<svg viewBox="0 0 100 100"><path class="fx-note" d="M66 30 V14 L80 10 V26" fill="none" ${S}/><circle class="fx-note" cx="63" cy="30" r="4" fill="#6941C6"/><path d="M22 62 V52 C22 34 34 24 50 24 C66 24 78 34 78 52 V62" fill="none" stroke="#141317" stroke-width="5" stroke-linecap="round"/><rect x="16" y="56" width="16" height="26" rx="6" fill="#6941C6" ${S}/><rect x="68" y="56" width="16" height="26" rx="6" fill="#6941C6" ${S}/></svg>`,
  // paper plane flies off
  `<svg viewBox="0 0 100 100"><path class="fx-trail" d="M12 84 C30 80 34 64 46 60" fill="none" stroke="#C9B3F2" stroke-width="3" stroke-dasharray="4 6" stroke-linecap="round"/><g class="fx-fly"><path d="M44 60 L88 18 L74 76 L60 62 Z" fill="#F3E9DA" ${S}/><path d="M60 62 L88 18" ${S}/></g></svg>`,
  // plant sways
  `<svg viewBox="0 0 100 100"><g class="fx-sway"><path d="M50 62 C50 44 50 34 50 26" ${S}/><path d="M50 46 C36 46 28 36 30 26 C42 26 50 34 50 46 Z" fill="#7BB07B" ${S}/><path d="M50 38 C62 38 70 30 70 20 C58 20 50 28 50 38 Z" fill="#7BB07B" ${S}/></g><path d="M32 60 H68 L64 86 H36 Z" fill="#6B3F2A" ${S}/></svg>`,
  // light bulb, idea
  `<svg viewBox="0 0 100 100"><g class="fx-rays"><path d="M50 8 V16 M22 20 L28 26 M78 20 L72 26 M12 46 H20 M80 46 H88" ${S}/></g><path class="fx-glow" d="M50 22 C36 22 28 32 28 44 C28 54 36 58 38 66 H62 C64 58 72 54 72 44 C72 32 64 22 50 22 Z" fill="#F3E9DA" ${S}/><rect x="40" y="68" width="20" height="10" rx="2" fill="#6B3F2A" ${S}/><path d="M44 82 H56" ${S}/></svg>`,
];

const CSS = `
.objs{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:5}
.objs .o{position:absolute;width:96px;height:96px;margin-left:-48px;opacity:0;transform:translateY(16px) scale(.6) rotate(-8deg);transition:opacity .2s cubic-bezier(.23,1,.32,1),transform .35s cubic-bezier(.34,1.4,.64,1)}
.objs .o.on{opacity:1;transform:none}
.objs svg{width:100%;height:100%;overflow:visible}
.o.on .fx-flash{animation:flash .9s ease-out infinite;transform-origin:72px 30px}
.o.on .fx-spin{animation:pulse 1.2s ease-in-out infinite;transform-origin:50px 56px}
.o.on .fx-steam{animation:steam 1.6s ease-in-out infinite}.o.on .fx-steam.d2{animation-delay:.5s}
.o.on .fx-write{stroke-dasharray:80;stroke-dashoffset:80;animation:write 1.4s ease-in-out infinite}
.o.on .fx-pen{animation:penmove 1.4s ease-in-out infinite}
.o.on .fx-flip{transform-origin:50px 50px;animation:flip 1.6s ease-in-out infinite}
.o.on .fx-type{transform-origin:28px 0;animation:type 1.4s steps(6) infinite}.o.on .fx-type.d2{animation-delay:.35s}
.o.on .fx-blink{animation:blink .8s steps(1) infinite}
.o.on .fx-smoke{animation:steam 1.8s ease-in-out infinite}
.o.on .fx-light{animation:light 1.6s steps(1) infinite}
.o.on .fx-note{animation:steam 1.4s ease-in-out infinite}
.o.on .fx-fly{animation:fly 1.6s cubic-bezier(.4,0,.2,1) infinite}
.o.on .fx-trail{animation:trail 1.6s ease-in-out infinite}
.o.on .fx-sway{transform-origin:50px 62px;animation:sway 1.8s ease-in-out infinite}
.o.on .fx-rays{animation:rays 1.2s ease-in-out infinite}.o.on .fx-glow{animation:glow 1.2s ease-in-out infinite}
@keyframes flash{0%{opacity:0;transform:scale(.4)}20%{opacity:1;transform:scale(1.6)}60%,100%{opacity:0;transform:scale(2.2)}}
@keyframes pulse{50%{transform:scale(.7)}}
@keyframes steam{0%{opacity:0;transform:translateY(6px)}40%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}
@keyframes write{60%,100%{stroke-dashoffset:0}}
@keyframes penmove{0%{transform:translate(-30px,6px)}60%{transform:translate(0,0)}100%{transform:translate(0,0)}}
@keyframes flip{0%,20%{transform:scaleX(1)}50%{transform:scaleX(0)}80%,100%{transform:scaleX(-1)}}
@keyframes type{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@keyframes blink{50%{opacity:0}}
@keyframes light{50%{fill:#F2C14E}}
@keyframes fly{0%{transform:translate(0,0)}70%{transform:translate(14px,-14px)}100%{transform:translate(0,0)}}
@keyframes trail{50%{opacity:.3}}
@keyframes sway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes rays{50%{opacity:.2}}
@keyframes glow{50%{fill:#F2C14E}}
@media (hover:none){.objs{display:none}}
@media (prefers-reduced-motion:reduce){.objs .o *{animation:none!important}}`;

export function mountFooterObjects(giant) {
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  const host = giant.parentElement; host.style.position = 'relative';
  const layer = document.createElement('div'); layer.className = 'objs'; host.appendChild(layer);
  const letters = [...giant.querySelectorAll('span:not(.sp)')];
  letters.forEach((el, i) => {
    const o = document.createElement('div'); o.className = 'o'; o.innerHTML = OBJ[i % OBJ.length]; layer.appendChild(o);
    el.addEventListener('pointerenter', () => {
      const h = host.getBoundingClientRect(), r = el.getBoundingClientRect();
      o.style.left = r.left - h.left + r.width / 2 + 'px'; o.style.top = r.top - h.top - 70 + 'px';
      o.classList.add('on');
    });
    el.addEventListener('pointerleave', () => o.classList.remove('on'));
  });
}
