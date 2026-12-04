(() => {
const root = document.getElementById('sd'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], rnd = (a, b) => a + Math.random() * (b - a);
const SW = 1671, SH = 941;
const TASKS = ['Answer 4,000 emails', 'Reconcile gift invoices', 'Sort the wish lists', 'Update the naughty list', 'Schedule reindeer shifts'];
// where each pose sits (fraction of its width that lines up with Santa's chair centre)
const POSE = { stress: .5, think: .5, eureka: .47, relax: .37 }, CX = 1125;

/* ---------- sound ---------- */
const Sound = (() => { let ctx, on = false, m;
  const init = () => { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); m = ctx.createGain(); m.gain.value = .45; m.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };
  const tone = (f, d = .2, type = 'sine', g = .15, t0 = 0) => { if (!ctx || !on) return; const t = ctx.currentTime + t0, o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(m); o.start(t); o.stop(t + d + .05); };
  return { init, toggle() { on = !on; return on; }, tick() { tone(1200, .08, 'triangle', .07); tone(1800, .12, 'triangle', .05, .05); }, whoosh() { tone(500, .25, 'sine', .04); tone(900, .2, 'sine', .03, .08); },
    done() { tone(1568, .25, 'triangle', .05); tone(2093, .35, 'triangle', .04, .08); }, finale() { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, .8, 'triangle', .07, i * .09)); } };
})();
root.addEventListener('pointerdown', Sound.init);

/* ---------- camera ---------- */
const scene = $('#sdScene'), stage = $('#sdStage'), cam = { x: 0, y: 0, s: 1 };
const portrait = () => root.clientWidth / root.clientHeight < 1;
function camFor(z = 1) { const vw = scene.clientWidth, vh = scene.clientHeight;
  if (portrait()) { const s = Math.max(vh / SH, vw / 560) * z; return { s, x: Math.min(0, Math.max(vw - SW * s, vw / 2 - CX * s)), y: Math.min(0, Math.max(vh - SH * s, vh * .42 - 560 * s)) }; }
  const s = Math.max(vw / SW, vh / SH) * z; return { s, x: Math.min(0, vw - SW * s), y: Math.min(0, vh - SH * s) }; }
