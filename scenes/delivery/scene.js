(() => {
const root = document.getElementById('sp'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], rnd = (a, b) => a + Math.random() * (b - a);
const NS = 'http://www.w3.org/2000/svg', SW = 1875, SH = 839;
const LIGHTS = [[195.9, 4.2], [1340.5, 1.2], [1400.8, 10.6], [1054.5, 18.0], [1054.2, 24.0], [1582.7, 32.8], [843.8, 33.3], [853.6, 33.6], [1801.0, 29.0], [1814.0, 35.6], [1822.3, 39.3], [1708.2, 43.1], [445.2, 44.5], [1709.2, 43.2], [954.9, 50.5], [1709.5, 50.0], [1750.5, 60.7], [1218.0, 82.5], [312.5, 77.0], [1293.8, 76.9], [1823.5, 82.0], [1318.5, 78.0], [1342.5, 79.0], [1363.0, 80.0], [1382.5, 81.0], [1407.7, 86.3], [313.5, 91.0], [1789.5, 90.5], [1799.5, 91.0], [121.5, 98.5], [519.1, 100.9], [122.8, 109.5], [217.0, 105.0], [1036.0, 103.5], [1218.0, 106.0], [641.7, 111.3], [1248.5, 106.5], [130.0, 112.5], [1426.0, 139.0], [217.0, 141.5], [1829.3, 149.5], [760.5, 152.5], [1287.0, 151.0], [61.6, 155.4], [139.3, 155.8], [1294.5, 152.0], [1312.0, 153.0], [1324.5, 154.0], [1336.0, 155.0], [1346.5, 156.0], [1360.5, 157.0], [131.0, 162.6], [988.5, 159.0], [1372.5, 158.0], [1383.5, 159.0], [979.5, 163.5], [1396.0, 160.0], [1407.9, 165.6], [1822.0, 163.0], [72.5, 168.3], [120.2, 165.2], [140.8, 167.6], [1272.0, 170.0], [95.5, 169.0], [156.1, 171.4], [1802.5, 172.0], [219.1, 184.1], [84.2, 179.4], [1256.0, 176.7], [1768.5, 181.8], [1774.5, 184.0], [1790.5, 186.0], [1799.0, 187.0], [1810.5, 188.4], [1823.5, 190.0], [1132.4, 200.1], [1271.6, 217.4], [214.0, 224.0], [151.6, 222.2], [79.3, 228.3], [1751.4, 225.0], [753.5, 228.5], [899.4, 226.8], [888.5, 228.0], [1151.4, 229.4], [1467.4, 229.0], [899.5, 234.0], [118.7, 238.8], [861.5, 234.5], [1013.5, 235.0], [1292.5, 237.5], [1183.9, 237.6], [46.9, 240.1], [962.2, 241.9], [990.3, 241.7], [35.6, 245.7], [183.9, 244.2], [981.8, 244.5], [1299.5, 243.5], [168.3, 248.6], [835.5, 247.0], [153.2, 255.8], [1275.9, 264.3], [1586.2, 254.2], [897.5, 263.0], [915.3, 268.7], [611.8, 270.4], [798.0, 279.0], [1265.0, 279.5], [1572.1, 280.8], [1570.0, 281.5], [581.0, 284.0], [573.5, 290.0], [1268.6, 289.8], [8.3, 292.8], [584.2, 294.2], [23.0, 298.2]], GAUGES = [[897, 300, 30, "d", "#FEDF9D"], [1253, 81, 22, "c", "#FFEDAC"], [1256, 151, 26, "c", "#5E4938"], [1517, 545, 18, "c", "#F6E5A6"], [1582.5, 558.7, 17, "c", "#FAD290"], [1648, 571, 17, "c", "#973E1F"], [1800, 61, 26, "c", "#F3DC9A"], [1800, 141, 26, "c", "#CDA96F"]], RIV = {"front": [[425.5, 582.5], [457.5, 596.5], [496.5, 607.5], [535.5, 619.5], [578.5, 627.5], [620.5, 635.5], [661.5, 640.5], [702.5, 648.5], [744.5, 653.5], [787.5, 659.5], [834.5, 667.5], [881.5, 671.5], [931.5, 676.5], [941.5, 495.5], [983.5, 679.5], [1037.5, 681.5], [1089.5, 682.5], [1142.5, 682.5], [1192.5, 681.5], [1241.5, 678.5], [1288.5, 673.5]], "back": [[979, 493], [940, 495], [904, 497], [870, 498], [833, 500], [794, 502], [758, 505], [623, 522]]};
const live = $('#spLive'), mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); (parent || live).appendChild(e); return e; };

