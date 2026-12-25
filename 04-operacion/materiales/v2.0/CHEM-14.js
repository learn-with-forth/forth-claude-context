/* Forth v2.0: animaciones y guías visuales de CHEM-14 Thermochemistry. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const hand = (x, y, k = 1) => at(x, y, limb('M-90 0H-20', 40) + limb('M-24-10H34M-24 6H38M-24 20H28', 13), 0, k);
/* Nivel de energía con rótulo encima */
const lvl = (x, y, w, s, c = F, below = 0) => path(`M${x} ${y}h${w}`, 'none', 5.5, c) + (s ? L(x + w / 2, y + (below ? 28 : -12), s, 'm', 800, F, 23) : '');

/* ===================== CHEM-14.01 ===================== */
add('CHEM-14.01', {
  title: 'Heat goes from hot to cold',
  steps: [
    st('Temperature is how fast the particles move, on average. Hot: fast. Cold: slow.', 'Which side has more average kinetic energy?'),
    st('Touching: fast particles bump into slow ones and pass on energy. Heat moves from hot to cold.', 'Does cold move the other way?', 5),
    st('Metal and wood in a room are at the same temperature. Metal takes heat from your hand faster, so it feels colder.', 'What does your hand really feel?', 5)],
  draw: t => { if (t <= 2) { const q = t <= 1 ? 0 : ez(t, 1.15, 1.95), A = mx(9, 5.5, q), B = mx(2, 5.5, q), col = x => x > .5 ? RD : BL; return [[70, A, 1 - q * .5], [330, B, q * .5]].map(([x, a, h], j) => box(x, 50, 240, 170, h > .7 ? '#f8ded6' : h < .3 ? '#dfeaf1' : '#efe6ea') + Array.from({ length: 20 }, (_, i) => { const [dx, dy] = wob(i + j * 20, t * 1.6, a); return circ(x + 30 + (i % 5) * 45 + dx, 80 + (i / 5 | 0) * 38 + dy, 11, h > .7 ? RD : h < .3 ? BL : '#a58bc0', 2); }).join('')).join('') + (t > 1 && q < .98 ? arr(270, 135, 372, 135, YE, 14) + N(320, 110, 'heat') : '') + M(190, 262, `${Math.round(mx(80, 50, q))} °C`, 28) + M(450, 262, `${Math.round(mx(20, 50, q))} °C`, 28); }
    const p = t - 2, n = u => ez(p, .15, .8) * u; return [['metal', Me, 80, 60], ['wood', '#d9a05a', 370, 18]].map(([s, c, x, h]) => rect(x, 150, 200, 60, c, 6, 3) + N(x + 100, 188, `${s}, 20 °C`) + hand(x + 100, 104, .9) + Array.from({ length: h > 40 ? 4 : 1 }, (_, i) => arr(x + (h > 40 ? 40 : 100) + i * 40, 128, x + (h > 40 ? 40 : 100) + i * 40, 128 + n(24) + 6, RD, 6)).join('') + ap(p, .5, L(x + 100, 246, h > 40 ? 'heat leaves fast' : 'heat leaves slowly', 'm', 800, BR, 23))).join('') + N(320, 284, 'same temperature, different feeling'); },
  mix: { cap: 'Cold doesn\'t move into your hand. Heat leaves your hand and goes into the ice.', art: () => { const g = (c, a) => hand(110, 120, .9) + rect(190, 90, 60, 60, '#e8f3f5', 6, 3) + a; return duo(g(0, arr(210, 66, 120, 66, BL, 7) + N(160, 200, 'cold goes in?')), g(1, arr(120, 66, 210, 66, RD, 7) + N(160, 200, 'heat goes out')), 'Cold moves', 'Heat moves'); } },
  turn: { q: 'Draw an arrow to show how heat moves in each case. Write what happens to each temperature.', lines: 2, art: () => [[160, 'soup, 70 °C', 'spoon, 20 °C', RD, Me], [480, 'soda, 25 °C', 'ice, 0 °C', '#c98f5c', '#e8f3f5']].map(([x, a, b, c, d]) => rect(x - 130, 70, 116, 90, c, 8, 3) + rect(x + 14, 70, 116, 90, d, 8, 3) + N(x - 76, 194, a) + N(x + 76, 220, b)).join('') + path('M320 40V260', 'none', 2.4, S) },
  es: es('Toca metal y madera (o un tornillo y un lápiz) antes de correr el paso 3. Pregunta quién tiene más temperatura: ninguno.', '«El frío entra en la mano» y «el metal está más frío» (E02).', 'Heat goes from the soup to the spoon, and from the soda to the ice. The hot one cools down; the cold one warms up (the ice melts at 0 °C).')
});

