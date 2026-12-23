/* Forth: renderizador de los kits v1.0.
   El contenido vive en unidades/PHYS-UU.js (window.KITS) y el catálogo en catalogo.js, que genera generar-catalogo.sh.
   Para editar un texto, cambia los datos; para cambiar el diseño de todas las hojas, cambia este archivo o kit.css. */
{
const { F, C, S, I, D, W, SS } = window.DIB;

/* Cada unidad añade sus ilustraciones en window.ART con las ayudas de dibujo.js. */
const art = k => window.ART && window.ART[k] ? window.ART[k]() : "";

/* ---------- Piezas comunes ---------- */
const PH = ['Engage', 'Predict', 'Explain', 'Apply', 'Transfer', 'Assess'];
const path = (n, end) => `<div class="path" aria-label="Phases: ${PH.slice(0, n).join(', ')}">${PH.map((p, i) => `<div class="${i < n ? 'on' : ''}${end && i === 5 ? ' end' : ''}">${p}</div>`).join('')}</div>`;
const LOGO = '<svg class="logo" viewBox="0 0 474 176" role="img" aria-label="forth."><use href="#logo"/></svg>';
const hdr = (kind, sub, fields = ['Name', 'Date']) => `<header class="sh">${LOGO}<div class="kind">${kind}<small>${sub}</small></div><div class="fields">${fields.map(f => `<span${f.plain ? ' class="plain"' : ''}>${f.plain || f}</span>`).join('')}</div></header>`;
const foot = (l, r) => `<footer class="sf"><span>${l}</span><span>${r}</span></footer>`;
const brand = '<b>forth.</b> Go further, together.';
const blanks = s => s.replace(/___/g, '<span class="blank"></span>');
const opts = (list, inline) => `<div class="opt${inline ? ' inline' : ''}">${list.map((o, i) => `<span><b>${'ABCD'[i] || ''}</b><em>${o}</em></span>`).join('')}</div>`;
const conf = l => `<div class="conf">${l.map(x => `<span>${x}</span>`).join('')}</div>`;
const sheet = (body, cls = '', lang = 'en') => `<article class="sheet ${cls}" lang="${lang}">${body}</article>`;
const kc = k => `${k.code}-K1`;

const slide = k => `<div class="slide" role="img" aria-label="Slide: ${k.hook.q.replace(/"/g, '')}">
  <div class="l"><span class="lab">Science Hook · Physics</span><h4>${k.hook.q}</h4><p class="q">${k.hook.predictQ}</p>
  <div class="ch">${k.hook.options.map((o, i) => `<span><b>${'ABC'[i]}</b><em>${o}</em></span>`).join('')}</div>
  <div class="ft">${LOGO}<span>Pick one and tell me why.</span><span style="margin-left:auto">${kc(k)}-SL</span></div></div>
  <div class="r">${art(k.hook.art)}</div></div>`;

const hookCard = k => sheet(`${hdr('Science Hook', `Physics · ${k.title}`)}
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:20px;align-items:center" class="pr">
    <div><h2 style="font-size:30px;font-weight:800;color:var(--forest);line-height:1.08">${k.hook.q}</h2>
    <p style="margin-top:10px;font-size:15px;color:#3d5148">${k.hook.intro}</p></div>
    <div class="art">${art(k.hook.art)}</div></div>
  ${path(2, true)}
  <div class="g2"><div class="box"><h3 class="you">Notice</h3><p style="margin:4px 0 6px">${k.hook.notice}</p><div class="lines"></div></div>
  <div class="box"><h3 class="you">Wonder</h3><p style="margin:4px 0 6px">${k.hook.wonder}</p><div class="lines"></div></div></div>
  <div class="box"><h3 class="you">Predict: ${k.hook.predictQ}</h3>${opts(k.hook.options)}
    <p style="margin:10px 0 4px">I think so because…</p><div class="lines"></div>
    <p style="margin-top:6px;font-weight:600;color:var(--forest)">How sure are you?</p>${conf(['1 Guessing', '2 Unsure', '3 Fairly sure', '4 Certain'])}</div>
  <div class="box" style="border-color:var(--clay);background:#fdf9f5"><h3 class="you">At the end of the session: check your prediction</h3>
    ${opts(['I was right', 'Partly right', 'I changed my mind'].map(x => x), true).replace(/<b>[A-C]<\/b>/g, '<b></b>')}
    <p style="margin:10px 0 4px">Now I can explain it like this:</p><div class="lines"></div></div>
  ${foot(brand, `${kc(k)}-HC · Hook card · v1.0 draft`)}`);

const notes = k => {
  const n = k.notes, b2 = n.box2 || { title: "Say it like a scientist", html: `<p class="say" style="font-size:13.5px">${n.say.map(s => `"${s}"`).join("<br>")}</p>` };
  const fig = n.diagram.art ? `<div class="fig" style="--mh:${n.diagram.mh || 190}px">${art(n.diagram.art)}</div>` : n.diagram.html;
  return sheet(`${hdr('Concept notes', n.subtitle, ['Name'])}${path(3)}
  <div style="display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:16px;align-items:center" class="pr">
    <div class="key"><h3>The big idea</h3><p>${n.idea}</p></div><div>${fig}${n.diagram.below ? `<p class="small" style="text-align:center;margin-top:4px">${n.diagram.below}</p>` : ''}</div></div>
  <div class="g2"><div class="box"><h3>${n.law.title}</h3>${n.law.html}</div>
    <div class="hint"><h3>Words to know</h3><p style="margin-top:6px">${n.words.map(([t, d]) => `<b>${t}</b>: ${d}`).join('<br>')}</p></div></div>
  <div><h3 style="margin-bottom:4px">Worked example with the SCIENCE Method</h3><p style="margin-bottom:6px">${n.example.q}</p>
    <table class="we"><tbody>${['S · Scan', 'C · Clarify', 'I · Identify', 'E · Execute', 'N · Note', 'C · Check', 'E · Evaluate'].map((s, i) => `<tr><th>${s}</th><td>${n.example.steps[i]}</td></tr>`).join('')}</tbody></table></div>
  <div class="g2"><div class="warn"><h3>Watch out</h3><p style="margin-top:4px">${n.watch}</p></div>
    <div class="${b2.kind || "hint"}"><h3>${b2.title}</h3><div style="margin-top:4px">${b2.html}</div></div></div>
  ${foot(brand, `${kc(k)}-CN · Concept notes · v1.0 draft`)}`);
};

const LADDER = ['Re-read the question.', 'Find the rule in your notes.', 'Check units and digits.', 'Ask for one step, then finish.'];
const practice = k => {
  const p = k.practice;
  const prob = (n, label, tag, inner) => `<div class="box"><div class="row"><h3 class="you">${n}. ${label}</h3><span class="tag">${tag}</span></div>${inner}</div>`;
  const tbl = t => `<table><thead><tr>${t.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const parts = p.p3.parts.map(x => `<p style="margin-top:4px">${x}</p><div class="lines l1"></div>`).join('');
  const p3 = !p.p3.table ? parts : p.p3.parts.length
    ? `<div style="display:grid;grid-template-columns:minmax(0,${p.p3.wide ? 1.1 : .8}fr) minmax(0,1fr);gap:14px;margin-top:6px" class="pr"><div>${tbl(p.p3.table)}</div><div>${parts}</div></div>`
    : `<div class="fillin" style="margin-top:6px">${tbl(p.p3.table)}</div>`;
  const cols = p.transfer.cols || [['Claim', 'What is happening?'], ['Evidence', 'What do you know that supports it?'], ['Reasoning', 'Which science idea connects them?']];
  return sheet(`${hdr('Practice', p.subtitle)}${path(5)}
  <div class="hint ladder"><h3>Stuck? Climb the hint ladder</h3><ol>${LADDER.map(x => `<li>${x}</li>`).join('')}</ol></div>
  <div style="display:grid;gap:10px">
    <div class="g2">
      ${prob(1, 'Guided', 'We do it together', `<p style="margin:6px 0">${p.p1.q}</p>${p.p1.art ? `<div style="max-width:300px;margin:4px 0">${art(p.p1.art)}</div>` : ''}<p style="font-size:14.5px;line-height:1.9">${blanks(p.p1.fill)}</p>`)}
      ${prob(2, 'A little help', 'One hint', `<p style="margin:6px 0">${p.p2.q}</p><p class="small" style="margin-bottom:4px">Hint: ${p.p2.hint}</p><div class="lines"></div>`)}
    </div>
      ${prob(3, 'On your own', p.p3.tag || 'Data', `<p style="margin-top:6px">${p.p3.q}</p>${p3}`)}
  </div>
  <div class="box" style="border-color:var(--forest)"><div class="row"><h3 class="you">4. Real world: ${p.transfer.title}</h3><span class="tag c">Transfer</span></div>
    <p style="margin:6px 0 8px">${p.transfer.q}</p>
    <div class="g3">${cols.map(([a, b]) => `<div><p style="font-weight:600;color:var(--forest)">${a}</p><p class="small">${b}</p><div class="lines l3"></div></div>`).join('')}</div></div>
  ${foot(brand, `${kc(k)}-PR · Practice · v1.0 draft`)}`);
};

const exit = k => {
  const x = k.exit;
  return sheet(`${hdr('Exit ticket', k.title)}
  <div class="g2" style="flex:1">
    <div style="display:grid;gap:12px;align-content:start">
      <div><h3 class="you">1. ${x.q1.q}</h3>${opts(x.q1.opts, x.q1.inline)}${x.q1.because ? '<p style="margin:8px 0 2px">Because…</p><div class="lines l3"></div>' : ''}</div>
      <div><h3 class="you">2. ${x.q2.q}</h3>${opts(x.q2.opts, x.q2.inline)}</div></div>
    <div style="display:grid;gap:12px;align-content:start">
      <div><h3 class="you">One thing I understand now</h3><div class="lines l3"></div></div>
      <div><h3 class="you">One thing I'm still unsure about</h3><div class="lines l3"></div></div>
      <div><h3 class="you">How confident do you feel about today's topic?</h3>${conf(['1', '2', '3', '4'])}</div></div></div>
  ${foot('Tutor only · Error codes: ______ · Follow-up: ______', `${kc(k)}-XT · Exit ticket · v1.0 draft`)}`, 'half');
};

const guide = k => {
  const g = k.guide;
  const steps = [['0:00', g.demo], ['0:40', 'Pide una predicción A, B o C y su razón. <span class="say">"What makes you think that?"</span>'], ['1:40', 'Pide el nivel de confianza (1–4) y que lo anote en la Hook card.'], ['2:30', 'No corrijas todavía. Repite su idea con sus palabras: <span class="say">"So your idea is… Let\'s test it."</span>'], ['3:20', 'Conecta con el objetivo: <span class="say">"By the end of today, you\'ll check your own prediction."</span>']];
  return sheet(`${hdr('Guía del maestro', `Science Hook · ${k.titleEs}`, [{ plain: `Física · ${k.code} · ${k.sessions} ses.` }])}
  <div class="g2"><div class="key" style="padding:14px 16px"><h3>Objetivo de la sesión</h3><p style="font-size:14.5px">${g.objetivo}</p>
    <p style="font:500 13px var(--b);color:var(--sage);margin-top:8px">Para el alumno: <em>"${k.objective}"</em></p></div>
    <div class="box"><h3>Antes de la sesión</h3><ul class="ul" style="font-size:13px">${g.antes.map(a => `<li>${a}</li>`).join('')}</ul></div></div>
  <div><h3 style="margin-bottom:6px">Qué material va en cada bloque</h3><div style="display:grid;gap:6px">
    <div class="tlrow"><b style="color:var(--forest)">Programa A</b><div class="tl"><span class="s1" style="flex:2">2</span><span class="s1" style="flex:6">Warm-up</span><span class="s3" style="flex:4">Hook</span><span class="s4" style="flex:15">Concept notes</span><span class="s2" style="flex:21">Practice 1–3</span><span class="s2" style="flex:7">Transfer</span><span class="s3" style="flex:5">Exit</span></div></div>
    <div class="tlrow"><b style="color:var(--forest)">Programa B</b><div class="tl"><span class="s1" style="flex:2">2</span><span class="s1" style="flex:6">Warm-up</span><span class="s3" style="flex:4">Hook</span><span class="s4" style="flex:10">Notes</span><span class="s2" style="flex:16">Practice 2–3</span><span class="s2" style="flex:17">Transfer + examen</span><span class="s3" style="flex:5">Exit</span></div></div></div>
    <p class="small" style="margin-top:4px">${g.nota || 'Ancho proporcional a los minutos de la plantilla del punto 3.4.1 (duración sin confirmar).'}</p></div>
  <div class="g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
    <div><h3 style="margin-bottom:6px">Guion del hook (4 minutos)</h3><div class="steps">${steps.map(([t, s]) => `<div><b>${t}</b><span>${s}</span></div>`).join('')}</div></div>
    <div><h3 style="margin-bottom:6px">Ideas erróneas que conviene provocar</h3><table><thead><tr><th>Idea del alumno</th><th>Pregunta para provocar</th></tr></thead>
      <tbody>${g.errores.map(([a, b]) => `<tr><td>${a}</td><td class="say">${b}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="g2"><div class="hint"><h3>Programa A</h3><p style="margin-top:4px;font-size:13px">${g.A}</p></div>
    <div class="hint" style="background:var(--clay-soft)"><h3>Programa B</h3><p style="margin-top:4px;font-size:13px">${g.B}</p></div></div>
  <div class="box"><h3>Al cerrar</h3><p style="margin-top:4px;font-size:13px">Vuelve a la predicción de la Hook card. Registra en Airtable el tema <b>${k.code}</b>, la confianza, el exit ticket y los códigos del Error Log. Más probables aquí: ${g.codes.map(([c, t]) => `<span class="tag c">${c}</span> ${t}`).join(' · ')}.</p></div>
  ${foot('<b>forth.</b> Guía docente · uso interno', `${kc(k)}-TG · Guía del maestro · v1.0 borrador`)}`, '', 'es');
};

const keySheet = k => {
  const a = k.key;
  const rows = [['Hook: predicción', a.hook], ['Practice 1', a.p1], ['Practice 2', a.p2], ['Practice 3', a.p3], ['Transfer (respuesta modelo)', a.transfer], ['Exit ticket 1', a.x1], ['Exit ticket 2', a.x2]];
  return sheet(`${hdr('Clave de respuestas', `${k.titleEs} · uso interno`, [{ plain: `${k.code} · respuestas en inglés` }])}
  <table><thead><tr><th style="width:150px">Pieza</th><th>Respuesta esperada</th></tr></thead><tbody lang="en">${rows.map(([l, r]) => `<tr><th lang="es" style="background:none">${l}</th><td style="font-size:13.5px">${r}</td></tr>`).join('')}</tbody></table>
  <div class="g2"><div class="hint"><h3>Cómo calificar el transfer (4 puntos)</h3><ul class="ul" style="font-size:13px"><li><b>Claim</b> correcto y en una frase (1).</li><li><b>Evidence</b> pertinente: un dato, una observación o una propiedad (1).</li><li><b>Reasoning</b> que conecta la evidencia con la idea científica del tema (1).</li><li>Vocabulario científico usado con precisión (1).</li></ul></div>
    <div class="warn"><h3>Si el alumno falla</h3><ul class="ul" style="font-size:13px"><li>Practice 1: volver al ejemplo resuelto de las Concept notes y repetir con otros números.</li><li>Practice 2 o 3: usar la escalera de pistas; no dar la respuesta.</li><li>Exit ticket: anotar el código del error y abrir la próxima sesión con ese punto en el warm-up.</li></ul></div></div>
  ${a.note ? `<p class="small">${a.note}</p>` : ''}
  ${foot('<b>forth.</b> Clave docente · uso interno', `${kc(k)}-AK · Clave · v1.0 borrador`)}`, '', 'es');
};

/* ---------- Hojas del curso ---------- */
const errorLog = () => sheet(`${hdr('My Error Log', 'Mistakes are information. Spot your pattern, fix the method.', ['Name'])}
  <div><h3 style="margin-bottom:8px">Error codes</h3><div class="codes">${[['E01', "Didn't know the concept yet"], ['E02', 'Had the wrong idea'], ['E03', 'Math slip'], ['E04', 'Units'], ['E05', 'Misread the question'], ['E06', 'Wrong formula, rule or method'], ['E07', 'Misread a graph or table'], ['E08', 'Skipped steps'], ['E09', "Didn't check my answer"], ['E10', 'Ran out of time']].map(([c, t]) => `<div><b>${c}</b>${t}</div>`).join('')}</div></div>
  <table class="log"><thead><tr><th style="width:62px">Date</th><th style="width:100px">Topic / problem</th><th style="width:52px">Code</th><th>What went wrong</th><th>My fix for next time</th><th style="width:52px">Fixed?</th></tr></thead>
  <tbody><tr class="sample"><td>Sep 9</td><td>00.03 · P2</td><td>E04</td><td>Used 45 mph as if it were 45 m/s</td><td>Convert to m/s before using any formula</td><td>✓</td></tr>
  <tr class="sample"><td>Sep 16</td><td>01.02 · P2</td><td>E02</td><td>Averaged the two speeds</td><td>Total distance ÷ total time, always</td><td></td></tr>
  ${'<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(9)}</tbody></table>
  <p class="sample" style="margin-top:-6px">The first two rows and the chart below are examples.</p>
  <div class="g2" style="align-items:start"><div><h3 style="margin-bottom:8px">My pattern this month</h3><div class="bars">
    ${[['E04 Units', 6], ['E03 Math slip', 4], ['E09 No check', 3], ['E02 Wrong idea', 2], ['E05 Misread', 1]].map(([l, n]) => `<div><span>${l}</span><i style="width:${n / 6 * 100}%"></i><span>${n}</span></div>`).join('')}</div></div>
    <div class="box" style="border-color:var(--clay)"><h3 class="you">My focus next week</h3><p class="small" style="margin:2px 0 4px">Your most common code is where practice pays off most.</p><div class="lines"></div></div></div>
  ${foot('<b>forth.</b> Progress, not perfection.', 'PHYS-EL · Error log · v1.0 draft')}`);

const bank = (list, u) => sheet(`${hdr('Science Hook bank', u.code + ' · ' + u.title, [])}
  <div class="cards">${list.map(k => `<div class="card"><div class="t"><span class="tag">${k.code}</span><span class="tag c">${k.hook.context}</span>${k.hook.isNew ? '<span class="tag">new</span>' : ''}</div>
    <h4>${k.hook.q}</h4><div class="art">${art(k.hook.art)}</div>
    <dl><dt>Predict</dt><dd>${k.hook.predictQ}</dd><dt>Topic</dt><dd>${k.title}</dd><dt>Leads to</dt><dd>${k.hook.leads}</dd></dl></div>`).join('')}</div>
  ${foot('<b>forth.</b> From curiosity to competence.', `${u.code}-HB · Hook bank · v1.0 draft`)}`);

/* ---------- Datos: catálogo + kits ---------- */
const CAT = window.CATALOGO;
const unitOf = code => CAT.units.find(u => u.code === code.slice(0, 7));
const toId = code => code.replace('.', '-');
const TOPICS = CAT.topics.map(t => {
  const u = unitOf(t.code), kit = (window.KITS || []).find(k => k.code === t.code);
  // El temario pone título, objetivo, sesiones y NGSS; el kit puede sustituirlos.
  return { ngss: u.ngss, prereq: u.prereq, ...t, ...kit, id: toId(t.code), u, unit: `${u.code} · ${u.title}`, kit: !!kit };
});
const READY = TOPICS.filter(t => t.kit);
const PIECES = [
  ['SL', 'Diapositiva del hook', 'Maestro, en pantalla · bloque 3 (hook)', slide, 'm'],
  ['HC', 'Science Hook card', 'Alumno · bloques 3 y 7', hookCard, 'a'],
  ['CN', 'Concept notes', 'Alumno y maestro · bloque 4 (explicación)', notes, 'a'],
  ['PR', 'Practice', 'Alumno · bloques 5 y 6', practice, 'a'],
  ['XT', 'Exit ticket', 'Alumno · bloque 7 (cierre)', exit, 'a'],
  ['TG', 'Guía del maestro', 'Maestro · en español', guide, 'm'],
  ['AK', 'Clave de respuestas', 'Maestro · respuestas en inglés', keySheet, 'm']];

/* ---------- Búsqueda ---------- */
const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, ' ');
TOPICS.forEach(t => {
  t.errs = t.kit ? t.guide.codes.map(c => c[0]) : [];
  t.hay = flat([t.code, t.id, t.title, t.temas, t.objective, t.unit, t.level, t.ngss,
    ...(t.kit ? [t.titleEs, t.hook.q, t.hook.context, t.notes.subtitle, t.guide.objetivo, ...t.notes.words.map(w => w[0]), ...t.guide.codes.flat(), ...PIECES.map(p => `${t.code}-K1-${p[0]} ${t.id}-K1-${p[0]}`)] : [])].join(' '));
});
const $ = id => document.getElementById(id);
const main = $('kit');
const fill = (id, opts) => { $(id).innerHTML = opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join(''); };
fill('f-unidad', [['', 'Todas las unidades'], ...CAT.units.map(u => [u.code, `${u.code} · ${u.title}`])]);
fill('f-pieza', [['', 'Todas las piezas'], ['a', 'Solo para el alumno'], ['m', 'Solo para el maestro'], ...PIECES.map(p => [p[0], `${p[0]} · ${p[1]}`])]);
fill('f-error', [['', 'Cualquier error'], ...['E01 Concepto no visto', 'E02 Idea equivocada', 'E03 Matemáticas', 'E04 Unidades', 'E05 Lectura de la pregunta', 'E06 Regla o fórmula', 'E07 Gráficas y tablas', 'E08 Pasos omitidos', 'E09 Sin revisar', 'E10 Tiempo'].map(e => [e.slice(0, 3), e])]);
fill('f-estado', [['', 'Con y sin kit'], ['si', 'Con kit (borrador v1.0)'], ['no', 'Planeados']]);

const catalog = () => {
  const q = flat($('q').value.trim()).split(/\s+/).filter(Boolean).map(w => w.length > 4 && !/\d/.test(w) ? w.replace(/s$/, '') : w); // sin la s final: isótopos = isótopo
  const un = $('f-unidad').value, pz = $('f-pieza').value, er = $('f-error').value, es = $('f-estado').value;
  // Un código de pieza escrito completo deja solo esa pieza.
  const only = (q.join(' ').match(/phys-\d\d[.-]\d\d-k1-(sl|hc|cn|pr|xt|tg|ak)\b/) || [])[1];
  const ps = PIECES.filter(p => only ? p[0].toLowerCase() === only : !pz || p[0] === pz || p[4] === pz);
  const list = TOPICS.filter(t => q.every(w => t.hay.includes(w)) && (!un || t.u.code === un) && (!er || t.errs.includes(er)) && (!es || t.kit === (es === 'si')));
  const row = t => `<div class="row-t${t.kit ? '' : ' off'}"><b class="cd">${t.code}</b><div><p class="tt">${t.kit ? `<a href="#${t.id}">${t.title}</a>` : t.title}${t.level === 'Honors' ? ' <span class="tag">Honors</span>' : ''}</p>
      <p class="hk">${t.kit ? t.hook.q : 'Planeado'}</p></div>
      <div class="chips">${t.kit ? ps.map(p => `<a href="#${t.id}-K1-${p[0]}" title="${t.code}-K1-${p[0]} · ${p[1]}">${p[0]}</a>`).join('') : ''}</div></div>`;
  const kits = list.filter(t => t.kit).length;
  document.title = 'Materiales de física';
  main.innerHTML = `<div class="cat"><p class="count" role="status">${list.length} ${list.length === 1 ? 'tema' : 'temas'}, ${kits} con kit</p>`
    + (list.length ? CAT.units.filter(u => list.some(t => t.u === u)).map(u => `<section><div class="uh"><h2>${u.code} · ${u.title}</h2>${READY.some(t => t.u === u) ? `<a href="#${u.code}-HB">Fichas de hooks (${u.code}-HB)</a>` : ''}</div>${list.filter(t => t.u === u).map(row).join('')}</section>`).join('')
      : '<p>Ningún tema coincide. Prueba con menos palabras, en inglés o en español, o quita algún filtro.</p>') + '</div>';
};

/* ---------- Superíndices y subíndices ----------
   En los datos se escriben con Unicode (O²⁻, H₂O). Inter no trae todos esos signos y el menos casi no se ve,
   así que aquí se cambian por <sup>/<sub> (o <tspan> dentro de un SVG) con la tipografía de la hoja. */
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ', DN = '₀₁₂₃₄₅₆₇₈₉₋', UPT = '0123456789+−n', DNT = '0123456789−';
const tidy = root => {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (w.nextNode()) if (/[⁰¹²³⁴-⁹⁺⁻ⁿ₀-₉₋]/.test(w.currentNode.data)) list.push(w.currentNode);
  list.forEach(n => {
    const svg = n.parentNode.namespaceURI.endsWith('svg'), f = document.createDocumentFragment();
    let shift = 0;   // em (del texto normal) que hay que deshacer dentro de un SVG
    n.data.split(/([⁰¹²³⁴-⁹⁺⁻ⁿ]+|[₀-₉₋]+)/).filter(Boolean).forEach(s => {
      const up = UP.includes(s[0]), dn = DN.includes(s[0]);
      if (!svg) {
        if (!up && !dn) return f.append(s);
        const e = document.createElement(up ? 'sup' : 'sub');
        e.className = 'x'; e.textContent = [...s].map(c => up ? UPT[UP.indexOf(c)] : DNT[DN.indexOf(c)]).join('');
        return f.append(e);
      }
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'), to = up ? -.36 : dn ? .2 : 0, k = up || dn ? .72 : 1;
      if (k < 1) t.setAttribute('font-size', '.72em');
      t.setAttribute('dy', `${((to - shift) / k).toFixed(3)}em`); shift = to;
      t.textContent = up || dn ? [...s].map(c => up ? UPT[UP.indexOf(c)] : DNT[DN.indexOf(c)]).join('') : s;
      f.append(t);
    });
    n.replaceWith(f);
  });
};

/* ---------- Visor ---------- */
const piece = (code, name, who, html) => `<section class="piece" id="${toId(code)}"><div class="pc"><h3>${name}</h3><button type="button" class="copy" data-code="${code}" title="Copiar código">${code}</button><span>${who}</span></div>${html}</section>`;
const back = '<a class="back" href="#catalogo">← Catálogo</a>';

const show = () => {
  const h = location.hash.slice(1);
  const m = h.match(/^(PHYS-\d\d-\d\d)(?:-K1(?:-([A-Z]{2}))?)?$/);
  const k = m && READY.find(t => t.id === m[1]);
  const hb = h.match(/^(PHYS-\d\d)-HB$/), el = h === 'PHYS-EL' || h === 'curso';
  document.body.dataset.v = k || hb || el ? 'kit' : 'cat';
  if (el) {
    document.title = 'PHYS-EL Error Log';
    main.innerHTML = `<div class="sum"><div>${back}<h2>Student Error Log</h2><p>Una sola hoja para todo el curso: acompaña al alumno durante el paquete completo. Sus códigos E01–E10 también sirven para buscar materiales en el catálogo.</p></div></div>` + piece('PHYS-EL', 'Student Error Log', 'Alumno con el maestro · uso continuo', errorLog());
    return scrollTo(0, 0);
  }
  if (hb && READY.some(t => t.u.code === hb[1])) {
    const u = unitOf(hb[1]), ks = READY.filter(t => t.u === u);
    document.title = `${u.code}-HB Hooks`;
    main.innerHTML = `<div class="sum"><div>${back}<h2>Science Hooks de ${u.code}</h2><p>Fichas para el banco de 100+ ganchos (punto 2.8.3); «new» marca los propuestos en la v1.0.</p></div></div>`;
    for (let i = 0; i < ks.length; i += 6) main.innerHTML += piece(`${u.code}-HB`, 'Banco de Science Hooks', 'Maestro, al planear', bank(ks.slice(i, i + 6), u));
    return scrollTo(0, 0);
  }
  if (!k) return catalog();
  const i = READY.indexOf(k), go = (t, l) => t ? `<a href="#${t.id}">${l} ${t.code}</a>` : '';
  document.title = `${k.code} ${k.title}`;
  main.innerHTML = `<div class="sum"><div>${back}<span class="code">${k.unit}</span><h2>${k.code} ${k.title}</h2><p>${k.guide.objetivo}</p>
      <div class="jump">${PIECES.map(([c, name]) => `<a href="#${k.id}-K1-${c}">${name}</a>`).join('')}</div></div>
    <dl><dt>Objetivo</dt><dd><em>${k.objective}</em></dd><dt>Science Hook</dt><dd>${k.hook.q}${k.hook.isNew ? ' (nuevo)' : ' (banco)'}</dd><dt>Sesiones</dt><dd>${k.sessions}${k.sessions < 1 ? ' (se combina con otro tema)' : ''}</dd><dt>Nivel</dt><dd>${k.level}</dd><dt>NGSS</dt><dd>${k.ngss || "Sin estándar directo"}</dd><dt>Prerrequisitos</dt><dd>${k.prereq}</dd><dt>Otros temas</dt><dd class="pn">${go(READY[i - 1], '←')} ${go(READY[i + 1], '→')}</dd></dl></div>`
    + PIECES.map(([c, name, who, fn]) => piece(`${k.code}-K1-${c}`, name, who, fn(k))).join('');
  const target = m[2] && $(`${k.id}-K1-${m[2]}`);
  if (target) target.scrollIntoView(); else scrollTo(0, 0);
};

$('buscar').addEventListener('submit', e => {
  e.preventDefault();
  const code = $('q').value.trim().toUpperCase().replace('.', '-');
  if (/^PHYS-(\d\d-\d\d(-K1(-[A-Z]{2})?)?|\d\d-HB|EL)$/.test(code)) location.hash = code;
  else { const a = main.querySelector('.row-t a'); if (a) a.focus(); }
});
$('buscar').addEventListener('input', () => { if (document.body.dataset.v === 'kit') { history.pushState(null, '', '#catalogo'); document.body.dataset.v = 'cat'; } catalog(); });
$('limpiar').addEventListener('click', () => { $('buscar').reset(); location.hash = 'catalogo'; draw(); $('q').focus(); });
main.addEventListener('click', e => {
  const b = e.target.closest('.copy');
  if (!b) return;
  navigator.clipboard?.writeText(b.dataset.code).then(() => { b.textContent = 'Copiado'; setTimeout(() => { b.textContent = b.dataset.code; }, 1200); }).catch(() => {});
});
const draw = () => { show(); tidy(main); if (document.body.dataset.v === 'kit') { const p = location.hash.length > 13 && $(location.hash.slice(1)); if (p) p.scrollIntoView(); } };
addEventListener('hashchange', draw);
draw();
}
