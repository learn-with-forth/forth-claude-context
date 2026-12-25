/* Forth: revisión automática de las animaciones y guías visuales v2.0. No la carga la página.
   En la consola:  await import('/v2.0/revisar.js'); await revisarV2();   → fallas: [] = todo bien.
   cuadros('CHEM-00.05') muestra una animación completa en un mosaico; guias('CHEM-00') muestra las guías visuales. */
const V = window.V2, id = c => c.replace('.', '-');
const textos = (v, h, add) => {
  const f = v.getBoundingClientRect(), ts = [...v.querySelectorAll('text')].filter(t => { let o = 1; for (let e = t; e !== v; e = e.parentNode) o *= +(e.getAttribute('opacity') ?? 1); return o > .5 && t.textContent.trim(); }).map(t => [t.textContent, t.getBoundingClientRect(), +t.getAttribute('font-size')]);
  ts.forEach(([a, r, z], i) => {
    if (r.left < f.left || r.right > f.right || r.bottom > f.bottom + 3 || r.top < f.top - 4) add(h, `texto cortado: ${a}`);
    if (z < 21 && !/^(food)$/.test(a)) add(h, `texto chico (${z}): ${a}`);
    ts.slice(i + 1).forEach(([b, q]) => { if (!(a.length < 2 && b.length < 2) && !(a.length < 6 && b.length < 6 && /t=\d+\.\d/.test(h)) && Math.min(r.right, q.right) - Math.max(r.left, q.left) > 2 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > Math.min(r.height, q.height) * .38) add(h, `textos encimados: ${a} / ${b}`); });
  });
};
window.revisarV2 = async (u = '') => {
  await document.fonts.ready;
  const out = new Set(), add = (h, m) => out.add(`${h}: ${m}`); let margen = 999, cuadros = 0;
  const list = Object.values(V.kits).filter(k => k.code.startsWith(u)), caja = document.createElement('div'), pad = document.createElement('div');
  caja.style.cssText = 'position:fixed;inset:0;overflow:hidden;z-index:99;background:#fff'; pad.style.width = '960px'; caja.append(pad); document.body.append(caja);
  for (const o of list) {
    const n = o.steps.length, v0 = o.dial ? o.dial.val : 0, see = (b, h) => { cuadros++; pad.innerHTML = V.pic(b, 'x'); if (/NaN|undefined|Infinity/.test(b)) add(h, 'dato sin definir'); textos(pad.firstChild, h, add); };
    for (let i = 0; i <= n * 20; i++) see(o.draw(i / 20, v0), `${o.code} t=${i / 20}`);
    if (o.dial) for (let v = o.dial.min; v <= o.dial.max + 1e-9; v += o.dial.step) see(o.draw(n, +v.toFixed(4)), `${o.code} control=${v.toFixed(2)}`);
    see(o.mix.art(), `${o.code} mix`); see(o.turn.art(), `${o.code} turn`);
    location.hash = id(o.code) + '-K1-VG'; await new Promise(r => setTimeout(r, 90));
    const s = document.querySelector('.vg'); if (!s) { add(o.code, 'sin guía'); continue; }
    if (!document.querySelector('[id$="-K1-CN"] .sheet > .an')) add(o.code, 'la animación no está dentro de las Concept notes');
    document.querySelectorAll('.piece .sheet').forEach(h => { if (h.lastElementChild.getBoundingClientRect().bottom > h.getBoundingClientRect().bottom - 4) add(o.code, 'el contenido se sale de la hoja ' + h.parentNode.id.slice(-2)); });
    if (!document.querySelector('[id$="-K1-TG"] > .an-m')) add(o.code, 'faltan las notas en la guía del maestro');
    if (innerWidth > 900) { const h = s.getBoundingClientRect().height; s.style.aspectRatio = "auto"; const l = Math.round(h - s.getBoundingClientRect().height); s.style.aspectRatio = ""; margen = Math.min(margen, l); if (l < 5) add(o.code, `la guía se pasa de la página (${l} px)`); }
    if (document.scrollingElement.scrollWidth > innerWidth) add(o.code, 'la página se desborda a lo ancho');
  }
  caja.remove(); return { temas: list.length, cuadros, margen_minimo: margen, fallas: [...out] };
};
const wall = (h, c) => { document.body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(${c},minmax(0,1fr));gap:8px;padding:8px;background:#777">${h}</div>`; scrollTo(0, 0); };
window.cuadros = (codes, extra = true, c = 4) => { wall([].concat(codes).map(k => { const o = V.kits[k], n = o.steps.length, v = o.dial ? o.dial.val : 0, p = (b, l) => `<div style="background:#fff;color:#000"><small>${k} ${l}</small>${V.pic(b, 'x')}</div>`; return Array.from({ length: n }, (_, i) => p(o.draw(i + .5, v), i + .5) + p(o.draw(i + 1, v), i + 1)).join('') + (o.dial ? p(o.draw(n, o.dial.min), 'min') + p(o.draw(n, o.dial.max), 'max') : '') + (extra ? p(o.mix.art(), 'mix') + p(o.turn.art(), 'turn') : ''); }).join(''), c); };
/* Abre cada tema, pulsa Play, salta al último paso y mueve los controles.  await probar('CHEM-1')   → errores: [] = todo bien. */
window.probar = async (u = '') => {
  const errores = [], ve = e => errores.push(`${location.hash} ${e.message}`), w = ms => new Promise(r => setTimeout(r, ms)), ks = Object.values(V.kits).filter(k => k.code.startsWith(u)); addEventListener('error', ve);
  for (const k of ks) {
    location.hash = id(k.code) + '-K1-AN'; await w(40); const a = document.querySelector('.an'), q = s => a.querySelector(s); if (!a) { errores.push(`${k.code}: sin animación`); continue; }
    q('.an-p').click(); await w(60); if (!q('.an-c').textContent) errores.push(`${k.code}: sin texto`);
    [...a.querySelectorAll('.an-n button')].pop().click(); await w(40);
    const t = q('.an-r input'), d = q('.an-d input'); t.value = t.max; t.dispatchEvent(new Event('input'));
    if (d) for (const v of [d.min, d.max]) { d.value = v; d.dispatchEvent(new Event('input')); if (!q('.an-d output').textContent) errores.push(`${k.code}: control sin valor`); }
    if (document.querySelectorAll('.vg figure').length !== 4) errores.push(`${k.code}: guía visual incompleta`);
  }
  removeEventListener('error', ve); return { temas: ks.length, con_control: ks.filter(k => k.dial).length, errores };
};
