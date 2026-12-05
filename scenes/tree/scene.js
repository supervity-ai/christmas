(() => {
const root = document.getElementById('dt'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], rnd = (a, b) => a + Math.random() * (b - a);
const SW = 536, SH = 492;

/* ---------- the five gifts (set each link in href) ---------- */
const GIFTS = [
  { id: 'bauble', n: '01', name: 'Christmas Bingo', q: 'What’s the most embarrassing thing you’ve used AI for this year?', cta: 'Play AI Bingo', href: (window.SW_CONFIG.links.bingo || '#'), spot: [242, 268] },
  { id: 'cane', n: '02', name: '2027 Holiday List', q: 'How many long weekends are you getting in 2027?', cta: 'Get Your 2027 Holiday List', href: (window.SW_CONFIG.links.holidayList || '#'), spot: [292, 308] },
  { id: 'bell', n: '03', name: 'Token Guide', q: 'Better answers or fewer tokens. Why not both?', cta: 'Make Every Token Count', href: (window.SW_CONFIG.links.tokenGuide || '#'), spot: [224, 352] },
  { id: 'flake', n: '04', name: 'Christmas Wallpapers', q: 'Is your screen dressed for Christmas yet?', cta: 'Deck Your Desktop', href: (window.SW_CONFIG.links.wallpapers || '#'), spot: [308, 392] },
  { id: 'star', n: '05', name: 'EMQ Report', q: 'What should be on your AI radar in 2027?', cta: 'Get Your Complimentary Gartner® Report', href: (window.SW_CONFIG.links.report || '#'), spot: [264, 158] }
];

/* ---------- ornaments (vector) ---------- */
const loop = `<circle cx="50" cy="7" r="5.5" fill="none" stroke="#E2B24E" stroke-width="2.6"/>`;
const ART = {
  bauble: () => `<svg viewBox="0 0 100 120"><defs><radialGradient id="bG" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#FF7A7E"/><stop offset=".45" stop-color="#DE2830"/><stop offset="1" stop-color="#7E0B12"/></radialGradient>
      <linearGradient id="bCap" x1="0" x2="1"><stop offset="0" stop-color="#B9852A"/><stop offset=".5" stop-color="#FCE3A0"/><stop offset="1" stop-color="#B9852A"/></linearGradient><clipPath id="bTop"><rect x="0" y="0" width="100" height="72"/></clipPath><clipPath id="bBot"><rect x="0" y="72" width="100" height="60"/></clipPath>
      <radialGradient id="bIn"><stop offset="0" stop-color="#FFF6D0"/><stop offset=".5" stop-color="#FFD36E"/><stop offset="1" stop-color="#FF9F3A" stop-opacity="0"/></radialGradient></defs>
    ${loop}<circle class="core" cx="50" cy="72" r="20" fill="url(#bIn)" opacity="0"/>
    <g class="half top" clip-path="url(#bTop)"><circle cx="50" cy="72" r="37" fill="url(#bG)"/><path d="M14 64 Q50 56 86 64" stroke="#F4D27C" stroke-width="6" fill="none"/><g fill="#FFF3C8">${[22, 36, 50, 64, 78].map(x => `<circle cx="${x}" cy="${61 - Math.abs(x - 50) * -.05}" r="1.8"/>`).join('')}</g>
      <ellipse cx="36" cy="54" rx="11" ry="6.5" fill="#fff" opacity=".55" transform="rotate(-32 36 54)"/></g>
    <g class="half bot" clip-path="url(#bBot)"><circle cx="50" cy="72" r="37" fill="url(#bG)"/><path d="M16 84 Q50 92 84 84" stroke="#F4D27C" stroke-width="6" fill="none"/><g fill="#FFF3C8">${[24, 37, 50, 63, 76].map(x => `<circle cx="${x}" cy="86.5" r="1.8"/>`).join('')}</g></g>
    <rect x="39" y="12" width="22" height="14" rx="3.5" fill="url(#bCap)" stroke="#9A6B1C" stroke-width="1"/><path d="M43 14v10M48 14v10M53 14v10M58 14v10" stroke="#9A6B1C" stroke-width=".9" opacity=".6"/></svg>`,
  cane: () => `<svg viewBox="0 0 100 120"><defs><linearGradient id="cS" x1="0" x2="1"><stop offset="0" stop-color="#E7E2E8"/><stop offset=".45" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D6D0D8"/></linearGradient></defs>
    ${loop}<g class="cane"><path d="M60 114 V44 C60 22 32 20 30 42" fill="none" stroke="#9E1A20" stroke-width="17" stroke-linecap="round"/>
      <path d="M60 114 V44 C60 22 32 20 30 42" fill="none" stroke="url(#cS)" stroke-width="14" stroke-linecap="round"/>
      <path class="stripe" d="M60 114 V44 C60 22 32 20 30 42" fill="none" stroke="#D8232B" stroke-width="14" stroke-dasharray="7 9" stroke-linecap="butt"/>
      <path d="M55 110 V45 C55 30 40 27 36 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".7"/></g>
    <g transform="translate(50 18)"><path d="M0 0 C-14 -10 -22 -2 -14 6 C-8 10 -3 4 0 0Z M0 0 C14 -10 22 -2 14 6 C8 10 3 4 0 0Z" fill="#2F8A4F" stroke="#1E5A38" stroke-width="1.2"/><path d="M0 0 L-8 16 L-3 15 M0 0 L8 16 L3 15" stroke="#2F8A4F" stroke-width="4" fill="none" stroke-linecap="round"/><circle r="4.2" fill="#F2C25A" stroke="#B9852A" stroke-width="1"/></g></svg>`,
  bell: () => `<svg viewBox="0 0 100 120"><defs><linearGradient id="lG" x1="0" x2="1"><stop offset="0" stop-color="#A9771E"/><stop offset=".35" stop-color="#FFE7A0"/><stop offset=".6" stop-color="#F2C25A"/><stop offset="1" stop-color="#9A6B1C"/></linearGradient></defs>
    ${loop}<g class="swing"><circle class="clap" cx="50" cy="104" r="7.5" fill="#B9852A" stroke="#8A5E14" stroke-width="1.2"/>
      <path d="M50 26 C32 26 28 46 26 70 C25 84 16 88 16 94 L84 94 C84 88 75 84 74 70 C72 46 68 26 50 26Z" fill="url(#lG)" stroke="#8A5E14" stroke-width="1.4"/>
      <rect x="12" y="91" width="76" height="10" rx="5" fill="url(#lG)" stroke="#8A5E14" stroke-width="1.4"/>
      <path d="M38 36 C33 48 32 62 32 78" stroke="#FFF6D8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g>
    <g transform="translate(50 22)"><path d="M0 0 C-16 -12 -26 -2 -16 6 C-9 10 -3 4 0 0Z M0 0 C16 -12 26 -2 16 6 C9 10 3 4 0 0Z" fill="#D8232B" stroke="#8E1A1F" stroke-width="1.2"/><path d="M0 0 L-9 15 M0 0 L9 15" stroke="#D8232B" stroke-width="4.5" stroke-linecap="round"/><circle r="4.4" fill="#B71C22"/></g></svg>`,
  flake: () => `<svg viewBox="0 0 100 120"><defs><linearGradient id="fG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#9FD2F6"/></linearGradient><radialGradient id="fH"><stop offset="0" stop-color="#E9F7FF" stop-opacity=".9"/><stop offset="1" stop-color="#9FD2F6" stop-opacity="0"/></radialGradient></defs>
    ${loop}<line x1="50" y1="12" x2="50" y2="24" stroke="#E2B24E" stroke-width="2"/><circle cx="50" cy="68" r="44" fill="url(#fH)" opacity=".55"/>
    <g class="flk" transform="translate(50 68)">${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})"><path d="M0 0 V-40 M0 -16 L-9 -25 M0 -16 L9 -25 M0 -29 L-7 -36 M0 -29 L7 -36" stroke="#5E9FD0" stroke-width="7.5" stroke-linecap="round" fill="none"/><path d="M0 0 V-40 M0 -16 L-9 -25 M0 -16 L9 -25 M0 -29 L-7 -36 M0 -29 L7 -36" stroke="url(#fG)" stroke-width="4.6" stroke-linecap="round" fill="none"/><circle cy="-41" r="3.6" fill="#fff"/></g>`).join('')}
      <circle r="9" fill="#fff" stroke="#5E9FD0" stroke-width="2"/><circle r="3.6" fill="#9FD2F6"/></g></svg>`,
  star: () => `<svg viewBox="0 0 100 100"><defs><radialGradient id="sH"><stop offset="0" stop-color="#FFF6CF" stop-opacity=".95"/><stop offset="1" stop-color="#FFD36E" stop-opacity="0"/></radialGradient></defs>
    <circle class="halo" cx="50" cy="52" r="48" fill="url(#sH)" opacity=".5"/>
    <g class="st">${(() => { const P = [], c = [50, 54]; for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 44, a = -Math.PI / 2 + i * Math.PI / 5; P.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); }
      let s = ''; for (let i = 0; i < 10; i++) { const p = P[i], q = P[(i + 1) % 10]; s += `<path d="M${c[0]} ${c[1]} L${p[0].toFixed(1)} ${p[1].toFixed(1)} L${q[0].toFixed(1)} ${q[1].toFixed(1)}Z" fill="${i % 2 ? '#E9A92C' : '#FFD866'}"/>`; }
      return s + `<path d="M${P.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')}Z" fill="none" stroke="#B37A14" stroke-width="2" stroke-linejoin="round"/>`; })()}
      <circle cx="42" cy="40" r="4" fill="#fff" opacity=".8"/></g></svg>`
};

/* ---------- sound ---------- */
const Sound = (() => { let ctx, on = false, m;
  const init = () => { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); m = ctx.createGain(); m.gain.value = .45; m.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };
  const tone = (f, d = .2, type = 'sine', g = .15, t0 = 0) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(m); o.start(t); o.stop(t + d + .05); };
  return { init, toggle() { on = !on; return on; }, pick() { tone(660, .12, 'sine', .08); }, hang() { tone(880, .25, 'triangle', .07); tone(1320, .4, 'triangle', .05, .06); },
    jingle() { [2400, 2900, 2600, 3100].forEach((f, i) => tone(f, .22, 'sine', .03, i * .06)); },
    reveal() { [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tone(f, .7, 'triangle', .07, i * .07)); }, bell() { [1568, 2349, 3136].forEach((f, i) => { tone(f, 1.4, 'sine', .08 / (i + 1)); tone(f, 1.4, 'sine', .06 / (i + 1), .45); }); },
    finale() { [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => tone(f, .9, 'triangle', .07, i * .09)); } };
})();
root.addEventListener('pointerdown', Sound.init);

/* ---------- camera: tree in the middle, more ground than sky ---------- */
const stage = $('#dtStage'), cam = { x: 0, y: 0, s: 1 };
const WL = -172, WR = 708;   // world spans x -172..708 (units)
function camFor(zoom = 1) { const vw = root.clientWidth, vh = root.clientHeight, land = vw / vh >= 1;
  const cx = 264; let s, y;
  if (land) { s = Math.max(vw / (WR - WL), vh / 380) * zoom; y = vh - SH * s; }
  else { const cp = $('#dtCopy'), cs = caseEl, top = cp.offsetTop + cp.offsetHeight + 36, bot = cs.offsetTop + cs.offsetHeight * .2;
    s = Math.min(Math.max(120, bot - top) / 350, vw / 250) * zoom; y = bot - 470 * s; }
  const x = Math.min(-WL * s, Math.max(vw - WR * s, vw / 2 - cx * s));
  return { s, x, y }; }
const apply = () => stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
const toScreen = (u, v) => [cam.x + u * cam.s, cam.y + v * cam.s];
const toUnits = (x, y) => [(x - cam.x) / cam.s, (y - cam.y) / cam.s];
function layoutLeft() { const land = root.clientWidth / root.clientHeight >= 1, cp = $('#dtCopy');
  if (!land) { cp.style.top = ''; caseEl.style.top = ''; caseEl.style.bottom = ''; return; }
  const vh = root.clientHeight, ch = cp.offsetHeight, kh = caseEl.offsetHeight, gap = Math.max(18, vh * .035), total = ch + gap + kh;
  const top = Math.max(vh < 400 ? 8 : 84, (vh - total) / 2 + (vh < 400 ? 0 : 10)); cp.style.top = top + 'px'; caseEl.style.top = (top + ch + gap) + 'px'; caseEl.style.bottom = 'auto'; }

addEventListener('resize', () => { layoutLeft(); gsap.killTweensOf(cam); Object.assign(cam, camFor()); apply(); });

gsap.set('#dtH', { rotation: 300, svgOrigin: '0 0' }); gsap.to('#dtM', { rotation: '+=360', svgOrigin: '0 0', duration: 40, repeat: -1, ease: 'none' }); gsap.to('#dtH', { rotation: '+=360', svgOrigin: '0 0', duration: 480, repeat: -1, ease: 'none' });
/* ---------- snow + sparkles ---------- */
const D = Math.min(2, devicePixelRatio || 1);
function fitCanvas(c) { c.width = root.clientWidth * D; c.height = root.clientHeight * D; }
(() => { const c = $('#dtSnow'), x = c.getContext('2d'); let f = []; const init = () => { fitCanvas(c); f = Array.from({ length: Math.round(root.clientWidth / 12) }, () => ({ x: rnd(0, c.width), y: rnd(0, c.height), r: rnd(.8, 2.8) * D, s: rnd(.3, 1.1) * D, w: rnd(0, 6) })); }; init(); addEventListener('resize', init);
  (function loop() { x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; for (const p of f) { p.y += p.s; p.x += Math.sin(p.w += .01) * .35 * D; if (p.y > c.height) { p.y = -4; p.x = rnd(0, c.width); } x.globalAlpha = .4 + p.r / (3 * D) * .5; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28); x.fill(); } requestAnimationFrame(loop); })(); })();
const FX = (() => { const c = $('#dtFx'), x = c.getContext('2d'); let ps = []; fitCanvas(c); addEventListener('resize', () => fitCanvas(c));
  (function loop() { x.clearRect(0, 0, c.width, c.height); for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.life -= p.dl; if (p.life <= 0) { ps.splice(i, 1); continue; }
      x.globalAlpha = Math.min(1, p.life); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r += .08); const s = p.s; x.beginPath(); for (let k = 0; k < 4; k++) { x.lineTo(0, -s); x.rotate(Math.PI / 4); x.lineTo(0, -s * .3); x.rotate(Math.PI / 4); } x.fill(); x.restore(); }
    requestAnimationFrame(loop); })();
  return { burst(px, py, n = 40, cs = ['#FFE7A3', '#FFFFFF', '#E8B54A'], sp = 1) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(1.5, 7) * D * sp; ps.push({ x: px * D, y: py * D, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05 * D, life: rnd(.7, 1.3), dl: .018, c: cs[i % cs.length], s: rnd(2, 6) * D, r: 0 }); } } };
})();

/* ---------- case + ornaments ---------- */
const caseEl = $('#dtCase'), ORN = {};
GIFTS.forEach((g, i) => { const slot = document.createElement('i'); slot.className = 'dt-slot'; slot.style.left = (12 + i * 19) + '%'; caseEl.appendChild(slot);
  const o = document.createElement('button'); o.className = 'dt-orn ' + g.id; o.style.left = (12 + i * 19) + '%'; o.innerHTML = ART[g.id](); o.setAttribute('aria-label', 'Ornament ' + (i + 1)); o.dataset.id = g.id; caseEl.appendChild(o); ORN[g.id] = { g, el: o, hung: false };
  o.addEventListener('mouseenter', () => { if (o.dataset.busy) return; gsap.fromTo(o, { rotation: -10 }, { rotation: 0, duration: .6, ease: 'elastic.out(1.2,.3)' }); Sound.jingle(); });   // rattles like something is inside
});
function layoutCase() {}
const sizeOnTree = id => id === 'star' ? 48 : 36;   // units

/* ---------- drag with Santa's glove ---------- */
let drag = null; const hand = $('#dtHand');
function placeHand(x, y, w) { gsap.set(hand, { x: x - w * .62, y: y + w * .5, width: w * 1.1 }); }
caseEl.addEventListener('pointerdown', e => { const o = e.target.closest('.dt-orn'); if (!o || ORN[o.dataset.id].hung || busy) return; e.preventDefault(); Sound.init(); Sound.pick();
  const r = o.getBoundingClientRect(), id = o.dataset.id; o.dataset.busy = 1; gsap.killTweensOf(o); gsap.set(o, { opacity: 0 });
  const d = document.createElement('div'); d.className = 'dt-drag'; d.innerHTML = ART[id](); Object.assign(d.style, { left: 0, top: 0, width: r.width + 'px', height: r.height + 'px' }); root.appendChild(d);
  drag = { id, d, w: r.width, h: r.height, ox: e.clientX - r.left, oy: e.clientY - r.top, sx: e.clientX, sy: e.clientY, moved: false };
  gsap.set(d, { x: r.left, y: r.top }); gsap.to(d, { scale: 1.15, duration: .2 }); placeHand(r.left + r.width / 2, r.top + r.height * .55, r.width); gsap.to(hand, { opacity: 1, duration: .2 });
  try { o.setPointerCapture(e.pointerId); } catch (err) { }
});
addEventListener('pointermove', e => { if (!drag) return; if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
  const x = e.clientX - drag.ox, y = e.clientY - drag.oy; gsap.to(drag.d, { x, y, rotation: gsap.utils.clamp(-14, 14, (e.movementX || 0) * 1.2), duration: .12, overwrite: 'auto' });
  gsap.to(hand, { x: x + drag.w / 2 - drag.w * .62, y: y + drag.h * .55 + drag.w * .5, duration: .12, overwrite: 'auto' });
  const [u, v] = toUnits(e.clientX, e.clientY); gsap.to('#dtTreeGlow', { opacity: onTree(u, v) ? .9 : 0, duration: .25, overwrite: 'auto' });
});
addEventListener('pointerup', e => { if (!drag) return; const dd = drag; drag = null; gsap.to('#dtTreeGlow', { opacity: 0, duration: .4 });
  const [u, v] = toUnits(e.clientX, e.clientY);
  if (!dd.moved || onTree(u, v)) hang(dd.id, dd.d); else returnToCase(dd.id, dd.d); });
addEventListener('pointercancel', () => { if (!drag) return; const dd = drag; drag = null; gsap.to('#dtTreeGlow', { opacity: 0, duration: .4 }); returnToCase(dd.id, dd.d); });
function onTree(u, v) { if (v < 140 || v > 455) return false; const half = Math.max(14, (v - 165) * .38 + 10); return Math.abs(u - 264) < half; }
function returnToCase(id, d) { const o = ORN[id].el, r = o.getBoundingClientRect(); gsap.to('.dt-spot[data-id="' + id + '"]', { opacity: 0, duration: .3 }); gsap.to(hand, { opacity: 0, duration: .25 });
  gsap.to(d, { x: r.left, y: r.top, scale: 1, rotation: 0, duration: .5, ease: 'back.out(1.6)', onComplete: () => { d.remove(); gsap.set(o, { opacity: 1 }); delete o.dataset.busy; gsap.to(o, { y: -4, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }); } }); }

/* ---------- fairy lights: one tier lights up for every ornament hung ---------- */
const TIERS = [[210, 238, 290], [252, 220, 310], [298, 204, 326], [342, 186, 344], [392, 170, 362]];
let tierN = 0; const COLS = ['#FFE27A', '#FF6B5E', '#7FD6FF', '#9BF08F', '#FFB347'];
function addTier() { if (tierN >= TIERS.length) return; const [y, x1, x2] = TIERS[tierN++], L = $('#dtLights'), n = Math.round((x2 - x1) / 13), sag = 9;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); let t = `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}" fill="none" stroke="#1C4A22" stroke-width="1.2" opacity=".8"/>`;
  for (let i = 0; i <= n; i++) { const f = i / n, x = x1 + (x2 - x1) * f, yy = y + sag * 2 * 2 * f * (1 - f) * 1 + 2.5, c = COLS[(i + tierN) % COLS.length];
    t += `<g class="bulb" style="opacity:0"><circle cx="${x}" cy="${yy}" r="5.5" fill="${c}" opacity=".35"/><circle cx="${x}" cy="${yy}" r="2.3" fill="${c}"/><circle cx="${x - .6}" cy="${yy - .7}" r=".7" fill="#fff"/></g>`; }
  g.innerHTML = t; L.appendChild(g); const bs = g.querySelectorAll('.bulb');
  gsap.to(bs, { opacity: 1, duration: .25, stagger: .05, onComplete: () => bs.forEach(b => gsap.to(b, { opacity: .45, duration: rnd(.5, 1.1), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: rnd(0, 1) })) }); }

