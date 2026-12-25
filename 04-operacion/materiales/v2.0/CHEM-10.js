/* Forth v2.0: animaciones y guías visuales de CHEM-10 Chemical Reactions. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const vial = (x, y, w, h, f, lv = .7) => (lv ? `<path d="M${x} ${y + h * (1 - lv)}H${x + w}V${y + h - w / 2}a${w / 2} ${w / 2} 0 0 1 ${-w} 0Z" fill="${f}"/>` : '') + path(`M${x - 5} ${y}H${x + w + 5}M${x} ${y}V${y + h - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0V${y}`, 'none', 4);

/* ===================== CHEM-10.01 ===================== */
add('CHEM-10.01', {
  title: 'Turn a story into an equation',
  steps: [
    st('Solid zinc is dropped into hydrochloric acid. Bubbles of hydrogen gas form.', 'What do you start with? What do you end with?'),
    st('Write each formula with its state: (s), (l), (g) or (aq).', 'Why is hydrogen H₂ and not H?'),
    st('Reactants go on the left, products on the right. The arrow means "yields".', 'What is still missing? Count the H atoms.')],
  draw: t => scn(t, 0,
    p => beaker(180, 50, 280, 210, .68, '#e3eef0') + rect(280, mx(-20, 206, ez(p, 0, .3)), 80, 40, Me, 4, 3) + (p > .3 ? Array.from({ length: 16 }, (_, i) => circ(276 + rn(i) * 90, 206 - ((rn(i + 30) + p * 3) % 1) * 130, 4 + rn(i + 7) * 6, W, 2, BL)).join('') : '') + N(96, 236, 'zinc, solid') + arr(150, 230, 270, 228, GR, 3) + ap(p, .35, N(540, 80, 'a gas') + arr(500, 84, 400, 120, GR, 3)) + N(552, 200, 'acid in water'),
    p => [['Zn', '(s)', 'solid', 90], ['HCl', '(aq)', 'dissolved', 236], ['ZnCl₂', '(aq)', 'dissolved', 404], ['H₂', '(g)', 'gas', 560]].map(([f, s, n, x], i) => ap(p, i * .18, M(x, 110, f, 40) + tag(x, 156, 76, s, C, W, 24, 42) + N(x, 212, n))).join(''),
    p => { const y = 130; return M(64, y, 'Zn(s)', 27) + M(120, y, '+', 27) + M(196, y, 'HCl(aq)', 27) + ap(p, .1, arr(258, y - 9, 336, y - 9, C, 7)) + M(422, y, 'ZnCl₂(aq)', 27) + M(504, y, '+', 27) + M(566, y, 'H₂(g)', 27) + ap(p, .3, N(150, 70, 'reactants') + N(480, 70, 'products') + N(297, 96, 'yields')) + ap(p, .6, tag(320, 226, 420, 'H: 1 on the left, 2 on the right', RD, W, 25, 52)); }),
  mix: { cap: 'As free elements, hydrogen and oxygen travel in pairs: H₂ and O₂, never H or O.', art: () => duo(ball(100, 110, 22, RD) + ball(200, 80, 22, RD) + ball(220, 170, 22, RD) + M(160, 236, 'O', 34, RD), O2(100, 100, 20, 2) + O2(220, 90, -30, 2) + O2(170, 170, 60, 2) + M(160, 236, 'O₂', 34), 'Single atoms', 'Pairs') },
  turn: { q: 'Magnesium metal burns in oxygen gas and forms a white solid, MgO. Fill in the equation with states.', lines: 1, art: () => [40, 236, 460].map(x => rect(x, 90, 140, 70, W, 8, 3)).join('') + M(208, 134, '+', 34) + arr(388, 126, 448, 126, C, 6) + N(110, 196, 'reactant') + N(306, 196, 'reactant') + N(530, 196, 'product') },
  es: es('Pide que cuente la historia en voz alta antes de escribir símbolos. El balanceo se deja para el siguiente tema a propósito.', '«Oxígeno se escribe O» (E01) y «(l) y (aq) son lo mismo» (E02).', 'Mg(s) + O₂(g) → MgO(s). Balanced: 2 Mg + O₂ → 2 MgO.')
});

