/* Forth v2.0: animaciones y guías visuales de CHEM-11 Solutions. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const sug = (x, y, k = 1, r = 0) => at(x, y, `<path d="M-15-9L0-17 15-9V9L0 17-15 9Z" fill="${W}" stroke="${F}" stroke-width="3"/>` + circ(0, 0, 5, RD, 0), r, k);
/* n partículas bien repartidas en un vaso */
const spread = (n, x, y, w, h, t, f) => { const c = Math.ceil(Math.sqrt(n * w / h)), r = Math.ceil(n / c); return Array.from({ length: n }, (_, i) => { const [dx, dy] = wob(i, t * .6, 5); return f(x + ((i % c) + .5 + (rn(i) - .5) * .3) * w / c + dx, y + ((i / c | 0) + .5 + (rn(i + 40) - .5) * .3) * h / r + dy, i); }).join(''); };

/* ===================== CHEM-11.01 ===================== */
const bulb = (x, y, b, w = 170) => path(`M${x - w / 2 + 20} ${y + 40}V${y}H${x - 18}M${x + w / 2 - 20} ${y + 40}V${y}H${x + 18}`, 'none', 4) + (b > .05 ? circ(x, y, 18 + b * 16, YE, 0).replace('/>', ` opacity="${(b * .5).toFixed(2)}"/>`) + (b > .6 ? spark(x, y, 38) : '') : '') + circ(x, y, 18, b > .05 ? YE : W, 3);
add('CHEM-11.01', {
  title: 'Does it dissolve? Does it conduct?',
  steps: [
    st('Salt splits into ions that move freely. The solution conducts: strong electrolyte.', 'What carries the current through the water?'),
    st('Vinegar makes only a few ions. The bulb glows a little: weak electrolyte.', 'What are most of its molecules doing?'),
    st('Sugar dissolves very well, but its molecules stay whole. No ions, no current.', 'Is dissolving the same as splitting into ions?')],
  draw: t => [['salt', 0, 'strong', 1], ['vinegar', 1, 'weak', .3], ['sugar', 2, 'none', 0]].map(([s, i, k, b]) => { const x = 110 + i * 210; return ap(t - i, .02, beaker(x - 85, 84, 170, 150, .82) + bulb(x, 40, b * ez(t, i + .35, i + .6)) + [-1, 1].map(d => rect(x + d * 65 - 4, 80, 8, 120, F, 2, 0)).join('') + spread(9, x - 56, 122, 112, 104, t, (X, Y, j) => i === 0 || (i === 1 && j < 2) ? ball(X, Y, 11, j % 2 ? Cl : Na, j % 2 ? '−' : '+', 21) : i === 1 ? ball(X, Y, 11, W) + circ(X + 9, Y, 6, C, 2) : sug(X, Y, .66, j * 40)) + M(x, 262, s, 24) + N(x, 289, `electrolyte: ${k}`)); }).join(''),
  mix: { cap: 'If it dissolves, it doesn\'t always conduct. You need ions, and sugar has none.', art: () => { const g = b => beaker(80, 84, 160, 120, .8) + bulb(160, 40, b, 160) + spread(6, 104, 116, 112, 80, 0, (X, Y, j) => sug(X, Y, .66, j * 40)) + N(160, 236, 'sugar water'); return duo(g(1), g(0), 'Dissolved = conducts', 'No ions, no current'); } },
  turn: { q: 'Draw the particles of CaCl₂ and of alcohol in water. Color the bulbs that light up.', lines: 1, art: () => [['CaCl₂', 170], ['alcohol', 470]].map(([s, x]) => beaker(x - 100, 90, 200, 150, .85) + bulb(x, 42, 0, 200) + M(x, 276, s)).join('') },
  es: es('Antes de cada paso, pide que prediga si enciende el foco. Con la sal, pregunta si el agua sola haría lo mismo.', '«Si se disuelve, conduce» y «el agua es la que conduce» (E02).', 'CaCl₂: separate Ca²⁺ and Cl⁻ ions, two Cl⁻ for each Ca²⁺; the bulb lights up. Alcohol: whole molecules; no light.')
});

