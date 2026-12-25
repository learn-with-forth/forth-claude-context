/* Forth v2.0: animaciones y guías visuales de CHEM-12 Stoichiometry. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const stp = (x, y, w, a, b, f) => rect(x - w / 2, y - 34, w, 68, f, 10, 0) + tt(x, y - 2, a, 25, 'm', 800, W) + tt(x, y + 24, b, 21, 'm', 600, W);
const cans = (x, y, n, f, s) => Array.from({ length: n }, (_, i) => rect(x + (i % 4) * 30, y - (i / 4 | 0) * 34, 26, 30, f, 4, 2.4)).join('') + N(x + 58, y + 58, s);

/* ===================== CHEM-12.01 ===================== */
add('CHEM-12.01', {
  title: 'The equation is a recipe',
  steps: [
    st('N₂ + 3 H₂ → 2 NH₃. One N₂ needs three H₂ and makes two NH₃.', 'Do the numbers of molecules match on both sides?'),
    st('Double the recipe: 2 N₂ and 6 H₂ make 4 NH₃. The ratio stays the same.', 'How many NH₃ would 9 H₂ make?'),
    st('With 6.0 mol of H₂: 6.0 × 2 ÷ 3 = 4.0 mol of NH₃. What you have goes on the bottom.', 'What cancels in this calculation?')],
  dial: { label: 'moles of H₂', min: 3, max: 12, step: 1.5, val: 6, fmt: v => `${v} mol`, cap: 'NH₃ is always 2/3 of the H₂ that reacts.' },
  draw: (t, v) => scn(t, v, ...[0, 1].map(k => p => { const r = k + 1, q = ez(p, .35, .75); return on(1 - ez(p, .35, .55) * 0, Array.from({ length: r }, (_, i) => ap(p, k && i ? .1 : 0, N2(80, 90 + i * 70 + (k ? -10 : 20), 0, 1.6))).join('') + M(136, 124, '+', 30) + Array.from({ length: 3 * r }, (_, i) => ap(p, k && i > 2 ? .1 : 0, H2(190 + (i % 3) * 52, 90 + (i / 3 | 0) * 70 + (k ? -10 : 20), 90, 1.6))).join('')) + arr(346, 112, 406, 112, C, 7) + on(q, Array.from({ length: 2 * r }, (_, i) => NH3(456 + (i % 2) * 96, 84 + (i / 2 | 0) * 72 + (k ? -10 : 20), 0, 1.7)).join('')) + M(80, 240, `${r} N₂`, 28) + M(240, 240, `${3 * r} H₂`, 28) + ap(p, .5, M(504, 240, `${2 * r} NH₃`, 28)); }),
    (p, w) => tag(110, 80, 160, `${w} mol H₂`, C, W, 27, 60) + M(212, 90, '×', 34) + ap(p, .15, M(320, 66, '2 mol NH₃', 27) + path('M246 80H394', 'none', 3.5) + M(320, 112, '3 mol H₂', 27)) + M(422, 90, '=', 34) + ap(p, .5, tag(530, 80, 170, `${(w * 2 / 3).toFixed(1)} mol NH₃`, F, I, 25, 60)) + ap(p, .3, path('M144 98L180 62M342 122L378 96', 'none', 4, RD)) + bar(200, 262, 90, w * 9, C) + ap(p, .5, bar(440, 262, 90, w * 6, F)) + path('M120 262H520', 'none', 4) + N(200, 288, 'H₂') + N(440, 288, 'NH₃')),
  mix: { cap: 'The ratio is in moles, not in grams. 28 g of N₂ need about 6 g of H₂, not 84 g.', art: () => duo(M(160, 90, '1 g N₂ : 3 g H₂', 27, RD) + scale(160, 120, 0, circ(0, -16, 14, BL), circ(0, -20, 18, W), 80).slice(0, 0) + N(160, 150, 'reading it in grams'), M(160, 90, '1 mol N₂ : 3 mol H₂', 27) + N(160, 150, '28.02 g : 6.06 g'), 'Ratio in grams', 'Ratio in moles') },
  turn: { q: '4 Fe + 3 O₂ → 2 Fe₂O₃. How many moles of O₂ react with 8 mol of Fe? Draw the bars.', lines: 1, art: () => gr(90, 240, 480, 210, '', 'mol') + bar(190, 240, 90, 160, C) + L(190, 68, '8', 'm', 800) + N(82, 88, '8', 'e') + N(82, 168, '4', 'e') + dash(90, 80, 560, 80, S, 2) + dash(90, 160, 560, 160, S, 2) + N(190, 268, 'Fe') + N(340, 268, 'O₂') + N(490, 268, 'Fe₂O₃') },
  es: es('Pide que lea la ecuación como receta: «1 taza de…, 3 de…». Con el control, pide la respuesta antes de soltar.', '«Si entran 4 moles, salen 4» (E02) y «la razón es en gramos» (E06).', 'O₂: 8 × 3 ÷ 4 = 6 mol. Fe₂O₃: 8 × 2 ÷ 4 = 4 mol.')
});

