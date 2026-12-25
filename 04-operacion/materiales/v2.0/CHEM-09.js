/* Forth v2.0: animaciones y guías visuales de CHEM-09 The Mole. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-09.01 ===================== */
add('CHEM-09.01', {
  title: 'A counting word for tiny things',
  steps: [
    st('A dozen means 12 of anything. A mole means 6.022 × 10²³ of anything.', 'Is a dozen a number or a mass?'),
    st('18 mL of water, about one sip, is one mole: 6.022 × 10²³ molecules.', 'Why do chemists need such a big number?'),
    st('Moles to particles: multiply by 6.022 × 10²³. Particles to moles: divide.', 'Which number is always the small one?')],
  dial: { label: 'moles of water', min: .25, max: 3, step: .25, val: 1, fmt: v => `${v} mol`, cap: 'Double the moles, double the molecules and the mass.' },
  draw: (t, v) => scn(t, v,
    p => Array.from({ length: 12 }, (_, i) => ap(p, i * .02, `<ellipse cx="${76 + (i % 4) * 54}" cy="${80 + (i / 4 | 0) * 52}" rx="19" ry="24" fill="${CR}" stroke="${F}" stroke-width="2.6"/>`)).join('') + M(157, 250, '1 dozen = 12', 27) + path('M320 30V270', 'none', 2.4, S) + Array.from({ length: Math.round(170 * ez(p, .35, .9)) }, (_, i) => dot(370 + rn(i) * 230, 60 + rn(i + 300) * 140, 3.4, [C, BL, F][i % 3])).join('') + ap(p, .5, M(480, 250, '1 mole = 6.022 × 10²³', 25)),
    p => beaker(60, 70, 120, 160, .3 * ez(p, 0, .4)) + M(120, 268, '18 mL, 18 g') + ap(p, .35, `<path d="M182 210L300 60V256Z" fill="${SS}"/>` + circ(420, 146, 122, '#f4f9fa', 4) + Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, r = 27 * Math.sqrt(i), [dx, dy] = wob(i, p, 3); return H2O(420 + r * Math.cos(a) + dx, 142 + r * Math.sin(a) + dy, i * 70, 1.1); }).join('')) + ap(p, .7, L(420, 292, '6.022 × 10²³ molecules', 'm', 800)),
    (p, w) => tag(150, 92, 200, `${w} mol`, C, W, 30, 64) + tag(476, 92, 280, `${(w * 6.022).toFixed(2)} × 10²³`, F, I, 28, 64) + N(150, 148, 'moles: small number') + N(476, 148, 'molecules: huge number') + ap(p, .1, arr(256, 74, 330, 74, C, 5) + N(294, 48, '× 6.022 × 10²³')) + ap(p, .4, arr(330, 110, 256, 110, BL, 5) + N(294, 186, '÷ 6.022 × 10²³')) + ap(p, .6, path('M60 210H580', 'none', 2, S) + M(320, 256, `mass: ${w} × 18.02 = ${(w * 18.02).toFixed(1)} g`, 25, BR))),
  mix: { cap: 'One mole of O₂ molecules has two moles of O atoms. Always say what you are counting.', art: () => duo(O2(110, 110, 0, 2.6) + M(210, 118, '= 1 ?', 30, RD) + N(160, 200, '1 mol O₂ → 1 mol O'), O2(110, 110, 0, 2.6) + M(220, 118, '= 2 O', 30) + N(160, 200, '1 mol O₂ → 2 mol O'), 'Not saying what', 'Molecules or atoms') },
  turn: { q: 'How many molecules are in 0.250 mol of water? Write the numbers in the boxes.', lines: 2, art: () => box(40, 90, 150, 70) + M(115, 134, '0.250 mol', 25) + M(212, 134, '×', 34) + box(234, 90, 190, 70) + M(448, 134, '=', 34) + box(472, 90, 152, 70) + N(329, 192, 'particles in 1 mol') + N(548, 192, 'molecules') },
  es: es('Pregunta «¿cuántos huevos hay en 2 docenas?» y después lo mismo con moles. Con el control, pide que anticipe el número antes de moverlo.', '«Un mol es una masa» (E02) y «un mol de O₂ tiene un mol de átomos» (E05).', '0.250 × 6.022 × 10²³ = 1.51 × 10²³ molecules.')
});

