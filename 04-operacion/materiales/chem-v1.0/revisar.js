/* Forth: revisión automática de los kits. No la carga index.html.
   Uso: abre http://127.0.0.1:8765/ con una ventana de 1400 px o más, y en la consola del navegador:
     await import('/revisar.js'); await revisar();            // todos los kits
     await import('/revisar.js'); await revisar('CHEM-05');   // una unidad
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