/* ===================== CHEM-12.02 ===================== */
add('CHEM-12.02', {
  title: 'Grams to grams, through moles',
  steps: [
    st('100. g of octane ÷ 114.26 g/mol = 0.8752 mol. First, get to moles.', 'Why can\'t we use the grams directly?'),
    st('Cross the bridge with the ratio: 16 CO₂ for every 2 C₈H₁₈. That gives 7.002 mol of CO₂.', 'Where do the 16 and the 2 come from?'),
    st('7.002 mol × 44.01 g/mol = 308 g of CO₂. It is more than the gasoline!', 'Where does the extra mass come from?')],
  draw: t => { const X = [90, 90, 550, 550], Y = [70, 210, 210, 70], q = t; return path('M90 104V176M190 210H450M550 176V104', 'none', 7, S) + stp(110, 70, 190, 'octane', 'grams', C) + stp(110, 210, 190, 'octane', 'moles', F) + stp(530, 210, 190, 'CO₂', 'moles', F) + stp(530, 70, 190, 'CO₂', 'grams', BL)
      + (t > 0 ? arr(110, 108, 110, mx(118, 172, ez(t, .15, .6)), RD, 7) : '') + ap(t, .1, L(226, 60, '100. g', 's', 800, BR, 25) + N(136, 147, '÷ 114.26', 's')) + ap(t, .6, L(110, 276, '0.8752 mol', 'm', 800, BR, 25))
      + (t > 1 ? arr(210, 210, mx(220, 430, ez(t, 1.1, 1.6)), 210, RD, 7) + ap(t - 1, .2, N(320, 190, '× 16 ÷ 2')) + ap(t - 1, .6, L(530, 276, '7.002 mol', 'm', 800, BR, 25)) : '')
      + (t > 2 ? arr(530, 172, 530, mx(162, 108, ez(t, 2.1, 2.6)), RD, 7) + ap(t - 2, .2, N(504, 147, '× 44.01', 'e')) + ap(t - 2, .6, L(414, 60, '308 g', 'e', 800, BR, 29)) : ''); },
  mix: { cap: 'Never multiply grams by the mole ratio. The ratio works only with moles.', art: () => duo(M(160, 80, '100. g × 16 ÷ 2', 27, RD) + arr(160, 96, 160, 136, RD, 5) + M(160, 180, '800 g ?', 30, RD), M(160, 70, 'g → mol → mol → g', 25) + arr(160, 90, 160, 136, F, 5) + M(160, 180, '308 g', 30), 'Skipping the moles', 'Through the moles') },
  turn: { q: '2 Mg + O₂ → 2 MgO. Fill in the path from 48.62 g of Mg (24.31 g/mol) to grams of MgO (40.31 g/mol).', lines: 1, art: () => [[110, 50, '48.62 g Mg'], [110, 196, ''], [530, 196, ''], [530, 50, '']].map(([x, y, s]) => box(x - 90, y - 30, 180, 60) + M(x, y + 9, s, 25)).join('') + arr(110, 86, 110, 160, C, 6) + arr(206, 196, 434, 196, C, 6) + arr(530, 160, 530, 86, C, 6) + N(126, 130, '÷ ______', 's') + N(320, 180, '× ___ ÷ ___') + N(516, 130, '× ______', 'e') + N(110, 254, 'mol Mg') + N(530, 254, 'mol MgO') },
  es: es('Pide que dibuje la «U» en su cuaderno y que marque dónde empieza y dónde termina. Usa el hook: la masa extra viene del oxígeno del aire.', '«Multiplico los gramos por la razón» (E08) y usar 16 × 44.01 (E06).', '48.62 ÷ 24.31 = 2.000 mol Mg; × 2 ÷ 2 = 2.000 mol MgO; × 40.31 = 80.62 g.')
});

