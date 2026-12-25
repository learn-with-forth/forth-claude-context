/* Forth v2.0: animaciones y guías visuales de CHEM-06 Ionic and Metallic Bonding. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-06.01 ===================== */
add('CHEM-06.01', {
  title: 'Lose or gain to get a full level',
  steps: [
    st('Calcium has 2 valence electrons. It loses them, and the level below is already full.', 'How many positive charges are left over?'),
    st('Now it has 20 protons and 18 electrons: Ca²⁺. This is the calcium in milk.', 'Where does the 2+ come from?', 3),
    st('Chlorine has 7 valence electrons. It gains 1 to reach 8 and becomes Cl⁻.', 'Why doesn\'t chlorine lose its 7 electrons instead?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .35, .9); return shell(210, 146, 62, 2, .1, 6) + shell(210, 146, 88, 8, .02, 6) + ring(210, 146, 120) + ball(210, 146, 34, C, '20+', 23) + [-1, 1].map(s => e(mx(210 + s * 120, s < 0 ? 40 : 440, q), mx(146, s < 0 ? 40 : 60, q), 11)).join('') + M(520, 140, 'Ca', 40) + N(520, 176, 'group 2'); },
    p => shell(210, 146, 62, 2, .1, 6) + shell(210, 146, 88, 8, .02, 6) + ball(210, 146, 34, C, '20+', 23) + M(500, 84, 'Ca²⁺', 44) + ap(p, .2, L(500, 136, '20 protons')) + ap(p, .4, L(500, 172, '18 electrons')) + ap(p, .6, tag(500, 226, 230, '20 − 18 = 2+', C, W, 27, 50)),
    p => { const q = ez(p, .25, .7), n = q > .97 ? 8 : 7; return shell(210, 146, 50, 2, .1, 6) + shell(210, 146, 80, 8, .02, 6) + shell(210, 146, 116, n, 0, 9) + (q <= .97 ? e(mx(420, 210 - 82, q), mx(40, 146 - 82, q), 11) : '') + ball(210, 146, 32, Cl, '17+', 22) + M(500, 100, q > .97 ? 'Cl⁻' : 'Cl', 44) + ap(p, .72, L(500, 150, '17 − 18 = 1−', 'm', 800, BR, 25) + N(500, 190, 'full outer level: 8')); }),
  mix: { cap: 'A plus sign means that the atom lost electrons. It didn\'t gain anything.', art: () => { const g = (d, c) => ball(150, 130, 50, C, 'Na⁺', 30) + (d ? e(262, 66, 11) + arr(202, 96, 246, 72, c, 5) : e(262, 66, 11) + arr(246, 72, 202, 98, c, 5)); return duo(g(0, RD) + N(160, 226, '+1 electron?'), g(1, F) + N(160, 226, '−1 electron'), 'Plus = gained', 'Plus = lost'); } },
  turn: { q: 'Oxygen has 6 valence electrons. Draw how it gets a full level and write its ion.', lines: 2, art: () => shell(200, 146, 52, 2, .1, 7) + shell(200, 146, 104, 6, 0, 10) + ball(200, 146, 30, RD, '8+', 23) + M(480, 110, 'O', 40) + arr(480, 136, 480, 180, F, 4) + M(480, 230, 'O____', 34) },
  es: es('Pregunta «¿qué es más fácil: perder 2 o ganar 6?» antes del paso 1. En el paso 2, pide que reste protones menos electrones.', '«Más significa que ganó electrones» y «el ion es igual que el metal» (E02).', 'Oxygen gains 2 electrons to reach 8. Its ion is O²⁻.')
});

/* ===================== CHEM-06.02 ===================== */
add('CHEM-06.02', {
  title: 'From one transfer to a whole crystal',
  steps: [
    st('Sodium gives one electron to chlorine. Now there are two ions with opposite charges.', 'What will Na⁺ and Cl⁻ do to each other?'),
    st('Each ion attracts neighbors on every side. They build a crystal, not separate molecules.', 'Can you find "one NaCl molecule" in the crystal?'),
    st('In dry salt, the ions are locked in place. In water, they separate and can carry a current.', 'What would you see if the bulb circuit used pure water?', 5)],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .3, .75), d = q > .98; return ball(190, 136, d ? 34 : 52, Na, d ? 'Na⁺' : 'Na', 27) + ball(440, 136, d ? 66 : 50, Cl, d ? 'Cl⁻' : 'Cl', 30) + (d ? '' : e(mx(252, 388, q), 136 - Math.sin(q * 3.14) * 60, 11)) + N(190, 236, d ? 'lost 1 electron' : 'metal') + N(440, 236, d ? 'gained 1 electron' : 'nonmetal'); },
    p => Array.from({ length: 24 }, (_, i) => { const a = i % 6, b = i / 6 | 0, k = (a + b) % 2, q = ez(p, i * .02, i * .02 + .35), sx = 46 + a * 108, sy = 44 + b * 62 + (rn(i) - .5) * 14; return ball(mx(sx, 120 + a * 62, q), mx(sy, 44 + b * 62, q), k ? 32 : 20, k ? Cl : Na, k ? '−' : '+', 25); }).join('') + ap(p, .75, N(550, 130, 'each ion') + N(550, 158, 'pulls all its') + N(550, 186, 'neighbors')),
    p => { const q = ez(p, .1, .5); return [0, 1].map(s => { const x = 30 + s * 310; return beaker(x, 90, 240, 170, s ? .8 : 0) + [60, 180].map(d => rect(x + d - 5, 60, 10, 150, F, 2, 0)).join('') + path(`M${x + 60} 60V34H${x + 100}M${x + 180} 60V34H${x + 140}`, 'none', 4) + circ(x + 120, 34, 19, s && p > .5 ? YE : W, 3) + (s && p > .5 ? spark(x + 120, 34, 34) : '') + (s ? Array.from({ length: 10 }, (_, i) => { const [dx, dy] = wob(i, p * .6, 6), k = i % 2, dir = (k ? -1 : 1) * 60 * li(p, .4, 1); return ball(Math.max(x + 20, Math.min(x + 220, mx(x + 86 + (i % 4) * 20, x + 40 + (i % 5) * 40, q) + dx + dir * .5)), mx(236 - (i / 4 | 0) * 20, 150 + (i / 5 | 0) * 50, q) + dy, 13, k ? Cl : Na, k ? '−' : '+', 21); }).join('') : Array.from({ length: 10 }, (_, i) => ball(x + 74 + (i % 5) * 23, 244 - (i / 5 | 0) * 23, 11, (i + (i / 5 | 0)) % 2 ? Cl : Na, '', 21)).join('')) + N(x + 120, 288, s ? 'salt water: ions move' : 'dry salt: ions locked'); }).join(''); }),
  mix: { cap: 'Salt isn\'t made of NaCl molecules. Every ion is attracted to all of its neighbors.', art: () => duo([[70, 80], [180, 60], [100, 160], [210, 150], [60, 220]].map(([x, y]) => ball(x, y, 15, Na) + ball(x + 36, y, 23, Cl)).join(''), lattice(62, 48, 5, 4, 48, 16, 24, Na, Cl), 'Separate pairs', 'One big crystal') },
  turn: { q: 'Complete the crystal: write + or − in each empty circle. Then draw what the ions do in water.', lines: 1, art: () => Array.from({ length: 12 }, (_, i) => { const a = i % 4, b = i / 4 | 0, k = (a + b) % 2; return ball(70 + a * 62, 70 + b * 62, k ? 30 : 20, i < 2 ? (k ? Cl : Na) : W, i < 2 ? (k ? '−' : '+') : '', 25); }).join('') + beaker(370, 60, 230, 190, .85) + N(160, 262, 'solid salt') + N(486, 286, 'in water') },
  es: es('En el paso 3, pide que prediga si enciende el foco en cada vaso. Pregunta qué partículas llevan la corriente.', '«La sal tiene moléculas de NaCl» y «en el agua salada se mueven electrones» (E02).', 'The signs alternate: every + has only − neighbors. In water: separate + and − ions spread through the whole beaker.')
});