/* ---------- sound ---------- */
const Sound = (() => { let ctx, on = false, m;
  const init = () => { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); m = ctx.createGain(); m.gain.value = .45; m.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };
  const tone = (f, d = .2, type = 'sine', g = .15, t0 = 0, f2) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(m); o.start(t); o.stop(t + d + .05); };
  const noise = (d = .3, g = .2, hp = 800, lp = 8000) => { if (!ctx || !on) return; const t = ctx.currentTime, n = ctx.sampleRate * d, b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), h = ctx.createBiquadFilter(), l = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = b; h.type = 'highpass'; h.frequency.value = hp; l.type = 'lowpass'; l.frequency.value = lp; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(h); h.connect(l); l.connect(a); a.connect(m); s.start(t); };
  return { init, toggle() { on = !on; return on; }, boom() { noise(.5, .16, 400, 6000); [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, .6, 'triangle', .07, i * .06)); },
    pull() { noise(.35, .08, 2000, 9000); }, open() { tone(523, .3, 'triangle', .08); [784, 1047, 1319, 1568, 2093].forEach((f, i) => tone(f, .7, 'triangle', .07, .1 + i * .07)); }, tick() { tone(1500, .06, 'triangle', .04); } };
})();
root.addEventListener('pointerdown', Sound.init);

/* ---------- camera ---------- */
const stage = $('#spStage'), cam = { x: 0, y: 0, s: 1 };
function camFor(z = 1) { const vw = root.clientWidth, vh = root.clientHeight, s = Math.max(vw / SW, vh / SH) * z, cx = vw / vh < 1 ? 1080 : SW / 2;
  return { s, x: Math.min(0, Math.max(vw - SW * s, vw / 2 - cx * s)), y: Math.min(0, Math.max(vh - SH * s, (vh - SH * s) * .5)) }; }
const apply = () => stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
addEventListener('resize', () => { gsap.killTweensOf(cam); Object.assign(cam, camFor()); apply(); if (santaIn && !opened) placeTag(); });

/* =====================================================================
   THE FACTORY AT WORK (coded on top of the illustration)
   ===================================================================== */
live.innerHTML = `<defs>
  <radialGradient id="glw"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".95"/><stop offset=".5" stop-color="#FFB347" stop-opacity=".35"/><stop offset="1" stop-color="#FF8A1E" stop-opacity="0"/></radialGradient>
  <radialGradient id="fire"><stop offset="0" stop-color="#FFF1B0" stop-opacity=".75"/><stop offset=".6" stop-color="#FFB040" stop-opacity=".25"/><stop offset="1" stop-color="#FF8A1E" stop-opacity="0"/></radialGradient>
  <radialGradient id="face"><stop offset="0" stop-color="#FFF4CF"/><stop offset="1" stop-color="#F6DFA2"/></radialGradient>
  <clipPath id="beltClip"><rect width="1875" height="839"/></clipPath></defs>
  <g id="fires"></g><g id="lamps"></g><g id="lights"></g><g id="gears"></g><g id="dials"></g>
  <g clip-path="url(#beltClip)"><g id="back"></g><g id="front"></g><g id="lower"></g></g><g id="chase"></g>`;
