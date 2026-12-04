const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], rnd = (a, b) => a + Math.random() * (b - a);
const SW = 1875, SH = 839, LIGHTS = [[1724.0, 233.0], [1827.8, 314.1], [1852.0, 298.0], [1848.6, 308.3], [1871.5, 305.0], [1871.0, 307.7], [1855.5, 310.5], [1841.0, 316.0], [1837.4, 320.9], [1830.9, 322.8], [1830.9, 328.0], [1837.0, 345.0], [1826.8, 346.8], [1822.6, 359.5], [1851.2, 375.5], [1858.1, 381.5], [1832.9, 377.7], [1749.4, 438.9], [1766.4, 448.1], [1778.3, 451.6], [1783.5, 449.0], [1810.0, 460.0], [1803.0, 462.5], [1723.7, 482.7], [1753.4, 488.0], [1770.0, 509.0], [1869.9, 524.7], [1865.5, 524.0], [1863.0, 527.5], [1865.0, 532.4], [1871.0, 532.0], [1738.5, 533.0], [1767.0, 532.7], [1811.0, 548.0], [1829.8, 579.3], [1825.0, 589.5], [1683.8, 597.0], [1824.6, 597.5], [1711.3, 601.2], [1871.2, 603.6], [1683.8, 611.2], [1705.2, 608.3], [1824.5, 609.0], [1721.5, 614.4], [1714.6, 616.5], [1706.4, 618.2]];
// Video sources go here when the AI films are ready
const VIDEOS = window.SW_CONFIG.videos;

/* ---------- sound (synthesised) ---------- */
const Sound = (() => { let ctx, on = false, m;
  const init = () => { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); m = ctx.createGain(); m.gain.value = .45; m.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };
  const tone = (f, d = .2, type = 'sine', g = .15, t0 = 0) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(m); o.start(t); o.stop(t + d + .05); };
  const noise = (d = .3, g = .2, hp = 800, lp = 8000) => { if (!ctx || !on) return; const t = ctx.currentTime, n = ctx.sampleRate * d, b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), h = ctx.createBiquadFilter(), l = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = b; h.type = 'highpass'; h.frequency.value = hp; l.type = 'lowpass'; l.frequency.value = lp; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(h); h.connect(l); l.connect(a); a.connect(m); s.start(t); };
  return { init, toggle() { on = !on; return on; }, ring() { for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { tone(1320, .045, 'triangle', .05, k * .5 + i * .042); tone(1660, .045, 'triangle', .035, k * .5 + i * .042 + .021); } },
    creak() { tone(140, .9, 'sawtooth', .02); noise(.8, .05, 200, 1200); }, pick() { tone(300, .08, 'square', .05); tone(900, .3, 'sine', .06, .06); }, chime() { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, .6, 'triangle', .08, i * .09)); } };
})();
Sound.init(); addEventListener('pointerdown', Sound.init, { once: true });

/* ---------- camera ---------- */
const stage = $('#stage'), cam = { x: 0, y: 0, s: 1 }; let camTarget = null;
const portrait = () => innerWidth / innerHeight < 1;
const applyCam = () => stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
function camFor(r) { const vw = innerWidth, vh = innerHeight, s0 = Math.max(vw / SW, vh / SH);
  let s = s0, cx = portrait() ? 960 : SW / 2, cy = SH / 2;
  if (r) { s = Math.max(s0, Math.min(vw / r.w, vh / r.h)); if (portrait()) s = Math.max(s, vw / (r.w * .9)); cx = r.x + r.w / 2; cy = r.y + r.h / 2; }
  return { s, x: Math.min(0, Math.max(vw - SW * s, vw / 2 - cx * s)), y: Math.min(0, Math.max(vh - SH * s, vh / 2 - cy * s)) }; }
function camTo(r, dur = 0, ease = 'power2.inOut') { camTarget = r; const t = camFor(r); gsap.killTweensOf(cam); if (!dur) { Object.assign(cam, t); applyCam(); return; } gsap.to(cam, { ...t, duration: dur, ease, onUpdate: applyCam }); }
addEventListener('resize', () => { gsap.killTweensOf(cam); camTo(camTarget, 0); });
const PHONE_VIEW = { x: 520, y: 250, w: 1000, h: 560 };

