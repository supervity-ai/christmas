/* ============ ELVES: a small living layer for Santa's village ============
   Self-contained: needs GSAP (already on the page) and the elves container div inside #stage.
   All positions are in stage units (1877 x 1056), so the elves scale and pan with the village.
   pointer-events are off: every existing hotspot, tag and interaction works exactly as before. */
(() => {
  const L = document.getElementById('elves'); if (!L || !window.gsap) return;
  const R = (a, b) => a + Math.random() * (b - a);
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the elf (cone-hat style from the reference) ---------- */
  const LOOKS = [
    { belt: '#1E4D4A', dot: '#3FA8A0', legA: '#2FA3A3', legB: '#E9F6F4', arm: '#2FA3A3' },
    { belt: '#5A2E18', dot: '#E58A2E', legA: '#E58A2E', legB: '#6B3A1F', arm: '#8A4A22' },
    { belt: '#123B3A', dot: '#43B9AE', legA: '#2F8F6B', legB: '#E8F4EC', arm: '#2F8F6B' },
    { belt: '#2B2F5A', dot: '#8AA2DF', legA: '#5C76C9', legB: '#EAF0FF', arm: '#5C76C9' },
  ];
  let uid = 0;
  function makeElf(h, look, extra = '', front = '') {
    const k = ++uid, c = LOOKS[look % LOOKS.length];
    const el = document.createElement('div'); el.className = 'elf';
    el.innerHTML = `<svg viewBox="-34 -80 68 84" width="${h * 68 / 84}" height="${h}" overflow="visible">
      <defs><linearGradient id="eb${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8392F"/><stop offset="1" stop-color="#B81E1A"/></linearGradient></defs>
      <ellipse class="sh" cx="0" cy="1" rx="15" ry="3.2" fill="rgba(8,16,60,.38)"/>
      <g class="flip">
        <g class="legL"><line x1="-5" y1="-15" x2="-5" y2="-2" stroke="${c.legA}" stroke-width="3.6" stroke-linecap="round"/><line x1="-5" y1="-13" x2="-5" y2="-3" stroke="${c.legB}" stroke-width="3.6" stroke-dasharray="2 2.4"/><ellipse cx="-6" cy="-1" rx="3.4" ry="2" fill="#F3B2A6"/></g>
        <g class="legR"><line x1="5" y1="-15" x2="5" y2="-2" stroke="${c.legA}" stroke-width="3.6" stroke-linecap="round"/><line x1="5" y1="-13" x2="5" y2="-3" stroke="${c.legB}" stroke-width="3.6" stroke-dasharray="2 2.4"/><ellipse cx="6" cy="-1" rx="3.4" ry="2" fill="#F3B2A6"/></g>
        <g class="bod">
          <g class="armL"><line x1="-10" y1="-30" x2="-19" y2="-20" stroke="${c.arm}" stroke-width="2.8" stroke-linecap="round"/><circle cx="-19.5" cy="-19.5" r="2.4" fill="#F3B2A6"/></g>
          <path d="M-18 -13 L18 -13 L3.2 -64 Q0 -68 -3.2 -64 Z" fill="url(#eb${k})"/>
          <path d="M1 -65 L18 -13 L8 -13 Z" fill="#8E1512" opacity=".35"/>
          <path class="tip" d="M0 -65 Q9 -75 15 -66" fill="none" stroke="#C9241F" stroke-width="4.4" stroke-linecap="round"/>
          <circle class="pom" cx="16" cy="-64" r="3.6" fill="#F4F6FF"/>
          <path d="M-8.5 -42 L-19 -49 L-10 -36 Z" fill="#F3B2A6"/><path d="M-10 -41 L-16 -45.5 L-10.5 -38 Z" fill="#E98C8C"/>
          <path d="M8.5 -42 L19 -49 L10 -36 Z" fill="#F3B2A6"/><path d="M10 -41 L16 -45.5 L10.5 -38 Z" fill="#E98C8C"/>
          <rect x="-9.5" y="-47" width="19" height="15" rx="6" fill="#F6C3B6"/>
          <circle cx="-6" cy="-37" r="2.1" fill="#F29A9A" opacity=".7"/><circle cx="6" cy="-37" r="2.1" fill="#F29A9A" opacity=".7"/>
          <g class="eyes"><circle cx="-3.4" cy="-41.5" r="1.35" fill="#1B1B2E"/><circle cx="3.4" cy="-41.5" r="1.35" fill="#1B1B2E"/></g>
          <circle cx="0" cy="-38.8" r="1.6" fill="#E7716F"/>
          <path d="M-3 -35.6 Q0 -33 3 -35.6" fill="none" stroke="#6B2A2A" stroke-width="1.1" stroke-linecap="round"/>
          <rect x="-15.2" y="-25" width="30.4" height="5" fill="${c.belt}"/>
          ${[-10, -5, 5, 10].map(x => `<circle cx="${x}" cy="-22.5" r="1.3" fill="${c.dot}"/>`).join('')}
          <rect x="-2.6" y="-25.6" width="5.2" height="6.2" rx="1" fill="none" stroke="#E9C46A" stroke-width="1.3"/>
          <g class="armR"><line x1="10" y1="-30" x2="19" y2="-20" stroke="${c.arm}" stroke-width="2.8" stroke-linecap="round"/><circle cx="19.5" cy="-19.5" r="2.4" fill="#F3B2A6"/>${extra}</g>${front}
        </g>
      </g></svg>`;
    L.appendChild(el);
    const q = s => el.querySelector(s);
    const e = { el, flipG: q('.flip'), bod: q('.bod'), legL: q('.legL'), legR: q('.legR'), armL: q('.armL'), armR: q('.armR'), eyes: q('.eyes'), tip: q('.tip'), pom: q('.pom'), x: 0, y: 0, dir: 1 };
    gsap.set(el, { xPercent: -50, yPercent: -95 });
    // stepping legs + a little bounce; played only while walking
    e.walk = gsap.timeline({ repeat: -1, paused: true })
      .to(e.legL, { rotation: 24, svgOrigin: '-5 -15', duration: .17, ease: 'sine.inOut' }, 0).to(e.legR, { rotation: -24, svgOrigin: '5 -15', duration: .17, ease: 'sine.inOut' }, 0)
      .to(e.bod, { y: -1.6, rotation: 3, svgOrigin: '0 -14', duration: .17, ease: 'sine.inOut' }, 0)
      .to(e.legL, { rotation: -24, svgOrigin: '-5 -15', duration: .17, ease: 'sine.inOut' }, .17).to(e.legR, { rotation: 24, svgOrigin: '5 -15', duration: .17, ease: 'sine.inOut' }, .17)
      .to(e.bod, { y: -1.6, rotation: -3, svgOrigin: '0 -14', duration: .17, ease: 'sine.inOut' }, .17)
      .to(e.bod, { y: 0, duration: .085 }, .255);
    // hat pom bobs and eyes blink on their own
    if (!still) gsap.to(e.pom, { y: 1.2, duration: .6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: R(0, .6) });
    if (!still) (function blink() { gsap.to(e.eyes, { scaleY: .1, svgOrigin: '0 -41.5', duration: .06, yoyo: true, repeat: 1, delay: R(2, 5), onComplete: blink }); })();
    return e;
  }
  const place = (e, x, y) => { e.x = x; e.y = y; gsap.set(e.el, { x, y }); };
  const face = (e, d) => { if (d === e.dir) return; e.dir = d; gsap.to(e.flipG, { scaleX: d, svgOrigin: '0 0', duration: .15 }); };
  const stopWalk = e => { e.walk.pause(); gsap.to([e.legL, e.legR], { rotation: 0, duration: .12 }); gsap.to(e.bod, { y: 0, rotation: 0, svgOrigin: '0 -14', duration: .12 }); };

  /* a scripted loop: walk / wave / wait / custom steps, repeated forever */
  function routine(e, steps, x0, y0) {
    const tl = gsap.timeline({ repeat: -1, delay: R(.2, 1.5), paused: still }); let cx = x0, cy = y0;
    tl.call(() => place(e, x0, y0));
    for (const s of steps) {
      if (s[0] === 'walk') { const [, x, y, sp = 38] = s, d = Math.hypot(x - cx, y - cy) / sp, dir = x < cx ? -1 : 1;
        tl.call(() => { face(e, dir); e.walk.play(); }).to(e.el, { x, y, duration: d, ease: 'none', onUpdate() { e.x = gsap.getProperty(e.el, 'x'); e.y = gsap.getProperty(e.el, 'y'); } }).call(() => stopWalk(e));
        cx = x; cy = y; }
      else if (s[0] === 'wait') tl.to({}, { duration: s[1] });
      else if (s[0] === 'face') tl.call(() => face(e, s[1]));
      else if (s[0] === 'wave') tl.add(waveTl(e, s[1] || 3));
      else if (s[0] === 'do') tl.add(s[1](), s[2]);
    }
    return tl;
  }
  function waveTl(e, n = 3) {
    return gsap.timeline().to(e.armR, { rotation: -125, svgOrigin: '10 -30', duration: .25, ease: 'back.out(2)' })
      .to(e.armR, { rotation: -100, svgOrigin: '10 -30', duration: .18, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' })
      .to(e.armR, { rotation: 0, svgOrigin: '10 -30', duration: .25 });
  }
  function puffs(x, y, n = 6, spread = 1) {   // little snow bursts
    for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.className = 'esnow'; L.appendChild(p);
      gsap.fromTo(p, { x, y, scale: R(.6, 1.1), opacity: 1 }, { x: x + R(-14, 14) * spread, y: y - R(6, 18) * spread, opacity: 0, duration: R(.5, .9), ease: 'power2.out', onComplete: () => p.remove() }); }
  }

  /* ---------- 1. a stroll down the street, with a wave halfway ---------- */
  const walker = makeElf(52, 0); place(walker, 300, 918);
  const walkerTl = routine(walker, [['walk', 700, 920], ['face', 1], ['wave', 3], ['wait', .6], ['walk', 1130, 921], ['wait', 1.2], ['walk', 1440, 918], ['wait', 1.4],
    ['walk', 1030, 921], ['wait', .8], ['walk', 500, 919], ['wave', 2], ['walk', 300, 918], ['wait', 1.6]], 300, 918);

  /* ---------- 2. unloading gifts: truck -> workshop door and back ---------- */
  const GIFT = `<g class="gift"><rect x="-10" y="-31" width="20" height="16" rx="2" fill="#F2C14E"/><rect x="-1.6" y="-31" width="3.2" height="16" fill="#C62A30"/><rect x="-10" y="-24.6" width="20" height="3.2" fill="#C62A30"/><path d="M0 -31 q-6 -6 -7 0 M0 -31 q6 -6 7 0" fill="none" stroke="#C62A30" stroke-width="1.8"/><circle cx="-11" cy="-21" r="2.4" fill="#F3B2A6"/><circle cx="11" cy="-21" r="2.4" fill="#F3B2A6"/></g>`;
  const runner = makeElf(52, 1, '', GIFT);
  const gift = runner.el.querySelector('.gift');
  const hold = on => { gsap.set(gift, { opacity: on ? 1 : 0 }); gsap.set([runner.armL, runner.armR], { opacity: on ? 0 : 1 }); };
  hold(true); place(runner, 1236, 916);
  routine(runner, [['wait', 1], ['walk', 1010, 914, 34], ['walk', 950, 893, 26],
    ['do', () => gsap.timeline().to(runner.el, { opacity: 0, scale: .9, duration: .5 }).call(() => hold(false))],
    ['wait', 2.2],
    ['do', () => gsap.timeline().to(runner.el, { opacity: 1, scale: 1, duration: .5 })],
    ['wave', 2], ['walk', 1010, 914, 40], ['walk', 1236, 916, 40], ['face', 1], ['wait', .8],
    ['do', () => gsap.timeline().to(runner.bod, { rotation: 14, svgOrigin: '0 -14', duration: .3 }).call(() => hold(true)).to(runner.bod, { rotation: 0, svgOrigin: '0 -14', duration: .3 })],
    ['wait', .5]], 1236, 916);

  /* ---------- 3. decorating the tree ---------- */
  const ORN = `<circle class="orn" cx="20" cy="-16" r="3.2" fill="#F2C14E" stroke="#B5690A" stroke-width=".8"/>`;
  const deco = makeElf(48, 2, ORN);
  place(deco, 712, 904); face(deco, -1);
  const ornCol = ['#F2C14E', '#E8392F', '#8AA2DF', '#61C38A'];
  function hang() {
    const orn = deco.el.querySelector('.orn'); gsap.set(orn, { attr: { fill: ornCol[Math.floor(R(0, 4))] }, opacity: 1 });
    return gsap.timeline()
      .to(deco.armR, { rotation: -140, svgOrigin: '10 -30', duration: .35, ease: 'back.out(2)' })
      .to(deco.el, { y: 904 - 12, duration: .22, ease: 'power2.out' }).to(deco.el, { y: 904, duration: .25, ease: 'bounce.out' })
      .to(deco.el, { y: 904 - 16, duration: .25, ease: 'power2.out' })
      .call(() => { gsap.set(orn, { opacity: 0 }); const s = document.createElement('i'); s.className = 'esp'; L.appendChild(s);
        const tx = R(655, 690), ty = R(850, 878); gsap.fromTo(s, { x: tx, y: ty, scale: 0, opacity: 1 }, { scale: 1.4, duration: .3, yoyo: true, repeat: 3, onComplete: () => s.remove() }); })
      .to(deco.el, { y: 904, duration: .3, ease: 'bounce.out' })
      .to(deco.armR, { rotation: 0, svgOrigin: '10 -30', duration: .3 })
      .add(gsap.to(deco.bod, { rotation: -4, svgOrigin: '0 -14', duration: .25, yoyo: true, repeat: 3 }));
  }
  if (!still) (function loop() { gsap.timeline({ onComplete: () => gsap.delayedCall(R(2, 3.5), loop) }).add(hang()); })();

  /* ---------- 4. shovelling the path outside Santa's Calling ---------- */
  const SHOVEL = `<g class="shovel"><line x1="19" y1="-20" x2="27" y2="-3" stroke="#8A5A2B" stroke-width="2.2" stroke-linecap="round"/><path d="M23 -3 L32 -6 L33 1 L25 3 Z" fill="#9AA6C8"/></g>`;
  const shov = makeElf(52, 3, SHOVEL);
  place(shov, 318, 918); face(shov, 1);
  gsap.set(shov.armR, { rotation: 10, svgOrigin: '10 -30' });
  gsap.timeline({ repeat: -1, delay: .6, repeatDelay: .4, paused: still })
    .to(shov.bod, { rotation: 16, svgOrigin: '0 -14', duration: .35, ease: 'sine.inOut' })
    .to(shov.armR, { rotation: 30, svgOrigin: '10 -30', duration: .35 }, '<')
    .to(shov.bod, { rotation: -10, svgOrigin: '0 -14', duration: .28, ease: 'power2.out' })
    .to(shov.armR, { rotation: -40, svgOrigin: '10 -30', duration: .28, ease: 'power2.out' }, '<')
    .call(() => { const x = gsap.getProperty(shov.el, 'x') + 24 * shov.dir, y = 905; for (let i = 0; i < 7; i++) { const p = document.createElement('i'); p.className = 'esnow'; L.appendChild(p);
        gsap.fromTo(p, { x, y, scale: R(.5, 1), opacity: 1 }, { x: x + R(10, 34) * shov.dir, y: y - R(10, 26), duration: .35, ease: 'power2.out', onComplete: () => gsap.to(p, { y: 916, opacity: 0, duration: .45, ease: 'power2.in', onComplete: () => p.remove() }) }); } })
    .to(shov.bod, { rotation: 0, svgOrigin: '0 -14', duration: .3 })
    .to(shov.armR, { rotation: 10, svgOrigin: '10 -30', duration: .3 }, '<')
    .add(() => { if (Math.random() < .3) { face(shov, shov.dir * -1); } });

  /* ---------- 5. snowball fight in the front snow ---------- */
  const A = makeElf(64, 1), B = makeElf(64, 0);
  place(A, 985, 1000); place(B, 1205, 1004); face(A, 1); face(B, -1);
  function throwBall(from, to) {
    const ball = document.createElement('i'); ball.className = 'eball'; L.appendChild(ball);
    const x0 = from.x + 16 * from.dir, y0 = from.y - 40, x1 = to.x - 8 * from.dir, y1 = to.y - 30, o = { t: 0 };
    return gsap.timeline()
      .to(from.armR, { rotation: from.dir > 0 ? 70 : 70, svgOrigin: '10 -30', duration: .25 })                     // wind up
      .to(from.bod, { rotation: -8, svgOrigin: '0 -14', duration: .25 }, '<')
      .to(from.armR, { rotation: -150, svgOrigin: '10 -30', duration: .14, ease: 'power3.in' })                     // throw
      .to(from.bod, { rotation: 10, svgOrigin: '0 -14', duration: .14 }, '<')
      .set(ball, { opacity: 1, x: x0, y: y0 })
      .to(o, { t: 1, duration: .62, ease: 'none', onUpdate: () => gsap.set(ball, { x: x0 + (x1 - x0) * o.t, y: y0 + (y1 - y0) * o.t - 44 * Math.sin(Math.PI * o.t) }) })
      .call(() => { ball.remove(); puffs(x1, y1, 8, 1.1); })
      .to(to.bod, { rotation: -14 * to.dir, svgOrigin: '0 -14', duration: .1 }, '<')                                  // hit!
      .to(to.el, { x: '+=' + (-6 * to.dir), duration: .12 }, '<')
      .to(to.bod, { rotation: 0, svgOrigin: '0 -14', duration: .5, ease: 'elastic.out(1,.4)' })
      .to(to.el, { x: '-=' + (-6 * to.dir), duration: .4 }, '<')
      .to([from.armR, from.bod], { rotation: 0, duration: .3 }, '<');
  }
  function scoop(e) {   // bend down and pack a snowball
    return gsap.timeline().to(e.bod, { rotation: 18 * e.dir, svgOrigin: '0 -14', duration: .3 }).call(() => puffs(e.x + 14 * e.dir, e.y - 2, 3, .6)).to({}, { duration: .35 }).to(e.bod, { rotation: 0, svgOrigin: '0 -14', duration: .25 });
  }
  const fight = gsap.timeline({ repeat: -1, delay: 2, paused: still });
  fight.add(scoop(A)).add(throwBall(A, B)).to({}, { duration: .8 }).add(scoop(B)).add(throwBall(B, A)).to({}, { duration: .6 })
    .add(waveTl(A, 1)).to({}, { duration: R(3, 5) });

  /* ---------- 6. sledding down the front slope, now and then ---------- */
  const SLED = `<svg class="sled" viewBox="-40 -14 80 20" width="66" height="17" overflow="visible" style="position:absolute;left:50%;bottom:-6px;transform:translateX(-50%)">
      <path d="M-34 -8 H26 Q34 -8 34 -14" fill="none" stroke="#B5690A" stroke-width="2.4" stroke-linecap="round"/><rect x="-28" y="-14" width="50" height="6" rx="2" fill="#C62A30"/><line x1="-20" y1="-8" x2="-20" y2="-4" stroke="#B5690A" stroke-width="2"/><line x1="14" y1="-8" x2="14" y2="-4" stroke="#B5690A" stroke-width="2"/><path d="M-36 -4 H30 Q38 -4 38 -11" fill="none" stroke="#B5690A" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const sled = makeElf(58, 2); sled.el.insertAdjacentHTML('beforeend', SLED); gsap.set(sled.el, { opacity: 0 });
  gsap.set(sled.legL, { rotation: -80, svgOrigin: '-5 -15' }); gsap.set(sled.legR, { rotation: -80, svgOrigin: '5 -15' }); gsap.set(sled.bod, { y: 6 });
  gsap.timeline({ repeat: -1, delay: 6, repeatDelay: R(9, 13), paused: still })
    .set(sled.el, { x: 400, y: 972, opacity: 0, rotation: 6 })
    .to(sled.el, { opacity: 1, duration: .3 })
    .call(() => gsap.to(sled.armR, { rotation: -130, svgOrigin: '10 -30', duration: .3, yoyo: true, repeat: 3 }))
    .to(sled.el, { x: 710, y: 1018, duration: 3.2, ease: 'power1.in', onUpdate() { if (Math.random() < .35) puffs(gsap.getProperty(sled.el, 'x') - 26, gsap.getProperty(sled.el, 'y') - 2, 1, .5); } })
    .to(sled.el, { opacity: 0, duration: .4 });

  /* ---------- everyone waves when Santa's sleigh flies over ---------- */
  if (!still) addEventListener('sw:sleigh', () => [walker, shov, A, B].forEach((e, i) => gsap.delayedCall(.6 + i * .15, () => {
    gsap.to(e.eyes, { y: -1.2, duration: .3, yoyo: true, repeat: 1, repeatDelay: 2 }); waveTl(e, 3); })));

})();