/* ===================== CHEM-11.02 ===================== */
add('CHEM-11.02', {
  title: 'Where does the sugar go?',
  steps: [
    st('Water molecules bump into the crystal and pull on the sugar molecules at the surface.', 'Which molecules leave first?'),
    st('Each sugar molecule leaves whole and gets surrounded by water.', 'Did the sugar melt?', 5),
    st('Now it is spread through the whole cup. You can\'t see it, but you can taste it.', 'How could you prove that the sugar is still there?')],
  draw: t => { const q = li(t, .3, 2.6), n = 16; return beaker(100, 20, 440, 230, .94) + Array.from({ length: 30 }, (_, i) => { const [dx, dy] = wob(i, t, 6); return H2O(124 + (i % 10) * 43 + rn(i) * 16 + dx, 62 + (i / 10 | 0) * 66 + rn(i + 9) * 20 + dy, rn(i) * 360 + t * 40, .8); }).join('') + Array.from({ length: n }, (_, i) => { const k = 15 - i, u = ez(q, i / 20, i / 20 + .25), sx = 238 + (k % 8) * 23, sy = 226 - (k / 8 | 0) * 28, [dx, dy] = wob(i + 3, t, 7 * u); return sug(mx(sx, 140 + ((i * 7) % 16 % 8) * 51, u) + dx, mx(sy, 90 + ((i * 7 % 16) / 8 | 0) * 92, u) + dy, .72, u * i * 50); }).join('') + M(320, 284, t <= 1 ? 'sugar crystal in water' : t < 2.6 ? 'one molecule at a time' : 'a solution: evenly mixed', 25); },
  mix: { cap: 'Dissolving isn\'t melting. Melting takes one substance and heat; dissolving takes two substances.', art: () => duo(rect(110, 70, 100, 70, W, 6, 3) + flame(160, 200, .9) + N(160, 236, 'sugar + heat'), beaker(80, 50, 160, 140, .8) + spread(6, 96, 84, 128, 100, 0, (x, y, i) => sug(x, y, .7, i * 40)) + N(160, 226, 'sugar + water'), 'Melting', 'Dissolving') },
  turn: { q: 'Which layer does each one dissolve in? Draw salt (ions), wax (nonpolar) and sugar (polar) in the right place.', lines: 1, art: () => `<path d="M200 60H440V150H200Z" fill="${YE}"/><path d="M200 150H440V250H200Z" fill="${SKY}"/>` + path('M194 24H200V250H440V24H446', 'none', 5) + N(320, 112, 'oil: nonpolar') + N(320, 208, 'water: polar') + M(90, 100, 'salt', 25) + M(90, 160, 'wax', 25) + M(90, 220, 'sugar', 25) },
  es: es('En el paso 2, pide que siga una sola molécula con la vista. Pregunta qué cambiaría al agitar: la rapidez, no la cantidad máxima.', '«El azúcar se derritió» y «desapareció» (E02).', 'Water layer: salt and sugar. Oil layer: wax. Like dissolves like.')
});