/* ===================== CHEM-09.02 ===================== */
add('CHEM-09.02', {
  title: 'Add up the mass of a formula',
  steps: [
    st('Water, H₂O: count the atoms. Two H and one O.', 'Where do you find the mass of each one?', 3),
    st('Multiply each count by its molar mass and add: 18.02 g/mol.', 'What would H₂O₂ weigh?'),
    st('One mole of different substances: the same number of particles, but different masses.', 'Which has more molecules: a mole of water or a mole of sugar?', 5)],
  draw: t => scn(t, 0,
    p => H2O(170, 130, 0, 5) + ap(p, .3, L(340, 100, '2 atoms of H', 's', 800, F, 27) + L(340, 150, '1 atom of O', 's', 800, F, 27)) + N(170, 270, 'H₂O'),
    p => [['2 H', '2 × 1.01', '2.02'], ['1 O', '1 × 16.00', '16.00']].map(([a, b, c], i) => ap(p, .05 + i * .25, rect(110, 40 + i * 66, 200 * [.35, 1][i], 44, i ? RD : S, 6, 2.6) + L(96, 71 + i * 66, a, 'e', 800, F, 27) + L(340, 71 + i * 66, b, 's', 700, F, 25) + L(580, 71 + i * 66, c, 'e', 800, F, 27))).join('') + ap(p, .6, path('M330 176H590', 'none', 3.5) + tag(420, 220, 340, 'H₂O: 18.02 g/mol', F, I, 30, 60)),
    p => [['carbon', '12.01 g', 12, Cb], ['water', '18.02 g', 18, SKY], ['CO₂', '44.01 g', 44, '#dfe5e8'], ['sugar', '342.3 g', 342, W]].map(([s, m, g, c], i) => { const h = Math.cbrt(g) * 20, x = 86 + i * 156; return ap(p, i * .15, rect(x - h * .42, 190 - h, h * .84, h, c, 6, 3) + path(`M${x - 66} 193h132`, 'none', 5) + L(x, 226, m, 'm', 800, BR, 24) + N(x, 256, s)); }).join('') + ap(p, .7, N(320, 290, 'each one: 6.022 × 10²³ particles')) + N(320, 24, 'one mole of each')),
  mix: { cap: 'The 2 outside the parentheses multiplies everything inside: 2 N and 6 O.', art: () => { const g = (n, o, c) => M(160, 90, 'Mg(NO₃)₂', 42) + L(160, 160, `Mg: 1   N: ${n}   O: ${o}`, 'm', 800, c, 25); return duo(g(1, 6, RD), g(2, 6, F), 'Only the oxygen', 'Everything inside'); } },
  turn: { q: 'Find the molar mass of CO₂. Use C 12.01 and O 16.00 g/mol.', lines: 1, art: () => CO2(150, 90, 0, 3.4) + [['C', '___ × 12.01 ='], ['O', '___ × 16.00 =']].map(([a, b], i) => L(300, 76 + i * 60, a, 's', 800, F, 27) + L(350, 76 + i * 60, b, 's', 700, F, 25) + path(`M530 ${82 + i * 60}h84`, 'none', 2.4)).join('') + L(500, 220, 'total:', 'e', 800, F, 27) + path('M516 226h98', 'none', 2.4) + N(150, 200, 'CO₂') },
  es: es('En el paso 3, insiste en que las cuatro muestras tienen el mismo número de partículas. Los dibujos crecen con la masa, pero no están a escala exacta.', '«El 2 de afuera solo multiplica al oxígeno» (E06) y «un mol siempre pesa lo mismo» (E02).', '1 × 12.01 = 12.01; 2 × 16.00 = 32.00. Total: 44.01 g/mol.')
});