const apply = () => { stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`; place(); };
// list + laptop sit on the desk (landscape) or side by side under Santa (portrait)
function place() { const L = $('#sdList'), P = $('#sdLap'), vw = scene.clientWidth, vh = scene.clientHeight;
  if (portrait()) { const k = Math.min((vw - 36) / 2 / 300, 1.25); L.style.transform = `translate(12px,${vh - 252 * k - 100}px) scale(${k})`; P.style.transform = `translate(${vw - 300 * k - 12}px,${vh - 226 * k - 118}px) scale(${k})`; return; }
  const ls = cam.s * .86; L.style.transform = `translate(${cam.x + 752 * cam.s}px,${cam.y + 532 * cam.s}px) scale(${ls})`; P.style.transform = `translate(${cam.x + 1356 * cam.s}px,${cam.y + 530 * cam.s}px) scale(${cam.s})`;
  // keep the copy clear of the desk scene
  const room = cam.x + 730 * cam.s - parseFloat(getComputedStyle($('#sdCopy')).left) - 30; root.style.setProperty('--cw', Math.max(300, Math.min(500, room)) + 'px'); }
addEventListener('resize', () => { gsap.killTweensOf(cam); Object.assign(cam, camFor()); apply(); });

/* ---------- Santa's moods ---------- */
$$('.sd-pose').forEach(p => { const svg = p.querySelector('svg'), vb = svg.viewBox.baseVal, w = 384 * vb.width / vb.height; p.style.width = w + 'px'; p.style.left = (CX - w * POSE[p.dataset.p]) + 'px'; });
let mood = null, moodTw = null;
function setMood(m) { if (m === mood) return; const prev = mood; mood = m; moodTw && moodTw.kill(); gsap.set('.sd-pose', { x: 0, rotation: 0, scaleY: 1 });
  $$('.sd-pose').forEach(p => p.classList.toggle('on', p.dataset.p === m)); const el = $(`.sd-pose[data-p="${m}"]`);
  if (prev) gsap.fromTo(el, { scaleY: .94, y: 6 }, { scaleY: 1, y: 0, duration: .45, ease: 'back.out(2.4)' });
  if (m === 'stress') moodTw = gsap.to(el, { x: 1.6, duration: .06, yoyo: true, repeat: -1, repeatDelay: .9, ease: 'sine.inOut' });
  else if (m === 'think') moodTw = gsap.to(el, { rotation: -1.2, transformOrigin: '50% 100%', duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  else if (m === 'eureka') moodTw = gsap.to(el, { y: -5, duration: .35, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  else moodTw = gsap.to(el, { scaleY: 1.015, transformOrigin: '50% 100%', duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' }); }
// stress sweat
setInterval(() => { if (mood !== 'stress') return; const d = document.createElement('i'); d.className = 'sd-drop'; d.style.left = (CX + rnd(-70, 70)) + 'px'; d.style.top = rnd(430, 460) + 'px'; $('#sdDrops').appendChild(d);
  gsap.timeline({ onComplete: () => d.remove() }).to(d, { opacity: .9, duration: .2 }).to(d, { y: 40, x: rnd(-14, 14), duration: .9, ease: 'power1.in' }, 0).to(d, { opacity: 0, duration: .3 }, .6); }, 700);
// cocoa steam
setInterval(() => { const p = document.createElement('i'); p.className = 'sd-steam'; p.style.left = (1406 + rnd(-4, 4)) + 'px'; p.style.top = '640px'; $('#sdSteam').appendChild(p);
  gsap.fromTo(p, { scale: .5, opacity: .6 }, { x: rnd(-8, 8), y: -55, scale: 2, opacity: 0, duration: 2.4, ease: 'sine.out', onComplete: () => p.remove() }); }, 450);

/* ---------- sparkles ---------- */
const FX = (() => { const c = $('#sdFx'), x = c.getContext('2d'), D = Math.min(2, devicePixelRatio || 1); let ps = []; const fit = () => { c.width = innerWidth * D; c.height = innerHeight * D; }; fit(); addEventListener('resize', fit);
  (function loop() { x.clearRect(0, 0, c.width, c.height); for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life -= .018; if (p.life <= 0) { ps.splice(i, 1); continue; }
      x.globalAlpha = Math.min(1, p.life); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r += .08); const s = p.s; x.beginPath(); for (let k = 0; k < 4; k++) { x.lineTo(0, -s); x.rotate(Math.PI / 4); x.lineTo(0, -s * .3); x.rotate(Math.PI / 4); } x.fill(); x.restore(); }
    requestAnimationFrame(loop); })();
  return { burst(px, py, n = 30, cs = ['#FFE7A3', '#FFFFFF', '#E8B54A']) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(1.5, 6) * D; ps.push({ x: px * D, y: py * D, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05 * D, life: rnd(.7, 1.2), c: cs[i % cs.length], s: rnd(2, 5) * D, r: 0 }); } } };
})();

/* ---------- the list -> the AI Employee queue ---------- */
const list = $('#sdTasks'), Q = $('#sdQ'), lap = $('#sdLap'); let handed = 0, finished = 0, queue = [], working = false;
TASKS.forEach((t, i) => { const b = document.createElement('button'); b.className = 'sd-task' + (i === 0 ? ' hint' : ''); b.dataset.i = i;
  b.innerHTML = `<span class="bx"><svg viewBox="0 0 30 30"><path d="M6 16 L12 22 L25 7"/></svg></span><span class="lb">${t}</span>`; list.appendChild(b); b.addEventListener('click', () => hand(b, t)); });
const CHECK = '<svg class="ck" viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="#61C38A"/><path d="M3.2 6.2 L5.2 8 L8.8 4.2" fill="none" stroke="#0B1033" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function hand(b, t) { if (b.classList.contains('done')) return; Sound.init(); Sound.tick(); b.classList.add('done'); b.classList.remove('hint');
  const nextHint = $$('.sd-task:not(.done)')[0]; nextHint && nextHint.classList.add('hint');
  gsap.to(b.querySelector('path'), { strokeDashoffset: 0, duration: .35, ease: 'power2.out' });
  handed++; setMood(handed >= 3 ? 'eureka' : 'think'); if (handed >= 2) $('#nx').classList.add('show');
  // the task slips off the list and into the laptop
  const r = b.getBoundingClientRect(), to = lap.querySelector('.scr').getBoundingClientRect(), chip = document.createElement('div'); chip.className = 'sd-chip'; chip.textContent = t; root.appendChild(chip);
  const k = $('#sdList').getBoundingClientRect().width / 290; gsap.set(chip, { left: r.left + 30 * k, top: r.top, scale: k, transformOrigin: '0 0' }); Sound.whoosh();
  const tx = to.left + to.width / 2 - chip.offsetWidth * k / 2, ty = to.top + to.height * .55;
  gsap.timeline({ onComplete: () => { chip.remove(); enqueue(t); gsap.fromTo(lap.querySelector('.glow'), { opacity: .9 }, { opacity: 0, duration: .8 }); } })
    .to(chip, { left: (r.left + tx) / 2, top: Math.min(r.top, ty) - 90, rotation: -6, duration: .45, ease: 'power1.out' })
    .to(chip, { left: tx, top: ty, rotation: 0, scale: k * .4, opacity: .2, duration: .45, ease: 'power2.in' });
}
function enqueue(t) { const row = document.createElement('div'); row.className = 'sd-q'; row.innerHTML = `<span class="t">${t}</span><span class="s">Queued</span><i class="bar"></i>`; Q.appendChild(row);
  gsap.from(row, { x: 20, opacity: 0, duration: .35, ease: 'back.out(2)' }); queue.push(row); run(); }
function run() { if (working || !queue.length) return; working = true; lap.classList.add('busy'); const row = queue.shift(); row.classList.add('work'); row.querySelector('.s').textContent = 'Working';
  gsap.to(row.querySelector('.bar'), { width: '100%', duration: 1.8, ease: 'power1.inOut', onComplete: () => {
    row.classList.remove('work'); row.classList.add('ok'); const s = row.querySelector('.s'); s.innerHTML = CHECK; s.style.textAlign = 'right'; s.style.display = 'flex'; s.style.justifyContent = 'flex-end';
    gsap.to(row.querySelector('.bar'), { opacity: 0, duration: .3 }); Sound.done(); finished++; working = false;
    if (!queue.length) lap.classList.remove('busy');
    if (finished === TASKS.length) { finale(); setTimeout(() => { const report = document.getElementById('sdCta'); if (report) report.click(); }, 1100); } else run(); } }); }
function finale() { setMood('relax'); Sound.finale(); const r = $(`.sd-pose[data-p="relax"]`).getBoundingClientRect(); FX.burst(r.left + r.width * .4, r.top + r.height * .3, 60);
  gsap.to('.sd-lamp', { opacity: 1.4, duration: .6, yoyo: true, repeat: 1 }); $('#sdCta').classList.add('big');
  gsap.to('#sdList', { y: '+=80', opacity: 0, duration: .9, ease: 'power2.in' }); }

/* ---------- entering: you are already in Santa's office ---------- */
function enter() { Object.assign(cam, camFor(1.08)); apply(); const t = camFor();
  gsap.to('#sdFade', { opacity: 0, duration: 1, ease: 'power1.out' });
  gsap.to(cam, { ...t, duration: 2.2, ease: 'power2.out', onUpdate: apply });
  setMood('stress');
  gsap.fromTo('.sd-rv', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, stagger: .1, delay: .7, ease: 'power3.out' });
  gsap.fromTo(['#sdList', '#sdLap'], { opacity: 0 }, { opacity: 1, duration: .6, stagger: .15, delay: 1.1 });
  gsap.to('.sd-lamp', { opacity: .75, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
}
$('#sdSoundBtn').onclick = () => { Sound.init(); const on = Sound.toggle(); $('#sdSoundBtn .w').style.display = on ? '' : 'none'; };
enter();
window.__sd = { hand: i => $$('.sd-task')[i].click(), cam };
})();