/* ===================== CHEM-11.03 ===================== */
add('CHEM-11.03', {
  title: 'Why soda loses its fizz',
  steps: [
    st('In the sealed bottle, CO₂ at high pressure pushes on the liquid. A lot of gas stays dissolved.', 'What is in the space above the soda?'),
    st('Open the cap: the pressure drops, and the extra gas leaves as bubbles.', 'Were the bubbles there before you opened it?', 5),
    st('Henry\'s law: C = kH × P. Half the pressure, half the dissolved gas.', 'Why does warm soda go flat faster?')],
  dial: { label: 'pressure of CO₂', min: 0, max: 4, step: .1, val: 2.5, fmt: v => `${v.toFixed(1)} atm`, cap: 'Dissolved gas and pressure go up together: the graph is a straight line through zero.' },
  draw: (t, v) => { const op = t > 1 && t <= 2 ? ez(t, 1.1, 1.35) : 0, P = t <= 1 ? 2.5 : t <= 2 ? mx(2.5, 0, ez(t, 1.15, 1.95)) : v, nd = Math.round(P * 8), na = Math.round(P * 5);
    return path('M132 44V74Q92 96 92 130V268H228V130Q228 96 188 74V44Z', W, 5) + `<path d="M95 146H225V265H95Z" fill="#c98f5c" fill-opacity=".75"/>` + at(160 + op * 130, 34 - op * 14, rect(-34, -12, 68, 22, RD, 5, 3), op * 30) + spread(20, 100, 154, 120, 104, t, (x, y, i) => i * 7 % 20 < nd ? dot(x, y, 5.5) : '') + gas(na, 98, 88, 124, 54, t, F, 5) + (op > .1 && P > .1 ? Array.from({ length: 10 }, (_, i) => circ(106 + rn(i) * 108, 258 - ((rn(i + 20) + t * 2.4) % 1) * 110, 5 + rn(i) * 5, W, 2.4)).join('') : '')
      + gr(350, 240, 260, 200, '', '') + N(606, 267, 'P (atm)', 'e') + N(364, 56, 'dissolved CO₂ (mol/L)', 's') + (t > 2 ? curve(u => u, u => 350 + u * 236, u => 240 - u * 150, Math.min(1, ez(t, 2, 2.4)), S, 5) : '') + dash(350 + P * 59, 240, 350 + P * 59, 240 - P * 37.5, F, 2.4) + dot(350 + P * 59, 240 - P * 37.5, 10, C) + (t > 2 ? L(Math.min(560, 370 + P * 59), 266 - P * 37.5, `${(P * .034).toFixed(3)}`, 's', 800, BR, 24).replace(/text-anchor="start"/, P > 3 ? 'text-anchor="end"' : 'text-anchor="start"') : N(470, 226, t <= 1 ? 'high pressure' : 'pressure drops', 's').replace('470', '440')); },
  mix: { cap: 'The bubbles are CO₂ that was dissolved all along. They aren\'t air, and opening doesn\'t make new gas.', art: () => { const b = path('M136 40V66Q104 84 104 112V214H216V112Q216 84 184 66V40Z', W, 4.5) + `<path d="M107 124H213V211H107Z" fill="#c98f5c" fill-opacity=".75"/>`; return duo(b + arr(60, 34, 146, 60, RD, 5) + N(58, 120, 'air in?'), b + arr(172, 60, 262, 34, F, 5) + N(262, 120, 'CO₂ out') + spread(10, 112, 132, 96, 76, 0, (x, y) => dot(x, y, 5)), 'Air goes in', 'CO₂ comes out'); } },
  turn: { q: 'Draw the dissolved CO₂ in each bottle: sealed and cold, or open and warm. Which one has more?', lines: 2, art: () => [170, 470].map((x, i) => at(x - 160, 0, path('M132 44V74Q92 96 92 130V248H228V130Q228 96 188 74V44Z', W, 5) + `<path d="M95 146H225V245H95Z" fill="#e8c9ab"/>` + (i ? '' : rect(126, 22, 68, 22, RD, 5, 3))) + N(x, 278, i ? 'open, 25 °C' : 'sealed, 4 °C')).join('') },
  es: es('Pide que cuente los puntos dentro del líquido antes y después de abrir. Con el control en 0, casi no queda gas; en una botella real queda un poco, porque el aire tiene algo de CO₂.', '«Las burbujas son aire» y «al abrir se forma el gas» (E02). kH = 0.034 mol/(L·atm) a 25 °C.', 'The sealed, cold bottle has more: higher pressure and lower temperature keep more gas dissolved.')
});

