/* Forth: animaciones (AN) y guías visuales (VG) de la v2.0. Se carga antes de kit.js.
   Los kits v1.0 no se tocan: este archivo agrega las dos piezas nuevas a cada tema que tenga gráficos en v2.0/CURSO-UU.js.

   V2.add('CHEM-00.05', {
     title:  título de la animación, en inglés
     steps:  [{ s: segundos, cap: qué se ve, ask: pregunta para el alumno }, …]
     draw:   (t, v) => SVG de 640 × 300. t va de 0 al número de pasos: 1.4 = paso 2, al 40 %. v = valor del control.
     dial:   opcional { label, min, max, step, val, fmt, cap }: control para que el alumno cambie un dato
     frames: opcional, los tres momentos que se imprimen en la guía visual (por defecto [1, 2, 3])
     mix:    { art, cap } confusión común: art se hace con duo(izquierda, derecha, rótulo, rótulo)
     turn:   { art, q, lines } ejercicio sobre un dibujo
     es:     { uso, error, clave } notas para el maestro, en español
   })
   Texto de los dibujos: 21 o más; la guía impresa los reduce a poco más de la mitad. */
window.V2 = (() => {
  const D = window.DIB, { F, C, W, RD, tt } = D, kits = {};
  const cl = x => Math.max(0, Math.min(1, x));
  const li = (t, a, b) => cl((t - a) / (b - a));                       // avance lineal de a hasta b
  const ez = (t, a, b) => { const x = li(t, a, b); return x * x * (3 - 2 * x); };   // avance suave
  const mx = (a, b, p) => a + (b - a) * p;
  const on = (p, s) => p <= 0.01 ? '' : p >= .99 ? s : `<g opacity="${p.toFixed(2)}">${s}</g>`;   // aparece
  const at = (x, y, s, r = 0, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${r ? ` rotate(${r.toFixed(1)})` : ''}${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
  const rn = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // azar fijo
  const atom = (x, y, r = 11, f = C) => D.circ(x, y, r, f, 2.2);
  const box = (x, y, w, h, f = W) => D.rect(x, y, w, h, f, 8, 3);
  const no = (x, y) => D.circ(x, y, 15, RD, 0) + `<path d="M${x - 6} ${y - 6}l12 12m0-12l-12 12" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`;
  const ok = (x, y) => D.circ(x, y, 15, F, 0) + `<path d="M${x - 7} ${y}l5 6 9-11" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const duo = (a, b, ca, cb) => `<g>${a}</g>${at(320, 0, b)}<path d="M320 14V286" stroke="${D.S}" stroke-width="2.5"/>${no(24, 24)}${ok(344, 24)}${tt(160, 288, ca, 21, 'm', 700)}${tt(480, 288, cb, 21, 'm', 700)}`;

  /* Superíndices Unicode a tipografía real, igual que tidy() en kit.js. */
  const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', DN = '₀₁₂₃₄₅₆₇₈₉', cv = (s, a, b) => [...s].map(c => b[a.indexOf(c)]).join('');
  const reU = /[⁰¹²³⁴-⁹⁺⁻]+/g, reD = /[₀-₉]+/g, UT = '0123456789+−', DT = '0123456789';
  const inSvg = s => s.replace(reU, m => `<tspan dy="-.5em" font-size=".72em">${cv(m, UP, UT)}</tspan><tspan dy=".36em">\u200b</tspan>`).replace(reD, m => `<tspan dy=".28em" font-size=".72em">${cv(m, DN, DT)}</tspan><tspan dy="-.2em">\u200b</tspan>`);
  const inHtml = s => s.replace(reU, m => `<sup class="x">${cv(m, UP, UT)}</sup>`).replace(reD, m => `<sub class="x">${cv(m, DN, DT)}</sub>`);
  const pic = (body, label, cls = '') => `<svg class="${cls}" viewBox="0 0 640 300" role="img" aria-label="${label.replace(/<[^>]+>|"/g, '')}">${inSvg(body)}</svg>`;

  const id = c => c.replace('.', '-');
  const add = (code, o) => {
    kits[code] = { code, ...o };
    const t = (window.CATALOGO?.topics || []).find(q => q.code === code);   // para que el buscador también encuentre las piezas nuevas
    if (t) t.temas += ` animación animation guía visual guide v2.0 ${code}-K1-AN ${code}-K1-VG ${id(code)}-K1-AN ${id(code)}-K1-VG`;
  };
  const init = o => o.dial ? o.dial.val : 0;

  /* ---------- Guía visual impresa ---------- */
  const LOGO = '<svg class="logo" viewBox="0 0 474 176" role="img" aria-label="forth."><use href="#logo"/></svg>';
  const sheet = o => {
    const fr = o.frames || [1, 2, 3];
    return `<article class="sheet vg" lang="en"><header class="sh">${LOGO}<div class="kind">Visual guide<small>${o.title}</small></div><div class="fields"><span>Name</span><span>Date</span></div></header>
    <div class="vg-g">${fr.map((t, i) => { const c = inHtml(o.steps[Math.ceil(t) - 1].cap); return `<figure>${pic(o.draw(t, init(o)), o.steps[Math.ceil(t) - 1].cap)}<figcaption><b>${i + 1}</b><span>${c}</span></figcaption></figure>`; }).join('')}
      <figure class="mixup">${pic(o.mix.art(), o.mix.cap)}<figcaption><b>!</b><span><strong>Don't mix this up.</strong> ${inHtml(o.mix.cap)}</span></figcaption></figure></div>
    <div class="box vg-t"><div>${pic(o.turn.art(), 'Your turn: ' + o.turn.q)}</div><div><h3 class="you">Your turn</h3><p>${inHtml(o.turn.q)}</p><div class="lines l${o.turn.lines || 3}"></div></div></div>
    <div class="box vg-d"><h3 class="you">Draw your own</h3><p class="small">Sketch today's idea with a new example, and label it.</p></div>
    <footer class="sf"><span><b>forth.</b> Go further, together.</span><span>${o.code}-K1-VG · Visual guide · v2.0 draft</span></footer></article>`;
  };

  /* ---------- Animación con controles ---------- */
  const stage = o => `<div class="an" id="${id(o.code)}-K1-AN" lang="en"><p class="an-t">${o.title}</p>
    <div class="an-s">${pic(o.draw(0, init(o)), o.title)}</div>
    <div class="an-x" aria-live="polite"><p class="an-c"></p><p class="an-q"></p></div>
    <div class="an-b"><button type="button" class="an-p">Play</button><div class="an-n" role="group" aria-label="Steps">${o.steps.map((_, i) => `<button type="button" data-i="${i}" aria-label="Step ${i + 1}">${i + 1}</button>`).join('')}</div>
      <label class="an-r"><span>Move through time</span><input type="range" min="0" max="${o.steps.length}" step="0.01" value="0"></label></div>
    ${o.dial ? `<label class="an-d"><span>Try it: ${o.dial.label}</span><input type="range" min="${o.dial.min}" max="${o.dial.max}" step="${o.dial.step}" value="${o.dial.val}"><output></output></label>` : ''}</div>`;
  const tips = o => `<details class="an-m" open><summary>Cómo usar la animación y la guía visual</summary><dl><dt>Cómo usarla</dt><dd>${inHtml(o.es.uso)}</dd><dt>Error que ayuda a corregir</dt><dd>${inHtml(o.es.error)}</dd><dt>Clave de «Your turn» (guía visual)</dt><dd lang="en">${inHtml(o.es.clave)}</dd></dl></details>`;

  let live = null;   // la animación que está corriendo
  const wire = (root, o) => {
    const q = s => root.querySelector(s), svg = q('.an-s svg'), play = q('.an-p'), time = q('.an-r input'), dial = q('.an-d input'), out = q('.an-d output');
    const n = o.steps.length; let t = 1, v = init(o), run = false, stop = 0, last = 0, shown = null, fresh = true;   // al abrir se ve el final del paso 1
    const cap = (k, c, a) => { if (shown === k) return; shown = k; q('.an-c').innerHTML = inHtml(c); q('.an-q').innerHTML = a ? inHtml(a) : ''; };
    const paint = free => {
      svg.innerHTML = inSvg(o.draw(t, v));
      const i = Math.max(0, Math.ceil(t - 1e-6) - 1), st = o.steps[i];
      if (free) cap('d', o.dial.cap, ''); else cap(i, st.cap, st.ask);
      root.querySelectorAll('.an-n button').forEach((b, j) => b.setAttribute('aria-current', j === i && !free ? 'step' : 'false'));
      play.textContent = fresh ? "Play" : run ? 'Pause' : t >= n - 1e-6 ? 'Start again' : t > 0 && Math.abs(t - Math.round(t)) < 1e-6 ? 'Next step' : 'Play';
      time.value = t; if (dial) out.textContent = o.dial.fmt(v);
    };
    const tick = now => {
      if (!run || !root.isConnected) return;
      const i = Math.min(n - 1, Math.floor(t + 1e-6)); t = Math.min(stop, t + Math.max(0, Math.min(.1, (now - last) / 1000)) / o.steps[i].s); last = now;
      if (t >= stop - 1e-6) { t = stop; run = false; }
      paint(); if (run) requestAnimationFrame(tick);
    };
    const base = () => { v = init(o); if (dial) dial.value = v; };
    const go = from => { fresh = false; if (live && live !== halt) live(); live = halt; base(); t = from; stop = Math.min(n, Math.floor(from + 1e-6) + 1); run = true; last = performance.now(); paint(); requestAnimationFrame(tick); };
    const halt = () => { run = false; paint(); };
    play.addEventListener('click', () => run ? halt() : go(fresh || t >= n - 1e-6 ? 0 : t));
    q('.an-n').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { fresh = run = false; base(); t = +b.dataset.i + 1; paint(); } else go(+b.dataset.i); });
    time.addEventListener("input", () => { fresh = run = false; base(); t = +time.value; paint(); });
    if (dial) dial.addEventListener("input", () => { fresh = run = false; v = +dial.value; t = n; paint(true); });
    paint();
  };

  /* ---------- Se agrega al visor de la v1.0 ---------- */
  const NEW = [['AN', 'Animación', 'dentro de las Concept notes'], ['VG', 'Guía visual', 'Alumno · bloques 4 y 5, para imprimir']];
  /* La animación va dentro de las Concept notes (fase Explain), entre la idea central y la regla; sus notas, en la guía del maestro. */
  const sec = (o, [p, name, who], html) => { const s = document.createElement('section'), c = `${o.code}-K1-${p}`; s.className = 'piece v2 ' + p; s.id = id(c); s.innerHTML = `<div class="pc"><h3>${name} <em class="new">nueva en v2.0</em></h3><button type="button" class="copy" data-code="${c}" title="Copiar código">${c}</button><span>${who}</span></div>${html}`; return s; };
  const enhance = main => {
    main.querySelectorAll('.row-t').forEach(r => {
      const o = kits[r.querySelector('.cd').textContent], ch = r.querySelector('.chips'); if (!o || r.dataset.v2) return; r.dataset.v2 = 1;
      const h = NEW.map(([p, name]) => `<a class="n" href="#${id(o.code)}-K1-${p}" title="${o.code}-K1-${p} · ${name}">${p}</a>`).join(''), c = ch.querySelector('a[href$="-CN"]');
      c ? c.insertAdjacentHTML('afterend', h) : ch.insertAdjacentHTML('afterbegin', h);
    });
    const cn = main.querySelector('.piece[id$="-K1-CN"]'), code = cn && cn.id.slice(0, -6).replace(/-(\d\d)$/, '.$1'), o = kits[code];
    if (!o || main.querySelector('.v2')) return;
    cn.querySelector('.sheet > .pr').insertAdjacentHTML('afterend', stage(o)); wire(cn.querySelector('.an'), o);
    cn.querySelector('.pc > .copy').insertAdjacentHTML('afterend', `<button type="button" class="copy" data-code="${code}-K1-AN" title="Copiar código">${code}-K1-AN</button>`);
    cn.querySelector('.pc h3').insertAdjacentHTML('beforeend', ' <em class="new">con animación</em>');
    cn.after(sec(o, NEW[1], sheet(o)));
    main.querySelector('.piece[id$="-K1-TG"] .pc').insertAdjacentHTML('afterend', tips(o));
    main.querySelector('.jump a[href$="-CN"]').insertAdjacentHTML('afterend', NEW.map(([p, name]) => `<a href="#${id(code)}-K1-${p}"><b>${name}</b></a>`).join(''));
    const h = location.hash.slice(1), g = h.length > 13 && document.getElementById(h); if (g) g.scrollIntoView();
  };
  const start = () => { const m = document.getElementById('kit'); new MutationObserver(() => enhance(m)).observe(m, { childList: true }); enhance(m); };
  return { ...D, kits, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo, pic, start };
})();