// furnace mouths flicker
[[925, 470, 120], [1262, 570, 110], [1612, 670, 130]].forEach(([x, y, r]) => { const c = mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .8, fill: 'url(#fire)', style: 'mix-blend-mode:screen' }, $('#fires'));
  gsap.to(c, { opacity: .45, duration: () => rnd(.18, .4), yoyo: true, repeat: -1, ease: 'sine.inOut', repeatRefresh: true }); });
// ceiling lamps
[[313, 78], [847, 88]].forEach(([x, y]) => { const c = mk('circle', { cx: x, cy: y, r: 90, fill: 'url(#glw)', style: 'mix-blend-mode:screen', opacity: .8 }, $('#lamps')); gsap.to(c, { opacity: .5, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });
// string lights twinkle
LIGHTS.forEach(([x, y]) => { const c = mk('circle', { cx: x, cy: y, r: 9, fill: 'url(#glw)', style: 'mix-blend-mode:screen' }, $('#lights')); gsap.fromTo(c, { opacity: .2 }, { opacity: 1, duration: rnd(.5, 1.2), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: rnd(0, 1.5) }); });
// the three cream gears turn
function gearPath(r, n) { const ri = r * .82, pts = []; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, rr = (i % 4 === 1 || i % 4 === 2) ? r : ri; pts.push((Math.cos(a) * rr).toFixed(2) + ' ' + (Math.sin(a) * rr).toFixed(2)); } return 'M' + pts.join(' L') + 'Z'; }
[[1581, 246, 32, 12, 1], [1819, 322, 41, 14, -1], [1751, 445, 38, 13, 1]].forEach(([x, y, r, n, d]) => { const g = mk('g', { transform: `translate(${x} ${y})` }, $('#gears')), w = mk('g', {}, g);
  let sp = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sp += `M${(Math.cos(a) * r * .2).toFixed(1)} ${(Math.sin(a) * r * .2).toFixed(1)} L${(Math.cos(a) * r * .66).toFixed(1)} ${(Math.sin(a) * r * .66).toFixed(1)} `; }
  w.innerHTML = `<path d="${gearPath(r, n)}" fill="#F3DFBF" stroke="#4A3326" stroke-width="2.4" stroke-linejoin="round"/><circle r="${r * .7}" fill="#3A2A26" stroke="#4A3326" stroke-width="2"/><circle r="${r * .66}" fill="none" stroke="#F3DFBF" stroke-width="${r * .08}"/><path d="${sp}" stroke="#F3DFBF" stroke-width="${r * .09}" stroke-linecap="round"/><circle r="${r * .22}" fill="#F3DFBF" stroke="#4A3326" stroke-width="1.6"/>`;
  gsap.to(w, { rotation: 360 * d, svgOrigin: '0 0', duration: 6 * r / 32, repeat: -1, ease: 'none' }); });
// every gauge needle moves
GAUGES.forEach(([x, y, r, k], i) => { const g = mk('g', { transform: `translate(${x} ${y})` }, $('#dials'));
  if (k === 'd') { g.innerHTML = `<path d="M-23 0 A23 23 0 0 1 23 0Z" fill="url(#face)"/><g class="nd"><path d="M-2.4 0 L0 -22 L2.4 0Z" fill="#2B2320"/></g><circle r="3.6" fill="#2B2320"/>`; }
  else { const c = r * .7; g.innerHTML = `<circle r="${c}" fill="url(#face)"/><g class="nd"><path d="M-${r * .07} 0 L0 -${r * .62} L${r * .07} 0Z" fill="#2B2320"/><path d="M0 0 L0 ${r * .18}" stroke="#2B2320" stroke-width="${r * .08}"/></g><circle r="${r * .12}" fill="#2B2320"/>`; }
  const n = g.querySelector('.nd'); const a0 = k === 'd' ? -70 : rnd(-140, -40), a1 = k === 'd' ? 60 : a0 + rnd(60, 150);
  gsap.fromTo(n, { rotation: a0, svgOrigin: '0 0' }, { rotation: a1, svgOrigin: '0 0', duration: rnd(1.1, 2.4), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: i * .25 }); });