/* ===================== CHEM-12.03 ===================== */
const wich = (x, y, k = 1) => at(x, y, `<path d="M-34 0Q-34-20 0-20T34 0Z" fill="#d9a05a" stroke="${F}" stroke-width="2.6"/>` + rect(-34, 0, 68, 8, YE, 0, 2.2) + rect(-34, 8, 68, 13, '#d9a05a', 5, 2.6), 0, k);
const bread = (x, y) => rect(x, y, 62, 13, '#d9a05a', 5, 2.4), cheese = (x, y) => rect(x, y, 58, 10, YE, 0, 2.4);
add('CHEM-12.03', {
  title: 'What runs out first?',
  steps: [
    st('Recipe: 2 slices of bread and 1 of cheese. You have 6 slices of bread and 5 of cheese.', 'How many sandwiches can you make?', 3),
    st('After 3 sandwiches, the bread runs out. It is the limiting ingredient; 2 slices of cheese are left.', 'You had more bread than cheese. Why did bread run out first?', 5),
    st('In chemistry it\'s the same: 2.00 mol of N₂ could make 4.00 mol of NH₃, but 5.00 mol of H₂ only make 3.33.', 'Which one is limiting?', 5)],
  draw: t => { if (t <= 2) { const n = t <= 1 ? 0 : Math.min(3, Math.floor((t - 1) * 4.2)); return Array.from({ length: 6 - 2 * n }, (_, i) => bread(50, 210 - i * 22)).join('') + Array.from({ length: 5 - n }, (_, i) => cheese(170, 212 - i * 22)).join('') + path('M36 230H256', 'none', 4) + N(81, 260, 'bread') + N(200, 260, 'cheese') + arr(270, 150, 330, 150, C, 7) + Array.from({ length: n }, (_, i) => wich(400 + i * 88, 150, 1.05)).join('') + M(490, 214, t <= 1 ? '?' : `${n} sandwiches`, 27) + (n === 3 ? on(ez(t, 1.8, 1.95), N(490, 252, 'no more bread') + tag(490, 70, 250, 'limiting: bread', RD, W, 25, 46)) : ''); }
    const p = t - 2; return M(320, 36, 'N₂ + 3 H₂ → 2 NH₃', 28) + [['N₂', '2.00 mol', '× 2', 4, BL], ['H₂', '5.00 mol', '× 2 ÷ 3', 3.33, RD]].map(([s, m, r, n, c], i) => ap(p, .05 + i * .25, tag(74, 98 + i * 72, 110, s, c, W, 27, 50) + L(196, 107 + i * 72, m, 'm', 800, F, 24) + N(300, 106 + i * 72, r) + rect(360, 76 + i * 72, n * 44, 44, c, 5, 2.6) + L(372 + n * 44, 107 + i * 72, n.toFixed(2), 's', 800, F, 25))).join('') + ap(p, .6, dash(360 + 3.33 * 44, 66, 360 + 3.33 * 44, 206, F, 3) + tag(320, 252, 440, 'the smaller one wins: 3.33 mol of NH₃', F, I, 23, 48)); },
  mix: { cap: 'The one with less mass or fewer moles isn\'t always limiting. Use the ratio of the recipe.', art: () => { const g = [0, 1, 2, 3, 4, 5].map(i => bread(60, 176 - i * 20)).join('') + [0, 1, 2, 3, 4].map(i => cheese(190, 178 - i * 20)).join(''); return duo(g + N(160, 226, '5 < 6, so cheese?'), g + N(160, 226, '6 ÷ 2 = 3 → bread'), 'Counting only', 'Using the recipe'); } },
  turn: { q: '2 H₂ + O₂ → 2 H₂O. Draw the water that forms and what is left over. Which one is limiting?', lines: 1, art: () => box(30, 30, 250, 190) + [0, 1, 2, 3].map(i => H2(80 + (i % 2) * 90, 70 + (i / 2 | 0) * 46, 0, 1.5)).join('') + [0, 1, 2].map(i => O2(74 + i * 80, 176, 0, 1.4)).join('') + arr(292, 124, 348, 124, C, 6) + box(360, 30, 250, 190) + N(155, 252, 'before: 4 H₂ and 3 O₂') + N(485, 252, 'after') },
  es: es('Empieza con los sándwiches y pide la respuesta antes de correr el paso 2. En el paso 3, pide que calcule las dos cantidades de producto.', '«Limita el que tiene menos gramos» o «menos moles» (E06) y sumar los dos productos (E05).', 'After: 4 H₂O and 1 O₂ left over. H₂ is the limiting reactant.')
});