/* ===================== CHEM-11.04 ===================== */
add('CHEM-11.04', {
  title: 'How crowded is the solution?',
  steps: [
    st('Same volume, more solute: the solution is more concentrated.', 'Which glass would taste saltier?'),
    st('Same solute, more volume: the solution is less concentrated.', 'Did we remove any solute?'),
    st('Molarity counts moles in each liter: M = n ÷ V. Seawater: 0.599 mol ÷ 1.00 L.', 'What happens to M if you double the volume?')],
  dial: { label: 'moles of solute in 1 L', min: .1, max: 2, step: .1, val: .6, fmt: v => `${v.toFixed(1)} mol/L`, cap: 'More moles in the same liter: more particles in each drop.' },
  draw: (t, v) => scn(t, v,
    p => [[180, 6, 'dilute'], [460, 24, 'concentrated']].map(([x, n, s], i) => ap(p, i * .3, beaker(x - 90, 50, 180, 180, .78) + spread(n, x - 78, 104, 156, 118, p, (X, Y) => dot(X, Y, 8, C)) + M(x, 272, s, 25))).join(''),
    p => { const q = ez(p, .3, .8); return [[180, .4], [460, mx(.4, .88, q)]].map(([x, lv], i) => beaker(x - 90, 40, 180, 190, lv) + spread(12, x - 78, 230 - 190 * lv + 14, 156, 190 * lv - 24, p, (X, Y) => dot(X, Y, 8, C)) + M(x, 272, i ? 'add water' : '12 particles', 25)).join('') + (q > 0 && q < 1 ? path('M460 0V60', 'none', 9, SKY) : ''); },
    (p, w) => beaker(70, 40, 200, 200, .8) + spread(Math.round(w * 20), 82, 92, 176, 140, p, (X, Y) => dot(X, Y, 7, C)) + N(170, 272, '1.00 L of solution') + M(470, 76, 'M = n ÷ V', 34) + ap(p, .2, L(470, 130, `${w === .6 ? '0.599' : w.toFixed(1)} mol ÷ 1.00 L`, 'm', 700, F, 25)) + ap(p, .4, tag(470, 188, 220, `${w === .6 ? '0.599' : w.toFixed(1)} M`, C, W, 32, 60)) + (w === .6 ? ap(p, .6, N(470, 250, 'seawater: 35.0 g of salt')) : N(470, 250, `${(w * 58.44).toFixed(0)} g of NaCl`))),
  mix: { cap: 'Divide by the whole solution. 10 g of sugar in 90 g of water is 10%, not 11%.', art: () => { const g = (s, c) => beaker(100, 40, 120, 120, .8) + spread(9, 108, 74, 104, 80, 0, (x, y) => dot(x, y, 6, C)) + M(160, 200, s, 25, c); return duo(g('10 ÷ 90 = 11%', RD) + N(160, 236, 'only the water'), g('10 ÷ 100 = 10%', F) + N(160, 236, 'sugar + water'), 'Part ÷ solvent', 'Part ÷ whole'); } },
  turn: { q: 'Each dot is 0.1 mol. Which beaker is more concentrated? Calculate both molarities.', lines: 2, art: () => beaker(70, 40, 200, 200, .9) + spread(8, 84, 74, 172, 150, 0, (x, y) => dot(x, y, 8, C)) + beaker(420, 120, 130, 120, .85) + spread(6, 430, 146, 110, 84, 0, (x, y) => dot(x, y, 8, C)) + M(170, 276, 'A: 2.0 L') + M(485, 276, 'B: 1.0 L') },
  es: es('Pide que compare dos gotas: ¿cuántas partículas hay en cada una? Con el control, pregunta cuántos gramos de sal harían falta.', '«Divido entre los mL» (E04) y «divido solo entre el agua» (E06).', 'A: 0.8 mol ÷ 2.0 L = 0.40 M. B: 0.6 mol ÷ 1.0 L = 0.60 M. B is more concentrated, with fewer moles.')
});