/* ---------- hanging + the reveal ---------- */
let busy = false;
function hang(id, d) { busy = true; const G = ORN[id].g, W = sizeOnTree(id), H = id === 'star' ? W : W * 1.2;
  const [sx, sy] = toScreen(G.spot[0] - W / 2, G.spot[1] - (id === 'star' ? H / 2 : H * .06)), sw = W * cam.s;
  const sh = (id === 'star' ? 1 : 1.2) * sw;
  // the glove carries it up and onto the branch
  gsap.to(hand, { x: sx + sw / 2 - sw * .62, y: sy + sh * .55 + sw * .5, width: sw * 1.1, duration: .7, ease: 'power2.inOut' });
  gsap.to(d, { x: sx, y: sy, width: sw, height: sh, scale: 1, rotation: 0, duration: .7, ease: 'power2.inOut', onComplete: () => {
    gsap.to(hand, { opacity: 0, y: '+=60', duration: .45, ease: 'power2.in' }); gsap.to('.dt-spot[data-id="' + id + '"]', { opacity: 0, duration: .2 });
    const h = document.createElement('button'); h.className = 'dt-hung'; h.dataset.id = id; h.innerHTML = ART[id]();
    Object.assign(h.style, { left: (G.spot[0] - W / 2) + 'px', top: (G.spot[1] - (id === 'star' ? H / 2 : H * .06)) + 'px', width: W + 'px', height: H + 'px' });
    $('#dtHungLayer').appendChild(h); d.remove(); ORN[id].hung = true; ORN[id].el.style.visibility = 'hidden';
    h.addEventListener('click', () => { if (!busy) openCard(id, h); });
    Sound.hang(); const c = h.getBoundingClientRect(); FX.burst(c.left + c.width / 2, c.top + c.height / 2, 24);
    if (id !== 'star') gsap.fromTo(h, { rotation: 14 }, { rotation: 0, duration: 1.4, ease: 'elastic.out(1.4,.25)' });
    addTier(); if (Object.values(ORN).filter(o => o.hung).length >= 2) $('#nx').classList.add('show'); setTimeout(() => reveal(id, h), 650);
  } }); }
