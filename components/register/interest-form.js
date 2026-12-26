// Register your interest: one question at a time, for alharamaintravels.com.au and alharamaintravels.uk.
// This file and interest-form.css are shared. The Australian repo holds the master (components/register);
// the UK copy (assets/register) is written by Downloads\Coding Project\aht-register\sync-uk.mjs.
// Everything site-specific (trips, cities, numbers, links) comes in through `config`.

// f: how far down each photo its subject sits, so phones can centre it in whatever space the form leaves.
// tiny: a 12px version, shown blurred for the instant before the real photo is ready.
const SCENES = {
  dusk: { f: 0.8, cap: 'Masjid an-Nabawi at dusk', tiny: 'UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoMABAAA4BaJQBdgBuEqH/820AA/qM3b6vH1sjmHqLXsC+cdDLg3IkELPDXQ1o0QwqcBqlMGMyXRYAA' },
  umbrellas: { f: 0.62, cap: 'Under the umbrellas of Masjid an-Nabawi', tiny: 'UklGRlwAAABXRUJQVlA4IFAAAACwAQCdASoMABAAA4BaJZACdADYn5QAAP5pOA0C2x1GFYBc+aDsxu5dr3eyOY0KatCr0qXPAgCjX5zhKZ1Vy783PnQFCSKOqaLBRUvdj2gAAA==' },
  greendome: { f: 0.8, cap: 'The green dome, Madinah', tiny: 'UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoMABAAA4BaJbACdAEJB3IK6AD+5AZEWTght3J9neDtNZ8PMwtlQKrcuSW81B8s9N+1O1e6JRj4d84XsUBJxgAA' },
  window: { f: 0.36, cap: 'Over Arabia, on the way', tiny: 'UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoMABAAA4BaJaACdAEOtNWAAP7N/evg5bSJKdKqm7VBeJtHeEZ5GzGi2/G/MYZKONhSnC0MAAA=' },
  sunset: { f: 0.48, cap: 'Sunset in the courtyard, Madinah', tiny: 'UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoMABAAA4BaJbACdADZPtE9IADpOOCc6Sd/Zw16Gj/wZ+Oop2NnT0hL3tdaDni8R/yoFTr/HiKCZ5pXjpwmLzIAAAA=' },
  minarets: { f: 0.52, cap: 'The minarets of Masjid an-Nabawi', tiny: 'UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoMABAAA4BaJagCdADczlgFQAD+4c5sUAmM6NahW9ReDBW7QB8BrJVMhmowW0bFeDjRSKIG1cMEwunAw63ysXBjEpgAAA==' },
  kaaba: { f: 0.7, cap: 'The Kaaba, Makkah', tiny: 'UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoMABAAA4BaJYgCdAEO0ov3i/lbAAD+w7qqxT1sP9eJeYiCWrq/wsLZQ7WG6rWH/+xHB1S8E+xns4SVqsHmWG+Pd8X+n7fa9cEsVyPB4LRCpjwAAAA=' },
  taraweeh: { f: 0.55, cap: 'A night of prayer in Madinah', tiny: 'UklGRl4AAABXRUJQVlA4IFIAAADQAQCdASoMABAAA4BaJZQAAl2E6KUkAAD+765/JuIG7uL+CV0whQpgjAiycqE6b/9xUHyUOvKkF48Ze/2J46ecsGePHMf2GlYMTaAZzjHMwEAA' },
  quba: { f: 0.76, cap: 'Masjid Quba, Madinah', tiny: 'UklGRlQAAABXRUJQVlA4IEgAAADwAQCdASoMABAAA4BaJaACdADaPnso4VAA/ryAnN6uWgsgyEIf6qX6+CkgAs1TD5rTPX1sVR/D/ls/cI/gSO50uvekgfXQAAA=' },
  arch: { f: 0.55, cap: 'First sight of the Kaaba', tiny: 'UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoMABAAA4BaJZwAAq8M29QV9QAA/eF3YNnosN416DS+RNvrVcFaP9HB57OA83hHZ6mLlrlW4q/7KzWydeom71GQKfTtbPwBwAA=' },
};