// belt studs light up in a running chase, so the belts read as moving
const chaseList = [...RIV.back, ...RIV.front].map(([x, y]) => mk('circle', { cx: x, cy: y, r: 10, fill: 'url(#glw)', style: 'mix-blend-mode:screen', opacity: 0 }, $('#chase')));
gsap.to(chaseList, { keyframes: [{ opacity: 1, duration: .18 }, { opacity: 0, duration: .5 }], stagger: { each: .09, repeat: -1 }, ease: 'sine.inOut' });

/* ---------- gifts riding the real belts ---------- */
const GC = [[['#C62A30', '#9E1A20', '#E0464B'], ['#F2C25A', '#B9852A']], [['#2F7D4F', '#1F5A38', '#3F9563'], ['#F2C25A', '#B9852A']], [['#FCE6C0', '#E2C08A', '#FFF4DC'], ['#D8262E', '#A51C22']]];
function gift25(w, h, c, r, star) { const d = w * .5, sx = d * .55, sy = d * .32;
  let st = ''; if (star) for (let i = 0; i < 5; i++) st += `<path d="M${w * (.12 + i * .17)} ${-h * (.3 + (i % 2) * .3)} l2.4 5 5 .6 -3.8 3.4 1.2 5 -4.8 -2.6 -4.8 2.6 1.2 -5 -3.8 -3.4 5 -.6Z" fill="${r[0]}" opacity=".9" transform="translate(-2 -8) scale(.8)"/>`;
  return `<ellipse cx="${w / 2 + sx / 2}" cy="2" rx="${w * .62}" ry="${w * .09}" fill="#1A0D12" opacity=".35"/>
    <path d="M0 0 V${-h} H${w} V0Z" fill="${c[0]}"/><path d="M${w} 0 V${-h} L${w + sx} ${-h - sy} V${-sy}Z" fill="${c[1]}"/><path d="M0 ${-h} L${sx} ${-h - sy} H${w + sx} L${w} ${-h}Z" fill="${c[2]}"/>${st}
    <rect x="${w * .42}" y="${-h}" width="${w * .16}" height="${h}" fill="${r[0]}"/><path d="M${w * .42} ${-h} L${w * .42 + sx} ${-h - sy} H${w * .58 + sx} L${w * .58} ${-h}Z" fill="${r[0]}"/>
    <path d="M${w} ${-h * .55} L${w + sx} ${-h * .55 - sy} V${-h * .55 - sy + h * .15} L${w} ${-h * .4}Z" fill="${r[1]}"/>
    <g transform="translate(${w / 2 + sx / 2} ${-h - sy / 2})"><path d="M0 0 C${-w * .12} ${-w * .28} ${-w * .42} ${-w * .22} ${-w * .34} ${-w * .05} C${-w * .27} ${w * .04} ${-w * .1} ${w * .02} 0 0Z M0 0 C${w * .12} ${-w * .28} ${w * .42} ${-w * .22} ${w * .34} ${-w * .05} C${w * .27} ${w * .04} ${w * .1} ${w * .02} 0 0Z" fill="${r[0]}" stroke="${r[1]}" stroke-width="1.6"/><ellipse rx="${w * .07}" ry="${w * .06}" fill="${r[1]}"/></g>`; }