function reveal(id, h) { const c = () => { const r = h.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .58]; };
  const tl = gsap.timeline({ onComplete: () => openCard(id, h) });
  if (id === 'bauble') {   // it cracks open and light spills out
    tl.to(h, { rotation: 8, duration: .07, yoyo: true, repeat: 5 }).add(() => { const [x, y] = c(); FX.burst(x, y, 50); Sound.reveal(); })
      .to(h.querySelector('.core'), { opacity: 1, duration: .15 }, '<').to(h.querySelector('.top'), { y: -10, rotation: -18, svgOrigin: '20 72', duration: .35, ease: 'back.out(2)' }, '<').to(h.querySelector('.bot'), { y: 6, duration: .35 }, '<')
      .to(h.querySelector('.top'), { y: 0, rotation: 0, svgOrigin: '20 72', duration: .4, delay: .6 }).to(h.querySelector('.bot'), { y: 0, duration: .4 }, '<').to(h.querySelector('.core'), { opacity: 0, duration: .3 }, '<');
  } else if (id === 'cane') {   // the stripes whirl like it is being unwrapped
    tl.to(h.querySelector('.stripe'), { strokeDashoffset: -96, duration: 1, ease: 'power2.inOut' }).to(h, { rotation: 360, duration: .9, ease: 'power3.inOut', transformOrigin: '50% 50%' }, '<')
      .add(() => { const [x, y] = c(); FX.burst(x, y, 44, ['#FFFFFF', '#E0464B', '#FFE7A3']); Sound.reveal(); }).set(h, { rotation: 0, transformOrigin: '50% 4%' });
  } else if (id === 'bell') {   // it rings
    tl.add(() => Sound.bell()).to(h, { rotation: 22, duration: .14, yoyo: true, repeat: 5, ease: 'sine.inOut' }).to(h.querySelector('.clap'), { x: 6, duration: .14, yoyo: true, repeat: 5 }, 0).to(h, { rotation: 0, duration: .3 })
      .add(() => { const [x, y] = c(); FX.burst(x, y, 44); }, .4);
  } else if (id === 'flake') {   // it spins and frosts over
    tl.to(h.querySelector('.flk'), { rotation: 360, svgOrigin: '50 68', duration: 1.1, ease: 'power3.inOut' }).to(h, { scale: 1.3, duration: .3, yoyo: true, repeat: 1 }, .3)
      .add(() => { const [x, y] = c(); FX.burst(x, y, 50, ['#FFFFFF', '#CFEAFF', '#9FD2F6']); Sound.reveal(); }, .6);
  } else {   // the star lights the whole tree
    tl.to(h.querySelector('.halo'), { opacity: 1, scale: 1.6, svgOrigin: '50 52', duration: .5, ease: 'power2.out' }).add(() => { const [x, y] = c(); FX.burst(x, y, 80); Sound.reveal(); }, '<')
      .to('#dtTreeGlow', { opacity: 1, duration: .5, yoyo: true, repeat: 1 }, '<').to(h.querySelector('.halo'), { opacity: .7, scale: 1.2, duration: .5 });
  }
}