/* ===================== CHEM-10.02 ===================== */
const cnt = (x, y, s, a, b) => N(x, y, s) + L(x + 46, y, a, 'm', 800, F, 25) + L(x + 92, y, b, 'm', 800, F, 25) + (a === b ? ok(x + 134, y - 8) : no(x + 134, y - 8));
add('CHEM-10.02', {
  title: 'Same atoms on both sides',
  steps: [
    st('H₂ + O₂ → H₂O. Two oxygen atoms go in, but only one comes out.', 'Where could the other oxygen go?'),
    st('Add another water: now oxygen is balanced, but hydrogen isn\'t.', 'What do you need more of?', 3),
    st('Add another H₂: 4 H and 2 O on each side. 2 H₂ + O₂ → 2 H₂O.', 'Why can\'t you just write H₂O₂?')],
  draw: t => { const k = t <= 1 ? 0 : t <= 2 ? 1 : 2, p = t - k, w = k ? 2 : 1, h = k === 2 ? 2 : 1, new_ = ez(p, 0, .3);
    return rect(20, 40, 270, 150, '#f4f7f1', 10, 2.4, S) + rect(370, 40, 250, 150, '#f4f7f1', 10, 2.4, S) + arr(300, 115, 360, 115, C, 7)
      + Array.from({ length: h }, (_, i) => on(k === 2 && i ? new_ : 1, H2(80, h > 1 ? 82 + i * 66 : 115, 0, 2.1))).join('') + M(142, 124, '+', 30) + O2(218, 115, 0, 2.1)
      + Array.from({ length: w }, (_, i) => on(k === 1 && i ? new_ : 1, H2O(w > 1 ? 436 + i * 120 : 495, 108, 0, 2.1))).join('')
      + M(154, 226, `${h > 1 ? '2 ' : ''}H₂ + O₂`, 30) + M(495, 226, `${w > 1 ? '2 ' : ''}H₂O`, 30) + ap(p, .35, cnt(180, 276, 'H', h * 2, w * 2) + cnt(400, 276, 'O', 2, w)); },
  mix: { cap: 'Never change a subscript to balance. H₂O₂ is hydrogen peroxide, a different substance.', art: () => duo(mol(160, 90, [[-26, -10, 7, W], [26, 10, 7, W], [-11, 0, 11, RD], [11, 0, 11, RD]], 0, 2.4) + M(160, 180, 'H₂ + O₂ → H₂O₂', 25, RD), H2O(100, 84, 0, 2.2) + H2O(220, 84, 0, 2.2) + M(160, 180, '2 H₂ + O₂ → 2 H₂O', 25), 'Changing a subscript', 'Adding molecules') },
  turn: { q: 'Draw the molecules that are missing so that both sides have the same atoms. Then write the numbers.', lines: 1, art: () => rect(20, 30, 280, 180, '#f4f7f1', 10, 2.4, S) + rect(370, 30, 250, 180, '#f4f7f1', 10, 2.4, S) + arr(308, 120, 362, 120, C, 6) + N2(84, 74, 0, 1.8) + M(140, 126, '+', 28) + H2(220, 70, 0, 1.8) + NH3(496, 70, 0, 1.8) + M(160, 254, '__ N₂ + __ H₂', 27) + M(496, 254, '__ NH₃', 27) },
  es: es('Pide que cuente cada elemento antes de ver la tabla. La palabra clave es «agregar moléculas», no «cambiar moléculas».', '«Cambio el subíndice y ya queda» (E02) y no recontar al final (E09).', '1 N₂ + 3 H₂ → 2 NH₃: two more H₂ on the left and one more NH₃ on the right (2 N and 6 H on each side).')
});