/* ===================== CHEM-06.03 ===================== */
const chg = (x, y, w, n, f, s) => rect(x, y, w, 60, f, 8, 3) + tt(x + w / 2, y + 40, s, 27, 'm', 800, W);
add('CHEM-06.03', {
  title: 'Make the charges add up to zero',
  steps: [
    st('One Al³⁺ and one O²⁻: 3 positive and 2 negative. There is 1 positive left over.', 'What could you add to balance it?'),
    st('Keep adding ions until both rows have the same length: 2 Al³⁺ = +6 and 3 O²⁻ = −6.', 'What is the smallest number that works for both 3 and 2?', 5),
    st('The number of each ion is its subscript: Al₂O₃.', 'What would you do if the subscripts were 2 and 2?')],
  draw: t => scn(t, 0, ...[0, 1, 2].map(k => p => { const u = 70, x0 = 110, na = k ? (k === 1 && p < .35 ? 1 : 2) : 1, no_ = k ? (k === 1 ? (p < .2 ? 1 : p < .6 ? 2 : 3) : 3) : 1; return Array.from({ length: na }, (_, i) => chg(x0 + i * 3 * u, 56, 3 * u - 4, 3, C, 'Al³⁺')).join('') + Array.from({ length: no_ }, (_, i) => chg(x0 + i * 2 * u, 122, 2 * u - 4, 2, BL, 'O²⁻')).join('') + L(94, 95, `+${na * 3}`, 'e', 800, BR, 27) + L(94, 161, `−${no_ * 2}`, 'e', 800, '#3f6f92', 27) + (k === 0 ? ap(p, .3, rect(x0 + 2 * u, 122, u - 4, 60, 'none', 8, 3, RD) + M(320 + 40, 160, '1 short', 25, RD) + M(320, 250, '+3 − 2 = +1: not zero', 27, RD)) : k === 1 ? ap(p, .75, M(320, 250, '+6 − 6 = 0', 32)) : ap(p, .1, M(320, 262, 'Al₂O₃', 56)) + ap(p, .4, N(170, 256, '2 aluminum') + N(480, 256, '3 oxygen'))); })),
  mix: { cap: 'Use the smallest numbers. Mg²⁺ and O²⁻ already balance one to one, so the formula is MgO.', art: () => { const g = n => Array.from({ length: n }, (_, i) => chg(34 + i * 128 + (n === 1 ? 64 : 0), 40, 120, 2, C, 'Mg²⁺') + chg(34 + i * 128 + (n === 1 ? 64 : 0), 106, 120, 2, BL, 'O²⁻')).join(''); return duo(g(2) + M(160, 226, 'Mg₂O₂', 34, RD), g(1) + M(160, 226, 'MgO', 34), 'Crossed, not simplified', 'Smallest ratio'); } },
  turn: { q: 'Use blocks to balance Ca²⁺ and Cl⁻. Draw the blocks you need and write the formula.', lines: 1, art: () => chg(110, 50, 200, 2, C, 'Ca²⁺') + rect(110, 124, 98, 60, 'none', 8, 3, BL) + rect(212, 124, 98, 60, 'none', 8, 3, BL) + chg(420, 124, 98, 1, BL, 'Cl⁻') + N(470, 214, 'one block') + M(210, 250, 'Formula: ______', 27) },
  es: es('Pide que construya las filas en papel antes de correr el paso 2. El largo de cada bloque es su carga.', '«Mg₂O₂ está bien porque crucé las cargas» (E09) y usar mal los paréntesis en Ca(OH)₂ (E06).', 'Two Cl⁻ blocks fit under one Ca²⁺ block. The formula is CaCl₂.')
});