/* ===================== CHEM-09.03 ===================== */
const node = (x, y, w, a, b, f) => rect(x - w / 2, y - 36, w, 72, f, 10, 0) + tt(x, y - 2, a, 25, 'm', 800, W) + (b ? tt(x, y + 24, b, 21, 'm', 600, W) : '');
add('CHEM-09.03', {
  title: 'All roads go through the mole',
  steps: [
    st('The mole is the center of the map. Mass, particles and gas volume all connect to it.', 'Can you go from grams straight to molecules?'),
    st('Toward the mole, divide: 11.0 g of CO₂ ÷ 44.01 g/mol = 0.250 mol.', 'What tells you that you should divide?'),
    st('Away from the mole, multiply: 0.250 mol × 6.022 × 10²³ = 1.51 × 10²³ molecules.', 'How would you find its volume at STP?')],
  draw: t => { const k = t <= 1 ? 0 : t <= 2 ? 1 : 2, p = t - k; return path('M150 90H490', 'none', 5, S) + path('M320 90V226', 'none', 5, S) + node(110, 90, 170, 'mass', 'grams', C) + node(320, 90, 150, 'MOLES', '', F).replace('y="88.0"', 'y="99.0"') + node(530, 90, 180, 'particles', '6.022 × 10²³', BL) + node(320, 236, 190, 'gas volume', '22.4 L at STP', '#5a7f5a')
      + (k === 1 ? arr(198, 90, 243, 90, RD, 7) + ap(p, .1, dot(mx(110, 320, ez(p, .2, .6)), 40, 8, RD)) + ap(p, .15, L(110, 156, '11.0 g', 'm', 800, BR, 25) + N(110, 186, '÷ 44.01 g/mol')) + ap(p, .6, L(420, 160, '0.250 mol', 's', 800, BR, 27)) : '')
      + (k === 2 ? arr(397, 90, 438, 90, RD, 7) + ap(p, .1, dot(mx(320, 530, ez(p, .2, .6)), 40, 8, RD)) + L(110, 156, '0.250 mol', 'm', 800, BR, 25) + ap(p, .15, N(540, 156, '× 6.022 × 10²³')) + ap(p, .6, L(540, 192, '1.51 × 10²³', 'm', 800, BR, 27) + N(540, 220, 'molecules')) : '')
      + (k === 0 ? ap(p, .3, [[90, 'toward: ÷'], [550, 'away: ×']].map(([x, s]) => M(x, 226, s, 25, BR)).join('')) : ''); },
  mix: { cap: '22.4 L/mol works only for gases at STP. One mole of liquid water is about 18 mL.', art: () => duo(beaker(80, 40, 160, 160, .85) + M(160, 140, '22.4 L ?', 27, RD) + N(160, 230, '1 mol of liquid water'), beaker(130, 130, 60, 70, .4) + M(160, 100, '18 mL', 27) + N(160, 230, '1 mol of liquid water'), 'Using 22.4 for liquids', 'Only for gases') },
  turn: { q: 'You have 36.0 g of water (18.02 g/mol). Trace the path to molecules and fill in the boxes.', lines: 2, art: () => box(24, 90, 160, 70) + M(104, 134, '36.0 g', 27) + arr(190, 125, 250, 125, C, 5) + box(256, 90, 140, 70) + N(326, 190, 'mol') + arr(402, 125, 462, 125, C, 5) + box(468, 90, 156, 70) + N(546, 190, 'molecules') + N(220, 66, '÷ ____') + N(432, 66, '× ____') },
  es: es('Pide que ponga el dedo en el punto de partida y en el de llegada antes de calcular. Las flechas se leen siempre desde el mol.', '«Multiplico por la masa molar para sacar moles» (E03) y usar 22.4 con líquidos (E06).', '36.0 ÷ 18.02 = 2.00 mol; 2.00 × 6.022 × 10²³ = 1.20 × 10²⁴ molecules.')
});