const P1 = [[990, 452, .7], [900, 458, .72], [800, 466, .74], [700, 478, .76], [610, 492, .8], [530, 512, .84], [472, 540, .88], [452, 572, .92], [482, 598, .95], [560, 612, .97], [680, 622, 1], [800, 632, 1], [930, 640, 1], [1060, 640, 1], [1180, 634, .98], [1262, 628, .96]];
const P2 = [[1760, 700, .78], [1700, 704, .8], [1620, 714, .84], [1520, 738, .9], [1420, 768, .96], [1320, 806, 1.02], [1220, 850, 1.08], [1120, 900, 1.12]];
function lengths(P) { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
const L1 = lengths(P1), L2 = lengths(P2);
function at(P, L, t) { const d = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1]); const a = P[i - 1], b = P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
let gN = 0;
function launch(which, t0 = 0) { const P = which ? P2 : P1, L = which ? L2 : L1, w = which ? 86 : 96, h = w * (.74 + (gN % 3) * .07), col = GC[gN % GC.length], star = gN % 2 === 0; gN++;
  const g = document.createElementNS(NS, 'g'); g.innerHTML = gift25(w, h, col[0], col[1], star); $(which ? '#lower' : (t0 > .42 ? '#front' : '#back')).appendChild(g);
  const o = { t: t0 }, dur = (which ? 9 : 16) * (1 - t0); let moved = t0 > .42;
  const draw = () => { const [x, y, s] = at(P, L, o.t); g.setAttribute('transform', `translate(${x - w * s * .55} ${y}) scale(${s})`); g.setAttribute('opacity', Math.min(1, o.t / .07, (1 - o.t) / .1)); if (!which && !moved && o.t > .42) { moved = true; $('#front').appendChild(g); } };
  draw(); gsap.to(o, { t: 1, duration: dur, ease: 'none', onUpdate: draw, onComplete: () => g.remove() }); }
// evenly spaced, and the belts are already full when you arrive
const GAP1 = 2.7, GAP2 = 3.1;
for (let t = 0; t < 1; t += GAP1 / 16) launch(0, t);
for (let t = 0; t < 1; t += GAP2 / 9) launch(1, t);
setInterval(() => launch(0), GAP1 * 1000); setInterval(() => launch(1), GAP2 * 1000);

/* ---------- sparkles & confetti ---------- */
const FX = (() => { const c = $('#spFx'), x = c.getContext('2d'), D = Math.min(2, devicePixelRatio || 1); let ps = []; const fit = () => { c.width = root.clientWidth * D; c.height = root.clientHeight * D; }; fit(); addEventListener('resize', fit);
  (function loop() { x.clearRect(0, 0, c.width, c.height); for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .99; p.life -= p.dl; if (p.life <= 0) { ps.splice(i, 1); continue; }
      x.globalAlpha = Math.min(1, p.life); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r += p.vr);
      if (p.rect) x.fillRect(-p.s, -p.s * .45, p.s * 2, p.s * .9); else { const s = p.s; x.beginPath(); for (let k = 0; k < 4; k++) { x.lineTo(0, -s); x.rotate(Math.PI / 4); x.lineTo(0, -s * .3); x.rotate(Math.PI / 4); } x.fill(); } x.restore(); }
    requestAnimationFrame(loop); })();
  return { burst(px, py, n = 40, cs = ['#FFE7A3', '#FFFFFF', '#E8B54A']) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(2, 8) * D; ps.push({ x: px * D, y: py * D, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05 * D, life: rnd(.7, 1.3), dl: .018, c: cs[i % cs.length], s: rnd(2, 6) * D, r: 0, vr: .08 }); } },
    confetti(px, py, n = 160) { const cs = ['#C62A30', '#F2C25A', '#2F8A4F', '#FFFFFF', '#3A6BC8', '#FF9AA2']; for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(4, 15) * D; ps.push({ x: px * D, y: py * D, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * D, g: .22 * D, life: rnd(1.2, 2), dl: .009, c: cs[i % cs.length], s: rnd(3, 7) * D, r: rnd(0, 6), vr: rnd(-.2, .2), rect: Math.random() < .7 }); } } };
})();