/* ===================== CHEM-12.04 ===================== */
const cookie = (x, y, f = '#c98f5c') => circ(x, y, 15, f, 2.4) + dot(x - 5, y - 4, 2.6) + dot(x + 5, y + 1, 2.6) + dot(x - 2, y + 6, 2.6);
add('CHEM-12.04', {
  title: 'What you expect and what you get',
  steps: [
    st('Theoretical yield: the recipe says 24 cookies. It is the most you could get.', 'Do you always get 24?', 3),
    st('Actual yield: you count 21. Some dough stayed in the bowl. No matter was destroyed.', 'Where could the product be in a lab?'),
    st('Percent yield = actual ÷ theoretical × 100. For 25.2 g out of 28.0 g, it is 90.0%.', 'What would a yield of 110% tell you?')],
  dial: { label: 'actual yield', min: 0, max: 30.8, step: 1.4, val: 25.2, fmt: v => `${v.toFixed(1)} g`, cap: 'Above 28.0 g the yield is over 100%: the product is probably wet or impure.' },
  draw: (t, v) => t <= 2 ? rect(60, 40, 330, 180, '#dfe3e4', 8, 3) + Array.from({ length: 24 }, (_, i) => { const gone = t > 1 && i > 20, q = gone ? ez(t, 1.2, 1.6) : 0; return q >= 1 ? circ(88 + (i % 8) * 39, 76 + (i / 8 | 0) * 54, 15, 'none', 2, GR) : cookie(88 + (i % 8) * 39, 76 + (i / 8 | 0) * 54); }).join('') + M(520, 90, t <= 1 ? '24' : '21', 60, t <= 1 ? F : BR) + N(520, 126, t <= 1 ? 'expected' : 'counted') + (t > 1 ? on(ez(t, 1.4, 1.7), at(510, 200, path('M-50-20Q-46 26 0 26T50-20Z', W, 4) + path('M-34 4Q0 18 34 4', 'none', 7, '#c98f5c')) + N(510, 256, 'left in the bowl')) : '') + N(225, 256, t <= 1 ? 'theoretical yield' : 'actual yield')
    : (() => { const p = t - 2, pc = v / 28 * 100; return [['theoretical', 28, S], ['actual', v, pc > 100.5 ? RD : C]].map(([s, g, c], i) => rect(180, 40 + i * 70, g * 13.4 * (i ? ez(p, 0, .4) : 1), 50, c, 5, 2.8) + N(170, 72 + i * 70, s, 'e') + tt(192, 74 + i * 70, `${g.toFixed(1)} g`, 24, 's', 800, i && v < 6 ? F : i ? W : F)).join('') + dash(180 + 28 * 13.4, 30, 180 + 28 * 13.4, 170, F, 3) + ap(p, .4, N(320, 206, `${v.toFixed(1)} ÷ 28.0 × 100`) + tag(320, 250, 230, `${pc.toFixed(1)}%`, pc > 100.5 ? RD : F, W, 32, 56)); })(),
  mix: { cap: 'The mass you start with isn\'t the theoretical yield. Calculate it from the equation.', art: () => duo(M(160, 80, '25.2 ÷ 50.0', 32, RD) + N(160, 124, '50.0 g of CaCO₃ at the start') + M(160, 190, '50.4% ?', 28, RD), M(160, 80, '25.2 ÷ 28.0', 32) + N(160, 124, '28.0 g of CaO possible') + M(160, 190, '90.0%', 28), 'Using the reactant', 'Using the equation') },
  turn: { q: 'The theoretical yield is 40 g and you get 30 g. Shade the actual yield and write the percent.', lines: 1, art: () => rect(60, 80, 520, 70, W, 4, 3) + [1, 2, 3].map(i => path(`M${60 + i * 130} 80v70`, 'none', 2.4, GR)).join('') + [0, 10, 20, 30, 40].map((m, i) => N(60 + i * 130, 180, `${m} g`)).join('') + N(320, 56, 'theoretical: 40 g') + M(320, 246, 'percent yield: ______', 27) },
  es: es('Pide ejemplos de cocina antes del paso 2. Con el control, pasa de 28.0 g y pregunta qué significa un rendimiento mayor que 100 %.', '«Más de 100 % es mejor» (E05) y «el teórico es la masa inicial» (E08).', 'Shade 3 of the 4 parts. 30 ÷ 40 × 100 = 75%.')
});

