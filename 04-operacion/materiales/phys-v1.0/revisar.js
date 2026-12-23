/* Forth: revisión automática de los kits. No la carga index.html.
   Uso: abre http://127.0.0.1:8765/ con una ventana de 1400 px o más, y en la consola del navegador:
     await import('/revisar.js'); await revisar();            // todos los kits
     await import('/revisar.js'); await revisar('PHYS-05');   // una unidad
   Devuelve las hojas que se salen de la página, los textos cortados o encimados de las ilustraciones,
   los superíndices mal colocados y los datos sin definir. Lista vacía = todo bien. */
window.revisar = async (unidad = '') => {
  await document.fonts.ready;
  const fallas = [], add = (d, m) => fallas.push(`${d}: ${m}`), espera = () => new Promise(r => setTimeout(r, 120));
  let hojas = 0, margen = 999;
  const codes = KITS.map(k => k.code).filter(c => c.startsWith(unidad)).map(c => c.replace('.', '-'));
  const hb = [...new Set(codes.map(c => c.slice(0, 7) + '-HB'))];
  for (const h of [...codes, ...hb]) {
    location.hash = h; await espera();
    const main = document.getElementById('kit');
    if (/undefined|NaN(?!O|<su)|\$\{|\[object/.test(main.innerHTML)) add(h, 'dato sin definir');
    if (/[⁰¹²³⁴-⁹⁺⁻₀-₉]/.test(main.textContent)) add(h, 'superíndice sin convertir');
    main.querySelectorAll('sup.x,sub.x').forEach(e => { if (/flex|grid/.test(getComputedStyle(e.parentNode).display)) add(h, 'superíndice separado de su texto: ' + e.parentNode.textContent.slice(0, 30)); });
    main.querySelectorAll('.sheet').forEach(s => {
      hojas++;
      const id = s.closest('section').id, h0 = s.getBoundingClientRect().height;
      s.style.aspectRatio = 'auto';
      const libre = Math.round(h0 - s.getBoundingClientRect().height);
      s.style.aspectRatio = '';
      margen = Math.min(margen, libre);
      if (libre < 5) add(id, `se pasa de la página (margen ${libre} px; bloques ${[...s.children].map(c => Math.round(c.getBoundingClientRect().height)).join(', ')})`);
      const p = s.getBoundingClientRect();
      if ([...s.querySelectorAll('*')].some(e => !e.closest('svg') && e.getBoundingClientRect().width && e.getBoundingClientRect().right > p.right - 40)) add(id, 'algo se sale por la derecha');
    });
    main.querySelectorAll('.slide .l').forEach(l => { if (l.scrollHeight > l.clientHeight + 1) add(h, 'la diapositiva no cabe'); });
    main.querySelectorAll('[id$=SL] .r svg,[id$=CN] .fig svg,[id$=PR] svg:not(.logo)').forEach(v => {
      const f = v.getBoundingClientRect(), ts = [...v.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]);
      ts.forEach(([a, r], i) => {
        if (r.left < f.left - 1 || r.right > f.right + 1 || r.bottom > f.bottom + 2 || r.top < f.top - 3) add(h, `texto cortado en la ilustración: ${a}`);
        ts.slice(i + 1).forEach(([b, q]) => { if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 1 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > r.height * .3) add(h, `textos encimados: ${a} / ${b}`); });
      });
    });
  }
  return { hojas, margen_minimo: margen, fallas };
};
/* Lista para comprobar las claves: await claves('PHYS-05'). Cada renglón trae la pregunta, la opción que marca la clave y su explicación.
   Avisa si la clave no nombra una opción que exista, y cuenta cuántas veces sale cada letra. */