/* ===================== CHEM-06.04 ===================== */
const mon = (x, s, s2, f) => tag(x, 150, 210, s, f, W, 27, 60) + (s2 ? N(x, 208, s2) : '');
add('CHEM-06.04', {
  title: 'Build the name in two parts',
  steps: [
    st('NaCl: first the metal, with its own name. Then the nonmetal, which ends in -ide.', 'What would you call MgO?'),
    st('CaCO₃: a polyatomic ion keeps its name. CO₃²⁻ is carbonate.', 'Does the name tell you there are 3 oxygens?'),
    st('Iron can be 2+ or 3+. In FeCl₃ there are three Cl⁻, so iron is 3+: iron(III) chloride.', 'What would FeCl₂ be called?', 5)],
  draw: t => scn(t, 0,
    p => M(320, 70, 'NaCl', 50) + ap(p, .15, arr(290, 82, 200, 116, C, 5) + mon(190, 'sodium', 'metal: same name', C)) + ap(p, .45, arr(350, 82, 440, 116, BL, 5) + mon(450, 'chloride', 'chlorine → -ide', BL)) + ap(p, .72, M(320, 270, 'sodium chloride', 30)),
    p => M(320, 70, 'CaCO₃', 50) + ap(p, .15, arr(280, 82, 200, 116, C, 5) + mon(190, 'calcium', 'metal: same name', C)) + ap(p, .45, arr(360, 82, 440, 116, '#5a7f5a', 5) + mon(450, 'carbonate', 'polyatomic: CO₃²⁻', '#5a7f5a')) + ap(p, .72, M(320, 270, 'calcium carbonate', 30)),
    p => M(150, 60, 'FeCl₃', 46) + ap(p, .1, [0, 1, 2].map(i => chg(330 + i * 86, 20, 82, 1, BL, 'Cl⁻')).join('') + L(604, 58, '−3', 's', 800, '#3f6f92', 25)) + ap(p, .32, chg(330, 86, 254, 3, C, 'Fe  ?') + L(604, 124, '+3', 's', 800, BR, 25)) + ap(p, .55, tag(320, 192, 330, 'so iron is 3+ → (III)', F, I, 26, 50)) + ap(p, .75, M(320, 262, 'iron(III) chloride', 32))),
  mix: { cap: 'The Roman numeral is the charge of the metal, not the subscript. In Fe₂O₃, iron is 3+.', art: () => duo(M(160, 110, 'Fe₂O₃', 46) + arr(142, 126, 142, 164, RD, 5) + L(160, 204, 'iron(II) oxide?', 'm', 800, RD), M(160, 84, 'Fe₂O₃', 46) + N(160, 126, '3 × (−2) = −6') + N(160, 156, '2 Fe = +6 → each 3+') + L(160, 204, 'iron(III) oxide', 'm', 800), 'Copying the subscript', 'Finding the charge') },
  turn: { q: 'Match each formula with its name. One name is left over.', lines: 1, art: () => [['CaCl₂', 60], ['Na₂SO₄', 146], ['CuCl₂', 232]].map(([s, y]) => tag(120, y, 150, s, C, W, 27, 52)).join('') + ['copper(II) chloride', 'calcium chloride', 'calcium(II) chloride', 'sodium sulfate'].map((s, i) => rect(330, 26 + i * 64, 290, 50, W, 8, 2.6) + L(475, 59 + i * 64, s)).join('') },
  es: es('Antes de cada paso, haz siempre la misma pregunta: «¿el metal tiene una sola carga?». Si es así, no lleva número romano.', '«Calcium(II) chloride» (E06) y «el número romano es el subíndice» (E02).', 'CaCl₂: calcium chloride. Na₂SO₄: sodium sulfate. CuCl₂: copper(II) chloride. Left over: calcium(II) chloride.')
});