/* ===================== CHEM-12.05 ===================== */
add('CHEM-12.05', {
  title: 'Titration: count moles with a buret',
  steps: [
    st('The flask has 25.0 mL of HCl with unknown concentration. The buret has 0.150 M NaOH.', 'What do we need to find out?', 3),
    st('Add NaOH drop by drop. When all the acid has reacted, the indicator stays pink: 20.0 mL.', 'How do you know when to stop?', 5),
    st('0.150 M × 0.0200 L = 0.00300 mol of NaOH. The ratio is 1 to 1, so M of HCl = 0.120.', 'Why do we divide by 0.0250 L?')],
  draw: t => { const q = t <= 1 ? 0 : ez(t, 1.05, 1.85), pk = t <= 1 ? 0 : ez(t, 1.8, 1.95), V = 20 * q; return rect(110, 6, 30, 150, W, 2, 3) + `<rect x="112" y="${14 + q * 90}" width="26" height="${140 - q * 90}" fill="${SKY}"/>` + rect(100, 156, 50, 9, F, 2, 0) + path('M125 165v16', 'none', 5) + (q > 0 && q < 1 ? dot(125, 186 + ((t * 26) % 1) * 24, 5, BL) : '') + `<path d="M84 262L${106} 222H144L166 262Z" fill="${pk > .5 ? '#f0b7c4' : '#eef4f5'}"/>` + path('M112 196V214L78 268H172L138 214V196', 'none', 4.5) + N(184, 60, `${V.toFixed(1)} mL`, 's') + N(125, 294, 'HCl, 25.0 mL')
      + (t <= 2 ? M(460, 90, t <= 1 ? 'HCl: ? M' : pk > .5 ? 'stop!' : 'keep adding', 34, pk > .5 ? RD : F) + N(460, 130, t <= 1 ? 'NaOH: 0.150 M' : pk > .5 ? 'the pink color stays' : 'still acid in the flask') + M(460, 210, 'HCl + NaOH → NaCl + H₂O', 23) : '')
      + (t > 2 ? ap(t - 2, .02, N(446, 46, 'moles of NaOH') + L(446, 78, '0.150 × 0.0200 = 0.00300', 'm', 800, F, 24)) + ap(t - 2, .3, N(446, 126, 'moles of HCl, ratio 1 : 1') + L(446, 158, '0.00300 mol', 'm', 800, F, 24)) + ap(t - 2, .6, L(446, 206, '0.00300 ÷ 0.0250 L', 'm', 700, F, 24) + tag(446, 252, 200, '0.120 M', C, W, 29, 54)) : ''); },
  mix: { cap: 'In a reaction, use moles and the ratio. M₁V₁ = M₂V₂ is only for dilutions.', art: () => duo(M(160, 70, 'H₂SO₄ + 2 NaOH', 25) + M(160, 140, 'M₁V₁ = M₂V₂', 30, RD) + N(160, 196, 'it skips the 2'), M(160, 70, 'H₂SO₄ + 2 NaOH', 25) + M(160, 124, 'mol NaOH ÷ 2', 27) + M(160, 160, '= mol H₂SO₄', 27) + N(160, 206, 'it uses the ratio'), 'Dilution formula', 'Mole ratio') },
  turn: { q: 'Choose the right way to get moles in each case and calculate.', lines: 1, art: () => [['0.500 L of 0.20 M NaCl', 40], ['44.8 L of O₂ at STP', 124], ['36.0 g of H₂O', 208]].map(([s, y]) => rect(20, y - 24, 300, 60, SS, 8, 2.4) + L(170, y + 14, s) + arr(328, y + 6, 372, y + 6, C, 5) + rect(382, y - 24, 238, 60, W, 8, 2.4) + N(608, y + 13, 'mol', 'e')).join('') },
  es: es('Detén el paso 2 poco antes del cambio de color y pregunta qué queda en el matraz. Relaciona n = V ÷ 22.4 con la bolsa de aire.', '«250 mL × 0.400 = 100 mol» (E04) y usar M₁V₁ = M₂V₂ en una reacción (E06).', '0.500 × 0.20 = 0.10 mol. 44.8 ÷ 22.4 = 2.00 mol. 36.0 ÷ 18.02 = 2.00 mol.')
});
}
