/* Forth v2.0: animaciones y guías visuales de CHEM-18 Organic Chemistry. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
/* Cadena de carbonos en fila: bs = tipo de cada enlace C–C; dibuja los H que faltan. */
const chain = (x, y, bs, g = 70, o = {}) => { const n = bs.length + 1, { hi = -1, num = 0, z = 27 } = o; return bs.map((b, i) => bd(x + i * g, y, x + i * g + g, y, b, 16, b > 1 ? RD : F, 4.5)).join('') + Array.from({ length: n }, (_, i) => { const v = 4 - (bs[i - 1] || 0) - (bs[i] || 0), X = x + i * g, ps = [[0, -1], [0, 1], i === 0 ? [-1, 0] : [1, 0], [0, 0]].slice(0, 4), use = v === 0 ? [] : (i === 0 || i === n - 1) ? [ps[2], ps[0], ps[1]].slice(0, v) : [ps[0], ps[1]].slice(0, v); return at2(X, y, 'C', z, i === hi ? RD : F) + use.map(([a, b]) => bd(X, y, X + a * 44, y + b * 44, 1, 15, F, 3.4) + at2(X + a * 48, y + b * 48, 'H', 22)).join('') + (num ? N(X + 16, y + 34, i + 1, 's', BR) : ''); }).join(''); };
/* Zigzag sin H */
const zig = (x, y, n, g = 34, h = 16, c = F, w = 5) => line(Array.from({ length: n }, (_, i) => [x + i * g, y + (i % 2 ? -h : h)]), c, w);

/* ===================== CHEM-18.01 ===================== */
add('CHEM-18.01', {
  title: 'Carbon always makes four bonds',
  steps: [
    st('Methane, CH₄: one carbon, four bonds. Propane has three carbons in a chain.', 'How many bonds does the middle carbon have?'),
    st('The bonds decide the ending: single -ane, double -ene, triple -yne.', 'Why does ethene have fewer H atoms than ethane?', 5),
    st('Longer chains attract each other more: propane is a gas, octane is a liquid and wax is a solid.', 'Which one has the highest boiling point?')],
  draw: t => scn(t, 0,
    p => at2(110, 120, 'C', 32, RD) + [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([a, b], i) => ap(p, i * .1, bd(110, 120, 110 + a * 60, 120 + b * 60, 1, 18) + at2(110 + a * 64, 120 + b * 64, 'H', 26))).join('') + M(110, 240, 'methane', 27) + ap(p, .5, chain(380, 120, [1, 1], 84) + M(464, 240, 'propane, C₃H₈', 27)),
    p => [['ethane', [1], 'C₂H₆', '-ane'], ['ethene', [2], 'C₂H₄', '-ene'], ['ethyne', [3], 'C₂H₂', '-yne']].map(([s, b, f, en], i) => ap(p, i * .25, chain(76 + i * 216, 110, b, 62) + M(107 + i * 216, 214, s, 27) + N(107 + i * 216, 246, f) + tag(107 + i * 216, 276, 80, en, [F, C, BL][i], W, 22, 34))).join(''),
    p => [['propane', 3, 'gas', 60], ['octane', 8, 'liquid', 126], ['wax', 18, 'solid', 200]].map(([s, n, st_, y], i) => ap(p, i * .22, zig(170, 56 + i * 84, n, n > 10 ? 17 : 20, 11, C, 6) + L(150, 64 + i * 84, s, 'e', 800, F, 25) + L(500, 64 + i * 84, st_, 's', 800, BR, 27) + N(170, 92 + i * 84, `${n === 18 ? 'about 20 to 40' : n} carbons`, 's'))).join('')),
  mix: { cap: 'A bent chain isn\'t a new isomer. The atoms must be connected in a different order.', art: () => duo(zig(50, 90, 4, 34, 0) + zig(180, 90, 4, 34, 18) + N(160, 160, 'two drawings of butane') + N(160, 226, 'different?'), zig(40, 90, 4, 34, 18) + line([[190, 108], [230, 80], [270, 108]], F, 5) + path('M230 80V44', 'none', 5) + N(92, 160, 'butane') + N(232, 160, 'isobutane') + N(160, 226, 'both C₄H₁₀'), 'Just bent', 'Different order') },
  turn: { q: 'Add the missing H atoms so that every carbon has four bonds. Then name the molecule.', lines: 1, art: () => [0, 1, 2, 3].map(i => at2(130 + i * 126, 140, 'C', 38)).join('') + bd(130, 140, 256, 140, 2, 24, F, 5) + bd(256, 140, 382, 140, 1, 24, F, 5) + bd(382, 140, 508, 140, 1, 24, F, 5) },
  es: es('Pide que cuente en voz alta las cuatro «manos» de cada carbono. Usa un clip o palillos para mostrar que doblar no cambia la molécula.', '«Si lo doblo, es otro isómero» (E02) y «este carbono tiene 5 enlaces» (E05).', 'CH₂=CH–CH₂–CH₃: 2, 1, 2 and 3 hydrogens. It is 1-butene, C₄H₈.')
});

