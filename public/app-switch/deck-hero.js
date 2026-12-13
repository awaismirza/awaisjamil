/* The App Switch hero: a live model of the Deck, the app's main window.
   It plays itself like someone using it (select a key, try a combination, drag an app onto a key,
   start a Pomodoro, switch a tool on) and hands over the moment a visitor points, clicks or types.
   Under reduced motion nothing plays; every control still works. */
(() => {
  const host = document.querySelector('[data-deck-hero]');
  if (!host) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 1000;

  // Apps, with a real icon where the page has one; the others show their initial.
  const ICON = { Safari: 'safari', 'Google Chrome': 'chrome', 'Microsoft Edge': 'microsoft-edge', Slack: 'slack', Firefox: 'firefox', Brave: 'brave' };
  const RING = { Safari: '#7cc4ff', 'Google Chrome': '#7cd992', 'Microsoft Edge': '#5ad1c8', Slack: '#e58bd8', Firefox: '#ff8b66', Brave: '#ff9f5a', Notes: '#f5d05c', Mail: '#7cc4ff', Finder: '#7cc4ff', Terminal: '#c9cbd6', Messages: '#7cd992', Calendar: '#ff8b66', Music: '#ff7a8a', Xcode: '#7cc4ff', Photos: '#f5d05c', Maps: '#7cd992' };
  // Right Shift and Right Command layers, as the Deck draws them on each key.
  const RS = 'Right Shift', RC = 'Right Command';
  const map = {
    W: [['Mail', RS]], T: [['Terminal', RS]], O: [['Finder', RS]], P: [['Photos', RS]],
    S: [['Safari', RS]], D: [['Microsoft Edge', RS]], G: [['Google Chrome', RS], ['Maps', RC]],
    K: [['Notes', RC]], C: [['Calendar', RS]], X: [['Xcode', RC]], M: [['Messages', RS], ['Music', RC]], '/': [['Slack', RS]]
  };
  const base = JSON.parse(JSON.stringify(map));

  const rows = [
    [['Tab', 1.5, 'mod'], 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', ['\\', 1.5]],
    [['Caps', 1.75, 'mod'], 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", ['Return', 2.25, 'mod']],
    [['⇧', 2.25, 'mod', 'ShiftLeft', 'L'], 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', ['⇧', 2.75, 'mod', 'ShiftRight', 'R']],
    [['fn', 1, 'mod dim'], ['⌃', 1, 'mod', 'ControlLeft', 'L'], ['⌥', 1, 'mod', 'AltLeft', 'L'], ['⌘', 1.25, 'mod', 'MetaLeft', 'L'], ['', 6, 'mod space', 'Space'], ['⌘', 1.25, 'mod', 'MetaRight', 'R'], ['⌥', 1, 'mod', 'AltRight', 'R'], ['⌃', 1, 'mod', 'ControlRight', 'R'], ['← →', 1.5, 'mod dim']]
  ];
  const codeOf = k => (/^[A-Z]$/.test(k) ? 'Key' + k : ({ ',': 'Comma', '.': 'Period', '/': 'Slash', ';': 'Semicolon', "'": 'Quote', '[': 'BracketLeft', ']': 'BracketRight', '\\': 'Backslash', Tab: 'Tab', Caps: 'CapsLock', Return: 'Enter' })[k]);

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const short = n => (n.length > 9 ? n.slice(0, 8) + '…' : n);
  const icon = (name, size = 28) => ICON[name]
    ? `<img src="/app-switch/icons/${ICON[name]}.svg" alt="" width="${size}" height="${size}">`
    : `<span class="dk-mono" style="--c:${RING[name] || '#a3a6b4'}">${name[0]}</span>`;

  /* ---------- markup ---------- */
  const fit = el('div', 'dk-fit');
  const dk = el('div', 'dk');
  dk.setAttribute('role', 'group');
  dk.setAttribute('aria-label', 'A working model of the App Switch Deck. Click a key to see what it opens, press Try your keys and type a combination, or drag Firefox or Brave onto a key.');
  dk.innerHTML = `
    <div class="dk-bar">
      <span class="dk-brand"><img src="/app-switch/icon.png" alt="" width="24" height="24">App Switch</span>
      <span class="dk-pills"><b>Deck</b><span>Shortcuts</span><span>Windows</span><span>Gestures</span><span>Tools</span><span>Focus</span></span>
      <span class="dk-listen"><i></i>Listening</span>
    </div>
    <div class="dk-body">
      <div class="dk-card dk-kb">
        <div class="dk-kb__head">
          <div><b class="dk-h">Your keyboard</b><small>Left and right modifiers are separate keys. Click a key, or drag an app onto one.</small></div>
          <div class="dk-kb__acts"><button type="button" class="dk-btn" data-try>Try your keys</button><span class="dk-btn dk-btn--ghost" data-count></span></div>
        </div>
        <div class="dk-keys" data-keys></div>
        <div class="dk-tray"><span class="dk-cap">Drag to assign</span><span class="dk-chip" data-app="Firefox">${icon('Firefox', 16)}Firefox</span><span class="dk-chip" data-app="Brave">${icon('Brave', 16)}Brave</span><span class="dk-hint" data-hint></span></div>
        <div class="dk-sel">
          <div class="dk-sel__key"><span class="dk-cap">Selected key</span><b data-sel-key>S</b></div>
          <div class="dk-sel__list" data-sel-list></div>
        </div>
      </div>
      <div class="dk-live">
        <div class="dk-live__head"><b><i data-live-dot></i>Live</b><small data-live-state>Idle</small></div>
        <div class="dk-card dk-timer" data-timer>
          <div data-timer-idle><b class="dk-h">Nothing running</b><small>Start a focus round or a quick timer. It shows here with its controls.</small>
            <div class="dk-timer__acts"><button type="button" class="dk-btn dk-btn--warm" data-start>Start a Pomodoro</button><button type="button" class="dk-btn dk-btn--cool" data-start-15>Start 15 min</button></div></div>
          <div data-timer-run hidden><span class="dk-cap dk-cap--warm" data-timer-label>Focus · round 1 of 4</span><b class="dk-clock" data-clock>25:00</b><span class="dk-prog"><i data-prog></i></span>
            <div class="dk-timer__acts"><button type="button" class="dk-btn" data-pause>Pause</button><button type="button" class="dk-btn dk-btn--ghost" data-stop>Stop</button></div></div>
        </div>
        <div class="dk-card dk-on">
          <span class="dk-cap">Quietly on</span>
          <div class="dk-on__row"><span class="dk-on__ico"><svg viewBox="0 0 16 16"><path d="M5 3.5h7v9H5z"/><path d="M3 5.5v8.5h7"/></svg></span><span><b>Clipboard History</b><small data-clips>69 clips kept</small></span><button type="button" class="dk-sw is-on" role="switch" aria-checked="true" aria-label="Clipboard History"></button></div>
          <div class="dk-on__row"><span class="dk-on__ico"><svg viewBox="0 0 16 16"><path d="M2.5 3.5h11v9h-11z"/><path d="M8 3.5v9"/></svg></span><span><b>Window Snapping</b><small>Shortcuts active</small></span><button type="button" class="dk-sw is-on" role="switch" aria-checked="true" aria-label="Window Snapping"></button></div>
          <div class="dk-on__row"><span class="dk-on__ico"><svg viewBox="0 0 16 16"><path d="M3.5 6h8v4a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z"/><path d="M11.5 7h1a1.5 1.5 0 0 1 0 3h-1"/></svg></span><span><b>Keep Awake</b><small data-awake>Off</small></span><button type="button" class="dk-sw" role="switch" aria-checked="false" aria-label="Keep Awake" data-awake-sw></button></div>
        </div>
      </div>
    </div>
    <div class="dk-toast" data-toast aria-live="polite"></div>
    <svg class="dk-cursor" data-cursor viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8.2-6.3 1.4 3.6 6.6-2.6 1.4-3.6-6.6L5 18z"/></svg>`;
  fit.appendChild(dk);

  const $ = s => dk.querySelector(s);
  const keysBox = $('[data-keys]');
  const keyEls = {};
  rows.forEach(row => {
    const r = el('div', 'dk-row');
    row.forEach(k => {
      const [label, w, cls, code, side] = Array.isArray(k) ? k : [k, 1, '', null, null];
      const b = el('button', 'dk-key ' + (cls || ''));
      b.type = 'button';
      b.style.setProperty('--w', w);
      b.dataset.code = code || codeOf(label) || '';
      if (!cls || !cls.includes('mod')) b.dataset.key = label;
      else b.setAttribute('aria-label', ({ Tab: 'Tab', Caps: 'Caps Lock', Return: 'Return', fn: 'Function', '': 'Space bar', '← →': 'Arrow keys', '⇧': 'Shift', '⌃': 'Control', '⌥': 'Option', '⌘': 'Command' })[label] + (side === 'L' ? ', left' : side === 'R' ? ', right' : ''));
      b.innerHTML = `<span class="dk-key__l">${esc(label)}${side ? `<sub>${side}</sub>` : ''}</span><span class="dk-key__a"></span><i class="dk-key__dot"></i>`;
      if (label === '⇧' && side === 'R') b.dataset.combos = '';
      if (label === '⌘' && side === 'R') b.dataset.combos = '';
      r.appendChild(b);
      keyEls[b.dataset.code] = b;
    });
    keysBox.appendChild(r);
  });

  /* ---------- state and drawing ---------- */
  let selected = 'S';
  const draw = () => {
    let total = 0, rs = 0, rc = 0;
    dk.querySelectorAll('[data-key]').forEach(b => {
      const apps = map[b.dataset.key] || [];
      total += apps.length;
      apps.forEach(a => (a[1] === RS ? rs++ : rc++));
      b.classList.toggle('is-set', apps.length > 0);
      b.classList.toggle('is-sel', b.dataset.key === selected);
      b.style.setProperty('--ring', apps.length ? RING[apps[0][0]] || '#a3a6b4' : 'transparent');
      b.querySelector('.dk-key__a').textContent = apps.length > 1 ? apps.length + ' apps' : apps.length ? short(apps[0][0]) : '';
      b.setAttribute('aria-label', b.dataset.key + (apps.length ? ': ' + apps.map(a => a[0] + ' on ' + a[1]).join(', ') : ': no shortcut'));
      b.setAttribute('aria-pressed', b.dataset.key === selected ? 'true' : 'false');
    });
    keyEls.ShiftRight.querySelector('.dk-key__a').textContent = rs + ' combos';
    keyEls.MetaRight.querySelector('.dk-key__a').textContent = rc + ' combos';
    $('[data-count]').textContent = total + ' shortcuts →';
    $('[data-sel-key]').textContent = selected;
    const list = $('[data-sel-list]');
    const apps = map[selected] || [];
    list.innerHTML = apps.length ? apps.map(([n, m]) => `<div class="dk-app">${icon(n)}<span><b>${esc(n)}</b><small>${m} + ${esc(selected)}</small></span><span class="dk-sw is-on" aria-hidden="true"></span></div>`).join('')
      : '<div class="dk-app dk-app--empty"><span><b>No shortcut yet</b><small>Drag an app here, or pick one in Shortcuts.</small></span></div>';
  };
  draw();

  const toastEl = $('[data-toast]');
  let toastTimer;
  const toast = html => { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200); };
  const select = k => { selected = k; draw(); const b = dk.querySelector(`[data-key="${CSS.escape(k)}"]`); b && (b.classList.remove('is-pop'), void b.offsetWidth, b.classList.add('is-pop')); };

  /* try mode: modifiers down + a key, what it would open */
  let trying = false;
  const tryBtn = $('[data-try]');
  const setTry = on => { trying = on; tryBtn.classList.toggle('is-on', on); tryBtn.textContent = on ? 'Trying: press keys' : 'Try your keys'; dk.classList.toggle('is-trying', on); };
  const down = new Set();
  const press = (code, on) => { const b = keyEls[code]; if (b) b.classList.toggle('is-down', on); on ? down.add(code) : down.delete(code); };
  const comboFor = code => {
    const b = keyEls[code]; if (!b || !b.dataset.key) return null;
    const layer = down.has('ShiftRight') ? RS : down.has('MetaRight') ? RC : null;
    if (!layer) return { key: b.dataset.key, layer: null };
    const hit = (map[b.dataset.key] || []).find(a => a[1] === layer);
    return { key: b.dataset.key, layer, app: hit && hit[0] };
  };
  const announce = c => {
    if (!c) return;
    if (!c.layer) return toast(`<b>${esc(c.key)}</b> alone types as usual. Hold <b>Right ⇧</b> or <b>Right ⌘</b> first.`);
    toast(c.app ? `${icon(c.app, 18)}<span><b>${c.layer} + ${esc(c.key)}</b> opens ${esc(c.app)}</span>` : `<span><b>${c.layer} + ${esc(c.key)}</b> is free</span>`);
  };

  /* timer */
  const timer = { left: 0, total: 0, id: 0, paused: false };
  const clock = () => { const m = Math.floor(timer.left / 60), s = timer.left % 60; $('[data-clock]').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; $('[data-prog]').style.width = (100 * (1 - timer.left / timer.total)) + '%'; };
  const startTimer = (mins, label, warm) => {
    timer.total = timer.left = mins * 60; timer.paused = false;
    $('[data-timer-idle]').hidden = true; $('[data-timer-run]').hidden = false;
    $('[data-timer-label]').textContent = label; $('[data-timer-label]').classList.toggle('dk-cap--cool', !warm);
    $('[data-timer]').classList.toggle('is-cool', !warm); $('[data-timer]').classList.add('is-run');
    $('[data-live-state]').textContent = 'Running'; $('[data-live-dot]').classList.add('is-on');
    $('[data-pause]').textContent = 'Pause';
    clock(); clearInterval(timer.id);
    timer.id = setInterval(() => { if (!timer.paused && timer.left > 0) { timer.left--; clock(); } }, 1000);
  };
  const stopTimer = () => { clearInterval(timer.id); $('[data-timer-idle]').hidden = false; $('[data-timer-run]').hidden = true; $('[data-timer]').classList.remove('is-run', 'is-cool'); $('[data-live-state]').textContent = 'Idle'; $('[data-live-dot]').classList.remove('is-on'); };
  const awake = on => { const sw = $('[data-awake-sw]'); sw.classList.toggle('is-on', on); sw.setAttribute('aria-checked', String(on)); $('[data-awake]').textContent = on ? 'On until you turn it off' : 'Off'; };

  /* assigning by drag (pointer) */
  const assign = (app, key) => {
    const list = map[key] || (map[key] = []);
    const layer = list.some(a => a[1] === RS) ? RC : RS;
    if (list.some(a => a[1] === layer)) { toast(`<span><b>${esc(key)}</b> is full on both layers</span>`); return false; }
    list.push([app, layer]);
    dk.querySelector(`.dk-chip[data-app="${app}"]`).classList.add('is-used');
    select(key);
    toast(`${icon(app, 18)}<span><b>${esc(app)}</b> is on ${layer} + ${esc(key)}</span>`);
    return true;
  };

  /* ---------- the visitor ---------- */
  let auto = !reduce, idleT;
  const cursor = $('[data-cursor]');
  const takeOver = () => { if (!auto && !playing) return; stopPlay(); clearTimeout(idleT); };
  const scheduleResume = () => { clearTimeout(idleT); if (auto && !reduce) idleT = setTimeout(() => { if (!dk.matches(':hover') && !dk.contains(document.activeElement)) play(); }, 9000); };

  dk.addEventListener('pointerdown', e => { if (e.isTrusted) takeOver(); });
  dk.addEventListener('pointermove', e => { if (e.isTrusted && e.pointerType === 'mouse' && playing) takeOver(); });
  dk.addEventListener('pointerleave', scheduleResume);
  dk.addEventListener('click', e => {
    if (!e.isTrusted) return;
    const k = e.target.closest('[data-key]');
    if (k) { if (trying) { down.size ? announce(comboFor(k.dataset.code)) : toast('Hold <b>Right ⇧</b> or <b>Right ⌘</b> on your keyboard, then press a key'); } else select(k.dataset.key); }
    const mod = e.target.closest('.dk-key.mod[data-code^="Shift"], .dk-key.mod[data-code^="Meta"]');
    if (mod && trying) { const c = mod.dataset.code; press(c, !down.has(c)); }
    if (e.target.closest('[data-try]')) setTry(!trying);
    if (e.target.closest('[data-start]')) startTimer(25, 'Focus · round 1 of 4', true);
    if (e.target.closest('[data-start-15]')) startTimer(15, 'Countdown · 15 min', false);
    if (e.target.closest('[data-pause]')) { timer.paused = !timer.paused; $('[data-pause]').textContent = timer.paused ? 'Resume' : 'Pause'; }
    if (e.target.closest('[data-stop]')) stopTimer();
    const sw = e.target.closest('button.dk-sw');
    if (sw) { const on = !sw.classList.contains('is-on'); if (sw.hasAttribute('data-awake-sw')) awake(on); else { sw.classList.toggle('is-on', on); sw.setAttribute('aria-checked', String(on)); } }
  });

  // Real keys, while the Deck is on screen: light the key, and in Try mode say what it opens.
  let onScreen = false;
  new IntersectionObserver(es => { onScreen = es[0].isIntersecting; }, { threshold: 0.3 }).observe(dk);
  const typingInField = t => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  document.addEventListener('keydown', e => {
    if (!onScreen || typingInField(e.target) || !keyEls[e.code]) return;
    if (playing) takeOver();
    if (e.repeat) return;
    press(e.code, true);
    const b = keyEls[e.code];
    if (b.dataset.key) { if (down.has('ShiftRight') || down.has('MetaRight') || trying) { setTry(true); announce(comboFor(e.code)); } }
  });
  document.addEventListener('keyup', e => { if (keyEls[e.code]) press(e.code, false); if (!onScreen) return; scheduleResume(); });
  window.addEventListener('blur', () => [...down].forEach(c => press(c, false)));

  // Drag a tray app onto a key.
  dk.querySelectorAll('.dk-chip').forEach(chip => {
    chip.addEventListener('pointerdown', e => {
      if (chip.classList.contains('is-used')) return;
      e.preventDefault(); takeOver();
      const ghost = chip.cloneNode(true); ghost.classList.add('dk-ghost'); dk.appendChild(ghost);
      const k = () => dk.getBoundingClientRect().width / W;
      const at = ev => { const r = dk.getBoundingClientRect(); ghost.style.transform = `translate(${(ev.clientX - r.left) / k() - 20}px, ${(ev.clientY - r.top) / k() - 14}px)`; return document.elementsFromPoint(ev.clientX, ev.clientY).find(n => n.matches && n.matches('[data-key]')); };
      let over = at(e);
      const move = ev => { over && over.classList.remove('is-target'); over = at(ev); over && over.classList.add('is-target'); };
      const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); ghost.remove(); if (over) { over.classList.remove('is-target'); assign(chip.dataset.app, over.dataset.key); } };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });
  });

  /* ---------- the self-playing session ---------- */
  let playing = false, run = 0;
  const wait = (ms, id) => new Promise((res, rej) => setTimeout(() => (id === run ? res() : rej(0)), ms));
  const pos = { x: 860, y: 470 };
  const center = node => { const a = node.getBoundingClientRect(), b = dk.getBoundingClientRect(), s = b.width / W; return { x: (a.left - b.left + a.width / 2) / s, y: (a.top - b.top + a.height / 2) / s }; };
  const moveTo = async (node, id, ms = 650) => { const p = center(node); pos.x = p.x; pos.y = p.y; cursor.style.transitionDuration = ms + 'ms'; cursor.style.transform = `translate(${p.x - 4}px, ${p.y - 3}px)`; await wait(ms + 80, id); };
  const tap = async (node, id) => { cursor.classList.add('is-press'); node.classList.add('is-down'); await wait(160, id); cursor.classList.remove('is-press'); node.classList.remove('is-down'); };
  const key = c => keyEls[c];

  const reset = () => {
    Object.keys(map).forEach(k => delete map[k]);
    Object.assign(map, JSON.parse(JSON.stringify(base)));
    dk.querySelectorAll('.dk-chip').forEach(c => c.classList.remove('is-used'));
    selected = 'S'; draw(); stopTimer(); awake(false); setTry(false); [...down].forEach(c => press(c, false));
  };

  async function session(id) {
    reset();
    cursor.classList.add('is-on');
    await wait(500, id);
    await moveTo(key('KeyG'), id); await tap(key('KeyG'), id); select('G'); await wait(1300, id);
    await moveTo(tryBtn, id); await tap(tryBtn, id); setTry(true); await wait(500, id);
    press('ShiftRight', true); await wait(350, id);
    await moveTo(key('KeyS'), id, 500); press('KeyS', true); announce(comboFor('KeyS')); await wait(260, id); press('KeyS', false); await wait(1400, id);
    press('ShiftRight', false); press('MetaRight', true); await wait(300, id);
    await moveTo(key('KeyK'), id, 450); press('KeyK', true); announce(comboFor('KeyK')); await wait(260, id); press('KeyK', false); await wait(1400, id);
    press('MetaRight', false); await moveTo(tryBtn, id, 500); await tap(tryBtn, id); setTry(false); await wait(300, id);
    // drag Firefox onto F
    const chip = dk.querySelector('.dk-chip[data-app="Firefox"]');
    await moveTo(chip, id); cursor.classList.add('is-press');
    const ghost = chip.cloneNode(true); ghost.classList.add('dk-ghost');
    const c0 = center(chip); ghost.style.transform = `translate(${c0.x - 20}px, ${c0.y - 14}px)`;
    dk.appendChild(ghost); void ghost.offsetWidth; ghost.classList.add('is-glide');
    await wait(120, id).catch(e => { ghost.remove(); throw e; });
    const f = key('KeyF'); const c1 = center(f);
    cursor.style.transitionDuration = '900ms'; cursor.style.transform = `translate(${c1.x - 4}px, ${c1.y - 3}px)`;
    ghost.style.transform = `translate(${c1.x - 20}px, ${c1.y - 14}px)`;
    await wait(500, id).catch(e => { ghost.remove(); throw e; }); f.classList.add('is-target');
    await wait(450, id).catch(e => { ghost.remove(); throw e; });
    cursor.classList.remove('is-press'); f.classList.remove('is-target'); ghost.remove(); assign('Firefox', 'F');
    await wait(1600, id);
    // start a Pomodoro, then Keep Awake
    await moveTo($('[data-start]'), id, 800); await tap($('[data-start]'), id); startTimer(25, 'Focus · round 1 of 4', true); await wait(1500, id);
    const sw = $('[data-awake-sw]'); await moveTo(sw, id, 600); await tap(sw, id); awake(true); await wait(1400, id);
    await moveTo(key('Slash'), id, 900); await tap(key('Slash'), id); select('/'); await wait(2600, id);
    cursor.classList.remove('is-on'); await wait(900, id);
  }

  async function play() {
    if (playing || reduce || !auto) return;
    playing = true; dk.classList.add('is-auto'); const id = ++run;
    try { while (id === run) await session(id); } catch { /* stopped */ }
  }
  function stopPlay() {
    if (!playing) return;
    playing = false; run++; dk.classList.remove('is-auto'); cursor.classList.remove('is-on', 'is-press');
    dk.querySelectorAll('.dk-ghost').forEach(g => g.remove()); dk.querySelectorAll('.is-target').forEach(n => n.classList.remove('is-target'));
    [...down].forEach(c => press(c, false));
  }

  /* ---------- fit, pause button, start ---------- */
  const still = host.querySelector('.dk-still');
  host.appendChild(fit);
  if (still) still.remove();
  // On a phone the Deck is too small to tap: it plays as a picture and takes no taps.
  const size = () => {
    const k = Math.min(1, fit.clientWidth / W);
    dk.style.transform = `scale(${k})`; fit.style.height = dk.offsetHeight * k + 'px';
    const small = fit.clientWidth < 640;
    fit.inert = small;
    if (small) { fit.setAttribute('role', 'img'); fit.setAttribute('aria-label', 'The App Switch Deck: a keyboard with each app shortcut on its key, the selected key\'s apps, and the Live column'); }
    else { fit.removeAttribute('role'); fit.removeAttribute('aria-label'); }
  };
  new ResizeObserver(size).observe(fit); size();

  if (!reduce) {
    const pb = el('button', 'loop-pause');
    pb.type = 'button';
    const icons = { pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>', play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>' };
    const label = () => { pb.innerHTML = auto ? icons.pause : icons.play; pb.setAttribute('aria-label', auto ? 'Pause the Deck demo' : 'Play the Deck demo'); };
    pb.addEventListener('click', () => { auto = !auto; label(); auto ? play() : (stopPlay(), clearTimeout(idleT)); });
    label();
    host.appendChild(pb);
    const startWhenSeen = new IntersectionObserver(es => { if (es[0].isIntersecting) { startWhenSeen.disconnect(); setTimeout(play, 900); } }, { threshold: 0.4 });
    startWhenSeen.observe(dk);
  }
})();