/* ===================== CHEM-09.04 ===================== */
const pie = (x, y, r, ps) => { let a = -Math.PI / 2; return ps.map(([f, c]) => { const b = a + f * 6.2832, s = f > .9999 ? circ(x, y, r, c, 2.8) : `<path d="M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 ${f > .5 ? 1 : 0} 1 ${(x + r * Math.cos(b)).toFixed(1)} ${(y + r * Math.sin(b)).toFixed(1)}Z" fill="${c}" stroke="${F}" stroke-width="2.8" stroke-linejoin="round"/>`; a = b; return f < .001 ? '' : s; }).join(''); };
add('CHEM-09.04', {
  title: 'Part over whole',
  steps: [
    st('One mole of calcium carbonate, CaCO₃, has a mass of 100.09 g.', 'Which element do you think takes the biggest share?', 3),
    st('Ca: 40.08 g. C: 12.01 g. O: 3 × 16.00 = 48.00 g.', 'Why do we multiply the oxygen by 3?'),
    st('Calcium is 40.08 ÷ 100.09 = 40.0%. In a 1,250 mg tablet there are 500 mg of calcium.', 'Do the three percents add up to 100?')],
  draw: t => scn(t, 0,
    p => at2(110, 130, 'Ca', 56) + ball(260, 130, 30, Cb, 'C', 25) + [0, 1, 2].map(i => ball(260 + 58 * Math.cos(i * 2.094 - 1.57), 130 + 58 * Math.sin(i * 2.094 - 1.57), 26, RD, 'O', 23)).join('') + circ(110, 130, 48, 'none', 3) + M(480, 120, '100.09 g', 40, BR) + N(480, 156, 'one mole'),
    p => { const u = 5; let x = 70; return [['Ca', 40.08, C], ['C', 12.01, Cb], ['O', 48, RD]].map(([s, m, c], i) => { const w = m * u, r = ap(p, i * .25, rect(x, 90, w, 80, c, 4, 3) + tt(x + w / 2, 138, s, 27, 'm', 800, W) + L(x + w / 2, i === 1 ? 74 : 206, m.toFixed(2) + ' g', 'm', 800)); x += w; return r; }).join('') + ap(p, .7, dim(70, 236, 570, 236) + N(320, 266, 'whole: 100.09 g')); },
    p => pie(170, 140, 108, [[.4 * ez(p, 0, .3), C]].concat(p > .3 ? [[.12 * ez(p, .3, .45), Cb], [.48 * ez(p, .45, .7), RD]] : [])) + ap(p, .2, M(226, 128, '40%', 25, W)) + ap(p, .68, M(120, 126, '48%', 25, W) + M(206, 232, '12%', 21, W)) + ap(p, .4, rect(372, 60, 220, 76, W, 38, 3.5) + L(482, 106, '1,250 mg', 'm', 800, F, 27)) + ap(p, .65, L(482, 180, '× 0.400', 'm', 700, F, 25) + M(482, 232, '500 mg of Ca', 29, BR))),
  mix: { cap: 'Percent composition counts mass, not atoms. In water, H is 2 of 3 atoms but only 11% of the mass.', art: () => duo(pie(160, 130, 78, [[.667, W], [.333, RD]]) + L(196, 150, 'H', 'm', 800, F, 27) + L(122, 104, 'O', 'm', 800, W, 27) + N(160, 238, '67% hydrogen?'), pie(160, 130, 78, [[.112, W], [.888, RD]]) + L(182, 86, 'H', 'm', 800, F, 23) + L(140, 160, 'O', 'm', 800, W, 27) + N(160, 238, '11% hydrogen'), 'Counting atoms', 'Counting mass') },
  turn: { q: 'Methane, CH₄, has 12.01 g of C and 4.04 g of H per mole. Shade the part that is carbon. What percent is it?', lines: 2, art: () => rect(60, 90, 520, 76, W, 4, 3) + Array.from({ length: 9 }, (_, i) => path(`M${112 + i * 52} 90v${i === 4 ? 76 : 18}`, 'none', 2.2, GR)).join('') + N(60, 196, '0%', 's') + N(320, 196, '50%') + N(580, 196, '100%', 'e') + N(320, 60, 'whole: 16.05 g') },
  es: es('En el paso 1, pide una estimación a ojo. Después usa la pregunta de la tableta del hook: ¿dónde están los otros 750 mg?', '«En CH₄ hay 20 % de carbono porque es 1 de 5 átomos» (E02) y olvidar el subíndice (E08).', '12.01 ÷ 16.05 = 74.8% carbon: shade almost three quarters. Hydrogen is 25.2%.')
});