/* ---------- the gift tag ---------- */
const card = $('#dtCard'); let openId = null, directBingo = false;
function openCard(id, h) {
  // The Bingo ornament opens the game itself, with no intermediate gift card.
  if (id === 'bauble' && window.AIBingo) {
    busy = true; directBingo = true; window.AIBingo.open(h); return;
  }
  busy = true; openId = id; const G = ORN[id].g;
  $('#dtMini').innerHTML = ART[id](); $('#dtK').textContent = G.name; $('#dtQ').textContent = G.q; $('#dtCtaT').textContent = G.cta; $('#dtCta').href = G.href; $('#dtCta').dataset.gift = id;
  const r = h.getBoundingClientRect(); gsap.set(card, { visibility: 'visible', yPercent: matchMedia('(max-aspect-ratio: 1/1)').matches ? 0 : -50 });
  const f = card.getBoundingClientRect();
  gsap.set('#dtScrim', { visibility: 'visible' }); gsap.to('#dtScrim', { opacity: 1, duration: .4 });
  gsap.fromTo(card, { x: r.left + r.width / 2 - (f.left + f.width / 2), y: r.top + r.height / 2 - (f.top + f.height / 2), scale: .08, rotationY: 90, opacity: 0 },
    { x: 0, y: 0, scale: 1, rotationY: 0, opacity: 1, duration: .85, ease: 'back.out(1.25)', transformPerspective: 1200 });
  gsap.fromTo('#dtMini', { rotation: -12 }, { rotation: 0, duration: 1.4, ease: 'elastic.out(1.4,.3)', delay: .5 });
}
function closeCard() { if (!openId) return; const h = $('.dt-hung[data-id="' + openId + '"]'), r = h.getBoundingClientRect(), f = card.getBoundingClientRect(); openId = null;
  gsap.to('#dtScrim', { opacity: 0, duration: .35, onComplete: () => gsap.set('#dtScrim', { visibility: 'hidden' }) });
  gsap.to(card, { x: `+=${r.left + r.width / 2 - (f.left + f.width / 2)}`, y: `+=${r.top + r.height / 2 - (f.top + f.height / 2)}`, scale: .08, opacity: 0, duration: .5, ease: 'power2.in', onComplete: () => { gsap.set(card, { visibility: 'hidden' }); busy = false; if (Object.values(ORN).every(o => o.hung) && !done) finale(); } }); }