/* ---------- room life ---------- */
// lamp flicker + light cone + dust in the light
function lampOn() { gsap.timeline().to('#lampGlow', { opacity: .9, duration: .06 }).to('#lampGlow', { opacity: .2, duration: .08 }).to('#lampGlow', { opacity: 1, duration: .1 }).to('#lampGlow', { opacity: .5, duration: .06 }).to(['#lampGlow', '#beam'], { opacity: 1, duration: .4 })
  .add(() => gsap.to('#lampGlow', { opacity: .82, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' })); }
setInterval(() => { const m = document.createElement('i'); m.className = 'mote'; const x = rnd(700, 960), y = rnd(140, 420); m.style.left = x + 'px'; m.style.top = y + 'px'; $('#motes').appendChild(m);
  gsap.timeline({ onComplete: () => m.remove() }).to(m, { opacity: rnd(.4, .9), duration: 1.5 }).to(m, { x: rnd(-40, 40), y: rnd(20, 70), duration: 5, ease: 'none' }, 0).to(m, { opacity: 0, duration: 1.5 }, 3.5); }, 350);
// tree lights
LIGHTS.forEach(([x, y]) => { const d = document.createElement('i'); d.className = 'lt'; d.style.cssText = `left:${x}px;top:${y}px;--d:${rnd(1, 2.4).toFixed(2)}s;--dl:${rnd(0, 2).toFixed(2)}s`; $('#lights').appendChild(d); });
// cocoa steam
setInterval(() => { const p = document.createElement('i'); p.className = 'puff'; p.style.left = (205 + rnd(-4, 4)) + 'px'; p.style.top = '622px'; $('#steam').appendChild(p);
  gsap.fromTo(p, { scale: .5, opacity: .7 }, { x: rnd(-10, 10), y: -60, scale: 2.2, opacity: 0, duration: 2.6, ease: 'sine.out', onComplete: () => p.remove() }); }, 420);
// aurora + snow outside the window
gsap.to('#aur', { opacity: .55, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' }); gsap.to('#aur', { backgroundPositionX: '+=68px', duration: 8, repeat: -1, ease: 'none' });
(() => { const c = $('#winSnow'), x = c.getContext('2d'); c.width = 566 * 2; c.height = 420 * 2; const f = Array.from({ length: 70 }, () => ({ x: rnd(0, c.width), y: rnd(0, c.height), r: rnd(1.5, 4), s: rnd(.6, 1.8), w: rnd(0, 6) }));
  (function loop() { x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; for (const p of f) { p.y += p.s; p.x += Math.sin(p.w += .01) * .6; if (p.y > c.height) { p.y = -5; p.x = rnd(0, c.width); } x.globalAlpha = .75; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28); x.fill(); } requestAnimationFrame(loop); })(); })();

/* ---------- the ringing phone ---------- */
let ringing = false, ringT = null;
function ringBurst() { if (!ringing) return; Sound.ring();
  gsap.fromTo('#phone', { rotation: 0 }, { rotation: 4, duration: .05, yoyo: true, repeat: 17, ease: 'sine.inOut', onComplete: () => gsap.set('#phone', { rotation: 0 }) });
  gsap.fromTo('#phone', { y: 0 }, { y: -6, duration: .1, yoyo: true, repeat: 7, ease: 'sine.inOut' });
  for (let k = 0; k < 3; k++) { const r = document.createElement('i'); r.className = 'ring'; $('#rings').appendChild(r); gsap.fromTo(r, { scale: .7, opacity: .9 }, { scale: 2.4, opacity: 0, duration: 1.3, delay: k * .3, ease: 'power1.out', onComplete: () => r.remove() }); } }
function startRinging() { ringing = true; ringBurst(); ringT = setInterval(ringBurst, 1700); }

/* ---------- entering the room ---------- */
function enter() {                 // you are already in the room: fade up and settle in
  const t = camFor(PHONE_VIEW); Object.assign(cam, { s: t.s * 1.1, x: t.x - innerWidth * .05, y: t.y - innerHeight * .05 }); applyCam(); camTarget = PHONE_VIEW;
  gsap.to('#fadeIn', { opacity: 0, duration: 1.1, ease: 'power1.out' });
  gsap.to(cam, { ...t, duration: 2.2, ease: 'power2.out', onUpdate: applyCam });
  gsap.to('#stage', { filter: 'blur(0px) brightness(1)', duration: 1.4, ease: 'power2.out' });
  setTimeout(lampOn, 500); setTimeout(startRinging, 1100);
  gsap.to(['#backBtn', '#soundBtn'], { opacity: 1, duration: .5, delay: 1 });
  ringTimeout = setTimeout(answer, 5200);
}
let ringTimeout = null, answered = false;
function answer() {                // the call connects: the phone becomes the message button
  if (answered) return; answered = true; clearTimeout(ringTimeout); ringing = false; clearInterval(ringT); Sound.init(); Sound.pick();
  gsap.killTweensOf('#phone'); gsap.set('#phone', { rotation: 0, y: 0 });
  camTo(null, 1.6, 'power2.inOut');
  gsap.to('#scrim', { opacity: 1, duration: 1.2, delay: .3 });
  $('#page').style.pointerEvents = 'auto';
  gsap.to('.rv', { opacity: 1, y: 0, duration: .7, stagger: .09, ease: 'power3.out', delay: .55 });
  setTimeout(() => $('#nx').classList.add('show'), 2400);   // the next arrow arrives once the room has settled
  setTimeout(() => {               // fly the phone into the call-to-action
    const P = $('#phone'), from = P.getBoundingClientRect(), icon = $('#phoneIcon'), to = icon.getBoundingClientRect();
    const fly = P.querySelector('img').cloneNode(); Object.assign(fly.style, { position: 'fixed', left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', zIndex: 40, pointerEvents: 'none', filter: 'drop-shadow(0 10px 14px rgba(0,0,0,.45))' });
    document.body.appendChild(fly); gsap.set(P, { opacity: 0 });
    gsap.to(fly, { left: to.left, top: to.top, width: to.width, duration: 1.1, ease: 'power3.inOut', onComplete: () => { fly.remove(); icon.style.opacity = 1; Sound.chime();
      gsap.fromTo('.msg .ic', { scale: 1.3 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
      gsap.to('#phoneIcon', { rotation: 10, duration: .06, yoyo: true, repeat: 9, repeatDelay: 0, ease: 'sine.inOut', delay: 1.4, onComplete: () => gsap.to('#phoneIcon', { rotation: 8, duration: .06, yoyo: true, repeat: 9, repeatDelay: 2.6, ease: 'sine.inOut' }) }); } });
  }, 900);
}
$('#phone').addEventListener('click', answer);
gsap.set('.rv', { y: 18 });

/* ---------- videos ---------- */
function play(key, poster) { const p = $('#player'), v = $('#vid'); p.querySelector('.box').style.backgroundImage = poster; v.style.opacity = VIDEOS[key] ? 1 : 0;
  if (VIDEOS[key]) { v.src = VIDEOS[key]; v.play().catch(() => { }); }
  gsap.set(p, { visibility: 'visible' }); gsap.fromTo(p, { opacity: 0 }, { opacity: 1, duration: .35 }); gsap.fromTo('#player .box', { scale: .85 }, { scale: 1, duration: .5, ease: 'back.out(1.6)' }); }
function closePlayer() { const v = $('#vid'); v.pause(); gsap.to('#player', { opacity: 0, duration: .3, onComplete: () => gsap.set('#player', { visibility: 'hidden' }) }); }
$('#msgBtn').addEventListener('click', e => { e.stopPropagation(); play('main', getComputedStyle($('.main .poster')).backgroundImage); });
$('.main').addEventListener('click', () => play('main', getComputedStyle($('.main .poster')).backgroundImage));
['t1', 't2', 't3'].forEach(k => $('.' + k).addEventListener('click', () => play(k, getComputedStyle($('.' + k + ' .poster')).backgroundImage)));
$('#closeBtn').onclick = closePlayer; $('#player').addEventListener('click', e => { if (e.target.id === 'player') closePlayer(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closePlayer(); });

$('#soundBtn').onclick = () => { Sound.init(); const on = Sound.toggle(); $('#soundBtn .w').style.display = on ? '' : 'none'; };

if (location.hash === '#open') { $('#fadeIn').style.opacity = 0; gsap.set('#stage', { filter: 'none' }); gsap.set(['#lampGlow', '#beam', '#backBtn', '#soundBtn'], { opacity: 1 }); answered = false; camTo(null, 0); answer(); }
else enter();
window.__dbg = { answer, cam };