/* ===================== CHEM-14.02 ===================== */
const CM = [['iron', .449, GR], ['aluminum', .897, Me], ['water', 4.18, SKY]];
add('CHEM-14.02', {
  title: 'Same heat, different temperatures',
  steps: [
    st('Give the same heat to 100 g of iron, aluminum and water. Each one warms up differently.', 'Which one will get hottest?'),
    st('Iron warms up the most and water the least: water has a high specific heat.', 'Why does pizza sauce stay hot for so long?'),
    st('q = m × c × ΔT. For 250. g of water from 20.0 to 90.0 °C: 73,150 J.', 'What would q be if the water cooled down?')],
  dial: { label: 'heat added to 100 g', min: 0, max: 4000, step: 100, val: 2000, fmt: v => `${v} J`, cap: 'Water needs about 9 times more heat than iron to warm up the same amount.' },
  frames: [1, 2, 2.99],
  draw: (t, v) => { if (t <= 2 || v !== 2000) { const q = t <= 1 ? 500 * ez(t, .2, .9) : t <= 2 ? mx(500, 2000, ez(t, 1.05, 1.8)) : v; return CM.map(([s, c, f], i) => { const x = 110 + i * 210, T = 20 + q / (100 * c); return rect(x - 60, 160, 84, 60, f, 6, 3) + flame(x - 18, 284, .9) + therm(x + 58, 40, 150, cl((T - 10) / 110)) + L(x - 18, 120, `${T.toFixed(0)} °C`, 'm', 800, RD, 27) + N(x - 18, 146, s); }).join('') + N(320, 26, `${Math.round(q)} J into 100 g of each, from 20 °C`); }
    const p = t - 2; return beaker(60, 90, 130, 130, .75) + flame(125, 288, .9) + therm(240, 50, 150, mx(.15, .85, ez(p, .1, .7))) + N(125, 66, '250. g') + calc(p, 440, 60, [['q = m × c × ΔT', 0], ['ΔT = 90.0 − 20.0 = 70.0 °C', .2], ['250. × 4.18 × 70.0', .4]], 50, 25) + ap(p, .65, tag(440, 222, 240, '73,150 J', C, W, 32, 60)); },
  mix: { cap: 'ΔT is final − initial. When something cools, ΔT and q are negative: it lost heat.', art: () => duo(M(160, 80, '80 °C → 30 °C', 28) + M(160, 140, 'ΔT = 50 °C', 28, RD) + N(160, 190, 'gained heat?'), M(160, 80, '80 °C → 30 °C', 28) + M(160, 140, 'ΔT = −50 °C', 28) + N(160, 190, 'lost heat'), 'Always positive', 'Final − initial') },
  turn: { q: 'A hot 100 g block of iron and one of aluminum, both at 90 °C, go into equal cups of water. Which cup ends up warmer? Draw the thermometers.', lines: 1, art: () => [['iron, 0.449', GR, 150], ['aluminum, 0.897', Me, 460]].map(([s, f, x]) => beaker(x - 80, 80, 140, 140, .75) + rect(x - 44, 160, 56, 46, f, 4, 3) + rect(x + 86, 60, 18, 140, W, 9, 2.6) + circ(x + 95, 206, 15, W, 2.6) + N(x, 256, s)).join('') + N(320, 288, 'c in J/(g·°C)') },
  es: es('Pide que ordene las tres sustancias antes de correr el paso 2. Con el control, busca cuánto calor necesita el agua para llegar a 25 °C. El control muestra solo la comparación.', '«La salsa salió más caliente del horno» (E02) y «ΔT es siempre positivo» (E03).', 'The aluminum cup: aluminum has about twice the specific heat, so at 90 °C it holds more energy to give to the water.')
});