/* ===================== CHEM-10.03 ===================== */
const AA = C, BB = BL, XX = Cl, YY = YE;
const p2 = (x, y, a, b, k = 1) => ball(x - 17 * k, y, 19 * k, a) + ball(x + 17 * k, y, 19 * k, b);
add('CHEM-10.03', {
  title: 'Five patterns',
  steps: [
    st('Synthesis: two substances join into one. Decomposition: one breaks into two or more.', 'Which one is the reverse of the other?'),
    st('Single replacement: an element takes the place of another. Double replacement: two compounds swap partners.', 'How many partners change in each one?', 5),
    st('Combustion: a fuel with C and H reacts with O₂. It gives CO₂ and H₂O.', 'Why does water drip from a tailpipe?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .1, .45), r = ez(p, .5, .85); return M(120, 36, 'synthesis', 25) + ball(mx(60, 103, q), 110, 25, AA) + ball(mx(200, 153, q), 110, 25, BB) + M(128, 190, 'A + B → AB', 27) + path('M320 30V250', 'none', 2.4, S) + ap(p, .45, M(480, 36, 'decomposition', 25) + ball(mx(456, 410, r), 110, 25, AA) + ball(mx(506, 552, r), 110, 25, BB) + M(480, 190, 'AB → A + B', 27)) + N(128, 226, '2 Mg + O₂ → 2 MgO') + ap(p, .45, N(480, 226, '2 H₂O₂ → 2 H₂O + O₂')); },
    p => { const q = ez(p, .08, .42), r = ez(p, .52, .88); return M(150, 36, 'single replacement', 25) + ball(mx(50, 174, q), mx(110, 110, q) - Math.sin(q * 3.14) * 46, 23, AA) + ball(mx(174, 80, q), 110 + Math.sin(q * 3.14) * 46, 23, BB) + ball(220, 110, 23, XX) + M(150, 200, 'A + BX → AX + B', 25) + path('M320 30V250', 'none', 2.4, S) + ap(p, .45, M(480, 36, 'double replacement', 25) + ball(382, 110, 23, AA) + ball(mx(428, 566, r), 110 - Math.sin(r * 3.14) * 46, 23, XX) + ball(520, 110, 23, BB) + ball(mx(566, 428, r), 110 + Math.sin(r * 3.14) * 46, 23, YY) + M(480, 200, 'AX + BY → AY + BX', 25)); },
    p => { const q = ez(p, .3, .7); return on(1 - ez(p, .3, .5), CH4(110, 120, 0, 2.2) + M(180, 130, '+', 30) + O2(260, 86, 0, 1.7) + O2(260, 156, 0, 1.7)) + (q > .1 && q < .95 ? spark(320, 120, 30 + 40 * q) : '') + on(q, CO2(400, 120, 0, 1.6) + M(478, 130, '+', 30) + H2O(560, 76, 0, 1.8) + H2O(560, 156, 0, 1.8)) + arr(306, 226, 340, 226, C, 5) + M(170, 236, 'CH₄ + 2 O₂', 27) + M(480, 236, 'CO₂ + 2 H₂O', 27); }),
  mix: { cap: 'Metals replace metals. In Al + CuCl₂, aluminum takes copper\'s place, not chlorine\'s.', art: () => duo(ball(70, 110, 30, Me, 'Al', 23, F) + ball(180, 110, 28, '#d79a66', 'Cu', 22, F) + ball(236, 110, 28, Cl, 'Cl', 23) + crv(80, 74, 230, 74, 34, RD, 5) + N(160, 200, 'Al pushes out Cl?'), ball(70, 110, 30, Me, 'Al', 23, F) + ball(180, 110, 28, '#d79a66', 'Cu', 22, F) + ball(236, 110, 28, Cl, 'Cl', 23) + crv(80, 74, 176, 74, 34, F, 5) + N(160, 200, 'Al pushes out Cu'), 'Any part changes', 'Metal for metal') },
  turn: { q: 'Name the type of each reaction.', lines: 2, art: () => [['A', '2 Na + Cl₂ → 2 NaCl'], ['B', 'Zn + CuSO₄ → ZnSO₄ + Cu'], ['C', 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'], ['D', 'CaCO₃ → CaO + CO₂']].map(([a, s], i) => ball(50, 48 + i * 66, 20, C, a, 23) + L(90, 57 + i * 66, s, 's', 700, F, 25)).join('') },
  es: es('Pide que use solo los reactivos para reconocer el patrón. Los colores ayudan a seguir a cada pareja.', '«En la sustitución cambia cualquier parte» (E02) y copiar el subíndice viejo, como AlCl₂ (E06).', 'A: synthesis. B: single replacement. C: combustion. D: decomposition.')
});

/* ===================== CHEM-10.04 ===================== */
const ser = ['K', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag', 'Au'];
const series = (y, hi = []) => ser.map((s, i) => rect(24 + i * 54, y, 50, 46, hi.includes(s) ? C : SS, 5, 2.4) + tt(49 + i * 54, y + 32, s, 23, 'm', 800, hi.includes(s) ? W : F)).join('');
add('CHEM-10.04', {
  title: 'Who pushes whom out?',
  steps: [
    st('The activity series puts the metals in order. The ones on the left are more active.', 'Which wins, zinc or copper?', 3),
    st('Zinc in copper(II) sulfate: Zn goes into the water as Zn²⁺, and Cu²⁺ comes out as copper metal.', 'What will happen to the blue color?', 5),
    st('Copper in zinc sulfate: copper is less active, so nothing happens. "No reaction" is a complete answer.', 'Would silver react with copper sulfate?')],
  draw: t => scn(t, 0,
    p => series(110, p > .5 ? ['Zn', 'Cu'] : []) + arr(600, 90, 40, 90, BR, 5) + N(40, 70, 'more active', 's') + N(600, 70, 'less active', 'e') + ap(p, .55, M(320, 220, 'Zn is to the left of Cu: Zn wins', 27)),
    p => { const q = ez(p, .1, .85), wtr = q < .5 ? '#a9c9dd' : '#cfdfe4'; return beaker(60, 40, 260, 220, .8, wtr) + rect(160, 60, 60, 176, Me, 4, 3) + (q > 0 ? Array.from({ length: Math.round(34 * q) }, (_, i) => dot(i % 2 ? 160 : 220, 100 + rn(i) * 132, 6 + rn(i + 9) * 4, '#a8642f')).join('') : '') + [0, 1, 2].map(i => { const u = li(p, .1 + i * .2, .45 + i * .2); return (u < 1 ? ball(mx(290, 230, u), 120 + i * 46, 17, BL, 'Cu', 21) : '') + (u > 0 ? ball(mx(150, 92, u), 120 + i * 46, 17, GR, 'Zn', 21) : ''); }).join('') + M(480, 90, 'Zn + CuSO₄', 28) + arr(480, 104, 480, 142, C, 6) + ap(p, .5, M(480, 180, 'ZnSO₄ + Cu', 28) + N(480, 220, 'the blue fades')); },
    p => beaker(60, 40, 260, 220, .8, '#dfe8ea') + rect(160, 60, 60, 176, '#d79a66', 4, 3) + [0, 1, 2].map(i => { const [dx, dy] = wob(i, p, 5); return ball(270 + dx, 120 + i * 46 + dy, 17, GR, 'Zn', 21); }).join('') + M(480, 100, 'Cu + ZnSO₄', 28) + arr(480, 114, 480, 152, C, 6) + ap(p, .4, tag(480, 186, 210, 'no reaction', RD, W, 27, 50) + N(480, 244, 'Cu is less active'))),
  mix: { cap: 'A metal and a compound don\'t always react. First compare the two metals in the series.', art: () => duo(M(160, 80, 'Ag + CuSO₄', 28) + arr(160, 96, 160, 134, RD, 5) + M(160, 172, 'Ag₂SO₄ + Cu ?', 25, RD), M(160, 80, 'Ag + CuSO₄', 28) + arr(160, 96, 160, 134, F, 5) + M(160, 172, 'no reaction', 27) + N(160, 214, 'Cu is above Ag'), 'Always reacts', 'Compare first') },
  turn: { q: 'An iron nail goes into each solution. Circle the one that reacts and draw what you would see.', lines: 2, art: () => series(10) + [['CuSO₄', 170, '#a9c9dd'], ['MgSO₄', 470, '#dfe8ea']].map(([s, x, c]) => beaker(x - 80, 84, 160, 150, .75, c) + rect(x - 7, 70, 14, 140, GR, 3, 2.6) + rect(x - 18, 62, 36, 10, GR, 3, 2.6) + M(x, 272, s, 25)).join('') },
  es: es('En el paso 2, pide que señale qué átomo entra al agua y cuál sale. Compara con los iones que se ven en el vaso.', '«Siempre que hay metal y compuesto, reacciona» y «el cobre desplaza al zinc» (E02).', 'CuSO₄ reacts: iron is more active than copper, so reddish copper covers the nail and the blue fades. With MgSO₄ there is no reaction.')
});

/* ===================== CHEM-10.05 ===================== */
const ions = (x, y, t, list) => Array.from({ length: 6 }, (_, i) => { const [dx, dy] = wob(i, t, 7), [s, c] = list[i % 2]; return ball(x + 44 + (i % 3) * 72 + dx, y + 36 + (i / 3 | 0) * 72 + dy, 24, c, s, 21); }).join('');
add('CHEM-10.05', {
  title: 'When two solutions make a solid',
  steps: [
    st('Two clear solutions: Na₂CO₃ and CaCl₂. In each one, the ions are separate.', 'Which new pairs could form when we mix them?'),
    st('Mix them. Na⁺ and Cl⁻ stay dissolved. Ca²⁺ and CO₃²⁻ find each other.', 'Which pair is insoluble?', 5),
    st('CaCO₃ is insoluble, so it leaves the water as a solid: a precipitate.', 'How would you separate it from the water?')],
  draw: t => { const A = [['Na⁺', Na], ['CO₃', '#5a7f5a']], B = [['Ca', C], ['Cl⁻', Cl]];
    if (t <= 1) return beaker(40, 50, 240, 190, .85) + beaker(360, 50, 240, 190, .85) + ions(44, 86, t, A) + ions(364, 86, t, B) + M(160, 280, 'Na₂CO₃(aq)') + M(480, 280, 'CaCl₂(aq)');
    const p = t - 1, q = ez(p, .3, 1), z = ez(t, 2, 2.6); return beaker(150, 30, 340, 220, .88) + Array.from({ length: 4 }, (_, i) => { const [dx, dy] = wob(i, t * .6, 8), mxr = ez(p, .1 + i * .08, .7 + i * .08), X = 190 + i * 82; return ball(mx(180 + i * 80, X - 18, mxr) + dx * (1 - z), mx(140, mx(150 + (i % 2) * 20, 224, z), mxr) + dy * (1 - z), 20, C, 'Ca', 21) + ball(mx(180 + ((2 * i + 3) % 8) * 40, X + 20, mxr) + dx * (1 - z), mx(212, mx(150 + (i % 2) * 20, 224, z), mxr) + dy * (1 - z), 22, '#5a7f5a', 'CO₃', 21); }).join('') + [[180, 84, 0], [250, 96, 1], [330, 80, 0], [400, 98, 1], [460, 84, 0]].map(([x, y, k], i) => { const [dx, dy] = wob(i + 5, t * .6, 8); return ball(x + dx, y + dy, 19, k ? Cl : Na, k ? 'Cl⁻' : 'Na⁺', 21); }).join('') + (t > 2 ? on(z, M(320, 282, 'CaCO₃(s) sinks: a precipitate') + N(70, 90, 'NaCl stays') + N(70, 118, 'dissolved')) : N(320, 282, 'the ions meet')); },
  mix: { cap: 'Mixing two solutions doesn\'t always cause a reaction. If both new pairs are soluble, nothing changes.', art: () => duo(beaker(50, 50, 220, 150, .85) + [100, 150, 200].map(x => rect(x, 176, 30, 18, W, 3, 2.4)).join('') + N(160, 232, 'NaCl + KNO₃'), beaker(50, 50, 220, 150, .85) + [['Na⁺', 90, 100, Na], ['Cl⁻', 160, 130, Cl], ['K⁺', 226, 100, YE], ['NO₃', 110, 164, BL]].map(([s, x, y, c]) => ball(x, y, 21, c, s, 21, c === YE ? F : W)).join('') + N(160, 232, 'NaCl + KNO₃'), 'Always a solid', 'Check the pairs') },
  turn: { q: 'AgNO₃ and NaCl are mixed. Draw the ions that stay in the water and the solid at the bottom.', lines: 1, art: () => beaker(180, 24, 280, 216, .88) + [['Ag⁺', GR], ['NO₃⁻', BL], ['Na⁺', Na], ['Cl⁻', Cl]].map(([s, c], i) => ball(i < 2 ? 70 : 560, 80 + (i % 2) * 90, 34, c, s, 21)).join('') + N(320, 274, 'Cl⁻ is soluble, except with Ag⁺ and Pb²⁺') },
  es: es('Entre los pasos 1 y 2, pide que escriba las dos parejas nuevas y las busque en la tabla de solubilidad. En el dibujo, «Ca» y «CO₃» son los iones Ca²⁺ y CO₃²⁻.', '«Siempre que mezclas dos soluciones hay reacción» y revisar los reactivos en la tabla (E05).', 'Solid at the bottom: AgCl. In the water: Na⁺ and NO₃⁻.')
});

/* ===================== CHEM-10.06 ===================== */
const ap01 = (t, d) => ez(t, d, d + .15);
const chip = (x, y, s, f, w = 96) => tag(x, y, w, s, f, W, 23, 46);
add('CHEM-10.06', {
  title: 'Leave out the spectators',
  steps: [
    st('BaCl₂(aq) + Na₂SO₄(aq): split everything that is dissolved into ions.', 'Which substance doesn\'t get split?'),
    st('Na⁺ and Cl⁻ are the same before and after. They are spectators: cross them out.', 'What do 20,000 fans and a sodium ion have in common?'),
    st('What is left is the net ionic equation: Ba²⁺ + SO₄²⁻ → BaSO₄(s).', 'Does the charge add up to the same on both sides?')],
  draw: t => { const c1 = t > 1 ? ez(t, 1.15, 1.5) : 0, k = t > 2 ? ez(t, 2, 2.35) : 0, y1 = mx(80, 110, k), sp = (x, y, s, f, w, d) => on((1 - k) * ap01(t, d), chip(x, y, s, f, w) + (c1 ? path(`M${x - w / 2 * c1} ${y + 18}L${x + w / 2 * c1} ${y - 18}`, 'none', 5, RD) : ''));
    return on(1 - k, M(66, 44, 'before', 21) + M(66, 174, 'after', 21)) + on(ap01(t, .05), chip(mx(76, 130, k), y1 + 12, 'Ba²⁺', C, 100)) + sp(196, 92, '2 Cl⁻', Cl, 104, .15) + sp(326, 92, '2 Na⁺', Na, 108, .25) + on(ap01(t, .35), chip(mx(460, 290, k), y1 + 12, 'SO₄²⁻', '#5a7f5a', 120)) + on(ap01(t, .5), chip(mx(110, 500, k), mx(222, 122, k), 'BaSO₄(s)', F, 168)) + sp(276, 222, '2 Na⁺', Na, 108, .6) + sp(406, 222, '2 Cl⁻', Cl, 104, .7)
      + (k > .8 ? on(ez(k, .8, 1), M(205, 131, '+', 30) + arr(358, 122, 408, 122, C, 6) + N(200, 210, 'charge: 2+ and 2− = 0') + N(500, 210, 'charge: 0')) : '') + (t <= 1 ? ap(t, .8, N(540, 230, 'stays whole').replace('540', '560')) : t <= 2 ? ap(t - 1, .6, N(560, 160, 'spectators')) : ''); },
  mix: { cap: 'Only split what is (aq). Solids, liquids and gases stay whole.', art: () => duo(M(160, 70, 'BaSO₄(s)', 30) + arr(160, 84, 160, 124, RD, 5) + chip(90, 160, 'Ba²⁺', C) + chip(226, 160, 'SO₄²⁻', '#5a7f5a', 116), M(160, 70, 'BaSO₄(s)', 30) + arr(160, 84, 160, 124, F, 5) + chip(160, 160, 'BaSO₄(s)', F, 170), 'Splitting the solid', 'Keeping it whole') },
  turn: { q: 'Cross out the spectators and write the net ionic equation.', lines: 2, art: () => [['Ag⁺', GR], ['NO₃⁻', BL], ['Na⁺', Na], ['Cl⁻', Cl]].map(([s, c], i) => chip(90 + i * 150, 90, s, c, 110) + (i < 3 ? M(165 + i * 150, 99, '+', 27) : '')).join('') + arr(320, 124, 320, 170, C, 6) + chip(130, 214, 'AgCl(s)', F, 150) + M(232, 223, '+', 27) + chip(320, 214, 'Na⁺', Na, 110) + M(400, 223, '+', 27) + chip(484, 214, 'NO₃⁻', BL, 110) },
  es: es('Pide que lea la ecuación completa en voz alta y diga quién no cambió. Aclara que los espectadores sí están en el vaso.', '«Separo todo, también el sólido» (E02) y «CaCl₂ se separa en Ca²⁺ y Cl₂» (E06).', 'Spectators: Na⁺ and NO₃⁻. Net: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).')
});

/* ===================== CHEM-10.07 ===================== */
add('CHEM-10.07', {
  title: 'Break bonds, make bonds',
  steps: [
    st('Breaking bonds takes energy: 436 + 243 = 679 kJ to separate H₂ and Cl₂.', 'Where does that energy come from?'),
    st('Forming bonds releases energy: 2 × 432 = 864 kJ when 2 HCl form.', 'Which number is bigger?'),
    st('More energy comes out than went in: 185 kJ warm up the surroundings. It is exothermic.', 'What would an endothermic reaction do to your hand?')],
  draw: t => { const p = t <= 1 ? t : t <= 2 ? t - 1 : t - 2, q = t <= 1 ? ez(p, .2, .7) : 1, r = t > 1 ? ez(t, 1.2, 1.7) : 0, g = 40, H1 = 252, u = .2, y0 = 262;
    return gr(46, y0, 330, 240, '', '') + N(60, 36, 'energy', 's') + (t <= 2 || 1 ? path(`M70 ${y0 - 60}h70`, 'none', 5) + (q > .05 ? path(`M150 ${y0 - 60 - 679 * u * q}h90`, 'none', 5) : '') + (q > .1 ? arr(110, y0 - 62, 110, y0 - 60 - 679 * u * q + 2, BL, 6) : '') : '') + (r > .05 ? arr(270, y0 - 60 - 679 * u, 270, y0 - 60 - 679 * u + 864 * u * r - 2, C, 6) + path(`M250 ${y0 - 60 - 679 * u + 864 * u * r}h100`, 'none', 5) : '') + N(105, y0 - 36 + 22, 'H₂ + Cl₂') + (r > .9 ? N(318, y0 - 34, '2 HCl') : '')
      + on(1 - r, at(0, 0, [[420, 76, W], [470, 76, W], [544, 76, Cl], [600, 76, Cl]].map(([x, y, c], i) => ball(x + [-1, 1, -1, 1][i] * q * 9, y + (i % 2 ? 1 : -1) * q * 18, i < 2 ? 17 : 24, c)).join(''))) + on(r, [[460, 0], [570, 0]].map(([x]) => ball(x - 26, 76, 17, W) + ball(x + 8, 76, 24, Cl)).join('')) + (r > .9 && t > 1 ? spark(515, 76, 26) : '')
      + ap(t, .3, L(505, 156, 'in: 679 kJ', 'm', 800, '#3f6f92', 25)) + (t > 1 ? ap(t - 1, .4, L(505, 194, 'out: 864 kJ', 'm', 800, BR, 25)) : '') + (t > 2 ? ap(p, .1, tag(505, 244, 220, '185 kJ out', RD, W, 27, 52)) : ''); },
  mix: { cap: 'Breaking a bond never releases energy. It always costs energy; forming one releases it.', art: () => duo(ball(100, 110, 26, W) + ball(220, 110, 26, W) + spark(160, 110, 30) + path('M150 90l20 40', 'none', 5, RD) + N(160, 200, 'break → energy out?'), ball(100, 110, 26, W) + ball(220, 110, 26, W) + path('M150 90l20 40', 'none', 5) + arr(160, 30, 160, 76, BL, 6) + N(160, 200, 'break → energy in'), 'Breaking gives energy', 'Breaking costs energy') },
  turn: { q: 'A cold pack gets cold when it reacts. Draw arrows to show where the heat goes. Which type of reaction is it?', lines: 2, art: () => rect(230, 90, 180, 110, SKY, 14, 4) + L(320, 152, 'cold pack', 'm', 800, F, 25) + limb('M40 250Q160 236 236 206', 26) + N(110, 280, 'your hand', 's') + N(540, 80, 'air').replace('540', '530') },
  es: es('Haz la analogía con separar dos imanes: cuesta trabajo; al juntarse, golpean. Compara siempre «entra» y «sale».', '«Al romper enlaces se libera energía» (E02) y «lo frío entra en la mano».', 'Arrows point from the hand and the air into the pack. It absorbs heat: endothermic.')
});
}