/* ===================== CHEM-09.05 ===================== */
const cho = (x, y, k = 1) => at(x, y, bd(0, 0, 38, 0, 2, 8, F, 3) + circ(0, 0, 14, Cb, 2.2) + circ(38, 0, 12, RD, 2.2) + circ(-17, -14, 8, W, 2.2) + circ(-17, 14, 8, W, 2.2), 0, k);
add('CHEM-09.05', {
  title: 'Same ratio, different molecule',
  steps: [
    st('40.0% C, 6.7% H, 53.3% O. Take 100 g and divide by each molar mass to get moles.', 'Which element has the smallest number of moles?'),
    st('Divide by the smallest: 1 C, 2 H, 1 O. The empirical formula is CH₂O.', 'Could this be the real formula of the molecule?', 3),
    st('The molar mass tells you how many units: 60.06 ÷ 30.03 = 2 (acetic acid) and 180.18 ÷ 30.03 = 6 (glucose).', 'What does the 6 tell you?', 5)],
  draw: t => scn(t, 0,
    p => [['C', '40.0 g', '÷ 12.01', '3.33 mol', Cb], ['H', '6.7 g', '÷ 1.01', '6.6 mol', S], ['O', '53.3 g', '÷ 16.00', '3.33 mol', RD]].map(([s, g, d, m, c], i) => ap(p, i * .15, ball(70, 62 + i * 82, 28, c, s, 27, i === 1 ? F : W) + L(170, 71 + i * 82, g, 'm', 800, F, 25)) + ap(p, .3 + i * .15, N(320, 70 + i * 82, d) + arr(390, 62 + i * 82, 440, 62 + i * 82, C, 5) + L(530, 71 + i * 82, m, 'm', 800, BR, 27))).join(''),
    p => [['C', '3.33', '1'], ['H', '6.6', '2'], ['O', '3.33', '1']].map(([s, m, r], i) => L(80, 74 + i * 62, s, 'm', 800, F, 30) + N(190, 72 + i * 62, `${m} ÷ 3.33`) + ap(p, .1 + i * .15, arr(280, 64 + i * 62, 326, 64 + i * 62, C, 5) + M(364, 74 + i * 62, r, 34, BR))).join('') + ap(p, .6, cho(500, 100, 1.7) + M(510, 200, 'CH₂O', 40) + N(510, 236, 'empirical formula')),
    p => ap(p, 0, M(130, 40, 'k = 2', 27, BR) + [0, 1].map(i => cho(116, 90 + i * 54)).join('') + M(130, 236, 'C₂H₄O₂', 30) + N(130, 268, 'vinegar\'s acid')) + path('M250 30V270', 'none', 2.4, S) + ap(p, .35, M(440, 40, 'k = 6', 27, BR) + Array.from({ length: 6 }, (_, i) => cho(320 + (i % 3) * 110, 96 + (i / 3 | 0) * 66)).join('') + M(440, 236, 'C₆H₁₂O₆', 30) + N(440, 268, 'glucose, grape sugar'))),
  mix: { cap: 'Don\'t round 1.5 to 2. Multiply all the numbers until they are whole.', art: () => duo(L(160, 90, 'Fe 1 : O 1.5', 'm', 800, F, 27) + arr(160, 106, 160, 146, RD, 5) + M(160, 192, 'FeO₂', 38, RD), L(160, 70, 'Fe 1 : O 1.5', 'm', 800, F, 27) + L(160, 112, '× 2', 'm', 800, BR, 27) + L(160, 150, 'Fe 2 : O 3', 'm', 800, F, 27) + M(160, 208, 'Fe₂O₃', 38), 'Rounding 1.5', 'Multiplying by 2') },
  turn: { q: 'A molecule has the empirical formula CH₂ and a molar mass of 42.09 g/mol. How many CH₂ units does it have?', lines: 2, art: () => rect(40, 70, 130, 70, CR, 8, 3) + M(105, 116, 'CH₂', 32) + N(105, 172, '14.03 g/mol') + M(230, 118, '× k =', 30) + rect(300, 50, 310, 110, 'none', 8, 3, GR) + N(455, 190, '42.09 g/mol') + N(455, 112, 'draw the units here') },
  es: es('Relaciona el paso 3 con el hook: los porcentajes son iguales porque la proporción es igual. Las unidades CH₂O del dibujo son solo para contar, no la estructura real.', '«1.5 se redondea a 2» (E08) y «con los porcentajes ya sé la fórmula» (E02).', 'k = 42.09 ÷ 14.03 = 3. The molecular formula is C₃H₆.')
});