/* ===================== CHEM-11.05 ===================== */
add('CHEM-11.05', {
  title: 'Add water, keep the moles',
  steps: [
    st('Measure 20.8 mL of 6.00 M HCl. It has 0.125 mol.', 'What will happen to the moles if we add water?'),
    st('Put it in a flask that already has some water. Always acid into water.', 'Why not water into acid?'),
    st('Add water up to 250. mL. Same 0.125 mol, but now it is 0.500 M.', 'By how many times did the volume grow?')],
  dial: { label: 'final volume', min: 50, max: 500, step: 25, val: 250, fmt: v => `${v} mL`, cap: 'The moles stay the same: M₁V₁ = M₂V₂.' },
  draw: (t, v) => { const V2_ = t <= 1 ? 0 : t <= 2 ? 80 : t <= 3 && v === 250 ? mx(80, 250, ez(t, 2.05, 2.7)) : v, Mo = 125 / Math.max(20.8, V2_), h = V2_ / 500 * 180, put = t > 1 ? ez(t, 1.2, 1.7) : 0, water0 = t > 1;
    return beaker(60, 150, 70, 100, .5 * (1 - put), '#f0d9c4') + (put < 1 ? spread(12, 64, 206, 62, 40, t, (x, y) => dot(x, y, 4.5, C)) : '') + N(95, 284, '6.00 M stock') + rect(292, 60, 150, 190, W, 6, 0, W) + (water0 ? `<rect x="292" y="${250 - Math.max(h, 24)}" width="150" height="${Math.max(h, 24)}" fill="${SKY}"/>` : '') + (put > 0 ? spread(12, 298, 250 - Math.max(h, 24) + 4, 138, Math.max(h, 24) - 8, t, (x, y) => dot(x, y, 6, C)) : '') + path('M286 60H292V250H442V60H448', 'none', 4.5) + [100, 200, 300, 400, 500].map(m => path(`M442 ${250 - m / 500 * 180}h-14`, 'none', 2.4)).join('') + (put > 0 && put < 1 ? crv(130, 160, 340, 96, 46, C, 5) : '') + (t > 2.05 && t < 2.7 ? path('M367 10V110', 'none', 9, SKY) : '') + N(367, 284, t <= 1 ? 'empty flask' : `${Math.round(V2_)} mL`)
      + N(550, 60, 'moles') + tag(550, 94, 150, '0.125', F, I, 27, 48) + N(550, 160, 'molarity') + tag(550, 194, 150, `${put < 1 ? '6.00' : Mo.toFixed(t > 2 ? 3 : 2)} M`, C, W, 27, 48); },
  mix: { cap: 'V₂ is the total volume, not the water you add.', art: () => { const g = (a, b, c) => rect(110, 50, 100, 150, W, 4, 3.5) + `<rect x="112" y="170" width="96" height="28" fill="${C}"/><rect x="112" y="80" width="96" height="90" fill="${SKY}"/>` + dim(228, a, 228, b, c); return duo(g(82, 168, RD) + N(256, 130, 'V₂?').replace('256', '262'), g(82, 198, F) + N(262, 145, 'V₂'), 'Only the water added', 'Total volume'); } },
  turn: { q: 'You have 50 mL of 2.0 M sugar water. Draw the level and the particles after you add water up to 200 mL. What is the new molarity?', lines: 1, art: () => [150, 470].map((x, i) => rect(x - 70, 40, 140, 200, W, 4, 3.5) + [1, 2, 3].map(k => path(`M${x + 70} ${240 - k * 50}h-14`, 'none', 2.4) + N(x + 78, 247 - k * 50, k * 50, 's')).join('') + (i ? '' : `<rect x="${x - 68}" y="190" width="136" height="48" fill="${SKY}"/>` + spread(8, x - 64, 194, 128, 42, 0, (a, b) => dot(a, b, 6, C)))).join('') + arr(286, 140, 372, 140, C, 6) + N(150, 276, 'before: 2.0 M') + N(470, 276, 'after: ____ M') },
  es: es('Pide que cuente los puntos en cada paso: siempre son 12. Mueve el control a 500 mL y pregunta la molaridad antes de verla.', '«Al diluir se pierde soluto» (E02) y «V₂ es el agua que agrego» (E06).', 'The level goes up to 200 mL with the same 8 particles, spread out. 2.0 × 50 ÷ 200 = 0.50 M.')
});

