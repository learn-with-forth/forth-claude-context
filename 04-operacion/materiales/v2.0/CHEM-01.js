/* Forth v2.0: animaciones y guías visuales de CHEM-01 Matter and Change. Formato: ver motor.js. */
{
const { F, C, S, I, D, W, SS, CR, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, rect, circ, dot, axes, add, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const L = (x, y, s, a = 'm', w = 700, f = F, z = 22) => tt(x, y, s, z, a, w, f);
const wob = (i, t, a) => [a * Math.sin(i * 2.4 + t * 11), a * Math.cos(i * 1.7 + t * 9)];
const flame = (x, y, k = 1) => at(x, y, `<path d="M0 0C-26-4-22-34-4-52-2-36 8-36 10-46 24-26 22-4 0 0Z" fill="${C}" stroke="${F}" stroke-width="3"/><path d="M0-3C-11-6-8-20 1-27 10-18 10-5 0-3Z" fill="${YE}"/>`, 0, k);

/* ===================== CHEM-01.01 ===================== */
const pr = (x, y, a, b, r = 0) => at(x, y, atom(-9, 0, 11, a) + atom(9, 0, 11, b), r);
const GP = [[34, 36], [90, 30], [146, 42], [50, 86], [112, 92], [34, 140], [90, 146], [148, 134]];
const pbox = (x, y, kind, t, s = 1) => box(x, y, 180, 178) + GP.map(([a, b], i) => { const [dx, dy] = wob(i, t, 7), X = x + a + dx, Y = y + b + dy, r = i * 47 + t * 60;
  return kind === 'el' ? atom(X, Y, 12, C) : kind === 'co' ? pr(X, Y, C, F, r) : kind === 'el2' ? pr(X, Y, C, C, r) : i % 2 ? pr(X, Y, C, F, r) : atom(X, Y, 12, YE); }).join('');
add('CHEM-01.01', {
  title: 'What the particles look like',
  steps: [
    { s: 4, cap: 'Element: only one kind of atom. Here, every particle is the same single atom.', ask: 'Would it still be an element if the atoms were in pairs?' },
    { s: 4, cap: 'Compound: two or more elements bonded in a fixed ratio. Every particle is the same unit.', ask: 'What do all these particles have in common?' },
    { s: 4, cap: 'Mixture: different particles in the same box, not bonded to each other.', ask: 'Could you change how much of each one there is?' },
    { s: 5, cap: 'A physical method can sort a mixture. The bonded pairs stay together: only a reaction can split a compound.', ask: 'How is this like filtering or using a magnet?' }],
  frames: [2, 3, 4],
  draw: t => {
    const n = [['el', 'element'], ['co', 'compound'], ['mi', 'mixture']], g = ez(t, 3, 3.35), f = ez(t, 3.35, 3.95);
    return (g < 1 ? n.map(([k, s], i) => on(ez(t, i, i + .25) * (1 - g), pbox(28 + i * 202, 34, k, t) + L(118 + i * 202, 246, s, 'm', 800, F, 25))).join('') + on((1 - g) * ez(t, .2, .4), L(320, 284, t <= 1 ? 'one kind of atom' : t <= 2 ? 'one kind of particle: both boxes are pure substances' : 'pure  ·  pure  ·  two kinds of particles', 'm', 600, F, 21)) : '')
      + on(g, box(70, 40, 500, 186) + (f > 0 ? dash(320, 44, 320, 222, GR, 3) : '') + Array.from({ length: 14 }, (_, i) => { const [dx, dy] = wob(i, t, 6), a = i % 2, tx = a ? 350 + (i >> 1) % 4 * 56 : 104 + (i >> 1) % 4 * 56, ty = i < 8 ? 92 : 172, sx = 104 + (i % 7) * 72, sy = i < 7 ? 92 : 172, X = mx(sx, tx, f) + dx, Y = mx(sy, ty, f) + dy; return a ? pr(X, Y, C, F, i * 47 + t * 60) : atom(X, Y, 12, YE); }).join('')
        + L(195, 262, f > .8 ? 'pure substance' : '', 'm', 800) + L(445, 262, f > .8 ? 'pure substance' : '', 'm', 800) + (f <= .8 ? L(320, 262, 'mixture', 'm', 800, F, 25) : ''));
  },
  mix: { cap: 'Two atoms bonded together aren\'t always a compound. In O₂ both atoms are the same element.', art: () => { const g = (a, b) => [[70, 90], [160, 80], [248, 96], [100, 156], [200, 160]].map(([x, y], i) => pr(x, y, a, b, i * 40)).join(''); return duo(g(C, C) + L(160, 222, 'O₂ is a compound?', 'm', 600), g(C, C) + L(160, 222, 'same atoms: O₂ is an element', 'm', 600, F, 21), 'Counting atoms', 'Counting elements'); } },
  turn: { q: 'Name box A. Then draw a compound in box B and a mixture of two elements in box C.', lines: 1, art: () => { const y = 30; return box(16, y, 190, 190) + [[50, 44], [120, 38], [160, 84], [70, 96], [40, 150], [118, 152], [160, 150]].map(([a, b], i) => i % 3 === 1 ? pr(16 + a, y + b, F, F, 30 * i) : pr(16 + a, y + b, C, F, 40 * i)).join('') + box(225, y, 190, 190) + box(434, y, 190, 190) + L(111, 252, 'A: ?', 'm', 800) + L(320, 252, 'B: compound', 'm', 800) + L(529, 252, 'C: mixture', 'm', 800); } },
  es: { uso: 'Corre los pasos 1 a 3 y pide que explique en qué se parecen las dos primeras cajas. El paso 4 enlaza con los métodos de separación (CHEM-01.05).', error: 'Pensar que toda molécula es un compuesto (E02): O₂ y N₂ son elementos.', clave: 'A: a mixture (a compound and an element in pairs). B: identical units made of two different atoms. C: two kinds of atoms, not bonded to each other.' }
});

/* ===================== CHEM-01.02 ===================== */
add('CHEM-01.02', {
  title: 'Getting to know copper',
  steps: [
    { s: 3, cap: 'Physical property: copper bends. The shape changes, but it is still copper.', ask: 'What stayed the same after bending it?' },
    { s: 4, cap: 'Chemical property: it can react with moist air. The green layer is a new substance.', ask: 'How do you know that this isn\'t only a new color?' },
    { s: 4, cap: 'Cut a sample in half: the mass is half, but the density and the melting point don\'t change.', ask: 'Which of these properties would help you identify a metal?' }],
  dial: { label: 'size of the sample', min: 1, max: 10, step: 1, val: 5, fmt: v => `${v} cm³`, cap: 'Mass grows with the amount: extensive. Density and melting point stay the same: intensive.' },
  draw: (t, v) => {
    const b = ez(t, .15, .85), g = ez(t, 1.15, 1.85), z = ez(t, 2, 2.2), cut = ez(t, 2.3, 2.6), dialed = t === 3 && v !== 5, V = dialed ? v : 10 - 5 * (cut > .5 ? 1 : 0), w = 24 * V;
    const bar = c => path(`M150 ${120}Q320 ${120 + 150 * b} 490 ${120}`, 'none', 34, F) + path(`M150 120Q320 ${120 + 150 * b} 490 120`, 'none', 27, c);
    return on(1 - z, bar(C) + (g > 0 ? `<g opacity="${g.toFixed(2)}">${path(`M150 120Q320 ${120 + 150 * b} 490 120`, 'none', 27, '#7fae97')}</g>` : '') + L(320, 48, t <= 1 ? 'bends: physical' : 'turns green: chemical', 'm', 800, F, 26)
        + (t <= 1 ? on(ez(t, .7, .95), L(320, 262, 'copper before, copper after', 'm', 600)) : on(ez(t, 1.6, 1.9), L(320, 262, 'copper before, a new compound after', 'm', 600))))
      + on(z, rect(40, 74, w, 74, C, 4, 3) + (cut > .02 && !dialed ? on(1 - ez(t, 2.6, 2.9), rect(40 + w + cut * 20, 74, 120, 74, C, 4, 3)) : '') + L(40, 178, `${V} cm³ of copper`, 's', 700)
        + [['mass', `${(8.96 * V).toFixed(1)} g`, 1], ['density', '8.96 g/cm³', 0], ['melting point', '1085 °C', 0]].map(([a, c, q], i) => rect(316, 40 + i * 74, 300, 60, q ? CR : SS, 8, q ? 3 : 0, C) + L(330, 78 + i * 74, a, 's', 600) + L(604, 78 + i * 74, c, 'e', 800, q ? BR : F, 24)).join('') + L(170, 268, cut >= 1 || dialed ? 'Here, only mass changes' : '', 'm', 800, BR));
  },
  mix: { cap: 'Dissolving isn\'t a chemical change. Evaporate the water and the sugar comes back, still sugar.', art: () => { const gl = s => path('M90 70V210H230V70', W, 4) + `<rect x="92" y="104" width="136" height="104" fill="${SKY}"/>` + s; const sq = (x, y) => rect(x, y, 10, 10, W, 1, 2);
    return duo(gl(L(160, 168, 'gone?', 'm', 800)) + L(160, 244, 'a new substance?', 'm', 600), path('M90 70V210H230V70', W, 4) + Array.from({ length: 16 }, (_, i) => sq(100 + (i % 8) * 15, 196 - (i >> 3) * 12)).join('') + [124, 160, 196].map(x => path(`M${x} 160q-10-14 0-28t0-28`, 'none', 3.4, BL)).join('') + L(160, 244, 'the sugar is back', 'm', 600), 'It disappeared', 'It only mixed'); } },
  turn: { q: 'Both beakers hold boiling water. Fill in the boxes. Circle the property that is the same in both.', lines: 2, art: () => { const bk = (x, h, w, s) => path(`M${x} 40V170H${x + w}V40`, W, 4) + `<rect x="${x + 2}" y="${168 - h}" width="${w - 4}" height="${h}" fill="${SKY}"/>` + [.3, .5, .7].map((q, i) => circ(x + w * q, 158 - h * .5 + (i % 2) * 16, 6, W, 2.2, BL)).join('') + L(x + w / 2, 200, s, 'm', 700);
    return bk(60, 38, 120, '100 mL') + bk(360, 110, 120, '300 mL') + [60, 360].map((x, i) => L(x - 6, 238, 'mass', 's', 600, F, 21) + rect(x + 62, 214, 104, 32, W, 5, 2.4) + L(x + 172, 238, 'g', 's', 600, F, 21) + L(x - 6, 280, 'boils at', 's', 600, F, 21) + rect(x + 84, 256, 82, 32, W, 5, 2.4) + L(x + 172, 280, '°C', 's', 600, F, 21)).join(''); } },
  es: { uso: 'En el paso 3 pide que prediga las tres propiedades antes del corte. Con el control, compara 1 cm³ y 10 cm³.', error: 'Creer que disolver es un cambio químico, o que la densidad crece con el tamaño (E02).', clave: 'Mass: about 100 g and 300 g (using 1.0 g/mL; near 100 °C, water is slightly less dense). Both boil at 100 °C at sea level. The boiling point is the same: it is intensive.' }
});

/* ===================== CHEM-01.03 ===================== */
const H2O = (x, y, r = 0) => at(x, y, atom(-10, 9, 7, W) + atom(10, 9, 7, W) + atom(0, 0, 11, RD), r);
const Cb = '#4c5752', O2 = (x, y, r = 0) => at(x, y, atom(-10, 0, 11, RD) + atom(10, 0, 11, RD), r), CO2 = (x, y, r = 0) => at(x, y, atom(-20, 0, 11, RD) + atom(20, 0, 11, RD) + atom(0, 0, 12, Cb), r);
add('CHEM-01.03', {
  title: 'Same particles or new ones?',
  steps: [
    { s: 4, cap: 'Physical change: ice melts. The water molecules leave their places and slide around, but each one is still H₂O.', ask: 'What changed? What didn\'t?' },
    { s: 5, cap: 'Chemical change: carbon burns. Atoms of C and O₂ regroup into CO₂, a new substance.', ask: 'Count the atoms before and after. Did any disappear?' },
    { s: 3, cap: 'In a closed jar, the same atoms are there before and after, so the mass is the same.', ask: 'What will the scale show if we open the lid?' },
    { s: 4, cap: 'In an open jar, the gas escapes and the scale shows less. The mass didn\'t vanish: it left.', ask: 'Where would you look for the missing mass?' }],
  frames: [1, 2, 4],
  draw: t => {
    if (t <= 1) { const m = ez(t, .25, .9); return box(150, 40, 340, 196) + Array.from({ length: 12 }, (_, i) => { const [dx, dy] = wob(i, t, 2 + 5 * m); return H2O(mx(236 + (i % 4) * 54, 180 + (i % 6) * 56 + rn(i) * 12, m) + dx, mx(86 + (i >> 2) * 48, i < 6 ? 162 : 206, m) + dy, m * (rn(i + 9) * 300)); }).join('') + L(320, 276, m < .5 ? 'ice: H₂O' : 'liquid water: still H₂O', 'm', 800, F, 25); }
    if (t <= 2) { const m = ez(t, 1.3, 1.85); return box(150, 40, 340, 196) + [0, 1, 2].map(i => { const y = 78 + i * 60, [dx, dy] = wob(i, t, 5), cx = mx(208, 320, m) + dx, ox = mx(410, 320, m) + dx; return atom(ox - mx(10, 20, m), y + dy, 11, RD) + atom(ox + mx(10, 20, m), y + dy, 11, RD) + atom(cx, y + dy * mx(-1, 1, m), 12, Cb); }).join('') + (m > .15 && m < .95 ? on(1 - Math.abs(m - .5) * 2, [0, 1, 2].map(i => path(`M288 ${62 + i * 60}l-12-10M352 ${62 + i * 60}l12-10M320 ${54 + i * 60}v-12`, 'none', 4, YE)).join('')) : '') + L(320, 276, m < .5 ? '3 C  +  3 O₂' : '3 CO₂: a new substance', 'm', 800, F, 25); }
    const e = ez(t, 3.1, 3.9), lid = ez(t, 3, 3.2);
    return on(ez(t, 2, 2.15), path('M218 74Q206 82 206 98V176H346V98Q346 82 334 74', W, 4.5) + at(276 + lid * 104, 66 - lid * 10, rect(-64, -14, 128, 18, F, 4, 0), lid * 24) + rect(176, 180, 200, 54, F, 8, 0) + L(276, 217, `${(80 - (e > .95 ? 6 : 6 * e)).toFixed(1)} g`, 'm', 800, I, 29)
      + Array.from({ length: 6 }, (_, i) => { const [dx, dy] = wob(i, t, 5), up = i > 2 ? ez(t, 3.1 + (i - 3) * .12, 3.7 + (i - 3) * .1) : 0; return on(1 - ez(up, .8, 1), at(238 + (i % 3) * 38 + dx + up * (i - 4) * 40, 112 + (i > 2 ? 40 : 0) + dy - up * 150, CO2(0, 0, rn(i) * 180 + t * 40), 0, .68)); }).join('')
      + L(500, 120, t <= 3 ? 'closed' : 'open', 'm', 800, F, 28) + L(500, 152, t <= 3 ? 'nothing gets out' : 'gas gets out', 'm', 600) + L(276, 276, t <= 3 ? 'same atoms, same mass' : 'the missing mass is in the air', 'm', 700));
  },
  mix: { cap: 'Bubbles aren\'t always a chemical change. In boiling water, the bubbles are still H₂O.', art: () => { const p = s => path('M60 60V200H200V60', W, 4) + `<rect x="62" y="92" width="136" height="106" fill="${SKY}"/>` + [[90, 170, 11], [130, 140, 14], [168, 166, 10], [106, 120, 10], [156, 112, 12]].map(([x, y, r]) => circ(x, y, r, W, 2.6, BL)).join('') + s; return duo(p(L(254, 120, 'new', 'm', 700) + L(254, 146, 'gas?', 'm', 700)), p(H2O(250, 96) + H2O(278, 140, 60) + H2O(240, 168, 200) + L(160, 238, 'water vapor', 'm', 600)), 'Bubbles = reaction', 'Still H₂O'); } },
  turn: { q: 'Two C and two O₂ react completely in a closed box. Draw what is missing after the change. How do you know?', art: () => box(24, 40, 250, 190) + atom(76, 90, 13, Cb) + atom(76, 180, 13, Cb) + O2(186, 90) + O2(186, 180, 30) + arr(290, 135, 350, 135, C, 7) + box(366, 40, 250, 190) + CO2(456, 92, -12) + L(149, 268, 'before', 'm', 800) + L(491, 268, 'after', 'm', 800) + L(534, 184, '?', 'm', 800, C, 44) },
  es: { uso: 'Detén la animación al final del paso 3 y pide la predicción de la báscula antes de abrir el frasco.', error: '«Al quemarse, la masa desaparece» y «burbujas = reacción» (E02).', clave: 'One more CO₂. The box is closed, so the 2 C and 4 O atoms must all be there after the change.' }
});

/* ===================== CHEM-01.04 ===================== */
const P = Array.from({ length: 20 }, (_, i) => ({ s: [76 + (i % 5) * 30, 232 - (i / 5 | 0) * 30], l: [52 + (i % 7) * 32 + rn(i) * 8, 234 - (i / 7 | 0) * 28 + rn(i + 40) * 6], g: [48 + ((i * 7 % 20) % 5 + .5 + (rn(i + 7) - .5) * .7) * 41, 42 + ((i * 7 % 20 / 5 | 0) + .5 + (rn(i + 23) - .5) * .7) * 48] }));
const heat = t => { const p = [[0, 0, -20], [1, 60, 0], [2, 120, 0], [3, 200, 100], [4, 270, 100]], i = Math.min(3, Math.max(0, Math.ceil(t) - 1)), u = t - i; return [mx(p[i][1], p[i + 1][1], u), mx(p[i][2], p[i + 1][2], u)]; };
add('CHEM-01.04', {
  title: 'Heating ice, one particle at a time',
  steps: [
    { s: 4, cap: 'Solid: the particles are packed and vibrate in place. Heating makes them vibrate more, and T goes up.', ask: 'What do you expect to see at 0 °C?' },
    { s: 5, cap: 'Melting at 0 °C: the energy goes into breaking the particles out of their places, not into moving them faster. T stays flat.', ask: 'If you keep heating, why doesn\'t the temperature rise?' },
    { s: 4, cap: 'Liquid: close together, but sliding past each other. The temperature goes up again.', ask: 'How is this different from the solid?' },
    { s: 5, cap: 'Boiling at 100 °C: the particles break away and spread out. T stays flat again until all the liquid is gas.', ask: 'What is inside the bubbles of boiling water?' }],
  frames: [1, 2, 4],
  draw: t => {
    const m = li(t, 1.05, 1.95), g = li(t, 3.05, 3.98), [q, T] = heat(t), gx = e => 362 + e * .86, gy = c => 206 - c * 1.3, a = 1.5 + 2.5 * ez(t, 0, 1) + 3 * m + 5 * ez(t, 2, 3);
    const pts = [0, 1, 2, 3, 4].filter(i => i < t).map(i => heat(i || 1e-9)).concat([[q, T]]);
    return box(28, 24, 248, 236) + P.map((p, i) => { const k = ez(m * 20 - (19 - i), 0, 1), v = ez(g * 20 - (19 - i), 0, 1), [dx, dy] = wob(i, t * (1 + v), mx(a, 9, v)); return atom(mx(mx(p.s[0], p.l[0], k), p.g[0], v) + dx, Math.min(246, mx(mx(p.s[1], p.l[1], k), p.g[1], v) + dy), 11.5, C); }).join('') + flame(152, 298, .62)
      + axes(362, 250, 256, 232, '', '') + L(618, 281, 'energy added', 'e', 600, F, 21) + L(376, 34, 'T (°C)', 's', 600, F, 21) + [[0, '0'], [100, '100']].map(([c, s]) => dash(362, gy(c), 606, gy(c), S, 2.4) + L(352, gy(c) + 7, s, 'e', 600, F, 21)).join('')
      + line(pts.map(([e, c]) => [gx(e), gy(c)]), C, 6) + dot(gx(q), gy(T), 9)
      + L(542, 238, t <= 1 ? 'solid' : t < 2 ? 'solid + liquid' : t <= 3 ? 'liquid' : t < 3.98 ? 'liquid + gas' : 'gas', 'm', 800, BR, 24);
  },
  mix: { cap: 'Heating doesn\'t make the particles bigger. They stay the same size; what grows is the space between them.', art: () => { const a = [[70, 90], [130, 76], [200, 92], [250, 150], [90, 160], [160, 150], [210, 190], [60, 200]]; return duo(box(30, 50, 260, 180) + a.map(([x, y]) => atom(x, y, 25, C)).join(''), box(30, 50, 260, 180) + a.map(([x, y]) => atom(x, y, 11.5, C) + path(`M${x + 16} ${y - 10}l9-6`, 'none', 2.6)).join(''), 'Particles that grow', 'Particles that spread'); } },
  turn: { q: 'Draw 8 particles in each jar. Use the same size of circle in all three.', lines: 2, art: () => ['solid', 'liquid', 'gas'].map((s, i) => { const x = 24 + i * 206; return path(`M${x} 52V228H${x + 180}V52`, W, 4.5) + rect(x - 6, 36, 192, 16, F, 4, 0) + L(x + 90, 268, s, 'm', 800, F, 25); }).join('') },
  es: { uso: 'Usa «Move through time» despacio: las partículas y la gráfica avanzan juntas. Detente en las dos partes planas y pide que explique por qué T no sube.', error: '«La temperatura siempre sube al calentar» y «las partículas crecen» (E02). La curva es un esquema: los tramos no están a escala de energía. El dibujo sirve para casi cualquier sustancia; el agua es una excepción, porque el hielo es un poco menos denso que el agua líquida.', clave: 'Solid: packed in rows at the bottom. Liquid: touching, without order, at the bottom. Gas: far apart, all over the jar. Always 8 circles of the same size.' }
});

/* ===================== CHEM-01.05 ===================== */
const MIX = Array.from({ length: 30 }, (_, i) => ({ k: ['sand', 'salt', 'iron'][i % 3], x: rn(i + 3), y: rn(i + 60) }));
const gr = (k, x, y) => k === 'sand' ? circ(x, y, 7, '#d9b36a', 2) : k === 'salt' ? rect(x - 6, y - 6, 12, 12, W, 1, 2) : rect(x - 8, y - 3.5, 16, 7, D, 1, 0);
const beaker = (x, y, w, h, wl, c = SKY) => (wl > 0 ? `<rect x="${x + 2}" y="${y + h - wl}" width="${w - 4}" height="${wl}" fill="${c}"/>` : '') + path(`M${x} ${y}V${y + h}H${x + w}V${y}`, 'none', 4.5);
add('CHEM-01.05', {
  title: 'Sand, salt and iron: one property at a time',
  steps: [
    { s: 4, cap: 'Magnet: only the iron is magnetic, so it jumps out of the mixture.', ask: 'Why is it better to do this first, while everything is dry?' },
    { s: 4, cap: 'Add water: the salt dissolves and the sand doesn\'t. The salt is still there, too small to see.', ask: 'Where did the salt go?' },
    { s: 5, cap: 'Filter: the sand stays on the paper. The salt water passes through.', ask: 'Why can\'t the filter stop the salt?' },
    { s: 5, cap: 'Evaporate: the water leaves as vapor and the salt stays in the dish.', ask: 'What would you do to keep the water too?' }],
  frames: [1, 3, 4],
  draw: t => {
    const m = ez(t, .3, .9), w = ez(t, 1.05, 1.4), d = ez(t, 1.4, 1.95), key = (y, k, s) => gr(k, 500, y) + L(520, y + 7, s, 's', 600);
    if (t <= 2) return beaker(90, 96, 230, 160, w * 110) + MIX.map((p, i) => { const x = 106 + p.x * 198, y = 246 - p.y * 46; if (p.k === 'iron') return t > 1 ? '' : gr('iron', mx(x, 150 + (i / 3 | 0) * 12, m), mx(y, 82 - (i % 2) * 7, m) ); if (p.k === 'salt') return on(1 - d, gr('salt', x, y)); return gr('sand', x, mx(y, 248 - (i % 2) * 8, w)); }).join('')
        + (t > 1.4 ? on(d, MIX.filter(p => p.k === 'salt').map((p, i) => dot(110 + p.x * 190, 158 + (i / 10) * 72, 2.6, GR)).join('')) : '')
        + (t <= 1 ? at(204, mx(20, 62, ez(t, 0, .3)), path('M-62 0V-28Q-62-52-38-52H38Q62-52 62-28V0H34V-22H-34V0Z', RD, 3.5) + rect(-62, -8, 28, 12, S, 0, 2.6) + rect(34, -8, 28, 12, S, 0, 2.6)) : '') + (t > 1 && w < 1 ? on(1 - w, path('M200 20V130', 'none', 13, SKY)) : '')
        + key(110, 'sand', 'sand') + key(150, 'salt', 'salt') + (t <= 1 ? key(190, 'iron', 'iron') : '') + L(205, 290, t <= 1 ? 'magnet' : 'add water', 'm', 800, F, 25);
    if (t <= 3) { const f = li(t, 2.1, 2.85); return on(ez(t, 2, 2.1), (f < 1 ? `<path d="M${mx(132, 186, f)} ${mx(52, 118, f)}L${mx(278, 224, f)} ${mx(52, 118, f)}L205 142Z" fill="${SKY}"/>` : '') + path('M110 28L205 144L300 28', 'none', 4, GR) + path('M96 28L197 152V196H213V152L314 28', 'none', 4.5) + Array.from({ length: 10 }, (_, i) => gr('sand', 205 + (i % 5 - 2) * 13 * (i < 5 ? 1.25 : .7), i < 5 ? 98 : 114)).join('')
        + beaker(130, 206, 150, 58, f * 42) + (f > 0 && f < 1 ? [0, 1].map(i => dot(205, 198 + ((t * 9 + i * .5) % 1) * 30, 4.5, BL)).join('') : '') + Array.from({ length: 10 }, (_, i) => f * 10 > i ? dot(144 + i * 13, 240 + (i % 3) * 8, 2.6, GR) : '').join('') + arr(470, 100, 312, 100, C, 4) + L(480, 107, 'residue: sand', 's') + arr(470, 236, 296, 236, C, 4) + L(480, 234, 'filtrate:', 's') + L(480, 260, 'salt water', 's') + L(205, 294, 'filter', 'm', 800, F, 25)); }
    const e = li(t, 3.1, 3.9), h = 40 * (1 - e);
    return on(ez(t, 3, 3.1), (h > 1 ? `<path d="M${116 + (40 - h) * .9} ${150 + 40 - h}H${324 - (40 - h) * .9}Q320 196 220 196Q120 196 ${116 + (40 - h) * .9} ${190 - h}Z" fill="${SKY}"/>` : '') + path('M100 138Q104 198 220 198Q336 198 340 138', 'none', 5) + Array.from({ length: 14 }, (_, i) => ez(e, i / 20, i / 20 + .25) > .05 ? on(ez(e, i / 20, i / 20 + .25), gr('salt', 150 + i * 10.5, 186 - (i % 3 === 1 ? 10 : 0))) : '').join('')
      + (e < 1 ? [0, 1, 2, 3].map(i => { const u = (t * 5 + i * .25) % 1; return on((1 - u) * .9, path(`M${156 + i * 44} ${130 - u * 80}q-10-12 0-24t0-24`, 'none', 4, BL)); }).join('') : '') + flame(220, 258, .9) + L(480, 100, 'water vapor', 'm') + arr(400, 92, 336, 92, C, 4) + L(480, 184, 'salt stays', 'm') + arr(418, 176, 312, 184, C, 4) + L(220, 291, 'evaporate', 'm', 800, F, 25));
  },
  mix: { cap: 'A filter can\'t stop dissolved salt: its particles are smaller than the holes. Evaporate or distill instead.', art: () => { const fu = (a, b) => path('M80 60L160 150V186H172V150L252 60', 'none', 4.5) + path('M94 60L166 142L238 60', 'none', 3.5, GR) + a + beaker(104, 196, 124, 50, 34) + b; const s = [0, 1, 2, 3, 4, 5]; return duo(fu(s.map(i => gr('salt', 136 + i * 12, 96 + (i % 2) * 12)).join(''), ''), fu('', s.map(i => dot(120 + i * 18, 224 + (i % 2) * 10, 4, F)).join('')), 'Salt on the paper', 'Salt goes through'); } },
  turn: { q: 'Three strips of ink. Which pen wrote the note? Which dye traveled farthest?', art: () => { const st = (x, s, d) => rect(x, 22, 96, 222, W, 4, 3) + dash(x + 4, 216, x + 92, 216, GR, 2.6) + d.map(([y, c, n]) => `<ellipse cx="${x + 48}" cy="${y}" rx="26" ry="13" fill="${c}" stroke="${F}" stroke-width="2.4"/>`).join('') + L(x + 48, 278, s, 'm', 700); return st(56, 'pen 1', [[66, BL], [166, RD]]) + st(212, 'pen 2', [[66, BL], [112, YE]]) + st(368, 'note', [[66, BL], [112, YE]]) + L(482, 74, 'blue', 's', 600, F, 21) + L(482, 119, 'yellow', 's', 600, F, 21) + L(164, 173, 'red', 's', 600, F, 21) + L(482, 222, 'start line', 's', 600, F, 21); } },
  es: { uso: 'Antes de cada paso, pregunta qué propiedad usarían para sacar la siguiente sustancia. Relaciónalo con «Choose in four questions» de las Concept notes.', error: '«El filtro detiene la sal» (E02). En el paso 3, los puntos grises muestran que la sal pasa.', clave: 'Pen 2: same dyes at the same distances. Blue traveled the farthest, so it sticks least to the paper.' }
});
}