/* ===================== CHEM-18.02 ===================== */
const grp = (x, y, k) => k === 'OH' ? at2(x, y, 'O', 30, RD) + bd(x, y, x + 46, y, 1, 15) + at2(x + 48, y, 'H', 26) : k === 'NH2' ? at2(x, y, 'N', 30, '#3f6f92') + bd(x, y, x + 40, y - 34, 1, 15) + at2(x + 44, y - 38, 'H', 26) + bd(x, y, x + 40, y + 34, 1, 15) + at2(x + 44, y + 38, 'H', 26) : at2(x, y, 'C', 30) + bd(x, y, x, y - 48, 2, 15) + at2(x, y - 52, 'O', 28, RD) + bd(x, y, x + 46, y + 22, 1, 15) + at2(x + 50, y + 26, 'O', 28, RD) + bd(x + 50, y + 26, x + 92, y + 26, 1, 14) + (k === 'COOH' ? at2(x + 94, y + 26, 'H', 26) : at2(x + 98, y + 26, 'R', 28, GR));
const Rr = (x, y) => tag(x, y, 44, 'R', GR, W, 26, 44) + path(`M${x + 24} ${y}h24`, 'none', 4.5);
add('CHEM-18.02', {
  title: 'The group gives the behavior',
  steps: [
    st('–OH: alcohol. –COOH: carboxylic acid. –NH₂: amine. R is the rest of the chain.', 'Which one is in vinegar?', 5),
    st('An acid and an alcohol join, and a water molecule leaves.', 'Which atoms make the water?', 5),
    st('The result is an ester, –COO–. Many smell like fruit: banana, pear, pineapple.', 'Is a smell made in a lab a different molecule?')],
  draw: t => scn(t, 0,
    p => [['OH', 'alcohol', 'sanitizer'], ['COOH', 'carboxylic acid', 'vinegar'], ['NH2', 'amine', 'smell of fish']].map(([k, s, n], i) => { const x = [34, 226, 470][i]; return ap(p, i * .25, Rr(x, 120) + grp(x + 64, 120, k) + M(x + 62, 214, s, 25) + N(x + 62, 246, n)); }).join(''),
    p => { const q = ez(p, .3, .85); return Rr(50, 110) + at2(116, 110, 'C', 30) + bd(116, 110, 116, 60, 2, 15) + at2(116, 56, 'O', 28, RD) + at2(mx(186, 300, q), mx(110, 190, q), 'O', 28, RD) + at2(mx(228, 344, q), mx(110, 190, q), 'H', 26) + bd(mx(186, 300, q), mx(110, 190, q), mx(228, 344, q), mx(110, 190, q), 1, 14) + (q < .1 ? bd(116, 110, 186, 110, 1, 16) : '') + at2(mx(340, 256, q), mx(110, 190, q), 'H', 26) + (q > .9 ? bd(256, 190, 300, 190, 1, 14) : '') + at2(mx(392, 190, q), 110, 'O', 28, '#a8402f') + (q < .1 ? bd(340, 110, 392, 110, 1, 14) : '') + (q > .9 ? bd(116, 110, 190, 110, 1, 16) : '') + path(`M${mx(410, 208, q)} 110h26`, 'none', 4.5) + tag(mx(460, 258, q), 110, 44, "R'", BL, W, 24, 44) + (q > .9 ? circ(300, 190, 66, 'none', 3, BL) + M(440, 198, 'water leaves', 25, '#3f6f92') : N(150, 170, 'acid') + N(430, 170, 'alcohol')) + M(320, 286, q > .9 ? 'ester + water' : 'acid + alcohol', 27); },
    p => Rr(110, 110) + at2(176, 110, 'C', 32) + bd(176, 110, 176, 58, 2, 16) + at2(176, 54, 'O', 30, RD) + bd(176, 110, 250, 110, 1, 18) + at2(252, 110, 'O', 30, RD) + path('M272 110h26', 'none', 4.5) + tag(322, 110, 44, "R'", BL, W, 24, 44) + rect(148, 24, 128, 116, 'none', 10, 3, C) + M(212, 180, 'ester', 28, BR) + ap(p, .3, path('M440 180Q500 200 560 100Q568 88 578 96Q560 220 470 220Q436 214 440 180Z', YE, 3.5) + path('M578 96l6-14', 'none', 7) + N(510, 256, 'smells like banana'))),
  mix: { cap: '–COOH has an OH in it, but it isn\'t an alcohol. Look at the whole group.', art: () => { const g = Rr(56, 130) + grp(122, 130, 'COOH'); return duo(g + rect(152, 136, 86, 44, 'none', 8, 4, RD) + N(160, 226, '"I see OH: alcohol"'), g + rect(100, 54, 140, 132, 'none', 10, 4, F) + N(160, 226, 'carboxylic acid'), 'Only a piece', 'The whole group'); } },
  turn: { q: 'Circle the functional group in each molecule and write its family.', lines: 1, art: () => N(20, 60, 'A', 's') + L(200, 62, 'CH₃–CH₂–OH', 'm', 800, F, 30) + N(20, 140, 'B', 's') + L(230, 142, 'CH₃–CH₂–CH₂–COOH', 'm', 800, F, 30) + N(20, 220, 'C', 's') + L(180, 222, 'CH₃–NH₂', 'm', 800, F, 30) + [66, 146, 226].map(y => path(`M440 ${y}h170`, 'none', 2.4)).join('') },
  es: es('En el paso 2, pide que diga qué átomos forman el agua antes de que salgan. Conecta con el dulce de plátano del hook.', '«COOH tiene OH, es alcohol» (E07) y «artificial es otra molécula» (E02).', 'A: –OH, alcohol. B: –COOH, carboxylic acid. C: –NH₂, amine.')
});