const ICON = {
  back: '<path d="M15 18l-6-6 6-6"/>',
  minus: '<path d="M6 12h12"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const svg = (name, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const SIZES = '(min-width: 900px) 42vw, 100vw';
const srcset = (assets, name) => `${assets}${name}-720.webp 720w, ${assets}${name}.webp 1100w`;
const tinyBg = (name) => `background-image:url(data:image/webp;base64,${SCENES[name].tiny})`;

const tripList = (config) => [
  ...config.trips,
  { ...config.nextTrip, id: 'next', scene: 'dusk' },
  { id: 'custom', name: 'Custom package', detail: 'Your own dates and group', scene: 'window' },
];

// One answer in a list. Trips are real links, so a tap counts even before the script has loaded.
function optHTML(o, i, chosen, assets, asLink) {
  const letter = String.fromCharCode(65 + i);
  const on = chosen === o.id;
  const open = asLink ? `a href="?trip=${encodeURIComponent(o.id)}"${on ? ' aria-current="true"' : ''}` : `button type="button" aria-pressed="${on}"`;
  return `<${open} class="ahf-opt${on ? ' on' : ''}${o.scene ? '' : ' plain'}" data-id="${esc(o.id)}" data-key="${letter.toLowerCase()}" style="--i:${i + 2}">`
    + (o.scene ? `<img class="ahf-thumb" src="${assets}${o.scene}-thumb.webp" alt="" width="40" height="48">` : '')
    + `<span class="ahf-opt-t"><strong>${esc(o.name)}</strong>${o.detail ? `<span>${esc(o.detail)}</span>` : ''}</span>`
    + `<span class="ahf-mark" aria-hidden="true"><span class="ahf-letter">${letter}</span><span class="ahf-tick">${svg('tick', 16)}</span></span>`
    + `</${asLink ? 'a' : 'button'}>`;
}
const optsHTML = (items, chosen, assets, asLink) => `<div class="ahf-opts">${items.map((o, i) => optHTML(o, i, chosen, assets, asLink)).join('')}</div>`;
const firstQuestion = (config, chosen) => `<h1 class="ahf-q" tabindex="-1" style="--i:0">Which Umrah are you interested in?</h1>`
  + `<p class="ahf-sub" style="--i:1">Assalamu alaykum. A few quick questions and our team will be in touch. No payment, no obligation.</p>`
  + optsHTML(tripList(config), chosen, config.assets, true);

/** The whole first screen as HTML, so it is on the page before any script runs. */
export function shellHTML(config) {
  const line = '<svg class="ahf-line" aria-hidden="true"><path class="ahf-line-base"/><path class="ahf-line-fill"/></svg>';
  return `<div class="ahf-view" aria-hidden="true"><div class="ahf-arch"><img class="on first" data-scene="dusk" alt="" decoding="async" fetchpriority="high" sizes="${SIZES}" srcset="${srcset(config.assets, 'dusk')}" src="${config.assets}dusk.webp" style="object-position:50% ${SCENES.dusk.f * 100}%;${tinyBg('dusk')}"></div><p class="ahf-cap">${SCENES.dusk.cap}</p>${line}</div>`
    + `<a class="ahf-logo" href="${esc(config.home)}" aria-label="Al-Haramain Travels, home"><picture><source media="(max-width: 899px)" srcset="${esc(config.logoLight)}"><img src="${esc(config.logo)}" alt="" width="150" height="95"></picture></a>`
    + `<form class="ahf-sheet" novalidate><div class="ahf-top"><button type="button" class="ahf-back" aria-label="Back to the previous question" hidden>${svg('back')}</button><span class="ahf-count" aria-live="polite"></span></div>`
    + `<div class="ahf-scroll"><div class="ahf-stage"><div class="ahf-q-wrap enter">${firstQuestion(config, null)}</div></div></div>${line}</form>`;
}

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'html') el.innerHTML = v; // only ever our own markup, never what someone typed
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
  return el;
}
const fromHTML = (html) => { const t = document.createElement('template'); t.innerHTML = html; return [...t.content.children]; };

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function toE164(raw, dial) {
  const d = String(raw || '').replace(/[^\d+]/g, '');
  if (d.startsWith('+')) return ('+' + d.slice(1).replace(/\D/g, '')).replace(`+${dial}0`, `+${dial}`); // +44 (0)7700 → +447700
  if (d.startsWith('00')) return '+' + d.slice(2);
  if (d.startsWith('0')) return '+' + dial + d.slice(1);
  if (d.startsWith(dial) && d.length > 10) return '+' + d;
  return '+' + dial + d;
}

// "gmial.com" → "gmail.com". Only ever a suggestion the person can tap.
const MAIL = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'live.com', 'hotmail.co.uk', 'yahoo.co.uk', 'btinternet.com', 'yahoo.com.au', 'outlook.com.au', 'bigpond.com', 'optusnet.com.au'];
const MAIL_OK = ['ymail.com', 'mail.com', 'me.com', 'gmx.com', 'googlemail.com', 'live.co.uk', 'live.com.au', 'outlook.co.uk'];
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nextRow = [i];
    for (let j = 1; j <= b.length; j++) nextRow[j] = Math.min(row[j] + 1, nextRow[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = nextRow;
  }
  return row[b.length];
}
function betterEmail(email) {
  const [user, domain] = email.trim().toLowerCase().split('@');
  if (!user || !domain || domain.length < 6 || MAIL.includes(domain) || MAIL_OK.includes(domain)) return '';
  const best = MAIL.map((m) => [distance(domain, m), m]).sort((x, y) => x[0] - y[0])[0];
  return best[0] <= 2 ? `${email.trim().split('@')[0]}@${best[1]}` : '';
}

const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const asDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const niceDay = (iso) => { const d = asDate(iso); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };

