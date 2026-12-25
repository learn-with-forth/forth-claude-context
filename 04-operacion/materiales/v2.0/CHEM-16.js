/* Forth v2.0: animaciones y guías visuales de CHEM-16 Acids and Bases. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const PHC = ['#c23b33', '#d4553f', '#e0784a', '#e69a55', '#ecbd62', '#e9d56e', '#c9d179', '#8fbf7a', '#6fae8c', '#5a9d9b', '#4f87a3', '#4a6f9e', '#514f92', '#5a3f84', '#54306f'];
const phc = p => PHC[Math.max(0, Math.min(14, Math.round(p)))];
const proton = (x, y) => ball(x, y, 14, W, 'H⁺', 21, F);
const papr = (x, y, a, b, q) => rect(x, y, 26, 110, a, 3, 2.6) + `<rect x="${x + 1.5}" y="${y + 60}" width="23" height="48" fill="${q > .5 ? b : a}"/>`;

/* ===================== CHEM-16.01 ===================== */
add('CHEM-16.01', {
  title: 'Two families with opposite clues',
  steps: [
    st('Litmus paper: acids turn it red, and bases turn it blue.', 'What color would you expect with lemon juice?'),
    st('With magnesium, acids make bubbles of hydrogen. Bases usually do nothing.', 'Which gas is in the bubbles?'),
    st('Red cabbage juice changes with each step of pH: red in acid, purple in neutral, green to yellow in base.', 'Does the color come from mixing colors?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .3, .6); return [['acid', 170, '#8fa6c9', RD, 'lemon juice'], ['base', 470, '#e39a94', '#4a6f9e', 'soapy water']].map(([s, x, a, b, n]) => beaker(x - 90, 110, 180, 130, .75) + papr(x - 13, mx(-10, 62, q), a, b, li(p, .6, .75)) + N(x, 272, n) + ap(p, .65, tag(x + 118, 60, 90, s, b, W, 24, 44))).join(''); },
    p => [['acid', 170, 1], ['base', 470, 0]].map(([s, x, k]) => beaker(x - 90, 60, 180, 180, .8) + rect(x - 34, mx(20, 198, ez(p, 0, .25)), 68, 26, Me, 4, 3) + (k && p > .25 ? Array.from({ length: 16 }, (_, i) => circ(x - 34 + rn(i) * 68, 196 - ((rn(i + 30) + p * 3) % 1) * 100, 4 + rn(i + 7) * 5, W, 2, BL)).join('') : '') + M(x, 278, s, 27)).join('') + ap(p, .4, N(320, 100, 'H₂ gas') + arr(290, 110, 222, 132, GR, 3)),
    p => [['1', '#d2394f'], ['4', '#c65a86'], ['7', '#7d5a9c'], ['9', '#4d7f9b'], ['11', '#5f9a68'], ['13', '#d3c24f']].map(([s, c], i) => ap(p, i * .1, beaker(26 + i * 102, 80, 78, 110, .75, c) + N(65 + i * 102, 222, `pH ${s}`))).join('') + ap(p, .65, arr(300, 256, 60, 256, RD, 5) + arr(340, 256, 580, 256, BL, 5) + N(60, 286, 'more acidic', 's') + N(580, 286, 'more basic', 'e')) + N(320, 44, 'red cabbage juice')),
  mix: { cap: 'Not all acids are dangerous and not all bases are safe. Oranges have acid; drain cleaner is a base.', art: () => duo(M(160, 90, 'acid = danger', 28, RD) + M(160, 150, 'base = safe', 28, RD), circ(90, 110, 40, '#e69a55', 3) + path('M90 70q6-16 18-18', 'none', 4) + N(90, 180, 'acid you eat') + rect(196, 76, 60, 78, '#4a6f9e', 6, 3) + rect(212, 58, 28, 18, F, 3, 0) + N(228, 206, 'base that burns'), 'Judging by family', 'Judging by substance') },
  turn: { q: 'Three mystery liquids. Write acid, base or neutral under each one and give your evidence.', lines: 2, art: () => [['blue litmus → red', 'bubbles with Mg'], ['red litmus → blue', 'slippery'], ['litmus: no change', 'no bubbles']].map(([a, b], i) => beaker(56 + i * 204, 20, 100, 100, .7) + N(106 + i * 204, 156, a) + N(106 + i * 204, 186, b) + path(`M${36 + i * 204} 244h140`, 'none', 2.4) + M(106 + i * 204, 88, 'ABC'[i], 28)).join('') },
  es: es('Haz el jugo de col morada en casa: vinagre y bicarbonato bastan. Los colores del dibujo son aproximados.', '«Los ácidos queman y las bases no» (E02) y «conduce, entonces es ácido» (E05).', 'A: acid. B: base. C: neutral.')
});

/* ===================== CHEM-16.02 ===================== */
add('CHEM-16.02', {
  title: 'Passing a proton',
  steps: [
    st('HCl gives an H⁺ to water. HCl is the acid, and water is the base.', 'What is left of HCl after it loses H⁺?'),
    st('Ammonia takes an H⁺ from water. Now water is the acid!', 'How can water be a base here and an acid there?'),
    st('Each acid has a partner base that differs by one H⁺: NH₄⁺ and NH₃, H₂O and OH⁻.', 'What is the partner of HF?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .3, .75); return ball(140, 130, 40, Cl, q > .9 ? 'Cl⁻' : 'Cl', 27) + mol(400, 130, [[-10, 9, 7, W], [10, 9, 7, W], [0, 0, 11, RD]], 0, 3.2) + proton(mx(192, 400, q), mx(130, 78, q) - Math.sin(q * 3.14) * 50) + ap(p, 0, M(140, 214, 'HCl', 27) + N(140, 244, 'acid: gives H⁺')) + M(400, 214, q > .9 ? 'H₃O⁺' : 'H₂O', 27) + N(400, 244, 'base: takes H⁺') + (q > .02 && q < .95 ? '' : '') + ap(p, .8, N(560, 130, 'Cl⁻ + H₃O⁺')); },
    p => { const q = ez(p, .3, .75); return mol(150, 130, q > .3 ? [[-10, 9, 7, W], [0, 0, 11, RD]] : [[-10, 9, 7, W], [0, 0, 11, RD]], 0, 3.2) + mol(420, 130, [[-13, 8, 7, W], [13, 8, 7, W], [0, 14, 7, W], [0, 0, 11, BL]], 0, 3) + proton(mx(188, 420, q), mx(152, 84, q) - Math.sin(q * 3.14) * 60) + M(150, 222, q > .9 ? 'OH⁻' : 'H₂O', 27) + N(150, 252, 'acid: gives H⁺') + M(420, 222, q > .9 ? 'NH₄⁺' : 'NH₃', 27) + N(420, 252, 'base: takes H⁺'); },
    p => M(320, 80, 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', 34) + ap(p, .15, crv(166, 96, 384, 96, -40, C, 5) + tag(276, 160, 220, 'differ by one H⁺', C, W, 23, 40)) + ap(p, .5, crv(268, 46, 506, 46, 34, BL, 5)) + ap(p, .65, N(150, 226, 'base') + N(276, 226, 'acid') + N(388, 226, 'acid') + N(510, 226, 'base') + N(320, 272, 'two conjugate pairs'))),
  mix: { cap: 'A base doesn\'t need OH in its formula. Ammonia, NH₃, is a base because it takes an H⁺.', art: () => duo(M(160, 90, 'NH₃', 46) + N(160, 150, 'no OH → not a base?'), M(160, 90, 'NH₃ + H⁺ → NH₄⁺', 29) + N(160, 150, 'takes H⁺ → base'), 'Looking for OH', 'Looking at H⁺') },
  turn: { q: 'HF + H₂O ⇌ F⁻ + H₃O⁺. Label the acid and the base on each side, and join the conjugate pairs.', lines: 1, art: () => M(320, 130, 'HF  +  H₂O  ⇌  F⁻  +  H₃O⁺', 36) + [98, 236, 390, 530].map(x => path(`M${x - 50} 200h100`, 'none', 2.4)).join('') },
  es: es('Pide que siga con el dedo el H⁺ y diga quién lo da y quién lo toma. Relaciona con el limón y el olor a pescado.', '«Para ser base necesita OH» (E02) y «H₂SO₄ y SO₄²⁻ son un par» (E08).', 'HF: acid; H₂O: base; F⁻: conjugate base; H₃O⁺: conjugate acid. Pairs: HF/F⁻ and H₂O/H₃O⁺.')
});

/* ===================== CHEM-16.03 ===================== */
add('CHEM-16.03', {
  title: 'Every step is 10 times',
  steps: [
    st('pH 5 to pH 4: ten times more H⁺. One small step on the scale, a big change in the solution.', 'How many times more from pH 5 to pH 3?'),
    st('Coffee is 5.0 and soda is 2.5. That is 2.5 steps: about 316 times more H⁺, not twice.', 'Why isn\'t it "twice as acidic"?'),
    st('pH + pOH = 14.00 at 25 °C. If one goes up, the other goes down.', 'What are pH and pOH in pure water?')],
  dial: { label: 'pH', min: 0, max: 14, step: .5, val: 5, fmt: v => v.toFixed(1), cap: 'Lower pH: more H⁺. Below 7 it is acidic; above 7 it is basic.' },
  draw: (t, v) => { const sc_ = (y, m) => PHC.map((c, i) => `<rect x="${20 + i * 40}" y="${y}" width="40" height="40" fill="${c}"/>` + tt(40 + i * 40, y + 28, i, 21, 'm', 800, i > 2 && i < 10 ? F : W)).join('') + m.map(([p, s, c]) => `<path d="M${40 + p * 40} ${y - 4}l-11-18h22Z" fill="${F}"/>` + (s ? L(40 + p * 40, y - 32, s, 'm', 800, F, 23) : '')).join('');
    return scn(t, v,
      p => { const k = p < .45 ? 0 : 1; return sc_(70, [[k ? 4 : 5, '']]) + [[5, 1, 90], [4, 10, 330]].map(([h, n, x], i) => i <= k ? box(x, 134, 200, 110, '#f8f5ee') + Array.from({ length: n }, (_, j) => proton(x + 26 + (j % 5) * 37, 160 + (j / 5 | 0) * 54)).join('') + N(x + 100, 274, `pH ${h}`) : '').join('') + (k ? arr(292, 188, 326, 188, RD, 6) : '') + (k ? '' : ''); },
      p => sc_(110, [[5, 'coffee'], [2.5, 'soda']]) + ap(p, .2, crv(240, 168, 140, 168, -26, RD, 5)) + ap(p, .35, M(320, 226, '10 × 10 × √10 ≈ 316 times more H⁺', 27, BR)) + ap(p, .6, N(320, 268, '5.0 − 2.5 = 2.5 steps')),
      (p, w) => sc_(80, [[w, '']]) + rect(40, 160, 560, 52, W, 6, 3) + rect(40, 160, Math.max(4, 40 * w), 52, C, 6, 3) + (w > 2 ? tt(52, 194, `pH ${w.toFixed(1)}`, 24, 's', 800, W) : '') + (w < 11.5 ? tt(588, 194, `pOH ${(14 - w).toFixed(1)}`, 24, 'e', 800, F) : '') + N(320, 256, '[H⁺] = ' + `${'10' + '⁻' + String(Math.floor(w)).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} M`.replace(/^/, w % 1 ? 'about ' : '') + (w % 1 ? ' to ' + '10⁻' + String(Math.ceil(w)).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) + ' M' : ''))); },
  mix: { cap: 'pH counts powers of ten. pH 3 has 100 times more H⁺ than pH 5, not two units more.', art: () => { const g = (n, s) => proton(70, 110) + M(116, 120, 'vs', 24) + Array.from({ length: n }, (_, j) => n > 4 ? dot(152 + (j % 10) * 14, 60 + (j / 10 | 0) * 14, 5, C) : proton(170 + j * 36, 110)).join('') + N(160, 226, s); return duo(g(3, 'pH 5 vs pH 3'), g(100, 'pH 5 vs pH 3'), 'Adding steps', 'Multiplying by 10'); } },
  turn: { q: 'Place lemon juice (2), milk (6.5) and soap (10) on the scale. How many times more H⁺ does pH 2 have than pH 6?', lines: 1, art: () => PHC.map((c, i) => `<rect x="${20 + i * 40}" y="110" width="40" height="50" fill="${c}"/>` + tt(40 + i * 40, 144, i, 23, 'm', 800, i > 2 && i < 10 ? F : W)).join('') + N(20, 200, 'acid', 's') + N(320, 200, 'neutral') + N(620, 200, 'base', 'e') + rect(20, 40, 600, 60, 'none', 6, 2, S) },
  es: es('Pide que diga «por 10» cada vez que baja un número. Con el control, busca el punto donde pH y pOH son iguales.', '«5 es el doble de 2.5» y «pH alto es más ácido» (E02).', 'From pH 6 to pH 2 there are 4 steps: 10⁴ = 10,000 times more H⁺.')
});

/* ===================== CHEM-16.04 ===================== */
add('CHEM-16.04', {
  title: 'Strong splits, weak stays',
  steps: [
    st('Strong acid (HCl): every molecule splits into ions.', 'How many whole HCl molecules can you find?'),
    st('Weak acid (vinegar): fewer than 1 in 100 molecules releases its H⁺. The rest stay whole.', 'Why is vinegar safe on a salad?'),
    st('Strong and concentrated are different ideas. One is how much it splits; the other, how much there is.', 'Can a strong acid be dilute?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .3, .75); return beaker(120, 30, 400, 210, .92) + Array.from({ length: 10 }, (_, i) => { const x = 166 + (i % 5) * 76, y = 86 + (i / 5 | 0) * 88, [dx, dy] = wob(i, p, 5); return ball(x + dx - 6 * q, y + dy, 20, Cl, q > .5 ? '−' : '', 25) + ball(x + dx + mx(26, 34, q), y + dy + (i % 2 ? 1 : -1) * 26 * q, 12, W, q > .5 ? '+' : '', 21, F); }).join('') + M(320, 278, q > .5 ? '10 of 10 split' : '10 HCl molecules', 27); },
    p => { const q = ez(p, .3, .75); return beaker(120, 30, 400, 210, .92) + Array.from({ length: 18 }, (_, i) => { const x = 158 + (i % 6) * 62, y = 74 + (i / 6 | 0) * 62, [dx, dy] = wob(i, p, 4), s = i === 8 ? q : 0; return ball(x + dx, y + dy, 17, '#5a7f5a', s > .5 ? '−' : '', 25) + ball(x + dx + 22 + s * 14, y + dy - s * 22, 10, W, '', 21, F) + (s > .5 ? circ(x + dx + 22 + s * 14, y + dy - s * 22, 10, W, 3, RD) : ''); }).join('') + M(320, 278, 'most molecules stay whole', 27); },
    p => [['strong, dilute', 4, 1], ['weak, concentrated', 16, 0]].map(([s, n, k], j) => ap(p, j * .3, beaker(50 + j * 300, 40, 240, 180, .85) + Array.from({ length: n }, (_, i) => { const c = n > 4 ? 6 : 2, x = 50 + j * 300 + (n > 4 ? 34 : 70) + (i % c) * (n > 4 ? 36 : 100), y = 96 + (i / c | 0) * (n > 4 ? 42 : 66); return ball(x, y, 11, k ? Cl : '#5a7f5a') + ball(x + (k || i === 7 ? 26 : 15), y - (k || i === 7 ? 16 : 0), 7, W); }).join('') + M(170 + j * 300, 258, s, 25))).join('') + ap(p, .6, N(170, 288, '4 of 4 split') + N(470, 288, '1 of 16 split'))),
  mix: { cap: 'Weak doesn\'t mean that there is little acid. It means that most of its molecules don\'t split.', art: () => { const g = (n, k) => beaker(70, 50, 180, 140, .85) + Array.from({ length: n }, (_, i) => ball(104 + (i % 4) * 36, 96 + (i / 4 | 0) * 36, 11, '#5a7f5a') + ball(119 + (i % 4) * 36, 96 + (i / 4 | 0) * 36, 7, W)).join(''); return duo(g(2) + N(160, 226, 'only a few molecules'), g(12) + N(160, 226, 'many, but whole'), 'Weak = a little', 'Weak = splits a little'); } },
  turn: { q: 'Draw 5 particles of a strong acid (HX) and 5 of a weak acid (HY) in water.', lines: 1, art: () => beaker(40, 30, 250, 190, .9) + beaker(350, 30, 250, 190, .9) + N(165, 256, 'HX, strong') + N(475, 256, 'HY, weak') },
  es: es('Usa cuatro combinaciones: fuerte/débil y concentrado/diluido. El dibujo exagera cuántas se separan en el ácido débil para que se vea.', '«Débil es que hay poco» y «HF es débil, entonces es seguro» (E02): el HF es muy peligroso.', 'HX: 5 H⁺ and 5 X⁻, all separate. HY: 4 or 5 whole molecules, and at most one split.')
});

/* ===================== CHEM-16.05 ===================== */
add('CHEM-16.05', {
  title: 'H⁺ meets OH⁻',
  steps: [
    st('An acid has H⁺ and a base has OH⁻. When they meet, they join and form water.', 'What is left in the solution?', 5),
    st('The other ions make the salt: Na⁺ from the base and Cl⁻ from the acid.', 'Which salt would KOH and HNO₃ make?'),
    st('H₂SO₄ has two H⁺, so it needs two OH⁻: H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O.', 'Why isn\'t one mole of each enough?')],
  draw: t => { if (t <= 2) { const w = i => ez(t, .25 + i * .14, .55 + i * .14); return beaker(110, 20, 420, 210, .94) + [0, 1, 2, 3].map(i => { const q = w(i), x = 170 + i * 100, y = 84 + (i % 2) * 24, [dx, dy] = wob(i, t, 4); return q < .98 ? ball(mx(x - 34, x - 8, q) + dx, y + dy, 13, W, 'H⁺', 21, F) + ball(mx(x + 34, x + 12, q) + dx, y + dy, 20, RD, 'OH⁻', 21) : H2O(x + dx, y + dy, 0, 1.6); }).join('') + [0, 1, 2, 3].map(i => { const [dx, dy] = wob(i + 4, t, 5); return ball(146 + i * 100 + dx, 172 + (i % 2) * 20 + dy, 18, Cl, 'Cl⁻', 21) + ball(190 + i * 100 + dx, 180 - (i % 2) * 20 + dy, 18, Na, 'Na⁺', 21); }).join('') + M(320, 274, t <= 1 ? 'H⁺ + OH⁻ → H₂O' : 'HCl + NaOH → NaCl + H₂O', 28); }
    const p = t - 2; return tag(110, 60, 150, 'H₂SO₄', C, W, 27, 50) + proton(70, 124) + proton(150, 124) + ap(p, .15, tag(330, 60, 120, 'KOH', BL, W, 27, 50) + ball(330, 124, 20, RD, 'OH⁻', 21)) + ap(p, .35, tag(480, 60, 120, 'KOH', BL, W, 27, 50) + ball(480, 124, 20, RD, 'OH⁻', 21)) + ap(p, .5, M(240, 196, '→', 36) + H2O(320, 186, 0, 1.8) + H2O(400, 186, 0, 1.8) + tag(530, 190, 150, 'K₂SO₄', F, I, 27, 50)) + ap(p, .7, N(320, 266, '2 H⁺ + 2 OH⁻ → 2 H₂O')); },
  mix: { cap: '"Salt" isn\'t only NaCl. It is any ionic compound made of the base\'s cation and the acid\'s anion.', art: () => duo(M(160, 90, 'acid + base', 28) + arr(160, 104, 160, 140, RD, 5) + M(160, 184, 'NaCl always?', 28, RD), M(160, 80, 'HNO₃ + KOH', 28) + arr(160, 94, 160, 130, F, 5) + M(160, 174, 'KNO₃ + H₂O', 28), 'Always table salt', 'Cation + anion') },
  turn: { q: 'Mg(OH)₂ is in an antacid. Draw the H⁺ it needs and complete: Mg(OH)₂ + __ HCl → ____ + __ H₂O.', lines: 1, art: () => tag(150, 70, 190, 'Mg(OH)₂', BL, W, 28, 56) + ball(110, 140, 24, RD, 'OH⁻', 21) + ball(190, 140, 24, RD, 'OH⁻', 21) + box(340, 40, 260, 140) + N(470, 212, 'draw the H⁺ here') + M(320, 270, 'Mg(OH)₂ + __ HCl → ______ + __ H₂O', 25) },
  es: es('Pide que cuente H⁺ y OH⁻ antes de balancear. Relaciona con el antiácido del hook.', '«La sal es NaCl» (E02) y «un mol de ácido con uno de base» (E06).', 'Two H⁺: Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O.')
});

/* ===================== CHEM-16.06 ===================== */
const tph = x => { const a = 2.5 - .1 * x; if (Math.abs(a) < 1e-4) return 7; const V = (25 + x) , c = Math.abs(a) / V; return a > 0 ? -Math.log10(c) : 14 + Math.log10(c); };
add('CHEM-16.06', {
  title: 'Watch the pH jump',
  steps: [
    st('25.0 mL of HCl, with 0.100 M NaOH in the buret. The pH starts low and rises slowly.', 'Why does it change so little at first?'),
    st('Near the equivalence point, one drop makes the pH jump. The indicator turns pink.', 'What is used up at this moment?', 5),
    st('The volume tells you the moles: 0.100 M × 25.0 mL ÷ 25.0 mL = 0.100 M of HCl.', 'What if you needed 31.5 mL?')],
  dial: { label: 'NaOH added', min: 0, max: 40, step: .5, val: 25, fmt: v => `${v.toFixed(1)} mL`, cap: 'Flat, then a sudden jump, then flat again. The jump marks the equivalence point.' },
  draw: (t, v) => { const V = t <= 1 ? 20 * ez(t, .05, .95) : t <= 2 ? mx(20, 25.2, ez(t, 1.05, 1.9)) : v === 25 ? 25 : v, ph = tph(V), pk = cl((ph - 8.2) / 1.2), X = x => 300 + x * 7.4, Y = h => 244 - h * 15;
    return rect(100, 4, 28, 146, W, 2, 3) + `<rect x="102" y="${12 + V * 2.6}" width="24" height="${136 - V * 2.6}" fill="${SKY}"/>` + rect(90, 150, 48, 9, F, 2, 0) + path('M114 159v14', 'none', 5) + `<path d="M${76} 262L${96} 220H132L152 262Z" fill="${pk > .3 ? '#f0b7c4' : '#eef4f5'}"/>` + path('M102 188V210L68 268H160L126 210V188', 'none', 4.5) + N(142, 60, `${V.toFixed(1)} mL`, 's') + N(114, 294, `pH ${ph.toFixed(1)}`)
      + gr(300, 244, 320, 226, 'NaOH (mL)', 'pH') + [[7, '7'], [13, '13'], [1, '1']].map(([h, s]) => N(290, Y(h) + 7, s, 'e')).join('') + dash(300, Y(7), 600, Y(7), S, 2) + curve(x => tph(x * 40), u => X(u * 40), Y, Math.max(.01, t <= 2 ? V / 40 : v === 25 ? 1 : V / 40), C, 6) + dot(X(V), Y(ph), 9) + (t > 1.9 ? dash(X(25), 40, X(25), 244, F, 2.6) + L(X(25) - 10, 60, '25.0 mL', 'e', 800, F, 23) : '') + (t > 2 && v === 25 ? ap(t - 2, .2, tag(530, 150, 150, 'M = 0.100', C, W, 25, 44)) : ''); },
  mix: { cap: 'M<sub>a</sub>V<sub>a</sub> = M<sub>b</sub>V<sub>b</sub> works only when the ratio is 1 to 1. H₂SO₄ needs two NaOH.', art: () => duo(M(160, 80, 'H₂SO₄ + NaOH', 27) + M(160, 150, V2.sb('M', 'a', V2.sb('V', 'a', ' = ' + V2.sb('M', 'b', V2.sb('V', 'b')))), 30, RD), M(160, 80, 'H₂SO₄ + 2 NaOH', 27) + M(160, 136, 'mol NaOH ÷ 2', 27) + M(160, 172, '= mol H₂SO₄', 27), 'Ignoring the 2', 'Using the ratio') },
  turn: { q: 'Mark the equivalence point. How many mL of base were added there? Is the solution pink before or after it?', lines: 1, art: () => gr(110, 250, 460, 234, '', 'pH') + N(582, 258, 'mL', 's') + curve(x => tph(x * 40 * 25 / 30), u => 110 + u * 420, h => 250 - h * 15, 1, C, 6) + [10, 20, 30, 40].map(x => N(110 + x * 10.5, 277, x) + path(`M${110 + x * 10.5} 250v8`, 'none', 3)).join('') + N(100, 152, '7', 'e') + dash(110, 145, 540, 145, S, 2) },
  es: es('Detén el paso 2 en el salto y pregunta cuántos moles de cada uno hay. La fenolftaleína cambia cerca de pH 8 a 10.', '«La bureta marca lo que queda» (E07) y usar la fórmula 1:1 con H₂SO₄ (E06).', 'The jump is at 30 mL. The solution is colorless before it and pink after it.')
});
}