/* ===================== CHEM-11.06 ===================== */
add('CHEM-11.06', {
  title: 'Particles that get in the way',
  steps: [
    st('At 0 °C, water molecules join the ice as fast as others leave it.', 'What would tip the balance toward melting?'),
    st('Dissolved ions get in the way: fewer molecules can join the ice. It keeps melting below 0 °C.', 'Does the salt heat the ice?', 5),
    st('What counts is the number of particles. In 1.00 m solutions: sugar 1, NaCl 2, CaCl₂ 3.', 'Which one would you put on an icy road?')],
  draw: t => { if (t <= 2) { const s = t > 1 ? ez(t, 1, 1.3) : 0, m = t > 1 ? ez(t, 1.3, 1.95) : 0; return `<rect x="40" y="24" width="${220 - m * 60}" height="220" fill="#e8f3f5"/>` + `<rect x="${260 - m * 60}" y="24" width="${340 + m * 60}" height="220" fill="${SKY}"/>` + Array.from({ length: 16 }, (_, i) => { const c = i % 4, out = c === 3 ? m : 0; const [dx, dy] = wob(i, t, 1.5 + 5 * out); return H2O(70 + c * 54 + out * 90 + dx, 54 + (i / 4 | 0) * 54 + dy, (i % 2) * 180 + out * 90, 1.05); }).join('') + spread(9, 330, 34, 260, 200, t * 1.5, (x, y, i) => H2O(x, y, i * 70 + t * 60, 1.05)) + (s > 0 ? on(s, [[310, 70], [330, 130], [306, 190], [420, 100], [470, 190], [560, 90], [540, 214], [400, 220]].map(([x, y], i) => { const [dx, dy] = wob(i + 20, t, 5); return ball(x + dx, y + dy, 15, i % 2 ? Cl : Na, i % 2 ? '−' : '+', 21); }).join('')) : '') + N(150, 278, 'ice') + N(430, 278, t <= 1 ? 'water: joining = leaving' : 'salt water: more leave than join'); }
    const p = t - 2; return gr(110, 40, 0.1, 0.1).slice(0, 0) + path('M90 50H610', 'none', 4) + N(82, 57, '0 °C', 'e') + [['sugar', 1, S], ['NaCl', 2, C], ['CaCl₂', 3, BL]].map(([s, i, c], k) => { const x = 170 + k * 170, h = i * 1.86 * 26 * ez(p, .05 + k * .2, .35 + k * .2); return rect(x - 44, 52, 88, h, c, 0, 2.6) + ap(p, .3 + k * .2, Array.from({ length: i }, (_, j) => dot(x - (i - 1) * 13 + j * 26, 70, 8, W)).join('') + L(x, 84 + i * 48, `−${(i * 1.86).toFixed(2)} °C`, 'm', 800, F, 24)) + M(x, 34, s, 25); }).join('') + ap(p, .8, N(320, 288, 'freezing point of each 1.00 m solution')); },
  mix: { cap: 'ΔT is the change, not the answer. Subtract it from 0 °C.', art: () => { const g = (y, s, c) => therm(110, 40, 150, y, BL) + path('M126 110h20', 'none', 3) + N(152, 117, '0 °C', 's') + L(220, 170, s, 'm', 800, c, 27); return duo(g(.85, '5.58 °C', RD), g(.2, '−5.58 °C', F), 'Giving the change', 'Subtracting from 0'); } },
  turn: { q: 'Draw the particles in water for one unit of each: sugar, KBr and MgCl₂. Which lowers the freezing point most?', lines: 1, art: () => ['sugar', 'KBr', 'MgCl₂'].map((s, i) => beaker(30 + i * 204, 60, 172, 150, .85) + M(116 + i * 204, 248, s, 25)).join('') },
  es: es('En el paso 2, aclara que la sal no da calor: solo estorba. Cuenta partículas, no átomos.', '«La sal calienta el hielo» (E02) y «el punto de congelación es 5.58 °C» (E05). Los valores suponen que todos los iones se separan.', 'Sugar: 1 particle. KBr: 2 ions. MgCl₂: 3 ions, so it lowers the freezing point the most.')
});
}