/* ===================== CHEM-14.03 ===================== */
const HC = [[0, -20], [.5, 0], [4.6, 0], [9.6, 100], [16, 100], [17, 120]];   // esquema, no a escala
add('CHEM-14.03', {
  title: 'Slopes and flat parts',
  steps: [
    st('Slope: the ice warms up. Use q = mcΔT.', 'What does the energy do to the particles here?', 3),
    st('Flat part: the ice melts at 0 °C. All the energy goes into separating particles. Use q = m × ΔH.', 'Is energy still going in?'),
    st('To melt 50.0 g of ice: 50.0 × 334 = 16,700 J, and the temperature hasn\'t changed.', 'How many times bigger is 2,260 than 334?')],
  draw: t => { const X = u => 90 + u * 29, Y = T => 214 - T * 1.35, u = t <= 1 ? .5 + 0 * t : t <= 2 ? mx(.5, 4.6, ez(t, 1.05, 1.9)) : 17, u0 = t <= 1 ? .5 * ez(t, .1, .9) : t <= 2 ? u : 17, pts = HC.filter(q => q[0] < u0), i = pts.length, a = HC[i - 1] || HC[0], b = HC[Math.min(i, 5)], T = a === b ? 120 : mx(a[1], b[1], cl((u0 - a[0]) / (b[0] - a[0] || 1)));
    return gr(90, 264, 520, 250, '', '') + N(606, 291, 'energy added', 'e') + N(102, 30, 'T (°C)', 's') + [0, 100].map(c => N(82, Y(c) + 7, c, 'e') + dash(90, Y(c), 600, Y(c), S, 2)).join('') + line([...pts, [u0, T]].map(([q, c]) => [X(q), Y(c)]), C, 7) + dot(X(u0), Y(T), 9) + (t <= 1 ? ap(t, .3, M(330, 150, 'slope: q = mcΔT', 27, BR) + arr(196, 160, 116, 214, GR, 3)) : t <= 2 ? ap(t - 1, .3, M(330, 150, 'flat: q = m × ΔH', 27, BR) + arr(220, 162, 170, 206, GR, 3)) : ap(t - 2, .05, L(160, 246, 'melting: 334 J/g', 's', 800, '#3f6f92', 23) + L(X(12.8), 66, 'boiling: 2,260 J/g', 'm', 800, '#3f6f92', 23)) + ap(t - 2, .4, tag(456, 176, 296, '50.0 × 334 = 16,700 J', F, I, 24, 48))); },
  mix: { cap: 'While water boils, a stronger flame doesn\'t make it hotter. It only boils away faster.', art: () => { const g = (T, k) => beaker(90, 60, 140, 110, .7) + [110, 140, 176, 206].map((x, i) => circ(x, 120 + (i % 2) * 28, 9, W, 2, BL)).join('') + flame(130, 236, k) + flame(190, 236, k) + M(160, 48, T, 27, T === '100 °C' ? F : RD); return duo(g('120 °C ?', 1), g('100 °C', 1), 'Hotter and hotter', 'Always 100 °C'); } },
  turn: { q: 'Label each part of the curve: write mcΔT or m × ΔH. Which phases are there in each part?', lines: 2, art: () => gr(60, 250, 560, 236, '', '') + line(HC.map(([u, c]) => [70 + u * 31, 206 - c * 1.35]), C, 7) + [[96, 'A'], [150, 'B'], [276, 'C'], [470, 'D'], [600, 'E']].map(([x, s], i) => circ(x, [246, 180, 110, 46, 32][i] + (i === 0 ? -20 : 0), 0, W, 0) + L([106, 150, 266, 470, 616][i], [238, 190, 126, 60, 66][i], s, 'm', 800, F, 25)).join('') },
  es: es('En cada tramo, pregunta «¿cambia la temperatura?»: si sí, mcΔT; si no, m × ΔH. El eje de energía es un esquema.', '«Si no cambia la temperatura, no entra energía» (E02) y «uso mcΔT para todo» (E06).', 'A: ice, mcΔT. B: ice + water, m × ΔHfus. C: water, mcΔT. D: water + steam, m × ΔHvap. E: steam, mcΔT.')
});