window.claves = (unidad = '') => {
  const cuenta = { hook: {}, exit: {} }, avisos = [], lista = [];
  const una = (k, donde, q, ops, clave) => {
    const m = String(clave).match(/^<b>([A-D])<\/b>/), i = m ? 'ABCD'.indexOf(m[1]) : -1;
    if (i < 0 || !ops[i]) avisos.push(`${k.code} ${donde}: la clave no empieza con una opción válida`);
    const g = cuenta[donde === 'hook' ? 'hook' : 'exit']; if (m) g[m[1]] = (g[m[1]] || 0) + 1;
    const s = t => String(t).replace(/<\/span><span[^>]*>/g, '/').replace(/<[^>]+>/g, '');
    lista.push(`${k.code.slice(5)} ${donde} | ${s(q)} | ${ops.map(s).join(' / ')} | ${s(clave).slice(0, 110)}`);
  };
  KITS.filter(k => k.code.startsWith(unidad)).forEach(k => {
    una(k, 'hook', k.hook.predictQ, k.hook.options, k.key.hook);
    una(k, 'x1', k.exit.q1.q, k.exit.q1.opts, k.key.x1);
    una(k, 'x2', k.exit.q2.q, k.exit.q2.opts, k.key.x2);
  });
  return { cuenta, avisos, lista };
};
/* Todas las ilustraciones de una unidad en una sola pantalla: ilustraciones('PHYS-05'). Recarga la página para volver al visor. */
window.ilustraciones = (unidad = '', fondo = '#B9C4AD') => {
  const l = KITS.filter(k => k.code.startsWith(unidad)).flatMap(k => [[k.code + ' hook', k.hook.art, fondo], [k.code + ' notas', k.notes.diagram.art, '#fff'], ...(k.practice.p1.art ? [[k.code + ' P1', k.practice.p1.art, '#fff']] : [])]).filter(x => x[1]);
  document.body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px;background:#fff">${l.map(([c, a, f]) => `<div style="background:${f};border:1px solid #ccc;padding:8px;color:#000"><small>${c} · ${a}</small>${window.ART[a] ? window.ART[a]() : 'FALTA'}</div>`).join('')}</div>`;
  scrollTo(0, 0); return l.length;
};
/* Hojas de una unidad lado a lado, para verlas a ojo: await hojas('PHYS-05', ['CN', 'PR']). Recarga la página para volver al visor. */
window.hojas = async (unidad = '', piezas = ['CN', 'PR'], zoom = .62) => {
  await document.fonts.ready;
  const l = [];
  for (const k of KITS.filter(k => k.code.startsWith(unidad))) {
    location.hash = k.code.replace('.', '-'); await new Promise(r => setTimeout(r, 120));
    piezas.forEach(p => { const s = document.getElementById(`${k.code.replace('.', '-')}-K1-${p}`); if (s) l.push(s.querySelector('.sheet,.slide').outerHTML); });
  }
  document.body.innerHTML = `<div style="zoom:${zoom};display:grid;grid-template-columns:repeat(${zoom > .5 ? 3 : 4},816px);gap:10px;background:#777;padding:4px">${l.join('')}</div>`;
  scrollTo(0, 0); return l.length;
};
/* Vista de celular: con la ventana a 390 px, await movil('PHYS-05') devuelve las hojas que se desbordan a lo ancho. */
window.movil = async (unidad = '') => {
  const f = new Set(), ks = KITS.map(k => k.code).filter(c => c.startsWith(unidad)).map(c => c.replace('.', '-'));
  for (const h of [...ks, ...new Set(ks.map(c => c.slice(0, 7) + '-HB')), 'PHYS-EL', 'catalogo']) {
    location.hash = h; await new Promise(r => setTimeout(r, 100));
    if (document.scrollingElement.scrollWidth > innerWidth) f.add(h + ': la página se desborda');
    document.querySelectorAll('.sheet,.slide').forEach(s => {
      const p = s.getBoundingClientRect(), id = s.closest('section').id;
      s.querySelectorAll('*').forEach(e => { const r = e.getBoundingClientRect(); if (!e.closest('svg') && r.width && r.right > p.right + 1 && !e.closest('table')) f.add(id + ': ' + e.tagName + ' se sale'); });
      s.querySelectorAll('table').forEach(t => { if (t.scrollWidth > t.clientWidth + 1) f.add(id + ': tabla con desplazamiento lateral (' + (t.scrollWidth - t.clientWidth) + ' px)'); });
    });
  }
  return { ancho: innerWidth, revisados: ks.length, fallas: [...f] };
};