/* ===================== CHEM-18.03 ===================== */
add('CHEM-18.03', {
  title: 'From small units to long chains',
  steps: [
    st('Addition: the double bond of each ethene opens and links to the next one. Nothing is lost.', 'How many double bonds are left in the chain?', 5),
    st('Condensation: two kinds of units join, and a water molecule leaves at each new link.', 'With 4 units, how many waters leave?', 5),
    st('Straight chains pack close together: stronger plastic. Branched chains can\'t: softer plastic.', 'Which one would you use for a bottle cap?')],
  draw: t => scn(t, 0,
    p => Array.from({ length: 5 }, (_, i) => { const q = ez(p, .15 + i * .12, .3 + i * .12), x = mx(56 + i * 122, 76 + i * 108, q), y = mx(i % 2 ? 60 : 200, 130, q); return ball(x, y, 20, Cb, 'C', 22) + ball(x + 54, y, 20, Cb, 'C', 22) + bd(x, y, x + 54, y, q > .9 ? 1 : 2, 21, q > .9 ? F : RD, 5) + (q > .95 && i ? bd(x - 54, y, x, y, 1, 21, C, 6) : ''); }).join('') + M(320, 270, p > .8 ? 'polyethylene: only single bonds' : 'ethene, C₂H₄', 27),
    p => Array.from({ length: 4 }, (_, i) => { const q = ez(p, .1 + i * .18, .3 + i * .18), x = mx(90 + i * 154, 116 + i * 132, q); return (i ? (() => { const u = ez(p, .22 + i * .18, .42 + i * .18); return u > 0 ? H2O(50 + i * 132, 120 + u * 100, u * 90, 1.3) : ''; })() : '') + rect(x - 52, 90, 104, 56, i % 2 ? BL : C, i % 2 ? 26 : 6, 3) + (q > .95 && i ? path(`M${x - 80} 118h28`, 'none', 7) : ''); }).join('') + M(320, 40, 'nylon, polyester (PET)', 25) + M(320, 280, p > .85 ? '4 units, 3 links, 3 waters' : 'a water leaves at each link', 26),
    p => [0, 1, 2, 3, 4].map(i => zig(40, 66 + i * 34, 13, 19, 8, C, 5)).join('') + M(150, 246, 'straight: packs well', 24) + N(150, 276, '0.96 g/cm³, ~130 °C') + ap(p, .3, [0, 1, 2].map(i => zig(370, 70 + i * 58, 13, 19, 8, BL, 5) + [2, 6, 10].map(j => zig(370 + j * 19, 70 + i * 58 + 10, 2, 10, 14, BL, 4)).join('')).join('') + M(490, 246, 'branched: packs badly', 24) + N(490, 276, '0.92 g/cm³, ~110 °C'))),
  mix: { cap: '"Polymer" doesn\'t mean "plastic". Your hair, cotton, starch and DNA are polymers too.', art: () => duo(at(160, 110, path('M-20-60h40v20q16 10 16 30v70h-72v-70q0-20 16-30Z', SKY, 3.5)) + N(160, 226, 'only bottles and bags'), at(76, 110, path('M-16-44h32v14q12 8 12 24v50h-56v-50q0-16 12-24Z', SKY, 3)) + path('M150 60q14 30 0 56t0 50M166 60q14 30 0 56t0 50M182 60q14 30 0 56t0 50', 'none', 4, BR) + path('M236 56q40 28 0 56t0 56M270 56q-40 28 0 56t0 56', 'none', 4.5, BL) + N(166, 200, 'hair') + N(76, 200, 'plastic') + N(258, 200, 'DNA'), 'Polymer = plastic', 'Any long chain') },
  turn: { q: 'Join these 5 units by condensation. Draw the links and the water molecules. How many waters leave?', lines: 1, art: () => Array.from({ length: 5 }, (_, i) => rect(24 + i * 124, 90, 92, 56, i % 2 ? BL : C, i % 2 ? 26 : 6, 3)).join('') + N(320, 230, 'draw the water molecules here') + rect(24, 180, 592, 90, 'none', 8, 2, S) },
  es: es('Haz una cadena de clips para mostrar la adición. En la condensación, cuenta enlaces, no unidades.', '«Polímero es plástico», «100 unidades, 100 aguas» y «queda el doble enlace» (E02, E05).', '4 links, so 4 water molecules leave.')
});
}
