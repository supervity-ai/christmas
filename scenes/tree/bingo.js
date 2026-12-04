/* AI Bingo modal for the tree scene. Keeps marks until the tree scene is reloaded. */
(() => {
  'use strict';
  const root = document.getElementById('aiBingo');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const $$ = s => [...root.querySelectorAll(s)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const squares = [
    'Made a rude email sound polite', 'Asked for Christmas gift ideas', 'Said “make it sound human”',
    'Used AI to win an argument', 'Asked AI to explain itself',
    'Uploaded a screenshot instead of explaining', "Decoded someone's text message", 'Generated a Christmas photo',
    "Summarized something you'd never read", 'Asked AI if you were overthinking',
    'Said “that’s not what I meant”', 'Wrote your out-of-office reply', 'FREE SPACE|Thanked AI',
    'Asked what to eat', 'Replied to an AI-written email with AI',
    'Asked AI to roast you', 'Started over in a new chat', 'Generated a heartfelt Christmas message',
    'Asked something too embarrassing to Google', 'Begged AI to stop using em dashes',
    'Justified an unnecessary purchase', 'Planned a vacation you never booked',
    'Asked AI to predict your future', 'Pretended to understand something', 'Said “shorter” and then “more detailed”'
  ];
  const star = '<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.3 5.7 20.9l1.5-7.1L1.8 8.9 9 8.1z" fill="#F4D27C" stroke="#8E5A10" stroke-width="1"/></svg>';
  const marked = Array(25).fill(false); marked[12] = true;
  const grid = $('#bgpGrid');
  squares.forEach((text, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'bgp-t';
    if (i === 12) {
      b.className += ' free on'; b.disabled = true;
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.3 5.7 20.9l1.5-7.1L1.8 8.9 9 8.1z" fill="#C62A30"/></svg><b>FREE SPACE</b><span class="tx">Thanked AI</span>';
      b.setAttribute('aria-label', 'Free space: Thanked AI');
    } else {
      const span = document.createElement('span'); span.className = 'tx'; span.textContent = text;
      b.append(span); b.insertAdjacentHTML('beforeend', star);
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => toggle(i, b));
    }
    grid.appendChild(b);
  });
  const tiles = $$('.bgp-t');
  const lines = [];
  for (let r = 0; r < 5; r++) lines.push([0,1,2,3,4].map(c => r * 5 + c));
  for (let c = 0; c < 5; c++) lines.push([0,1,2,3,4].map(r => r * 5 + c));
  lines.push([0,6,12,18,24], [4,8,12,16,20]);
  let completed = new Set(), full = false;
  function toggle(i, b) {
    marked[i] = !marked[i]; b.classList.toggle('on', marked[i]); b.setAttribute('aria-pressed', String(marked[i]));
    if (marked[i]) {
      if (b.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) b.animate([{transform:'scale(.86)'},{transform:'scale(1.04)'},{transform:'scale(1)'}], {duration:420,easing:'ease-out'});
      gsap.fromTo(b.querySelector('.st'), {scale:0,rotation:-90}, {scale:1,rotation:0,duration:.5,ease:'back.out(2.5)'});
      const r = b.getBoundingClientRect(); FX.burst(r.left+r.width/2,r.top+r.height/2,14);
    }
    const now = new Set(lines.map((line,k) => line.every(n => marked[n]) ? k : -1).filter(k => k >= 0));
    tiles.forEach(t => t.classList.remove('win'));
    now.forEach(k => lines[k].forEach(n => tiles[n].classList.add('win')));
    const fresh = [...now].some(k => !completed.has(k)); completed = now;
    $$('.bgp-l').forEach(l => l.classList.toggle('lit', now.size > 0));
    if (marked.every(Boolean) && !full) { full = true; celebrate(true); }
    else if (!marked.every(Boolean)) { full = false; if (fresh) celebrate(false); }
  }
  function celebrate(all) {
    gsap.fromTo($$('.bgp-l'), {y:0,scale:1}, {y:-8,scale:1.12,duration:.22,stagger:.08,yoyo:true,repeat:1,ease:'power2.out'});
    const r = $('.bgp-card').getBoundingClientRect(); FX.confetti(r.left+r.width/2,r.top+r.height*.3,all ? 320 : 160);
    if (all) {
      setTimeout(() => FX.confetti(r.left+r.width*.2,r.top+r.height*.5,120),350);
      setTimeout(() => FX.confetti(r.left+r.width*.8,r.top+r.height*.5,120),650);
    }
  }
  const D = Math.min(2, window.devicePixelRatio || 1);
  const Snow = (() => {
    const c = $('#bgpSnow'), x = c.getContext('2d'); let flakes = [], raf = 0;
    function fit() { c.width = innerWidth*D; c.height = innerHeight*D; flakes = Array.from({length:Math.round(innerWidth/14)},() => ({x:rnd(0,c.width),y:rnd(0,c.height),r:rnd(.8,2.4)*D,s:rnd(.3,1)*D,w:rnd(0,6)})); }
    function loop() { if (root.hidden) { raf=0; return; } x.clearRect(0,0,c.width,c.height); x.fillStyle='#fff'; for (const p of flakes) {p.y+=p.s;p.x+=Math.sin(p.w+=.01)*.3*D;if(p.y>c.height){p.y=-4;p.x=rnd(0,c.width)}x.globalAlpha=.55;x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill()} raf=requestAnimationFrame(loop); }
    fit(); addEventListener('resize',fit);
    return {start(){if(!raf) loop()},stop(){cancelAnimationFrame(raf);raf=0;x.clearRect(0,0,c.width,c.height)}};
  })();
  const FX = (() => {
    const c=$('#bgpFx'), x=c.getContext('2d'); let ps=[], raf=0;
    function fit(){c.width=innerWidth*D;c.height=innerHeight*D} fit(); addEventListener('resize',fit);
    function loop(){x.clearRect(0,0,c.width,c.height);for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.99;p.life-=p.dl;if(p.life<=0){ps.splice(i,1);continue}x.globalAlpha=Math.min(1,p.life);x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r+=p.vr);if(p.rect)x.fillRect(-p.s,-p.s*.45,p.s*2,p.s*.9);else{x.beginPath();for(let k=0;k<4;k++){x.lineTo(0,-p.s);x.rotate(Math.PI/4);x.lineTo(0,-p.s*.3);x.rotate(Math.PI/4)}x.fill()}x.restore()}if(ps.length)raf=requestAnimationFrame(loop);else raf=0}
    function add(px,py,n,confetti){const colors=confetti?['#C62A30','#F2C25A','#2F8A4F','#FFFFFF','#3A6BC8']:['#FFE7A3','#FFFFFF','#E8B54A'];for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(confetti?4:1.5,confetti?14:5)*D;ps.push({x:px*D,y:py*D,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(confetti?5*D:0),g:(confetti?.22:.05)*D,life:rnd(confetti?1.2:.6,confetti?2:1),dl:confetti?.009:.025,c:colors[i%colors.length],s:rnd(confetti?3:2,confetti?7:4)*D,r:rnd(0,6),vr:rnd(-.2,.2),rect:confetti&&Math.random()<.7})}if(!raf)loop()}
    return {burst:(x,y,n)=>add(x,y,n,false),confetti:(x,y,n)=>add(x,y,n,true)};
  })();
  let lastFocus = null, closing = false;
  function open(trigger) {
    if (!root.hidden || closing) return;
    lastFocus = trigger || document.activeElement; root.hidden = false; $('#bgpError').hidden = true; Snow.start();
    gsap.fromTo($('.bgp-scrim'),{opacity:0},{opacity:1,duration:.35});
    gsap.fromTo($('.bgp-frame'),{opacity:0,y:30,scale:.94},{opacity:1,y:0,scale:1,duration:.55,ease:'back.out(1.4)'});
    gsap.fromTo(tiles,{opacity:0},{opacity:1,duration:.35,stagger:.015,delay:.2});
    $('.bgp-x').focus({preventScroll:true});
  }
  function close() {
    if (root.hidden || closing) return; closing = true;
    gsap.to($('.bgp-frame'),{opacity:0,y:20,scale:.96,duration:.25,ease:'power2.in'});
    gsap.to($('.bgp-scrim'),{opacity:0,duration:.3,onComplete:()=>{root.hidden=true;closing=false;Snow.stop();if(lastFocus && lastFocus.isConnected)lastFocus.focus({preventScroll:true});window.dispatchEvent(new CustomEvent('sw:bingo-closed'))}});
  }
  $$('[data-bingo-close]').forEach(e => e.addEventListener('click',close));
  // The all-gifts Bingo link opens the same popup directly.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-gift="bauble"]');
    if (a) {e.preventDefault();open(a)}
  });
  addEventListener('keydown', e => {
    if (root.hidden) return;
    if (e.key === 'Escape') {e.preventDefault();e.stopImmediatePropagation();close();return}
    if (e.key === 'Tab') {
      const focusable = $$('button:not([disabled]),a[href]');
      const first=focusable[0],last=focusable[focusable.length-1];
      if (e.shiftKey && document.activeElement===first) {e.preventDefault();last.focus()}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}
    }
  }, true);
  let canvasLoader;
  function loadCanvas() {
    if (window.html2canvas) return Promise.resolve(window.html2canvas);
    if (!canvasLoader) canvasLoader = new Promise((resolve,reject) => {
      const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
      s.onload=()=>window.html2canvas ? resolve(window.html2canvas) : reject(new Error('Image renderer failed to initialize'));
      s.onerror=()=>reject(new Error('Could not load image renderer'));document.head.appendChild(s);
    }).catch(err=>{canvasLoader=null;throw err});
    return canvasLoader;
  }
  async function cardImage() {
    const render=await loadCanvas();
    const c=await render($('.bgp-card'),{backgroundColor:'#FFFDF7',scale:2,useCORS:true,onclone:d=>{
      const card=d.querySelector('.bgp-card');card.style.borderRadius='0';card.style.boxShadow='none';
      const title=d.createElement('div');title.innerHTML='AI Bingo <span style="color:#C62A30">2026</span>';
      title.style.cssText="font:800 5.4cqw/1 'Funnel Display',sans-serif;color:#8E1A1F;text-align:center;margin:1.4cqw 0 2.4cqw;letter-spacing:-.01em";
      card.insertBefore(title,card.firstChild);
    }});
    // html2canvas does not reliably render the card's layered border background.
    // Paint the same candy stripes directly onto the shared/downloaded PNG.
    const out=document.createElement('canvas'), w=c.width, h=c.height, edge=18;
    out.width=w; out.height=h; const ctx=out.getContext('2d'); ctx.drawImage(c,0,0);
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,w,h); ctx.rect(edge,edge,w-2*edge,h-2*edge); ctx.clip('evenodd');
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h); ctx.fillStyle='#cc232b';
    for(let x=-h;x<w+h;x+=64){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+32,0);ctx.lineTo(x-h+32,h);ctx.lineTo(x-h,h);ctx.closePath();ctx.fill()}
    ctx.restore();
    return new Promise((resolve,reject)=>out.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not create image')),'image/png'));
  }
  function save(blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='AI-Bingo-2026.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}
  async function action(share) {
    const error=$('#bgpError');error.hidden=true;
    try {
      const blob=await cardImage();
      if(share){const file=new File([blob],'AI-Bingo-2026.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'AI Bingo 2026'});return}}catch(e){if(e.name==='AbortError')return}}
      save(blob);
    } catch(e) {console.error('AI Bingo export:',e);error.textContent='Could not create the image. Please try again.';error.hidden=false}
  }
  $('#bgpSave').addEventListener('click',()=>action(false));
  $('#bgpShare').addEventListener('click',()=>action(true));
  window.AIBingo={open,close,cardImage,mark:i=>{if(tiles[i]&&!tiles[i].disabled)tiles[i].click()}};
})();
