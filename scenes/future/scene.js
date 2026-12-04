(() => {
const root = document.getElementById('cf'), $ = s => root.querySelector(s), rnd = (a, b) => a + Math.random() * (b - a);
const NS = 'http://www.w3.org/2000/svg', SW = 1875, SH = 839;
const FORTUNES = [
  "You'll write something so good that someone will accuse you of using AI.",
  "You'll finally find a use for those 400 saved Instagram reels.",
  "You'll spend less time explaining what you want to AI than actually doing it.",
  "Your screen time report will finally become something you can open in public.",
  "You'll go viral for something you almost didn't post.",
  "You'll cancel at least one subscription you forgot you had.",
  "You'll finally use AI for something other than rewriting emails and decoding text messages.",
  "Your first prompt will work. Screenshot it. Nobody will believe you.",
  "Someone will schedule a meeting, realize it could be an email, and actually cancel it.",
  "Your out-of-office message will finally mean what it says.",
  "Your calendar will have more dinner reservations than meeting invitations.",
  "You'll book the trip instead of just sharing reels about it.",
  "The group chat will finally make it out of the group chat.",
  "You'll get paid for something you used to do for fun.",
  "You'll buy something you've wanted for months without calling it a little treat.",
  "Your next big career move will surprise even your LinkedIn connections.",
  "Something that's currently on your vision board will end up in your camera roll.",
  "You'll have one of those days you wish you could live twice.",
  "Someone will remember a little detail you forgot you told them.",
  "You'll look back at something you're worried about today and laugh.",
  "Your favorite photo of 2027 hasn't happened yet.",
  "You'll receive some very good news on a very ordinary Tuesday.",
  "Something you've been saving for a special occasion will finally have its moment.",
  "You'll make a memory that never makes it to social media."];
// one small illustration for each fortune (48 x 48)
const R = '#C62A30', G = '#E2B24E', L = 'stroke="#8E1A1F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const ICONS = [
  `<path d="M12 40 L34 12 C38 8 42 10 40 15 L18 42Z" fill="${G}"/><path ${L} d="M12 40 L34 12 C38 8 42 10 40 15 L18 42 L11 44Z M14 36 L20 40"/>`,
  `<rect x="14" y="5" width="20" height="38" rx="4" fill="#fff" ${L}/><path d="M21 18 L30 24 L21 30Z" fill="${R}"/>`,
  `<path ${L} d="M8 10 H40 V32 H22 L13 40 V32 H8Z" fill="#fff"/><circle cx="17" cy="21" r="2.4" fill="${R}"/><circle cx="24" cy="21" r="2.4" fill="${R}"/><circle cx="31" cy="21" r="2.4" fill="${R}"/>`,
  `<rect x="14" y="5" width="20" height="38" rx="4" fill="#fff" ${L}/><path d="M19 34 V28 M24 34 V24 M29 34 V30" stroke="${G}" stroke-width="3.4" stroke-linecap="round"/><path ${L} d="M20 15 Q24 19 28 15"/>`,
  `<path d="M24 40 C10 30 6 22 10 15 C14 9 21 11 24 16 C27 11 34 9 38 15 C42 22 38 30 24 40Z" fill="${R}"/><path ${L} d="M6 8 L9 11 M42 8 L39 11 M24 3 V7"/>`,
  `<rect x="6" y="13" width="36" height="24" rx="4" fill="#fff" ${L}/><path d="M6 20 H42" stroke="#8E1A1F" stroke-width="2.6"/><path d="M28 27 L36 35 M36 27 L28 35" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M24 4 L28 18 L42 22 L28 26 L24 40 L20 26 L6 22 L20 18Z" fill="${G}" stroke="#8E1A1F" stroke-width="2.2" stroke-linejoin="round"/><circle cx="38" cy="8" r="2.4" fill="${R}"/>`,
  `<path ${L} d="M8 16 V8 H16 M32 8 H40 V16 M40 32 V40 H32 M16 40 H8 V32"/><path d="M16 24 L22 30 L33 18" stroke="${R}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<rect x="6" y="10" width="36" height="30" rx="4" fill="#fff" ${L}/><path d="M6 18 H42 M15 6 V13 M33 6 V13" stroke="#8E1A1F" stroke-width="2.6" stroke-linecap="round"/><path d="M14 24 H34 V35 H14Z M14 24 L24 31 L34 24" stroke="${R}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
  `<path ${L} d="M24 44 C24 34 25 24 28 16"/><path d="M28 16 C20 8 12 10 8 14 C16 13 22 15 28 16Z M28 16 C34 8 42 10 44 16 C38 13 32 14 28 16Z M28 16 C24 22 20 26 14 28 C17 21 22 18 28 16Z" fill="#2F8A4F"/><circle cx="30" cy="20" r="2.4" fill="${G}"/><path d="M8 44 H40" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`,
  `<circle cx="24" cy="25" r="13" fill="#fff" ${L}/><circle cx="24" cy="25" r="7" fill="none" stroke="${G}" stroke-width="2.4"/><path ${L} d="M5 10 V40 M5 10 V20 Q5 23 7 23 V40 M43 10 C39 14 39 22 43 24 V40"/>`,
  `<path d="M6 28 L42 14 C45 13 46 16 43 18 L14 34 L8 33Z" fill="#fff" ${L}/><path d="M22 23 L16 12 L20 11 L30 20 M20 30 L22 38 L26 37 L28 27" fill="${R}" stroke="#8E1A1F" stroke-width="2" stroke-linejoin="round"/>`,
  `<path ${L} d="M5 10 H29 V26 H15 L9 32 V26 H5Z" fill="#fff"/><path ${L} d="M19 20 H43 V36 H39 V42 L33 36 H19Z" fill="${G}"/>`,
  `<circle cx="24" cy="24" r="17" fill="${G}" stroke="#8E1A1F" stroke-width="2.6"/><circle cx="24" cy="24" r="12" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/><path ${L} d="M28 17 C26 15 20 15 20 19 C20 24 29 22 29 28 C29 32 22 32 20 30 M24 13 V35"/>`,
  `<path d="M9 16 H39 L36 43 H12Z" fill="${R}" stroke="#8E1A1F" stroke-width="2.6" stroke-linejoin="round"/><path ${L} d="M17 20 V14 C17 6 31 6 31 14 V20"/><circle cx="24" cy="30" r="3" fill="${G}"/>`,
  `<rect x="6" y="16" width="36" height="25" rx="4" fill="${G}" stroke="#8E1A1F" stroke-width="2.6"/><path ${L} d="M18 16 V11 H30 V16"/><path d="M17 33 L24 25 L31 33" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<rect x="10" y="10" width="28" height="30" rx="2" fill="#fff" ${L} transform="rotate(-6 24 25)"/><path d="M14 33 L21 24 L26 29 L30 24 L35 33Z" fill="#2F8A4F" transform="rotate(-6 24 25)"/><circle cx="21" cy="18" r="3" fill="${G}" transform="rotate(-6 24 25)"/><circle cx="24" cy="8" r="3.4" fill="${R}"/>`,
  `<circle cx="24" cy="24" r="9" fill="${G}" stroke="#8E1A1F" stroke-width="2.6"/><path ${L} d="M24 4 V9 M24 39 V44 M4 24 H9 M39 24 H44 M10 10 L13.5 13.5 M34.5 34.5 L38 38 M38 10 L34.5 13.5 M13.5 34.5 L10 38"/>`,
  `<path d="M24 40 C10 30 6 22 10 15 C14 9 21 11 24 16 C27 11 34 9 38 15 C42 22 38 30 24 40Z" fill="#fff" ${L}/><path d="M24 33 C17 28 15 24 17 20 C19 17 22 18 24 21 C26 18 29 17 31 20 C33 24 31 28 24 33Z" fill="${R}"/>`,
  `<circle cx="24" cy="24" r="18" fill="${G}" stroke="#8E1A1F" stroke-width="2.6"/><path ${L} d="M15 19 Q18 16 21 19 M27 19 Q30 16 33 19"/><path d="M14 26 Q24 38 34 26Z" fill="#8E1A1F"/>`,
  `<rect x="6" y="14" width="36" height="26" rx="5" fill="#fff" ${L}/><path ${L} d="M17 14 L20 9 H28 L31 14"/><circle cx="24" cy="27" r="7.5" fill="${G}" stroke="#8E1A1F" stroke-width="2.6"/><circle cx="36" cy="20" r="1.8" fill="${R}"/>`,
  `<path ${L} d="M6 14 H42 V38 H6Z" fill="#fff"/><path ${L} d="M6 14 L24 28 L42 14"/><path d="M38 4 L39.6 8.4 L44 10 L39.6 11.6 L38 16 L36.4 11.6 L32 10 L36.4 8.4Z" fill="${G}"/>`,
  `<rect x="8" y="20" width="32" height="22" rx="2" fill="${R}" stroke="#8E1A1F" stroke-width="2.6"/><rect x="5" y="14" width="38" height="8" rx="2" fill="${R}" stroke="#8E1A1F" stroke-width="2.6"/><path d="M24 14 V42" stroke="${G}" stroke-width="4"/><path d="M24 14 C18 4 10 8 14 13 M24 14 C30 4 38 8 34 13" stroke="${G}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  `<rect x="12" y="6" width="24" height="34" rx="2" fill="#fff" ${L} transform="rotate(5 24 23)"/><path d="M24 30 C17 25 15 21 17 17 C19 14 22 15 24 18 C26 15 29 14 31 17 C33 21 31 25 24 30Z" fill="${R}" transform="rotate(5 24 23)"/><path d="M10 44 H38" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`];
// every shake shows a fortune not yet seen, until all 24 have been shown
let deck = []; const nextIdx = () => { if (!deck.length) deck = FORTUNES.map((_, i) => i).sort(() => Math.random() - .5); return deck.pop(); };

/* ---------- sound ---------- */
const Sound = (() => { let ctx, on = false, m;
  const init = () => { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); m = ctx.createGain(); m.gain.value = .45; m.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };
  const tone = (f, d = .2, type = 'sine', g = .15, t0 = 0) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(m); o.start(t); o.stop(t + d + .05); };
  const noise = (d = .3, g = .2, hp = 800, lp = 8000, t0 = 0) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, n = ctx.sampleRate * d, b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), h = ctx.createBiquadFilter(), l = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = b; h.type = 'highpass'; h.frequency.value = hp; l.type = 'lowpass'; l.frequency.value = lp; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(h); h.connect(l); l.connect(a); a.connect(m); s.start(t); };
  return { init, toggle() { on = !on; return on; }, shake() { for (let i = 0; i < 6; i++) noise(.12, .07, 1500, 7000, i * .12); for (let i = 0; i < 8; i++) tone(2400 + Math.random() * 1600, .3, 'sine', .02, i * .1); },
    unroll() { noise(.45, .06, 2500, 9000); [784, 1047, 1319, 1568].forEach((f, i) => tone(f, .7, 'triangle', .06, .15 + i * .08)); } };
})();
root.addEventListener('pointerdown', Sound.init);