/* ---------- Santa arrives with the gift (confetti pop) ---------- */
const santa = $('#spSanta'), sv = santa.querySelector('svg'), tag = $('#spTag'), hold = $('#cgHold');
const A = { x: 478, y: 712 }, B = { x: 930, y: 586 }, REST = { x: 704, y: 700 };   // ribbon from the bow to Santa's hand; tag hangs from its middle
let P = { ...REST }, santaIn = false, opened = false, pulling = null, swingTw = null;
const toScreen = (x, y) => { const p = sv.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(sv.getScreenCTM()); return [q.x, q.y]; };
const toSvg = (x, y) => { const p = sv.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(sv.getScreenCTM().inverse()); return [q.x, q.y]; };
function drawRibbon() { const cx = 2 * P.x - (A.x + B.x) / 2, cy = 2 * P.y - (A.y + B.y) / 2; hold.setAttribute('d', `M${A.x} ${A.y} Q${cx} ${cy} ${B.x} ${B.y}`); placeTag(); }
function placeTag() { const r = root.getBoundingClientRect(), [x, y] = toScreen(P.x, P.y); gsap.set(tag, { x: x - r.left - tag.offsetWidth / 2, y: y - r.top - 2 }); }
function arriveSanta() { santaIn = true; $('#spDim').classList.add('on'); gsap.set(santa, { visibility: 'visible', xPercent: -50 });
  gsap.fromTo(santa, { opacity: 0 }, { opacity: 1, duration: .25 }); gsap.fromTo(santa, { yPercent: 55, scale: .9 }, { yPercent: 0, scale: 1, duration: .95, ease: 'back.out(1.4)', transformOrigin: '50% 100%',
    onStart: () => setTimeout(() => { const r = santa.getBoundingClientRect(), q = root.getBoundingClientRect(); Sound.boom(); FX.confetti(r.left - q.left + r.width / 2, r.top - q.top + r.height * .45, 200); FX.burst(r.left - q.left + r.width / 2, r.top - q.top + r.height * .45, 50); gsap.fromTo('#spFlash', { opacity: 0 }, { opacity: .4, duration: .08, yoyo: true, repeat: 1 }); }, 350),
    onComplete: () => { drawRibbon(); gsap.set(tag, { visibility: 'visible' }); gsap.fromTo(tag, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .55, ease: 'back.out(2)', onComplete: () => { tag.classList.add('glow'); swing(); } });
      gsap.to(santa, { y: -5, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut', onUpdate: () => { if (!pulling && !opened) placeTag(); } }); } }); }
function swing() { swingTw && swingTw.kill(); swingTw = gsap.to(tag, { rotation: 5, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 0' }); }

/* ---------- pull the ribbon ---------- */
tag.addEventListener('pointerdown', e => { if (opened || !santaIn) return; e.preventDefault(); Sound.init(); swingTw && swingTw.kill(); gsap.set(tag, { rotation: 0 }); tag.classList.remove('glow');
  pulling = { sx: e.clientX, sy: e.clientY, moved: false }; try { tag.setPointerCapture(e.pointerId); } catch (er) { } });
addEventListener('pointermove', e => { if (!pulling) return; if (Math.hypot(e.clientX - pulling.sx, e.clientY - pulling.sy) > 6) pulling.moved = true;
  const [u, v] = toSvg(e.clientX, e.clientY + 2); P = { x: u, y: v }; const d = Math.hypot(u - REST.x, v - REST.y);
  $('#cgBow').setAttribute('transform', `translate(470 712) scale(${Math.max(1.05, 1.45 - d / 700)})`); drawRibbon();
  if (d > 260) { pulling = null; untie(); } });
addEventListener('pointerup', () => { if (!pulling) return; const p = pulling; pulling = null; if (!p.moved) { autoPull(); return; }
  gsap.to(P, { x: REST.x, y: REST.y, duration: .5, ease: 'back.out(2)', onUpdate: () => { $('#cgBow').setAttribute('transform', 'translate(470 712) scale(1.45)'); drawRibbon(); }, onComplete: () => { swing(); tag.classList.add('glow'); } }); });
function autoPull() { gsap.to(P, { x: REST.x + 60, y: REST.y + 240, duration: .5, ease: 'power2.in', onUpdate: () => { $('#cgBow').setAttribute('transform', 'translate(470 712) scale(1.15)'); drawRibbon(); }, onComplete: untie }); }
function untie() { if (opened) return; opened = true; Sound.pull(); gsap.killTweensOf(santa); swingTw && swingTw.kill();
  const center = () => { const r = santa.getBoundingClientRect(), q = root.getBoundingClientRect(), [x, y] = toScreen(495, 760); return [x - q.left, y - q.top]; };
  gsap.timeline()
    .to(tag, { opacity: 0, y: '+=40', duration: .3 }, 0)
    .to(hold, { opacity: 0, duration: .25 }, .05).to('#cgDangle', { opacity: 1, duration: .25 }, .05)
    .to('#cgBow .lp', { scaleX: .05, svgOrigin: '0 0', duration: .35, ease: 'power2.in' }, 0).to('#cgBow', { opacity: 0, duration: .2 }, .3)
    .to('.cgRib', { opacity: 0, duration: .35 }, .25)
    .to('#cgBox', { rotation: -2, svgOrigin: '495 1000', duration: .07, yoyo: true, repeat: 5 }, .45)
    .add(() => { Sound.open(); const [x, y] = center(); FX.confetti(x, y, 220); FX.burst(x, y, 70); }, .85)
    .to('#cgLid', { x: 140, y: -560, rotation: 26, svgOrigin: '495 760', opacity: 0, duration: .85, ease: 'power2.out' }, .85)
    .to('#cgLight', { opacity: 1, duration: .4 }, .85)
    .to(santa, { y: -24, duration: .22, yoyo: true, repeat: 1, ease: 'power2.out' }, .9)   // the same Santa, a happy little bounce
    .add(openCard, 1.5);
}
/* ---------- the checklist pops out of the box ---------- */
function openCard() { const C = $('#spCard');
  gsap.set('#spScrim', { visibility: 'visible' }); gsap.to('#spScrim', { opacity: 1, duration: .5 });
  gsap.set(C, { visibility: 'visible', xPercent: -50, yPercent: -50 });
  gsap.fromTo(C, { y: 170, scale: .3, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .9, ease: 'back.out(1.4)' });
  gsap.set('.sp-badge .tk', { strokeDashoffset: 24 }); gsap.to('.sp-badge .tk', { strokeDashoffset: 0, duration: .3, stagger: .25, delay: .8, onStart: () => Sound.tick() });
  setTimeout(() => $('#nx').classList.add('show'), 1200); }
function closeCard() { gsap.to('#spScrim', { opacity: 0, duration: .35, onComplete: () => gsap.set('#spScrim', { visibility: 'hidden' }) }); gsap.to('#spCard', { scale: .85, opacity: 0, duration: .35, onComplete: () => gsap.set('#spCard', { visibility: 'hidden' }) }); }
$('#spClose').onclick = closeCard; $('#spScrim').onclick = closeCard; santa.addEventListener('click', () => { if (opened) openCard(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });

/* ---------- you are already standing in the factory ---------- */
Object.assign(cam, camFor(1.08)); apply();
gsap.to('#spFade', { opacity: 0, duration: 1, ease: 'power1.out' });
gsap.to(cam, { ...camFor(), duration: 2.6, ease: 'power2.out', onUpdate: apply });
setTimeout(arriveSanta, 2700);
$('#spSoundBtn').onclick = () => { Sound.init(); const on = Sound.toggle(); $('#spSoundBtn .w').style.display = on ? '' : 'none'; };
window.__sp = { autoPull, openCard };
})();