/* ===================== CHEM-09.06 ===================== */
add('CHEM-09.06', {
  title: 'Water hiding in a dry crystal',
  steps: [
    st('Blue copper(II) sulfate looks dry, but each unit holds a fixed number of water molecules.', 'Is this solid wet?'),
    st('Heat drives the water out. The crystal turns white and the scale drops from 4.99 g to 3.19 g.', 'Where did the 1.80 g go?', 5),
    st('Change both masses to moles and compare: 0.0999 mol of water for 0.0200 mol of salt. That is 5 to 1.', 'What does the dot mean in CuSO₄·5H₂O?')],
  draw: t => scn(t, 0, ...[0, 1].map(k => p => { const q = k ? ez(p, .1, .8) : 0, col = q > .6 ? '#f3f3ee' : q > .3 ? '#b5cfe0' : BL; return path('M70 150H290L270 196H90Z', W, 4) + `<path d="M104 150Q130 ${100} 180 96T258 150Z" fill="${col}" stroke="${F}" stroke-width="3"/>` + rect(90, 238, 180, 46, F, 8, 0) + L(180, 270, `${(4.99 - 1.8 * q).toFixed(2)} g`, 'm', 800, I, 27) + (k ? flame(180, 238, .7) + Array.from({ length: 5 }, (_, i) => { const u = li(p, .1 + i * .12, .5 + i * .12); return u > 0 && u < 1 ? H2O(130 + i * 26, 90 - u * 100, i * 50, 1.1) : ''; }).join('') : '') + M(470, 60, q > .8 ? 'CuSO₄' : 'CuSO₄·xH₂O', 32) + rect(380, 84, 180, 56, col, 8, 3) + tt(470, 121, 'CuSO₄', 25, 'm', 800, q > .3 ? F : W) + [0, 1, 2, 3, 4].map(i => { const u = k ? li(p, .1 + i * .12, .5 + i * .12) : 0; return u < 1 ? on(1 - u, H2O(372 + i * 50, 176 - u * 40, 0, 1.6)) : ''; }).join('') + (k ? ap(p, .85, M(470, 230, 'lost: 1.80 g of water', 25, BR)) : N(470, 240, 'water inside the crystal')); }),
    p => [['water', '1.80 g ÷ 18.02', '0.0999 mol', BL], ['dry salt', '3.19 g ÷ 159.62', '0.0200 mol', C]].map(([s, a, m, c], i) => ap(p, i * .25, tag(90, 60 + i * 76, 140, s, c, W, 24, 48) + N(280, 68 + i * 76, a) + arr(390, 60 + i * 76, 430, 60 + i * 76, F, 4) + L(530, 69 + i * 76, m, 'm', 800, BR, 27))).join('') + ap(p, .55, M(320, 206, '0.0999 ÷ 0.0200 = 5', 30)) + ap(p, .75, tag(320, 260, 250, 'CuSO₄·5H₂O', F, I, 30, 56))),
  mix: { cap: 'A hydrate isn\'t a wet solid. The water has a fixed place inside the crystal.', art: () => duo(lattice(76, 80, 5, 3, 42, 15, 15, BL, BL) + [[60, 206], [120, 216], [180, 206], [240, 214]].map(([x, y]) => H2O(x, y, 30, 1.2)).join(''), Array.from({ length: 6 }, (_, i) => ball(80 + (i % 3) * 82, 86 + (i / 3 | 0) * 86, 15, BL) + H2O(80 + (i % 3) * 82 + 40, 86 + (i / 3 | 0) * 86, 0, 1) + H2O(80 + (i % 3) * 82, 86 + (i / 3 | 0) * 86 + 42, 0, 1)).join(''), 'Water on the outside', 'Water in the crystal') },
  turn: { q: 'You heat 2.46 g of a hydrate and 1.20 g of dry salt is left. Complete the balance. How much water was lost?', lines: 2, art: () => [['before', '2.46 g', 130], ['after', '1.20 g', 470]].map(([s, m, x]) => path(`M${x - 80} 90h160l-14 36h-132Z`, W, 4) + `<path d="M${x - 50} 90Q${x} ${s === 'before' ? 40 : 60} ${x + 50} 90Z" fill="${s === 'before' ? BL : '#f3f3ee'}" stroke="${F}" stroke-width="3"/>` + rect(x - 76, 150, 152, 46, F, 8, 0) + L(x, 182, m, 'm', 800, I, 27) + N(x, 228, s)).join('') + arr(240, 110, 360, 110, C, 5) + flame(300, 96, .7) + N(300, 270, 'water lost: ________ g') },
  es: es('Detén el paso 2 a la mitad y pregunta qué masa usarías para los moles de sal: la final, no la inicial. En el laboratorio se calienta hasta que la masa ya no cambia.', '«El hidrato está mojado» (E02) y usar la masa inicial para los moles de sal (E05).', '2.46 − 1.20 = 1.26 g of water. (For MgSO₄, that is 0.0699 mol of water and 0.00997 mol of salt: x = 7.)')
});
}