/* ---------- camera + layout ---------- */
const stage = $('#cfStage'), cam = { x: 0, y: 0, s: 1 }, globe = $('#cfGlobe'), btn = $('#cfShake'), copy = $('#cfCopy');
const portrait = () => root.clientWidth / root.clientHeight < 1;
function camFor(z = 1) { const vw = root.clientWidth, vh = root.clientHeight, s = Math.max(vw / SW, vh / SH) * z, cx = portrait() ? 1235 : SW / 2;
  return { s, x: Math.min(0, Math.max(vw - SW * s, vw / 2 - cx * s)), y: Math.min(0, Math.max(vh - SH * s, (vh - SH * s) * .5)) }; }
const apply = () => { stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`; placeGlobe(); };
// the globe stands on the round table (centre of the table top is at 1235, 712 in the room)
function placeGlobe() { const vw = root.clientWidth, vh = root.clientHeight; let w, bottom, cxp = cam.x + 1235 * cam.s;
  if (portrait()) {
    if (btn.parentNode !== root) { root.insertBefore(btn, $('#cfScrim')); btn.classList.add('pb'); }
    const bh = btn.offsetHeight || 52, btnTop = vh - bh - Math.max(22, vh * .035);
    btn.style.left = ((vw - btn.offsetWidth) / 2) + 'px'; btn.style.top = btnTop + 'px';
    const top = copy.offsetTop + copy.offsetHeight + 12; bottom = Math.min(cam.y + 718 * cam.s, btnTop - 18);
    w = Math.min(vw * .84, (bottom - top) * 810 / 923, 470); cxp = vw / 2;
  } else {
    if (btn.parentNode === root) { copy.appendChild(btn); btn.classList.remove('pb'); btn.style.left = btn.style.top = ''; }
    w = 520 * cam.s; bottom = cam.y + 712 * cam.s;
    const minLeft = copy.offsetLeft + copy.offsetWidth + 24; if (cxp - w / 2 < minLeft) cxp = minLeft + w / 2;
  }
  w = Math.max(150, w); root.style.setProperty('--gw', w + 'px'); const h = w * 923 / 810;
  gsap.set(globe, { x: cxp - w / 2, y: bottom - h }); }
addEventListener('resize', () => { gsap.killTweensOf(cam); Object.assign(cam, camFor()); apply(); fitInside(); });

/* ---------- the room is alive ---------- */
const live = $('#cfLive'); live.innerHTML = `<defs><radialGradient id="cg"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".95"/><stop offset=".45" stop-color="#FFB347" stop-opacity=".35"/><stop offset="1" stop-color="#FF8A1E" stop-opacity="0"/></radialGradient>
  <radialGradient id="mg"><stop offset="0" stop-color="#E8F0FF" stop-opacity=".55"/><stop offset="1" stop-color="#E8F0FF" stop-opacity="0"/></radialGradient>
  <linearGradient id="au" x1="0" x2="1"><stop offset="0" stop-color="#4CFFC4" stop-opacity="0"/><stop offset=".5" stop-color="#4CFFC4" stop-opacity=".35"/><stop offset="1" stop-color="#9A6BFF" stop-opacity="0"/></linearGradient>
  <mask id="panes" maskUnits="userSpaceOnUse" x="0" y="0" width="1875" height="839"><image href="${window.SW_MEDIA}observatory-window-mask.webp" x="0" y="0" width="1875" height="839" preserveAspectRatio="none"/></mask></defs>
  <g mask="url(#panes)"><g id="aur"></g><g id="stars"></g><g id="snowOut"></g></g>
  <circle cx="1680" cy="133" r="90" fill="url(#mg)" id="moon"/><g id="flames"></g><g id="sparks"></g>`;
for (let i = 0; i < 3; i++) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', `M${760 + i * 240} ${40 + i * 18} C${900 + i * 200} ${130 - i * 10} ${1050 + i * 160} ${10 + i * 20} ${1300 + i * 140} ${90 + i * 10}`); p.setAttribute('stroke', 'url(#au)'); p.setAttribute('stroke-width', 70); p.setAttribute('fill', 'none'); p.setAttribute('opacity', 0); p.style.mixBlendMode = 'screen'; p.style.filter = 'blur(14px)'; $('#aur').appendChild(p);
  gsap.to(p, { opacity: .9, duration: 3 + i, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: i }); gsap.to(p, { x: 40, duration: 7 + i * 2, yoyo: true, repeat: -1, ease: 'sine.inOut' }); }
gsap.to('#moon', { opacity: .6, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
for (let i = 0; i < 40; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', rnd(760, 1820)); c.setAttribute('cy', rnd(20, 300)); c.setAttribute('r', rnd(1, 2.2)); c.setAttribute('fill', '#fff'); $('#stars').appendChild(c); gsap.fromTo(c, { opacity: .15 }, { opacity: 1, duration: rnd(.8, 2), yoyo: true, repeat: -1, delay: rnd(0, 2) }); }
// snow falls outside the window only (masked to the glass panes)
setInterval(() => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', rnd(750, 1834)); c.setAttribute('cy', -6); c.setAttribute('r', rnd(1.6, 3)); c.setAttribute('fill', '#fff'); c.setAttribute('opacity', .85); $('#snowOut').appendChild(c);
  gsap.to(c, { attr: { cy: 560 }, x: rnd(-40, 40), duration: rnd(7, 11), ease: 'none', onComplete: () => c.remove() }); }, 160);
[[76, 666, 60], [1782, 628, 56], [77, 620, 30]].forEach(([x, y, r]) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r); c.setAttribute('fill', 'url(#cg)'); c.style.mixBlendMode = 'screen'; $('#flames').appendChild(c);
  gsap.to(c, { opacity: .45, scale: .88, transformOrigin: '50% 60%', duration: () => rnd(.1, .25), yoyo: true, repeat: -1, repeatRefresh: true, ease: 'sine.inOut' }); });
setInterval(() => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', 548 + rnd(-30, 30)); c.setAttribute('cy', 120 + rnd(-30, 40)); c.setAttribute('r', 10); c.setAttribute('fill', 'url(#cg)'); c.style.mixBlendMode = 'screen'; $('#sparks').appendChild(c);
  gsap.fromTo(c, { opacity: 0, scale: .3, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: .5, yoyo: true, repeat: 1, onComplete: () => c.remove() }); }, 900);

/* =====================================================================
   INSIDE THE GLOBE: five fortune chits resting in the snow.
   Shaking throws them and the snow around the glass; then it all settles.
   Physics units: glass centre 389,376, inner radius 226; drawn into the 810 x 923 globe art.
   ===================================================================== */
const cv = $('#cfInside'), cx = cv.getContext('2d'), GX = 389, GY = 376, GR = 226, FLOOR = 458, D = Math.min(2, devicePixelRatio || 1);
let k = 1; function fitInside() { const r = globe.getBoundingClientRect(); cv.width = Math.max(10, Math.round(r.width * D)); cv.height = Math.max(10, Math.round(r.height * D)); k = cv.width / 810; }
const REST = [[300, 432, -16], [395, 448, -12], [490, 438, 18], [345, 470, 14], [452, 476, -8]];
const cards = REST.map(([x, y, a]) => ({ x, y, a, vx: 0, vy: 0, va: 0 }));
let flakes = [], agitate = 0;
function drawCard(c) { const w = 104, h = 66; cx.save(); cx.translate(c.x, c.y); cx.rotate(c.a * Math.PI / 180);
  cx.shadowColor = 'rgba(20,10,30,.35)'; cx.shadowBlur = 6; cx.shadowOffsetY = 2;
  const g = cx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#FBF1DE'); g.addColorStop(1, '#EAD7B4'); cx.fillStyle = g; cx.beginPath(); cx.rect(-w / 2, -h / 2, w, h); cx.fill(); cx.shadowColor = 'transparent';
  cx.strokeStyle = '#C62A30'; cx.lineWidth = 1.8; cx.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12);
  cx.fillStyle = '#A8701F'; cx.beginPath(); cx.moveTo(0, -18); cx.lineTo(10, -3); cx.lineTo(5, -3); cx.lineTo(13, 10); cx.lineTo(-13, 10); cx.lineTo(-5, -3); cx.lineTo(-10, -3); cx.closePath(); cx.fill(); cx.fillRect(-2, 10, 4, 7); cx.restore(); }
function drift() { const g = cx.createLinearGradient(0, 440, 0, 520); g.addColorStop(0, 'rgba(244,247,255,.98)'); g.addColorStop(1, 'rgba(214,224,244,.98)'); cx.fillStyle = g;
  cx.beginPath(); cx.moveTo(150, 520); cx.bezierCurveTo(200, 476, 250, 486, 300, 482); cx.bezierCurveTo(350, 478, 380, 492, 420, 488); cx.bezierCurveTo(470, 482, 520, 478, 560, 486); cx.bezierCurveTo(600, 492, 620, 500, 630, 520); cx.closePath(); cx.fill();
  cx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 60; i++) cx.fillRect(170 + (i * 73 % 450), 494 + (i * 37 % 24), 1.4, 1.4); }
(function loop() { cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
  cx.setTransform(k / .6, 0, 0, k / .6, -243 * k, -220 * k); cx.save(); cx.beginPath(); cx.arc(GX, GY, GR, 0, Math.PI * 2); cx.clip();
  for (const c of cards) { if (agitate) { c.vy += .25; c.x += c.vx; c.y += c.vy; c.a += c.va; c.vx *= .985; c.vy *= .985; c.va *= .98; const dx = c.x - GX, dy = c.y - GY, d = Math.hypot(dx, dy), lim = GR - 48;
      if (d > lim) { const nx = dx / d, ny = dy / d, vn = c.vx * nx + c.vy * ny; c.x = GX + nx * lim; c.y = GY + ny * lim; if (vn > 0) { c.vx -= 1.7 * vn * nx; c.vy -= 1.7 * vn * ny; c.va += rnd(-6, 6); } }
      if (c.y > FLOOR) { c.y = FLOOR; c.vy *= -.35; } } }
  [...cards].sort((a, b) => a.y - b.y).forEach(drawCard);
  if (!agitate) drift();
  // snow only moves when the globe is shaken, then sinks back into the drift
  cx.fillStyle = '#fff'; for (let i = flakes.length - 1; i >= 0; i--) { const f = flakes[i]; if (agitate) { f.vx *= .97; f.vy *= .97; } else { f.vx *= .96; f.vy = Math.min(f.vy + .03, 1.2); f.life -= .006; }
    f.x += f.vx; f.y += f.vy; const dx = f.x - GX, dy = f.y - GY, d = Math.hypot(dx, dy); if (d > GR - 6) { f.x = GX + dx / d * (GR - 6); f.y = GY + dy / d * (GR - 6); f.vx *= -.5; f.vy *= -.5; }
    if (!agitate && (f.y > FLOOR + 16 || f.life <= 0)) { flakes.splice(i, 1); continue; }
    cx.globalAlpha = .9 * Math.min(1, f.life); cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.28); cx.fill(); }
  cx.globalAlpha = 1; cx.restore(); requestAnimationFrame(loop); })();

/* ---------- shake ---------- */
let busy = false;
function shake() { if (busy) return; busy = true; Sound.init(); Sound.shake(); closeScroll(true);
  agitate = 1; cards.forEach(c => { c.vx = rnd(-9, 9); c.vy = rnd(-14, -6); c.va = rnd(-14, 14); });
  flakes = Array.from({ length: 170 }, () => ({ x: GX + rnd(-GR * .8, GR * .8), y: rnd(FLOOR - 30, FLOOR + 10), r: rnd(1.2, 3.2), vx: rnd(-7, 7), vy: rnd(-11, -2), life: 1 + rnd(0, .6) }));
  gsap.timeline()
    .to(globe, { rotation: -9, x: '-=10', duration: .12, ease: 'sine.inOut' })
    .to(globe, { rotation: 9, x: '+=20', duration: .16, ease: 'sine.inOut', yoyo: true, repeat: 5, onRepeat: () => { cards.forEach(c => { c.vx += rnd(-6, 6); c.vy += rnd(-8, -2); c.va += rnd(-8, 8); }); flakes.forEach(f => { f.vx += rnd(-3, 3); f.vy += rnd(-4, 1); }); } })
    .to(globe, { rotation: 0, x: '-=10', duration: .3, ease: 'back.out(3)' })
    .add(settle);
}
function settle() { agitate = 0;
  cards.forEach((c, i) => { const [x, y, a] = REST[i]; gsap.to(c, { x, y, a: a + rnd(-6, 6), duration: rnd(1.1, 1.6), ease: 'power2.inOut' }); });
  gsap.to('#cfHalo', { opacity: 1, duration: .4, yoyo: true, repeat: 1 });
  setTimeout(openScroll, 500); }

/* ---------- the fortune scroll pops up and unrolls ---------- */
const scroll = $('#cfScroll'), sheet = $('#cfSheet'), smi = $('#cfSmi'), inner = $('#cfInner');
// slice proportions of the scroll art (1017 x 347): left roll 115, paper 796, right roll 106
let MW = 0;
function sizeScroll() { const vw = root.clientWidth, vh = root.clientHeight, land = !portrait();
  const W = land ? Math.min(720, vw - (copy.offsetLeft + copy.offsetWidth) - 60, vw * .62) : Math.min(560, vw * .94);
  const k = W / 1017, lw = 115 * k, rw = 106 * k; MW = 796 * k;
  root.style.setProperty('--fs', (land ? Math.max(18, Math.min(24, W / 30)) : Math.max(15, Math.min(19, W / 21))) + 'px'); root.style.setProperty('--ic', (land ? 46 : 36) + 'px');
  smi.style.width = MW + 'px'; smi.style.height = 'auto'; const need = inner.offsetHeight / .66;   // text stays inside the parchment
  const H = Math.max(347 * k, need); scroll.style.height = H + 'px'; smi.style.height = '100%';
  scroll.querySelector('.l').style.width = lw + 'px'; scroll.querySelector('.r').style.width = rw + 'px'; return { W, H }; }
function placeScroll() { if (scroll.style.visibility !== 'visible' && !placing) return; const vw = root.clientWidth, vh = root.clientHeight, { W, H } = sizeScroll(); let x, y;
  if (portrait()) { x = (vw - W) / 2; y = Math.max(70, (vh - H) / 2); }
  else { const left = copy.offsetLeft + copy.offsetWidth + 30; x = Math.max(left, Math.min(vw - W - 30, left + (vw - 30 - left - W) / 2)); y = (vh - H) / 2; }
  gsap.set(scroll, { x, y, width: W }); }
let placing = false;
function openScroll() { scroll.classList.remove('sw-unrolled'); const i = nextIdx(); $('#cfText').textContent = FORTUNES[i]; $('#cfIco').innerHTML = `<svg viewBox="0 0 48 48">${ICONS[i]}</svg>`;
  placing = true; placeScroll(); placing = false; gsap.set(sheet, { width: 0 }); gsap.set(inner, { opacity: 0 });
  if (portrait()) { gsap.set('#cfScrim', { visibility: 'visible' }); gsap.to('#cfScrim', { opacity: 1, duration: .35 }); }
  gsap.set(scroll, { visibility: 'visible' }); Sound.unroll();
  const r = scroll.getBoundingClientRect(), q = root.getBoundingClientRect(); FX.burst(r.left - q.left + r.width / 2, r.top - q.top + r.height / 2, 46);
  gsap.timeline({ onComplete: () => { busy = false; scroll.classList.add('sw-unrolled'); } })
    .fromTo(scroll, { scale: .25, rotation: -6, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .5, ease: 'back.out(2)', transformOrigin: '50% 50%' })   // the rolled-up scroll pops in
    .to(sheet, { width: MW, duration: 1, ease: 'power2.inOut' }, '+=.05')                                                                                   // the two rolls open sideways
    .to(inner, { opacity: 1, duration: .45 }, '-=.35')
    .fromTo('#cfIco', { scale: .4, rotation: -15 }, { scale: 1, rotation: 0, duration: .7, ease: 'elastic.out(1.2,.4)', transformOrigin: '50% 50%' }, '-=.3');
}
function closeScroll(fast) { scroll.classList.remove('sw-unrolled'); if (scroll.style.visibility !== 'visible') return; gsap.to('#cfScrim', { opacity: 0, duration: .25, onComplete: () => gsap.set('#cfScrim', { visibility: 'hidden' }) });
  gsap.to(inner, { opacity: 0, duration: .15 }); gsap.to(sheet, { width: 0, duration: fast ? .25 : .5, ease: 'power2.in' }); gsap.to(scroll, { opacity: 0, scale: .7, duration: fast ? .2 : .3, delay: fast ? .1 : .4, onComplete: () => gsap.set(scroll, { visibility: 'hidden', scale: 1 }) }); }
addEventListener('resize', () => { if (scroll.style.visibility === 'visible') { placeScroll(); gsap.set(sheet, { width: MW }); } });
btn.onclick = shake; globe.addEventListener('click', shake); $('#cfClose').onclick = () => closeScroll(); $('#cfScrim').onclick = () => closeScroll(); addEventListener('keydown', e => { if (e.key === 'Escape') closeScroll(); });
// a little nudge so people know the globe can be shaken
setInterval(() => { if (!busy && scroll.style.visibility !== 'visible') gsap.fromTo(globe, { rotation: 0 }, { rotation: 2.5, duration: .12, yoyo: true, repeat: 3, ease: 'sine.inOut' }); }, 5000);

/* ---------- sparkles ---------- */
const FX = (() => { const c = $('#cfFx'), x = c.getContext('2d'); let ps = []; const fit = () => { c.width = root.clientWidth * D; c.height = root.clientHeight * D; }; fit(); addEventListener('resize', fit);
  (function loop() { x.clearRect(0, 0, c.width, c.height); for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life -= .018; if (p.life <= 0) { ps.splice(i, 1); continue; }
      x.globalAlpha = Math.min(1, p.life); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r += .08); const s = p.s; x.beginPath(); for (let k2 = 0; k2 < 4; k2++) { x.lineTo(0, -s); x.rotate(Math.PI / 4); x.lineTo(0, -s * .3); x.rotate(Math.PI / 4); } x.fill(); x.restore(); }
    requestAnimationFrame(loop); })();
  return { burst(px, py, n = 40, cs = ['#FFE7A3', '#FFFFFF', '#E8B54A']) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(1.5, 7) * D; ps.push({ x: px * D, y: py * D, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05 * D, life: rnd(.7, 1.2), c: cs[i % cs.length], s: rnd(2, 5) * D, r: 0 }); } } };
})();

/* ---------- you are already in Santa's observatory ---------- */
Object.assign(cam, camFor(1.08)); apply(); fitInside();
document.fonts && document.fonts.ready.then(() => { apply(); fitInside(); });
gsap.to('#cfFade', { opacity: 0, duration: 1, ease: 'power1.out' });
gsap.to(cam, { ...camFor(), duration: 2.4, ease: 'power2.out', onUpdate: apply, onComplete: fitInside });
gsap.fromTo('.cf-rv', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, stagger: .1, delay: .6, ease: 'power3.out' });
gsap.fromTo('#cfInside,#cfGlobe img', { opacity: 0 }, { opacity: 1, duration: .8, delay: .4 });
$('#cfSoundBtn').onclick = () => { Sound.init(); const on = Sound.toggle(); $('#cfSoundBtn .w').style.display = on ? '' : 'none'; };
window.__cf = { shake };
})();