// Restore tree interaction when Bingo was opened directly from the ornament.
addEventListener('sw:bingo-closed', () => {
  if (!directBingo) return;
  directBingo = false; busy = false;
  if (Object.values(ORN).every(o => o.hung) && !done) finale();
});
$('#dtClose').onclick = closeCard; $('#dtScrim').onclick = () => { closeCard(); closeAll(); }; addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });

/* ---------- all five hung: the tree comes alive ---------- */
let done = false;
function finale() { done = true; root.classList.add('dt-complete'); Sound.finale(); const tg = $('#dtTreeGlow');
  gsap.to(tg, { opacity: 1, duration: .6 }).then(() => gsap.to(tg, { opacity: .55, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  $$('.dt-hung').forEach((h, i) => { gsap.fromTo(h, { rotation: 0 }, { rotation: i % 2 ? 10 : -10, duration: .3, yoyo: true, repeat: 3, delay: i * .12, ease: 'sine.inOut' }); setTimeout(() => { const r = h.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 30); }, i * 140); });
  gsap.to(caseEl, { opacity: 0, y: 30, duration: .6 });
  setTimeout(() => { gsap.set(['#dtSanta', '#dtNote'], { visibility: 'visible' });
    gsap.fromTo('#dtSanta', { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: .7, ease: 'back.out(1.6)' });
    gsap.fromTo('#dtNote', { opacity: 0, scale: .5 }, { opacity: 1, scale: 1, duration: .5, delay: .5, ease: 'back.out(2)' }); }, 2600);
  // Once the fifth gift has been closed, show the complete gift list automatically.
  setTimeout(() => { if (!allOpen) openAll(); }, 3800);
}
let ctaClicks = 0; $('#dtCta').addEventListener('click', () => ctaClicks++);
function openAll() { gsap.to(['#dtNote'], { opacity: 0, duration: .25 });
  $('#dtRows').innerHTML = GIFTS.map(g => `<div class="dt-row"><span class="oi">${ART[g.id]()}</span><div class="tx"><div class="k">${g.name}</div><div class="q">${g.q}</div><a class="dt-cta" data-gift="${g.id}" href="${g.href}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="#A8231F"/></svg></span>${g.cta}</a></div></div>`).join('');
  $$('#dtRows .dt-cta').forEach(a => a.addEventListener('click', () => ctaClicks++));
  gsap.set('#dtScrim', { visibility: 'visible' }); gsap.to('#dtScrim', { opacity: 1, duration: .35 }); allOpen = true;
  gsap.set('#dtAll', { visibility: 'visible', xPercent: -50, yPercent: -50 }); gsap.fromTo('#dtAll', { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(1.5)' }); }
let allOpen = false;
function closeAll() { if (!allOpen) return; allOpen = false; gsap.to('#dtAll', { opacity: 0, scale: .9, duration: .3, onComplete: () => gsap.set('#dtAll', { visibility: 'hidden' }) }); gsap.to('#dtScrim', { opacity: 0, duration: .3, onComplete: () => gsap.set('#dtScrim', { visibility: 'hidden' }) }); gsap.to('#dtNote', { opacity: 1, duration: .3 }); }
$('#dtSanta').addEventListener('click', openAll); $('#dtSeeAll').addEventListener('click', openAll); $('#dtAllX').addEventListener('click', closeAll);

/* ---------- arriving + leaving ---------- */
function arrive() { layoutLeft(); document.fonts && document.fonts.ready.then(() => { layoutLeft(); Object.assign(cam, camFor()); apply(); }); Object.assign(cam, camFor(1.18)); apply(); const t = camFor();
  gsap.to('#dtFade', { opacity: 0, duration: .9, ease: 'power1.out' });
  gsap.to(cam, { ...t, duration: 2.2, ease: 'power2.out', onUpdate: apply });
  gsap.fromTo('#dtCopy', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .9, delay: .9, ease: 'power3.out' });
  gsap.fromTo(caseEl, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8, delay: 1.3, ease: 'back.out(1.4)' });
  gsap.fromTo('.dt-orn', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .1, delay: 1.6, ease: 'back.out(2)', onComplete() { const o = this.targets()[0]; if (!o.dataset.busy) gsap.to(o, { y: -4, rotation: rnd(-3, 3), duration: rnd(1.4, 2), yoyo: true, repeat: -1, ease: 'sine.inOut' }); } });
}
$('#dtSoundBtn').onclick = () => { Sound.init(); const on = Sound.toggle(); $('#dtSoundBtn .w').style.display = on ? '' : 'none'; };
arrive();
window.__dt = { openAll, hang: id => { const o = ORN[id].el, r = o.getBoundingClientRect(), d = document.createElement('div'); d.className = 'dt-drag'; d.innerHTML = ART[id](); Object.assign(d.style, { left: 0, top: 0, width: r.width + 'px', height: r.height + 'px' }); root.appendChild(d); gsap.set(d, { x: r.left, y: r.top }); gsap.set(o, { opacity: 0 }); gsap.set(hand, { opacity: 1 }); hang(id, d); }, closeCard, cam };
})();