export function mountInterestForm(root, config) {
  const mobile = window.matchMedia('(max-width: 899px)');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const HOLD = 230; // long enough to see your choice tick, short enough not to wait for it
  const DRAFT = 'aht-interest';
  const off = [];
  const listen = (target, type, fn, opt) => { target.addEventListener(type, fn, opt); off.push(() => target.removeEventListener(type, fn, opt)); };

  const blank = () => ({
    trip: null, people: 1, adults: 1, children: 0, infants: 0, ages: '', pkg: null, city: '', cityOther: false,
    dateMode: 'exact', from: '', to: '', months: [], nights: '', level: null, flights: null,
    name: '', email: '', phone: '', note: '', noteOpen: false,
  });
  let state = blank();
  let index = 0;
  let sent = false;
  let sending = false;
  let pushed = 0;
  let timer = 0;
  let sheetMove = null;
  let mailSeen = ''; // the address we last offered a correction for
  let offerMail = () => false;

  const trips = tripList(config);
  const trip = () => trips.find((t) => t.id === state.trip);
  const isCustom = () => state.trip === 'custom';

  // ---------- Frame: adopt what the page arrived with, or draw it ----------
  const names = (els) => [...els].map((e) => e.textContent).join('|');
  const probe = document.createElement('div');
  probe.innerHTML = firstQuestion(config, null);
  const arrived = root.querySelector('.ahf-sheet') && names(root.querySelectorAll('.ahf-opt')) === names(probe.querySelectorAll('.ahf-opt'));
  if (!arrived) root.innerHTML = shellHTML(config);
  root.classList.add('ahf');
  const $ = (s) => root.querySelector(s);
  const [view, arch, cap, sheet, back, count, scroll, stage] = ['.ahf-view', '.ahf-arch', '.ahf-cap', '.ahf-sheet', '.ahf-back', '.ahf-count', '.ahf-scroll', '.ahf-stage'].map($);
  const line = (el) => ({ el, base: el.firstChild, fill: el.lastChild, len: 0 });
  const lineD = line(view.querySelector('.ahf-line'));
  const lineM = line(sheet.querySelector(':scope > .ahf-line'));
  listen(sheet, 'submit', (e) => { e.preventDefault(); next(); });
  listen(back, 'click', goBack);

  // The gold line: it traces the archway on wide screens and the curved top of the sheet on phones.
  function drawLines() {
    if (mobile.matches) {
      const w = sheet.clientWidth;
      const r = 26;
      setPath(lineM, `M1 ${r} A ${w / 2 - 1} ${r - 1} 0 0 1 ${w - 1} ${r}`, w, r + 2);
    } else {
      const v = view.getBoundingClientRect();
      const a = arch.getBoundingClientRect();
      const gap = 14;
      const x0 = a.left - v.left - gap;
      const x1 = a.right - v.left + gap;
      const top = a.top - v.top - gap;
      const r = (x1 - x0) / 2;
      setPath(lineD, `M${x0} ${v.height} L${x0} ${top + r} A${r} ${r} 0 0 1 ${x1} ${top + r} L${x1} ${v.height}`, v.width, v.height);
    }
  }
  function setPath(l, d, w, ht) {
    if (l.d === d) return;
    l.d = d;
    l.el.setAttribute('viewBox', `0 0 ${w} ${ht}`);
    l.el.style.width = `${w}px`;
    l.el.style.height = `${ht}px`;
    l.base.setAttribute('d', d);
    l.fill.setAttribute('d', d);
    l.len = l.fill.getTotalLength();
    l.fill.style.strokeDasharray = l.len;
    l.fill.style.transition = 'none';
    l.fill.style.strokeDashoffset = l.len * (1 - progress());
    l.fill.getBoundingClientRect();
    l.fill.style.transition = '';
  }
  const progress = () => (sent ? 1 : Math.max(0.05, index / flow().length));
  function paintProgress(p = progress(), slow = false) {
    for (const l of [lineD, lineM]) {
      if (!l.len) continue;
      l.fill.style.transitionDuration = slow ? '9s' : '';
      l.fill.style.strokeDashoffset = l.len * (1 - p);
    }
  }

  // ---------- Scenery ----------
  let sceneNow = 'dusk';
  const photos = new Map(); // each photo is made once and kept ready, so showing it costs nothing
  const ready = (img) => (img.decode ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = img.onerror = r; }));
  photos.set('dusk', { img: arch.firstElementChild, ready: ready(arch.firstElementChild) });
  function photo(name) {
    if (!photos.has(name)) {
      const img = h('img', { alt: '', decoding: 'async', sizes: SIZES, 'data-scene': name, style: `object-position:50% ${SCENES[name].f * 100}%;${tinyBg(name)}` });
      img.srcset = srcset(config.assets, name);
      photos.set(name, { img, ready: ready(img) });
    }
    return photos.get(name);
  }
  async function setScene(name) {
    if (!SCENES[name] || name === sceneNow) return;
    sceneNow = name;
    // Wait a heartbeat for the sharp photo; if it is not here yet, its soft version fades in and sharpens itself.
    const { img, ready: sharp } = photo(name);
    await Promise.race([sharp, new Promise((r) => setTimeout(r, 90))]);
    if (sceneNow !== name) return;
    img.classList.remove('on', 'first');
    place(img); // in position before it is on the page, so it never slides in from somewhere else
    arch.append(img);
    img.getBoundingClientRect();
    img.classList.add('on');
    cap.textContent = SCENES[name].cap;
    setTimeout(() => { if (arch.lastChild === img) while (arch.children.length > 1) arch.firstChild.remove(); }, 950);
  }
  // Phones: slide each photo so its subject sits in the middle of the space above the sheet.
  function place(extra) {
    const shown = extra ? [extra] : arch.children;
    if (!mobile.matches) { arch.style.height = ''; for (const i of shown) i.style.removeProperty('--ty'); return; }
    const H = root.clientHeight;
    const open = H - sheet.offsetHeight + 26;
    const tall = Math.max(root.clientWidth * 1.34, H * 0.86);
    arch.style.height = `${tall}px`;
    for (const i of shown) i.style.setProperty('--ty', `${Math.round(clamp((open + 34) / 2 - SCENES[i.dataset.scene].f * tall, open - tall, 0))}px`);
  }
  // While the person reads the first question, bring the rest of the journey in quietly, in the order they will see it.
  function warmUp() {
    if (navigator.connection && navigator.connection.saveData) return;
    const order = [...new Set(['umbrellas', 'greendome', 'window', 'kaaba', 'arch', 'sunset', 'minarets', ...(finePointer.matches ? trips.map((t) => t.scene) : [])])];
    const step = () => { const n = order.shift(); if (n && root.isConnected) photo(n).ready.then(() => setTimeout(step, 30)); };
    step();
  }

  // ---------- Small parts ----------
  const heading = (title, sub) => [
    h('h1', { class: 'ahf-q', tabindex: '-1' }, title),
    sub && h('p', { class: 'ahf-sub' }, sub),
  ];
  const error = () => h('p', { class: 'ahf-err', role: 'alert' });
  const submit = (label, hidden) => h('div', { class: 'ahf-actions', hidden },
    h('button', { type: 'submit', class: 'ahf-btn' }, h('span', {}, label), h('span', { class: 'ahf-btn-i', html: svg('arrow', 18) })));
  const later = (fn) => { clearTimeout(timer); timer = setTimeout(fn, calm.matches ? 90 : HOLD); };

  // A list of answers. Choosing one ticks it, then moves on by itself; changing your mind in time is fine.
  function wireOptions(box, items, choose, asLink) {
    box.querySelectorAll('.ahf-opt').forEach((btn) => {
      const o = items.find((x) => x.id === btn.dataset.id);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (sending) return;
        box.querySelectorAll('.ahf-opt').forEach((b) => {
          b.classList.toggle('on', b === btn);
          if (asLink) b.toggleAttribute('aria-current', b === btn); else b.setAttribute('aria-pressed', String(b === btn));
        });
        choose(o);
        save();
        later(next);
      });
      if (!o.scene) return;
      btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setScene(o.scene); });
      btn.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && step().scene === 'dusk') setScene('dusk'); });
      btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) setScene(o.scene); });
    });
    return box;
  }
  const options = (items, chosen, choose) => wireOptions(fromHTML(optsHTML(items, chosen, config.assets, false))[0], items, choose, false);

  function stepper(label, hint, key, min, max, big, changed) {
    const out = h('output', { class: 'ahf-num', 'aria-live': 'polite' }, String(state[key]));
    const set = (d) => {
      const v = clamp(state[key] + d, min, max);
      if (v === state[key]) return;
      state[key] = v;
      out.textContent = String(v);
      if (!calm.matches && out.animate) out.animate([{ transform: `translateY(${d > 0 ? 12 : -12}px)`, opacity: 0.15 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: EASE });
      sync(); save(); changed && changed();
    };
    const sync = () => { less.disabled = state[key] <= min; more.disabled = state[key] >= max; };
    // Tap for one, hold to run.
    const round = (icon, name, d) => {
      let wait = 0; let run = 0; let ran = false;
      const stop = () => { clearTimeout(wait); clearInterval(run); };
      return h('button', {
        type: 'button', class: 'ahf-round', 'aria-label': `${name}: ${label}`, html: svg(icon),
        onpointerdown: () => { ran = false; wait = setTimeout(() => { ran = true; run = setInterval(() => set(d), 85); }, 420); },
        onpointerup: stop, onpointerleave: stop, onpointercancel: stop, oncontextmenu: (e) => e.preventDefault(),
        onclick: () => { stop(); if (!ran) set(d); ran = false; },
      });
    };
    const less = round('minus', 'One fewer', -1);
    const more = round('plus', 'One more', 1);
    sync();
    return h('div', { class: big ? 'ahf-count-big' : 'ahf-row', role: 'group', 'aria-label': label },
      !big && h('span', { class: 'ahf-row-t' }, h('strong', {}, label), h('span', {}, hint)),
      h('span', { class: 'ahf-step' }, less, out, more));
  }

  function chips(items, isOn, toggle, cls = '') {
    return h('div', { class: `ahf-chips ${cls}` }, items.map((c) => {
      const b = h('button', { type: 'button', class: 'ahf-chip' + (isOn(c) ? ' on' : ''), 'aria-pressed': String(isOn(c)), onclick: () => {
        toggle(c);
        b.parentNode.querySelectorAll('.ahf-chip').forEach((x, i) => { const on = isOn(items[i]); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
        save();
      } }, c.label || c);
      return b;
    }));
  }

  function field(label, key, attrs, optional) {
    const id = `ahf-${key}`;
    const input = h(attrs.rows ? 'textarea' : 'input', { id, name: key, class: 'ahf-input', ...attrs, oninput: (e) => { state[key] = e.target.value; if (input.hasAttribute('aria-invalid')) { input.removeAttribute('aria-invalid'); say(''); } save(); } });
    input.value = state[key];
    return h('div', { class: 'ahf-field' }, h('label', { for: id }, label, optional && h('span', {}, ' (optional)')), input);
  }

  // Changes what is in the sheet and lets it glide to its new height. Only transforms move, so it stays smooth on any phone.
  function glide(change, ms = 460) {
    const a = sheet.getBoundingClientRect().top;
    if (sheetMove) sheetMove.cancel();
    change();
    const d = mobile.matches && !root.classList.contains('kb') ? a - sheet.getBoundingClientRect().top : 0;
    if (Math.abs(d) > 1 && !calm.matches && sheet.animate) sheetMove = sheet.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: ms, easing: EASE });
    place();
    return d;
  }

  // ---------- The questions ----------
  const Q = {
    trip: {
      scene: 'dusk',
      render: () => {
        const parts = fromHTML(firstQuestion(config, state.trip));
        wireOptions(parts[2], trips, (o) => { state.trip = o.id; }, true);
        return parts;
      },
      check: () => (state.trip ? '' : 'Choose a trip to continue.'),
    },
    people: {
      scene: 'umbrellas',
      render: () => [...heading('How many of you are travelling?', 'Count everyone, including children.'), stepper('Travellers', '', 'people', 1, 60, true), submit('Continue')],
    },
    pkg: {
      scene: 'greendome',
      render: () => [
        ...heading('Full package or land package only?'),
        options([
          { id: 'Full package', name: 'Full package', detail: config.fullDetail },
          { id: 'Land package only', name: 'Land package only', detail: config.landDetail },
        ], state.pkg, (o) => { state.pkg = o.id; }),
      ],
      check: () => (state.pkg ? '' : 'Choose one to continue.'),
    },
    home: { scene: 'window', render: () => city('Where do you live?', 'The nearest city is fine.'), check: checkCity },
    party: {
      scene: 'umbrellas',
      render: () => {
        const ages = h('div', { class: 'ahf-reveal', hidden: !(state.children + state.infants) },
          field('How old are the children?', 'ages', { type: 'text', maxlength: '120', placeholder: 'e.g. 3, 7 and 11', enterkeyhint: 'next' }, true),
          h('p', { class: 'ahf-hint' }, 'Age rules apply to Umrah visas for young children, so this helps us advise you properly.'));
        const kids = () => { const none = !(state.children + state.infants); if (ages.hidden !== none) glide(() => { ages.hidden = none; }); };
        return [
          ...heading('Who is travelling?'),
          h('div', { class: 'ahf-rows' },
            stepper('Adults', '12 and over', 'adults', 1, 60, false),
            stepper('Children', '2 to 11', 'children', 0, 30, false, kids),
            stepper('Infants', 'Under 2', 'infants', 0, 10, false, kids)),
          ages, submit('Continue'),
        ];
      },
    },
    from: { scene: 'window', render: () => city('Which city are you flying from?'), check: checkCity },
    dates: {
      scene: 'sunset',
      render: () => {
        const today = isoDay(new Date());
        const nights = h('p', { class: 'ahf-hint', 'aria-live': 'polite' });
        const count_ = () => {
          const n = state.from && state.to ? Math.round((asDate(state.to) - asDate(state.from)) / 864e5) : 0;
          nights.textContent = n > 0 ? `That’s ${plural(n, 'night', 'nights')} away.` : 'Not sure when you’ll be back? Leave it blank.';
        };
        const pick = (e) => { try { e.currentTarget.showPicker(); } catch { /* the browser opens it its own way */ } };
        const from = field('Leaving', 'from', { type: 'date', min: today, onclick: pick });
        const to = field('Coming home', 'to', { type: 'date', min: state.from || today, onclick: pick });
        from.lastChild.addEventListener('change', () => { to.lastChild.min = state.from || today; count_(); say(''); });
        to.lastChild.addEventListener('change', () => { count_(); say(''); });
        count_();
        const exact = h('div', {}, h('div', { class: 'ahf-two' }, from, to), nights);
        const months = [];
        const now = new Date();
        for (let i = 1; i <= 15; i++) {
          const m = new Date(now.getFullYear(), now.getMonth() + i, 1);
          months.push({ id: `${MONTHS[m.getMonth()]} ${m.getFullYear()}`, label: `${MONTHS[m.getMonth()].slice(0, 3)} ${String(m.getFullYear()).slice(2)}` });
        }
        const flexible = h('div', {},
          h('p', { class: 'ahf-label' }, 'Which months could work? Pick any.'),
          chips(months, (m) => state.months.includes(m.id), (m) => { state.months = months.map((x) => x.id).filter((x) => (x === m.id) !== state.months.includes(x)); say(''); }, 'grid'),
          h('p', { class: 'ahf-label' }, 'For how long?'),
          chips(['About a week', '10 days', '2 weeks', 'Not sure yet'], (c) => state.nights === c, (c) => { state.nights = state.nights === c ? '' : c; }));
        const swap = () => { exact.hidden = state.dateMode !== 'exact'; flexible.hidden = state.dateMode === 'exact'; };
        swap();
        const tabs = h('div', { class: 'ahf-seg', 'data-on': state.dateMode }, [['exact', 'I have dates'], ['flexible', 'I’m flexible']].map(([id, label]) => h('button', {
          type: 'button', class: state.dateMode === id ? 'on' : '', 'aria-pressed': String(state.dateMode === id),
          onclick: (e) => {
            if (state.dateMode === id) return;
            state.dateMode = id; tabs.dataset.on = id; save();
            tabs.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-pressed', String(b === e.currentTarget)); });
            stage.querySelector('.ahf-err').textContent = '';
            glide(swap);
            rise([id === 'exact' ? exact : flexible], 1);
          },
        }, label)));
        return [...heading('When would you like to go?'), tabs, exact, flexible, error(), submit('Continue')];
      },
      check: () => {
        if (state.dateMode === 'exact') {
          if (!state.from) return 'Add a leaving date, or choose “I’m flexible”.';
          if (state.to && state.to < state.from) return 'The date you come home is before the date you leave.';
          return '';
        }
        return state.months.length ? '' : 'Pick at least one month.';
      },
    },
    level: {
      scene: 'greendome',
      render: () => [
        ...heading('What level of package suits you?'),
        options([
          { id: 'Luxury', name: 'Luxury', detail: 'The finest hotels, closest to the Haram' },
          { id: 'Premium', name: 'Premium', detail: 'Very comfortable, close to the Haram' },
          { id: 'Economy', name: 'Economy', detail: 'Clean, simple and good value' },
        ], state.level, (o) => { state.level = o.id; }),
      ],
      check: () => (state.level ? '' : 'Choose one to continue.'),
    },
    flights: {
      scene: 'minarets',
      render: () => [
        ...heading('Should we include flights?'),
        options([
          { id: 'Including flights', name: 'Including flights', detail: `We book them from ${state.city.trim() || 'your city'}` },
          { id: 'Without flights', name: 'Without flights', detail: 'You book them, we do the rest' },
        ], state.flights, (o) => { state.flights = o.id; }),
      ],
      check: () => (state.flights ? '' : 'Choose one to continue.'),
    },
    details: {
      scene: 'kaaba',
      render: () => {
        if (!document.getElementById('ahf-pre')) document.head.append(h('link', { id: 'ahf-pre', rel: 'preconnect', href: 'https://api.web3forms.com', crossorigin: '' }));
        const note = field('Anything we should know?', 'note', { rows: 3, maxlength: '1200', placeholder: isCustom() ? 'e.g. travelling with elderly parents, wheelchair needed' : 'e.g. questions about the trip' }, true);
        note.hidden = !state.noteOpen;
        const add = h('button', { type: 'button', class: 'ahf-link', hidden: state.noteOpen, onclick: () => { state.noteOpen = true; glide(() => { note.hidden = false; add.hidden = true; }); note.lastChild.focus({ preventScroll: true }); } }, 'Add a note');
        const trap = h('input', { type: 'checkbox', name: 'botcheck', class: 'ahf-trap', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
        const email = field('Email', 'email', { type: 'email', autocomplete: 'email', inputmode: 'email', maxlength: '160', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'send' });
        const fix = h('button', { type: 'button', class: 'ahf-fix', hidden: true });
        // Returns true when it has just pointed out a likely typo the person has not seen yet.
        offerMail = () => {
          const better = betterEmail(state.email);
          const fresh = !!better && mailSeen !== state.email.trim();
          if (better) mailSeen = state.email.trim();
          if (!better !== fix.hidden || (better && fix.dataset.to !== better)) {
            fix.dataset.to = better;
            fix.replaceChildren('Did you mean ', h('strong', {}, better), '?');
            glide(() => { fix.hidden = !better; });
          }
          return fresh;
        };
        let typing = 0;
        fix.addEventListener('click', () => { const input = email.querySelector('input'); state.email = input.value = fix.dataset.to; input.removeAttribute('aria-invalid'); save(); glide(() => { fix.hidden = true; }); });
        email.querySelector('input').addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(() => { if (email.isConnected && !sent && !sending) offerMail(); }, 550); });
        email.append(fix);
        // UK rules: anyone added to the mailing list must be able to say no at the moment they give their details.
        const optOut = config.optOut && h('label', { class: 'ahf-opt' }, h('input', { type: 'checkbox', name: 'noUpdates' }), h('span', {}, 'Please don’t send me Umrah updates by email'));
        if (optOut) {
          const box = optOut.querySelector('input');
          box.checked = !!state.noUpdates;
          box.addEventListener('change', () => { state.noUpdates = box.checked; save(); });
        }
        return [
          ...heading('Last one. Where should we reach you?'),
          h('div', { class: 'ahf-fields' },
            field('Full name', 'name', { type: 'text', autocomplete: 'name', maxlength: '100', autocapitalize: 'words', enterkeyhint: 'next' }),
            field('Mobile', 'phone', { type: 'tel', autocomplete: 'tel', inputmode: 'tel', maxlength: '24', placeholder: config.phoneExample, enterkeyhint: 'next' }),
            email, note, add, optOut, trap),
          error(), submit(isCustom() ? 'Send my request' : 'Register my interest'),
          h('p', { class: 'ahf-fine' }, config.optOut ? 'We will contact you about your enquiry. Unless you tick the box, we will also send you our Umrah updates. Unsubscribe any time.' : 'We will contact you about your enquiry and send you our Umrah updates. Unsubscribe any time.', config.privacy && ' ', config.privacy && h('a', { href: config.privacy, target: '_blank', rel: 'noopener' }, 'Privacy policy')),
        ];
      },
      check: () => {
        const bad = (key, msg) => { const i = stage.querySelector(`[name="${key}"]`); if (i) { i.setAttribute('aria-invalid', 'true'); i.focus(); } return msg; };
        if (state.name.trim().length < 2) return bad('name', 'Please add your name.');
        if (!/^\+\d{9,15}$/.test(toE164(state.phone, config.dial))) return bad('phone', 'That mobile number looks incomplete.');
        if (!EMAIL_RE.test(state.email.trim())) return bad('email', 'That email address doesn’t look right.');
        if (offerMail()) return 'Quick check on your email address, then send again.';
        return '';
      },
    },
  };

  function city(title, sub) {
    const other = h('div', { class: 'ahf-reveal', hidden: !state.cityOther }, field('City', 'city', { type: 'text', maxlength: '80', autocomplete: 'address-level2', enterkeyhint: 'next' }));
    const go = submit('Continue', !state.cityOther);
    if (!state.cityOther) other.querySelector('input').value = '';
    const list = [...config.cities, 'Somewhere else'];
    const on = (c) => (c === 'Somewhere else' ? state.cityOther : !state.cityOther && state.city === c);
    return [
      ...heading(title, sub),
      chips(list, on, (c) => {
        clearTimeout(timer);
        stage.querySelector('.ahf-err').textContent = '';
        const somewhere = c === 'Somewhere else';
        if (somewhere && !state.cityOther) state.city = '';
        if (!somewhere) state.city = c;
        state.cityOther = somewhere;
        if (other.hidden === somewhere) glide(() => { other.hidden = go.hidden = !somewhere; });
        if (somewhere) other.querySelector('input').focus({ preventScroll: true }); else later(next);
      }, 'big'),
      other, error(), go,
    ];
  }
  function checkCity() { return state.city.trim().length > 1 ? '' : state.cityOther ? 'Type your city to continue.' : 'Choose a city to continue.'; }

  const flow = () => (isCustom() ? ['trip', 'party', 'from', 'dates', 'level', 'flights', 'details'] : ['trip', 'people', 'pkg', 'home', 'details']);
  const step = () => Q[flow()[index]];

  // ---------- Moving between questions ----------
  function say(msg) { const e = stage.lastElementChild && stage.lastElementChild.querySelector('.ahf-err'); if (e && e.textContent !== msg) glide(() => { e.textContent = msg; }); }

  function rise(parts, dir) {
    if (calm.matches || !parts[0] || !parts[0].animate) return;
    parts.forEach((c, i) => c.animate([{ opacity: 0, transform: `translateY(${dir * 26}px)` }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 40 + Math.min(i, 9) * 30, easing: EASE, fill: 'backwards' }));
  }

  // dir 1: forwards, the new question comes up from below. dir -1: back the way it came.
  function show(dir) {
    clearTimeout(timer);
    const old = stage.lastElementChild;
    const was = old && old.getBoundingClientRect().top;
    const node = h('div', { class: 'ahf-q-wrap' }, sent ? done() : step().render());
    const leaving = old && !calm.matches && old.animate;
    const shift = glide(() => {
      [...stage.children].forEach((c) => { if (c !== old || !leaving) c.remove(); });
      if (leaving) { old.classList.add('leave'); old.inert = true; }
      stage.append(node);
      scroll.scrollTop = 0;
      sheet.scrollTop = 0;
      back.hidden = sent || index === 0;
      count.textContent = sent || (index === 0 && !state.trip) ? '' : `${index + 1} of ${flow().length}`;
      root.dataset.step = sent ? 'done' : flow()[index];
    });
    if (leaving) {
      // Hold the outgoing question exactly where it was while it fades, whatever the new layout is.
      old.style.top = `${was - stage.getBoundingClientRect().top - (sheetMove && sheetMove.playState === 'running' ? 0 : shift)}px`;
      root.classList.add('moving');
      old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${-dir * 22}px)` }], { duration: 170, easing: 'ease-in', fill: 'forwards' });
      setTimeout(() => { old.remove(); if (stage.children.length === 1) root.classList.remove('moving'); }, 175);
    }
    rise([...node.children].filter((c) => !c.hidden).flatMap((c) => (/ahf-(opts|rows|fields)/.test(c.className) ? [...c.children] : [c])), dir);
    setScene(sent ? 'arch' : step().scene);
    paintProgress();
    const first = finePointer.matches && !sent && [...node.querySelectorAll('.ahf-input:not([type=date])')].find((i) => i.offsetParent);
    (first || node.querySelector('.ahf-q')).focus({ preventScroll: true });
  }

  function next() {
    if (sent || sending) return;
    const problem = step().check && step().check();
    if (problem) return say(problem);
    if (index === flow().length - 1) return send();
    index += 1;
    pushed += 1;
    history.pushState({ ahf: index }, '');
    save();
    show(1);
  }

  function goBack() {
    clearTimeout(timer);
    if (index === 0 || sending) return;
    if (pushed > 0) return history.back();
    index -= 1;
    history.replaceState({ ...(history.state || {}), ahf: index }, '');
    save();
    show(-1);
  }

  // The phone's own back button (or swipe) goes back one question, not off the page.
  listen(window, 'popstate', (e) => {
    const at = e.state && e.state.ahf;
    if (typeof at !== 'number' || sent || sending || at === index) return;
    const dir = at < index ? -1 : 1;
    pushed = Math.max(0, pushed + dir);
    index = Math.min(at, flow().length - 1);
    save();
    show(dir);
  });

  // ---------- Sending ----------
  function answers() {
    if (!isCustom()) return [['Trip', trip().name], ['Travellers', plural(state.people, 'person', 'people')], ['Package', state.pkg], ['Lives in', state.city.trim()]];
    const list = [['Travellers', [plural(state.adults, 'adult', 'adults'), state.children && `${plural(state.children, 'child', 'children')} (2 to 11)`, state.infants && `${plural(state.infants, 'infant', 'infants')} (under 2)`].filter(Boolean).join(', ')]];
    if ((state.children || state.infants) && state.ages.trim()) list.push(['Children’s ages', state.ages.trim()]);
    list.push(['Flying from', state.city.trim()]);
    if (state.dateMode === 'exact') list.push(['Dates', niceDay(state.from) + (state.to ? ` to ${niceDay(state.to)}` : ', return date open')]);
    else {
      list.push(['Dates', `Flexible: ${state.months.join(', ')}`]);
      if (state.nights) list.push(['Length of stay', state.nights]);
    }
    list.push(['Package level', state.level], ['Flights', state.flights]);
    return list;
  }

  async function send() {
    const btn = stage.lastElementChild.querySelector('.ahf-btn');
    const label = btn.firstChild.textContent;
    const trap = stage.lastElementChild.querySelector('.ahf-trap');
    const name = state.name.trim();
    const email = state.email.trim();
    const phone = toE164(state.phone, config.dial);
    const noUpdates = !!(config.optOut && state.noUpdates);
    const heads = isCustom() ? state.adults + state.children + state.infants : state.people;
    say('');
    sending = true;
    btn.setAttribute('aria-disabled', 'true'); btn.classList.add('wait'); btn.firstChild.textContent = 'Sending';
    paintProgress(0.97, true); // the gold line keeps moving while we wait
    if (mobile.matches && document.activeElement) document.activeElement.blur();
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: config.web3key,
          from_name: 'Al-Haramain Travels website',
          subject: isCustom()
            ? `Custom package request: ${name}, ${plural(heads, 'person', 'people')} from ${state.city.trim()} (${state.level})`
            : `Expression of interest: ${trip().name}, ${name}, ${plural(heads, 'person', 'people')}`,
          botcheck: trap && trap.checked ? 'true' : '',
          'Enquiry type': isCustom() ? 'Custom package request' : 'Expression of interest',
          name, email,
          Mobile: phone,
          'Reply on WhatsApp': `https://wa.me/${phone.slice(1)}`,
          ...Object.fromEntries(answers()),
          ...(state.note.trim() ? { Note: state.note.trim() } : {}),
          ...(noUpdates ? { 'Email updates': 'No thanks' } : {}),
          Website: config.site,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'not accepted');
      // The enquiry is safely in the inbox. Add the person to the Brevo list in the background, unless they said no.
      if (!noUpdates) fetch(config.subscribe, { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ email, name, phone, type: 'interest' }) }).catch(() => {});
      // And a row in the enquiries sheet.
      const a = Object.fromEntries(answers());
      fetch(config.sheet, { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ botcheck: trap && trap.checked ? 'true' : '', row: {
        Enquiry: isCustom() ? 'Custom package' : state.trip === 'next' ? 'Next trip list' : 'Group trip',
        Trip: a.Trip, Name: name, Mobile: phone, WhatsApp: `https://wa.me/${phone.slice(1)}`, Email: email, Travellers: a.Travellers, "Children's ages": a['Children’s ages'],
        City: state.city.trim(), Dates: a.Dates, 'Length of stay': a['Length of stay'], Package: a.Package || a['Package level'],
        Flights: a.Flights || (state.pkg === 'Full package' ? 'Including flights' : 'Without flights'), 'Their note': [state.note.trim(), noUpdates && '(No email updates, please)'].filter(Boolean).join(' '), Website: config.site,
      } }) }).catch(() => {});
      sent = true;
      sending = false;
      try { sessionStorage.removeItem(DRAFT); } catch { /* private mode */ }
      show(1);
    } catch {
      sending = false;
      btn.removeAttribute('aria-disabled'); btn.classList.remove('wait'); btn.firstChild.textContent = label;
      paintProgress();
      const e = stage.lastElementChild.querySelector('.ahf-err');
      glide(() => e.replaceChildren('That didn’t send. Check your connection and try again, or ', h('a', { href: waLink(), target: '_blank', rel: 'noopener' }, 'send your answers on WhatsApp'), '.'));
      scroll.scrollTo({ top: scroll.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' });
    }
  }

  const waLink = () => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
    `Assalamu alaykum, I just filled in the interest form.\n${isCustom() ? 'Custom package\n' : ''}${answers().map(([k, v]) => `${k}: ${v}`).join('\n')}\nName: ${state.name.trim()}`)}`;

  function done() {
    const first = state.name.trim().split(/\s+/)[0];
    return [
      h('div', { class: 'ahf-done-tick', 'aria-hidden': 'true', html: '<svg viewBox="0 0 52 52" fill="none"><circle cx="26" cy="26" r="24"/><path d="M15 27l7.5 7.5L37.5 19"/></svg>' }),
      ...heading(`JazakAllahu khair, ${first}`, isCustom()
        ? 'We have your request. Someone on our team will read it and be in touch, usually within one business day, in sha Allah.'
        : state.trip === 'next'
          ? 'You’re on the list. We will let you know as soon as the next trip is announced, in sha Allah.'
          : `We have your interest in ${trip().name}. We will be in touch as soon as dates and pricing are confirmed, in sha Allah.`),
      h('p', { class: 'ahf-sum-line' }, answers().filter(([k]) => !k.endsWith('ages')).map(([, v]) => v.replace(/^Flexible: /, '').replace(/ \([^)]*\)/g, '')).join(', ')),
      h('dl', { class: 'ahf-sum' }, answers().map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
      h('div', { class: 'ahf-actions two' },
        h('a', { class: 'ahf-btn', href: waLink(), target: '_blank', rel: 'noopener' }, h('span', {}, 'Chat on WhatsApp')),
        h('a', { class: 'ahf-link', href: config.home }, 'Back to the website')),
    ];
  }

  // ---------- Remembering answers if the page reloads ----------
  function save() { try { sessionStorage.setItem(DRAFT, JSON.stringify({ state, index })); } catch { /* private mode */ } }
  function restore() {
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT) || 'null');
      if (!d || !d.state) return;
      state = { ...blank(), ...d.state };
      if (state.trip && !trip()) state = blank();
      else if (state.trip) index = clamp(Number(d.index) || 0, 0, flow().length - 1);
    } catch { /* nothing saved */ }
  }

  // ---------- Keyboard, pointer glow, screen size ----------
  listen(document, 'keydown', (e) => {
    if (sent || sending || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = e.target;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) {
      // Enter in a box moves to the next empty one, and only sends from the last.
      if (e.key !== 'Enter' || el.tagName === 'TEXTAREA' || el.type === 'date' || !root.contains(el)) return;
      const boxes = [...stage.lastElementChild.querySelectorAll('input.ahf-input')].filter((i) => i.offsetParent);
      const after = boxes.slice(boxes.indexOf(el) + 1).find((i) => !i.value.trim());
      if (after) { e.preventDefault(); after.focus(); }
      return;
    }
    const btn = e.key.length === 1 && stage.lastElementChild.querySelector(`.ahf-opt[data-key="${CSS.escape(e.key.toLowerCase())}"]`);
    if (btn) { e.preventDefault(); btn.click(); return; }
    if (step().render && flow()[index] === 'people' && /^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
      e.preventDefault();
      stage.lastElementChild.querySelectorAll('.ahf-round')[/Up|Right/.test(e.key) ? 1 : 0].click();
      return;
    }
    if (e.key === 'Enter' && !/^(BUTTON|A)$/.test(el.tagName) && stage.lastElementChild.querySelector('.ahf-actions:not([hidden]) .ahf-btn')) { e.preventDefault(); next(); }
  });
  listen(root, 'pointermove', (e) => {
    if (e.pointerType === 'touch' || !e.target.closest) return;
    const el = e.target.closest('.ahf-opt, .ahf-btn, .ahf-chip');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // Keeps the form above the on-screen keyboard; the photo gives up its space first.
  const vv = window.visualViewport;
  function fit() {
    if (vv && mobile.matches) {
      root.style.setProperty('--ahf-h', `${Math.round(vv.height)}px`);
      root.style.setProperty('--ahf-y', `${Math.round(vv.offsetTop)}px`);
      root.classList.toggle('kb', vv.height < window.innerHeight * 0.75 && vv.scale === 1);
    } else {
      root.style.removeProperty('--ahf-h');
      root.style.removeProperty('--ahf-y');
      root.classList.remove('kb');
    }
    place();
    drawLines();
  }
  if (vv) { listen(vv, 'resize', fit); listen(vv, 'scroll', fit); }
  listen(window, 'resize', fit);
  // Typing: bring the box to the middle of the form, moving only the form's own contents.
  listen(sheet, 'focusin', (e) => {
    if (!mobile.matches || !e.target.classList.contains('ahf-input')) return;
    setTimeout(() => {
      const box = e.target.getBoundingClientRect();
      const area = scroll.getBoundingClientRect();
      scroll.scrollBy({ top: box.top + box.height / 2 - (area.top + area.height / 2), behavior: calm.matches ? 'auto' : 'smooth' });
    }, 300);
  });
  listen(root, 'scroll', () => { root.scrollTop = 0; });

  // ---------- Start ----------
  const here = stage.querySelector('.ahf-opts');
  wireOptions(here, trips, (o) => { state.trip = o.id; }, true);
  root.dataset.step = 'trip';
  fit();
  const wanted = trips.find((t) => t.id === new URLSearchParams(location.search).get('trip'));
  if (!wanted) restore();
  history.replaceState({ ...(history.state || {}), ahf: index }, '');
  if (wanted) here.querySelector(`[data-id="${CSS.escape(wanted.id)}"]`).click(); // came in through a trip's own button: it ticks, then flows on
  else if (index > 0) show(1);
  else if (state.trip) { const o = here.querySelector(`[data-id="${CSS.escape(state.trip)}"]`); if (o) o.classList.add('on'); }
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 250));
  const start = () => idle(warmUp, { timeout: 1200 });
  if (document.readyState === 'complete') start(); else listen(window, 'load', start, { once: true });

  return () => { clearTimeout(timer); off.forEach((f) => f()); root.innerHTML = ''; };
}