/* ===================== CHEM-06.05 ===================== */
const metal = (x, y, nx, ny, g, sh, t, el = 1, odd = -1) => Array.from({ length: nx * ny }, (_, i) => { const a = i % nx, b = i / nx | 0; return ball(x + a * g + (b < ny / 2 ? sh : 0) + (b % 2) * g * .0, y + b * g, i === odd ? g * .24 : g * .36, i === odd ? Cb : Me, i === odd ? '' : '+', 23, F); }).join('') + (el ? Array.from({ length: nx * ny }, (_, i) => { const [dx, dy] = wob(i, t * .7, 14); return e(x + (i % nx) * g + g / 2 + dx + (i / nx | 0 < ny / 2 ? sh * .5 : 0), y + (i / nx | 0) * g + g / 2 - 4 + dy, 6.5); }).join('') : '');
add('CHEM-06.05', {
  title: 'The sea of electrons',
  steps: [
    st('In a metal, the valence electrons don\'t belong to any one atom. They move among all the positive ions.', 'Why would this help a metal conduct electricity?'),
    st('Push the top layers: they slide, and the electrons still hold everything together. The metal bends.', 'What would happen in an ionic crystal?'),
    st('In an ionic crystal, one shift puts like charges side by side. They repel, and the crystal breaks.', 'Why does chalk snap instead of bending?')],
  draw: t => scn(t, 0,
    p => metal(110, 50, 7, 4, 66, 0, p * 1.6),
    p => { const q = ez(p, .25, .8); return arr(20, 66, 60 + q * 20, 66, RD, 8) + metal(110, 50, 6, 4, 66, 66 * q, p * 1.6) + ap(p, .8, N(572, 226, "it bends") + N(572, 254, "no break")); },
    p => { const q = ez(p, .2, .5), b = ez(p, .6, .95); return arr(20, 66, 60 + q * 20, 66, RD, 8) + Array.from({ length: 24 }, (_, i) => { const a = i % 6, r = i / 6 | 0, k = (a + r) % 2, top = r < 2; return ball(110 + a * 62 + (top ? 62 * q : 0), 46 + r * 62 + (top ? -26 * b : 14 * b), k ? 28 : 20, k ? Cl : Na, k ? '−' : '+', 25); }).join('') + (q > .95 ? ap(p, .55, N(560, 160, 'like charges') + N(560, 188, 'repel')) : ''); }),
  mix: { cap: 'In a wire, electrons carry the current. The metal ions stay in place.', art: () => { const w = rect(20, 80, 280, 100, SS, 10, 3); return duo(w + [60, 130, 200, 260].map(x => ball(x, 130, 22, Me, '+', 23, F) + arr(x - 12, 62, x + 24, 62, RD, 4)).join('') + N(160, 226, 'ions move?'), w + [60, 130, 200, 260].map((x, i) => ball(x, 130, 22, Me, '+', 23, F) + e(x + 34, 104 + (i % 2) * 52, 8) + arr(x - 12, 62, x + 24, 62, BL, 4)).join('') + N(160, 226, 'electrons move'), 'Moving ions', 'Moving electrons'); } },
  turn: { q: 'Steel has small carbon atoms between the iron atoms. Draw a few, and explain why the layers slide less.', lines: 3, art: () => Array.from({ length: 21 }, (_, i) => ball(80 + (i % 7) * 66 + ((i / 7 | 0) % 2) * 33, 70 + (i / 7 | 0) * 64, 30, Me, '', 21)).join('') + N(260, 270, 'iron') + ball(590, 130, 11, Cb) + N(590, 170, 'carbon') },
  es: es('Compara los pasos 2 y 3: es el mismo empujón en dos sólidos. Relaciónalo con el clip y el gis del hook.', '«El metal se dobla porque es blando» y «en el cable se mueven iones» (E02).', 'Carbon atoms sit in the gaps between iron atoms. They get in the way when the layers try to slide, so steel is harder to bend.')
});
}
