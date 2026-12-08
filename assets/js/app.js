/* Santa's World: scene loader and navigation. Content lives under /scenes/. */
(function () {
  'use strict';
  const root = document.getElementById('sw-embed');
  const script = document.currentScript;
  if (!root || !script || root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  // This campaign is a standalone full-screen page.
  document.documentElement.classList.add('sw-fullscreen-page');
  document.body.classList.add('sw-fullscreen-page');
  // app.js is at assets/js/app.js; the repo root is two directories up.
  const base = new URL('../../', script.src).href;
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = base + 'assets/css/app.css';
  document.head.appendChild(css);
  root.innerHTML = `
    <div class="sw-stage">
      <a class="sw-home" href="https://www.supervity.ai/" aria-label="Go to Supervity homepage"><img src="${base}assets/media/shared/supervity-icon-black.png" alt="" aria-hidden="true"></a>
      <button class="sw-north" type="button" hidden aria-label="Go to North Pole"><span class="sw-nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 6 9 12l6 6"/></svg></span><span>Go to North Pole</span></button>
      <nav class="sw-scene-nav" hidden aria-label="Section navigation"><button class="sw-prev" type="button" aria-label="Previous section"><span class="sw-nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 6 9 12l6 6"/></svg></span><span>Prev</span></button><button class="sw-next" type="button" aria-label="Next section"><span>Next</span><span class="sw-nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></button></nav>
      <div class="sw-loader"><video class="sw-load-backdrop" src="${base}assets/media/loading-video.mp4" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video><video class="sw-load-video" src="${base}assets/media/loading-video.mp4" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video><p class="sw-status" role="status">Loading Santa's World…</p></div>
      <iframe class="sw-main" title="Santa's World interactive experience" hidden sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" allow="autoplay"></iframe>
      <iframe class="sw-tree" title="Decorate Santa's Christmas tree" hidden sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads" allow="autoplay"></iframe>
      <iframe class="sw-prediction" title="Christmas future prediction" hidden sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" allow="autoplay"></iframe>
    </div>
    <dialog class="sw-dialog" aria-labelledby="sw-form-title">
      <div class="sw-dialog-header"><strong id="sw-form-title">AI Employee Opportunity Assessment</strong><button type="button" class="sw-dialog-close" aria-label="Close assessment">×</button></div>
      <iframe class="sw-form" title="AI Employee Opportunity Assessment" loading="lazy"></iframe>
      <p class="sw-form-fallback">Form not loading? <a class="sw-form-link" target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.</p>
    </dialog>`;
  const home = root.querySelector('.sw-home');
  const north = root.querySelector('.sw-north'), nav = root.querySelector('.sw-scene-nav');
  const main = root.querySelector('.sw-main');
  const tree = root.querySelector('.sw-tree');
  const prediction = root.querySelector('.sw-prediction');
  const status = root.querySelector('.sw-status'), loader = root.querySelector('.sw-loader'), loadVideo = root.querySelector('.sw-load-video');
  loadVideo.addEventListener('error', () => loader.classList.add('sw-video-failed'));
  function loading(on) { loader.hidden = !on; const videos=loader.querySelectorAll('video'); videos.forEach(video=>{if (on && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const p=video.play(); if(p && p.catch) p.catch(e=>{if (video === loadVideo && !loader.hidden && e.name !== 'AbortError') loader.classList.add('sw-video-failed')}); } else video.pause(); }); }
  function loadingError(message) { loader.hidden=false; loader.querySelectorAll('video').forEach(video=>video.pause()); loader.classList.add('sw-video-failed'); status.textContent=message; }
  loading(true);

  const dialog = root.querySelector('.sw-dialog');
  const formFrame = root.querySelector('.sw-form');
  const formLink = root.querySelector('.sw-form-link');
  const closeButton = root.querySelector('.sw-dialog-close');
  const names = ['village', 'calling', 'tree', 'desk', 'delivery', 'future'];
  // The labels follow the village positions; the third and fifth scenes have swapped contents.
  const hashScenes = { 'santas-calling':'village', 'decorate-the-tree':'tree', 'santas-desk':'future', 'special-delivery':'delivery', 'christmas-future':'desk' };
  const sceneHashes = { tree:'decorate-the-tree', future:'santas-desk', delivery:'special-delivery', desk:'christmas-future' };
  function fromHash() {
    const key = location.hash.slice(1).toLowerCase();
    if (Object.prototype.hasOwnProperty.call(hashScenes, key)) return { name:hashScenes[key], key };
    return null;
  }
  function syncHash(name, preserveCalling) {
    const key = preserveCalling ? 'santas-calling' : sceneHashes[name] || '';
    if (location.hash.slice(1) === key) return;
    if (!key && !fromHash()) return; // Leave unrelated Webflow anchors alone.
    history.replaceState(history.state, '', location.pathname + location.search + (key ? '#' + key : ''));
  }
  const sequence = ['tree', 'future', 'delivery', 'desk'];
  const order = { tree:'future', future:'delivery', delivery:'desk' };
  north.addEventListener('click', () => show('village'));
  root.querySelector('.sw-prev').addEventListener('click', () => { const i = sequence.indexOf(current); show(i > 0 ? sequence[i - 1] : 'village'); });
  root.querySelector('.sw-next').addEventListener('click', () => { const i = sequence.indexOf(current); show(i >= 0 && i < sequence.length - 1 ? sequence[i + 1] : 'village'); });
  const rootSelectors = {village:'#view', calling:'#stage', tree:'#dt', desk:'#sd', delivery:'#sp', future:'#cf'};
  let config, current = '', request = 0, treeReady = false, futureReady = false, previousFocus = null;
  const templateCache = new Map();

  function openReport(trigger) {
    if (!config.links.deskReport || dialog.open) return;
    previousFocus = trigger;
    formLink.href = config.links.deskReport;
    formFrame.src = config.links.deskReport;
    dialog.showModal(); closeButton.focus();
  }
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    formFrame.removeAttribute('src');
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    previousFocus = null;
  });
  function getText(url) {
    if (!templateCache.has(url)) {
      templateCache.set(url, fetch(url).then(r => {
        if (!r.ok) throw new Error('Could not load ' + url + ' (HTTP ' + r.status + ')');
        return r.text();
      }).catch(e => { templateCache.delete(url); throw e; }));
    }
    return templateCache.get(url);
  }
  function sceneMarkup(name, markup, returning, bingoMarkup) {
    const scene = base + 'scenes/' + name + '/';
    const media = base + 'assets/media/' + name + '/';
    const boot = JSON.stringify({ config, media, returning }).replace(/</g, '\\u003c');
    const fontBase = 'https://cdn.jsdelivr.net/npm/@fontsource/';
    // Inline boot values only; CSS and JS remain in their dedicated hosted files.
    return '<base href="' + media + '">' +
      '<link rel="stylesheet" href="' + fontBase + 'funnel-display@5.2.8/400.css">' +
      '<link rel="stylesheet" href="' + fontBase + 'funnel-display@5.2.8/700.css">' +
      '<link rel="stylesheet" href="' + fontBase + 'geologica@5.2.8/400.css">' +
      '<link rel="stylesheet" href="' + fontBase + 'geologica@5.2.8/600.css">' +
      '<link rel="stylesheet" href="' + scene + 'scene.css">' +
      '<scr'+'ipt>const SW_BOOT=' + boot + ';window.SW_CONFIG=SW_BOOT.config;window.SW_MEDIA=SW_BOOT.media;window.SW_RETURN_TO_VILLAGE=SW_BOOT.returning;</scr'+'ipt>' +
      '<scr'+'ipt src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></scr'+'ipt>' +
      markup + '<scr'+'ipt src="' + scene + 'scene.js"></scr'+'ipt>' +
      (name === 'village' ? '<scr'+'ipt src="' + scene + 'elves.js"></scr'+'ipt>' : '') +
      (name === 'tree' ? '<link rel="stylesheet" href="' + scene + 'bingo.css">' + bingoMarkup + '<scr'+'ipt src="' + scene + 'bingo.js"></scr'+'ipt>' : '');
  }
  function bindFrame(frame, name) {
    const doc = frame.contentDocument;
    if (!doc || !doc.querySelector(rootSelectors[name])) throw new Error('Scene did not initialize: ' + name);
    // Keep the navigation out of the way of a scene's popup.
    const overlays = { calling:['#player'], tree:['#dtCard','#aiBingo'], delivery:['#spCard'], future:['#cfScroll'] }[name] || [];
    const updateControls = () => {
      if (current !== name) return;
      const covered = overlays.some(selector => {
        const el = doc.querySelector(selector);
        return el && (selector === '#aiBingo' ? !el.hidden : doc.defaultView.getComputedStyle(el).visibility === 'visible');
      });
      home.hidden = name !== 'village' || doc.documentElement.dataset.swVillageFocus === 'true';
      north.hidden = name === 'village' || covered;
      nav.hidden = name === 'village' || covered;
    };
    overlays.forEach(selector => {
      const el = doc.querySelector(selector);
      if (el) new MutationObserver(updateControls).observe(el, { attributes:true, attributeFilter:['hidden','style','class'] });
    });
    if (name === 'village') {
      doc.defaultView.addEventListener('sw:village-focus-change', updateControls);
      doc.defaultView.addEventListener('sw:open-tree', () => { if (current === 'village') show('tree'); });
    }
    updateControls();
    if (name === 'desk' && config.links.deskReport) doc.querySelector('#sdCta').href = config.links.deskReport;
    if (name === 'delivery' && config.links.checklist) doc.querySelector('#spCta').href = config.links.checklist;
    let pointerStart = null, wasDrag = false;
    if (name === 'village') {
      doc.addEventListener('pointerdown', e => { pointerStart = {x:e.clientX,y:e.clientY}; wasDrag = false; }, true);
      doc.addEventListener('pointermove', e => { if (pointerStart && Math.hypot(e.clientX-pointerStart.x,e.clientY-pointerStart.y)>6) wasDrag=true; }, true);
      doc.addEventListener('pointerup', () => { pointerStart=null; }, true);
      doc.addEventListener('pointercancel', () => { pointerStart=null; wasDrag=true; }, true);
    }
    doc.addEventListener('click', e => {
      const element = e.target.closest('a, button, [data-id], #call');
      if (!element) return;
      if (name === 'desk' && element.closest('#sdCta') && config.links.deskReport && !e.isTrusted) { e.preventDefault(); openReport(element.closest('#sdCta')); return; }
      if (name === 'future' && element.closest('.cf-back')) { e.preventDefault(); show('village'); return; }
      if (order[name] && element.closest('#nx')) { e.preventDefault(); show(order[name]); return; }
      if (name !== 'village' && name !== 'future' && element.matches('#backBtn, .sd-back, .sp-back, .dt-back')) { e.preventDefault(); show('village'); return; }
      if (name === 'village') {
        if (element.id === 'call') { e.preventDefault(); e.stopImmediatePropagation(); return; }
        const place = element.closest('[data-id]');
        if (place && place.dataset.id === 'calling') { e.preventDefault(); e.stopImmediatePropagation(); return; }
        if (place && wasDrag && e.detail !== 0) { e.preventDefault(); e.stopImmediatePropagation(); return; }
        if (place && doc.defaultView.__dbg && doc.defaultView.__dbg.mode === 'overview') {
          const target = { tree:'tree', desk:'future', delivery:'delivery', future:'desk' }[place.dataset.id];
          if (target) { e.preventDefault(); e.stopImmediatePropagation(); show(target); return; }
        }
      }
      const anchor = element.closest('a');
      if (anchor && anchor.getAttribute('href') === '#') { e.preventDefault(); return; }
      if (anchor && /^https?:/i.test(anchor.href)) {
        anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
        // Save PDF gifts in this tab; no additional tab is opened.
        if (/\.pdf(?:$|[?#])/i.test(anchor.href)) {
          e.preventDefault(); const url = anchor.href;
          fetch(url).then(r => { if (!r.ok) throw new Error('PDF download failed'); return r.blob(); }).then(blob => {
            const objectURL = URL.createObjectURL(blob), a = document.createElement('a');
            a.href = objectURL; a.download = decodeURIComponent(new URL(url).pathname.split('/').pop()) || 'gift.pdf';
            document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(objectURL), 60000);
          }).catch(err => { console.warn('Automatic download unavailable; opening PDF in this tab.', err); window.location.assign(url); });
        }
      }
    }, true);
  }
  async function load(frame, name, returning) {
    const markup = await getText(base + 'scenes/' + name + '/markup.html');
    const bingoMarkup = name === 'tree' ? await getText(base + 'scenes/tree/bingo.html') : '';
    await new Promise((resolve, reject) => {
      frame.onload = () => {
        try { bindFrame(frame, name); resolve(); } catch (e) { reject(e); }
      };
      frame.srcdoc = sceneMarkup(name, markup, returning, bingoMarkup);
    });
  }
  async function show(name, options = {}) {
    if (!names.includes(name)) return;
    syncHash(name, options.preserveCalling);
    const token = ++request;
    const returning = name === 'village' && (current !== '' || options.overview);
    current = name;
    root.classList.toggle('sw-is-village', name === 'village');
    home.hidden = name !== 'village'; north.hidden = name === 'village'; nav.hidden = name === 'village';
    root.classList.toggle('sw-is-tree', name === 'tree');
    root.querySelector('.sw-next').hidden = name === sequence[sequence.length - 1];
    if (name === 'tree' && treeReady) {
      const doc = tree.contentDocument;
      const covered = ['#dtCard','#aiBingo'].some(selector => {
        const el = doc.querySelector(selector);
        return el && (selector === '#aiBingo' ? !el.hidden : doc.defaultView.getComputedStyle(el).visibility === 'visible');
      });
      north.hidden = covered; nav.hidden = covered;
    }
    main.hidden = true; tree.hidden = true; prediction.hidden = true;
    status.textContent = 'Loading Santa’s World…'; loader.classList.remove('sw-video-failed'); loading(true);
    try {
      if (name === 'tree' || name === 'future') {
        if (!treeReady) { await load(tree, 'tree', false); treeReady = true; }
        if (token !== request) return;
        // Keep the tree hidden while the future loads; otherwise it flashes after delivery.
        if (name === 'tree') tree.hidden = false;
        if (name === 'future') {
          if (!futureReady) { await load(prediction, 'future', false); futureReady = true; }
          if (token !== request) return;
          prediction.hidden = false;
        }
      } else {
        await load(main, name, returning);
        if (token !== request) return;
        main.hidden = false;
      }
      if (token === request) loading(false);
    } catch (e) {
      if (token === request) loadingError('Unable to load this section. Check your connection and reload the page.');
      console.error('Santa’s World:', e);
    }
  }
  addEventListener('hashchange', () => {
    if (!config) return;
    const route = fromHash();
    if (route) show(route.name, { overview:route.key === 'santas-calling', preserveCalling:route.key === 'santas-calling' });
    else if (!location.hash && current !== 'village') show('village', { overview:true });
  });
  fetch(base + 'assets/js/config.json').then(r => {
    if (!r.ok) throw new Error('Could not load config.json (HTTP ' + r.status + ')');
    return r.json();
  }).then(data => { config = data; home.href = data.links.home || 'https://www.supervity.ai/'; const route = fromHash(); return route ? show(route.name, { overview:route.key === 'santas-calling', preserveCalling:route.key === 'santas-calling' }) : show('village'); }).catch(e => {
    loadingError('Unable to load Santa’s World. Check your connection and reload the page.');
    console.error('Santa’s World:', e);
  });
})();