/* ===================== CHEM-14.04 ===================== */
add('CHEM-14.04', {
  title: 'Does heat go out or come in?',
  steps: [
    st('Exothermic: the products have less energy than the reactants. The difference goes out as heat, so ΔH is negative.', 'What would you feel if you touched it?'),
    st('Endothermic: the products have more energy. Heat comes in from the surroundings, so ΔH is positive.', 'Why does a cold pack feel cold?'),
    st('CH₄ burns: ΔH = −890 kJ for 1 mol. With 0.500 mol, 445 kJ are released.', 'How much heat would 2 mol release?')],
  dial: { label: 'moles of CH₄', min: .25, max: 3, step: .25, val: .5, fmt: v => `${v} mol`, cap: 'Twice the moles, twice the heat.' },
  draw: (t, v) => scn(t, v, ...[0, 1].map(k => p => { const y1 = k ? 210 : 90, y2 = k ? 90 : 210, q = ez(p, .2, .6); return gr(50, 270, 340, 256, '', '') + N(62, 32, 'energy', 's') + lvl(80, y1, 110, 'reactants', F, k) + (q > .9 ? lvl(260, y2, 110, 'products', F, !k) : '') + dash(190, y1, 380, y1, GR, 2.4) + arr(226, y1, 226, mx(y1 + (k ? -14 : 14), y2, q), k ? BL : RD, 7) + ap(p, .55, M(516, 70, k ? 'ΔH > 0' : 'ΔH < 0', 34, k ? '#3f6f92' : RD) + N(516, 106, k ? 'endothermic' : 'exothermic') + rect(476, 160, 80, 60, k ? BL : RD, 8, 3) + [[-1, 0], [1, 0]].map(([d]) => k ? arr(516 + d * 92, 190, 516 + d * 48, 190, RD, 6) : arr(516 + d * 48, 190, 516 + d * 92, 190, RD, 6)).join('') + N(516, 256, k ? 'heat comes in' : 'heat goes out')); }),
    (p, w) => M(320, 46, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O   ΔH = −890 kJ', 24) + Array.from({ length: Math.ceil(w) }, (_, i) => CH4(90 + i * 74, 126, 0, 1.6)).join('') + N(150, 190, `${w} mol of CH₄`) + arr(300, 130, 350, 130, C, 6) + flame(420, 178, 1 + Math.min(.45, w * .2)) + ap(p, .3, L(540, 120, `${w} × 890`, 'm', 700, F, 25) + tag(540, 166, 170, `${(w * 890).toFixed(0)} kJ`, RD, W, 28, 52)) + N(320, 260, 'released: heat goes out')),
  mix: { cap: 'The minus sign says that heat leaves the system. The surroundings get warmer, not colder.', art: () => duo(M(160, 70, 'ΔH = −890 kJ', 28) + therm(160, 90, 90, .1, BL) + N(160, 240, 'it cools down?'), M(160, 70, 'ΔH = −890 kJ', 28) + therm(160, 90, 90, .9, RD) + N(160, 240, 'surroundings warm up'), 'Negative = cold', 'Negative = heat out') },
  turn: { q: 'Draw the products level for each reaction and an arrow for the heat.', lines: 1, art: () => [['ΔH = −300 kJ', 60], ['ΔH = +300 kJ', 370]].map(([s, x]) => gr(x, 230, 230, 200, '', '') + N(x + 12, 50, 'energy', 's') + lvl(x + 20, 140, 80, '') + N(x + 62, 170, 'reactants') + M(x + 110, 276, s, 25)).join('') },
  es: es('Pide que toque una compresa instantánea (o que la recuerde) antes del paso 2. El punto de vista es siempre el del sistema.', '«ΔH negativo es que se enfría» (E02) y no fijarse para cuántos moles es ΔH (E01).', 'Left: products lower, arrow pointing out. Right: products higher, arrow pointing in.')
});

/* ===================== CHEM-14.05 ===================== */
add('CHEM-14.05', {
  title: 'Broken minus formed',
  steps: [
    st('C₂H₄ + H₂ → C₂H₆. Break one C=C (614) and one H–H (436): 1,050 kJ go in.', 'Why don\'t we break the C–H bonds?'),
    st('Form one C–C (347) and two new C–H (2 × 413): 1,173 kJ come out.', 'Which number is bigger?'),
    st('ΔH = 1,050 − 1,173 = −123 kJ. More comes out than goes in: exothermic.', 'What would the sign be for the reverse reaction?')],
  draw: t => { const q = t <= 1 ? ez(t, .2, .7) : 1, f = t > 1 ? ez(t, 1.1, 1.6) : 0, HH = (x, y) => at2(x, y, 'H', 27), c1 = 130, c2 = 230, y = 90;
    return at2(c1, y, 'C', 32) + at2(c2, y, 'C', 32) + bd(c1, y, c2, y, 1, 20, f > .5 ? C : F) + (f < .1 ? bd(c1, y + 12, c2, y + 12, 1, 20, q > .5 ? RD : F).replace(/\/>/, ` opacity="${(1 - q * .8).toFixed(2)}"/>`) : '') + [[74, 44], [74, 136], [286, 44], [286, 136]].map(([x, Y], i) => HH(x, Y) + bd(i < 2 ? c1 : c2, y, x, Y, 1, 17)).join('') + [c1, c2].map((x, i) => HH(mx(150 + i * (60 + q * 30) - q * 10, x, f), mx(210, 176, f)) + (f > .9 ? bd(x, y, x, 176, 1, 20, C) : '')).join('') + (q < .5 ? bd(150, 210, 210, 210, 1, 14) : '')
      + rect(370, 40, 105 * 2 * q, 46, RD, 4, 2.6) + ap(t, .5, L(382, 72, 'broken: 1,050', 's', 800, W, 24)) + (t > 1 ? rect(370, 104, 117.3 * 2 * f, 46, C, 4, 2.6) + ap(t - 1, .5, L(382, 136, 'formed: 1,173', 's', 800, W, 24)) : '') + (t > 2 ? ap(t - 2, .1, N(490, 196, '1,050 − 1,173') + tag(490, 240, 220, 'ΔH = −123 kJ', F, I, 27, 54)) : t <= 1 ? ap(t, .6, N(490, 200, '614 + 436')) : ap(t - 1, .6, N(490, 200, '347 + 2 × 413'))) + N(180, 268, t <= 1 ? 'break bonds: energy in' : 'form bonds: energy out'); },
  mix: { cap: 'With bond energies it is broken − formed, not products − reactants.', art: () => duo(M(160, 90, '1,173 − 1,050', 30) + M(160, 150, '+123 kJ', 32, RD) + N(160, 200, 'wrong sign'), M(160, 90, '1,050 − 1,173', 30) + M(160, 150, '−123 kJ', 32) + N(160, 200, 'exothermic'), 'Products − reactants', 'Broken − formed') },
  turn: { q: 'H₂ + Br₂ → 2 HBr. Cross out the bonds that break, circle the ones that form and find ΔH.', lines: 2, art: () => at2(60, 90, 'H', 34) + at2(130, 90, 'H', 34) + bd(60, 90, 130, 90, 1, 19) + M(180, 101, '+', 28) + at2(232, 90, 'Br', 34) + at2(312, 90, 'Br', 34) + bd(232, 90, 312, 90, 1, 26) + arr(350, 90, 396, 90, C, 6) + [54, 130].map(y => at2(450, y, 'H', 34) + at2(530, y, 'Br', 34) + bd(450, y, 530, y, 1, 24)).join('') + N(95, 200, 'H–H 436') + N(272, 200, 'Br–Br 193') + N(490, 200, 'H–Br 366') },
  es: es('Pide que dibuje las estructuras y tache los enlaces antes de sumar. Relaciona con el hook: los enlaces O–H del agua son muy fuertes.', '«Productos menos reactivos» (E06) y contar mal los enlaces (E05).', 'Broken: 436 + 193 = 629. Formed: 2 × 366 = 732. ΔH = 629 − 732 = −103 kJ.')
});

/* ===================== CHEM-14.06 ===================== */
add('CHEM-14.06', {
  title: 'Two paths, the same ΔH',
  steps: [
    st('One step: C + O₂ → CO₂. The energy drops 393.5 kJ.', 'Does it matter how we get there?', 3),
    st('Two steps: first CO (−110.5), then CO₂ (−283.0). The total is the same: −393.5 kJ.', 'How is this like taking the stairs or the elevator?', 5),
    st('That is Hess\'s law: add the steps. If you reverse one, change its sign.', 'What is ΔH for CO₂ → CO + ½ O₂?')],
  draw: t => { const y0 = 60, y1 = 60 + 110.5 * .46, y2 = 60 + 393.5 * .46, a = t <= 1 ? ez(t, .15, .8) : 1, b = t > 1 ? ez(t, 1.1, 1.4) : 0, c = t > 1 ? ez(t, 1.5, 1.85) : 0, r = t > 2 ? ez(t, 2.2, 2.7) : 0;
    return arr(38, 270, 38, 20, F, 2.6) + tt(26, 150, 'energy', 21, 'm', 600).replace('<text', '<text transform="rotate(-90 26 150)"') + path(`M50 ${y0}H600`, 'none', 5) + L(150, y0 - 14, 'C + O₂', 'm', 800, F, 25) + path(`M50 ${y2}H600`, 'none', 5) + L(150, y2 + 32, 'CO₂', 'm', 800, F, 25) + arr(150, y0 + 3, 150, mx(y0 + 16, y2 - 3, a), RD, 8) + ap(t, .6, L(168, 160, '−393.5 kJ', 's', 800, RD, 25))
      + (b > 0 ? arr(400, y0 + 3, 400, mx(y0 + 14, y1 - 3, b), C, 8) + on(b, path(`M340 ${y1}H600`, 'none', 5) + L(530, y1 - 10, 'CO + ½ O₂', 'm', 800, F, 23) + L(386, y0 + 34, '−110.5', 'e', 800, BR, 24)) : '') + (c > 0 ? arr(400, y1 + 3, 400, mx(y1 + 14, y2 - 3, c), C, 8) + on(c, L(386, 190, '−283.0', 'e', 800, BR, 24)) : '') + (r > 0 ? arr(500, y2 - 3, 500, mx(y2 - 14, y1 + 3, r), BL, 8) + on(r, L(516, 190, '+283.0', 's', 800, '#3f6f92', 24)) : '') + (t > 1 && t <= 2 ? ap(t - 1, .85, N(450, y2 + 32, '−110.5 + (−283.0) = −393.5')) : t > 2 ? ap(t - 2, .6, N(470, y2 + 32, 'reverse: change the sign')) : ''); },
  mix: { cap: 'Subtracting a negative means adding: −(−74.8) = +74.8.', art: () => duo(M(160, 90, '−965.1 − (−74.8)', 26) + M(160, 150, '−1,039.9', 32, RD), M(160, 90, '−965.1 − (−74.8)', 26) + M(160, 150, '−890.3 kJ', 32), 'Losing a sign', 'Minus a minus = plus') },
  turn: { q: 'A → B is −50 kJ and B → C is +20 kJ. Draw the levels of B and C and find ΔH for A → C.', lines: 1, art: () => arr(60, 270, 60, 20, F, 2.6) + N(74, 34, 'energy (kJ)', 's') + [[0, 80], [-20, 120], [-40, 160], [-60, 200]].map(([e_, y]) => dash(60, y, 600, y, S, 2) + N(50, y + 7, String(e_).replace('-', '−'), 'e')).join('') + lvl(100, 80, 120, 'A') },
  es: es('Usa la imagen de un edificio: bajar por escaleras o elevador cambia el camino, no la altura. En el paso 3, tapa el signo y pide que lo diga.', '«El fuego da más porque está más caliente» (E02) y «−(−74.8) es −74.8» (E03).', 'B at −50, C at −30. ΔH for A → C = −50 + 20 = −30 kJ.')
});
}
