/* Forth v2.0: animaciones y guías visuales de CHEM-13 Gases. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const gauge = (x, y, p, s) => circ(x, y, 36, W, 4) + [-120, -60, 0, 60, 120].map(a => at(x, y, path('M0-30v-6', 'none', 2.6), a)).join('') + at(x, y, path('M0 6V-26', 'none', 4.5, RD), -120 + 240 * cl(p)) + dot(x, y, 5) + (s ? N(x, y + 62, s) : '');

/* ===================== CHEM-13.01 ===================== */
add('CHEM-13.01', {
  title: 'Pressure is made of tiny hits',
  steps: [
    st('Gas particles move in straight lines and never stop. Each hit pushes on the wall.', 'What would you feel if you were the wall?'),
    st('More particles in the same space: more hits, more pressure.', 'What happens when you pump a tire?'),
    st('Hotter: the particles move faster. They hit more often and harder.', 'Did the particles get bigger?')],
  draw: t => { const k = t <= 1 ? 0 : t <= 2 ? 1 : 2, n = k === 1 ? 24 : 12, sp = k === 2 ? 5 : 2, P = [.3, .62, .62][k]; return box(60, 40, 320, 200, '#f4f9fa') + gas(n, 60, 40, 320, 200, t, (x, y, i) => (k === 2 ? path(`M${x - 22} ${y - 8}h14M${x - 24} ${y}h14M${x - 22} ${y + 8}h14`, 'none', 2, S) : '') + circ(x, y, 9, k === 2 ? RD : C, 2), 9, sp) + gauge(500, 110, P, 'pressure') + M(500, 222, ['low', 'more hits', 'harder hits'][k], 27, BR) + (k === 2 ? flame(220, 296, .72) : '') + N(k === 2 ? 340 : 220, 276, ['12 particles', '24 particles', '12 particles'][k]); },
  mix: { cap: 'Heating makes the particles faster, not bigger.', art: () => duo(box(40, 50, 240, 160) + [[90, 100], [170, 90], [230, 150], [110, 170]].map(([x, y]) => circ(x, y, 27, RD, 2.6)).join(''), box(40, 50, 240, 160) + [[90, 100], [170, 90], [230, 150], [110, 170]].map(([x, y]) => circ(x, y, 10, RD, 2.4) + path(`M${x - 34} ${y - 6}h18M${x - 36} ${y + 5}h18`, 'none', 2.6)).join(''), 'Bigger particles', 'Faster particles') },
  turn: { q: 'A sealed chip bag goes from the ground to an airplane. Draw the second bag and arrows for the pressure inside and outside.', lines: 1, art: () => [[160, 'ground: 1.0 atm'], [480, 'cabin: 0.75 atm']].map(([x, s], i) => (i ? dash(x - 70, 60, x + 70, 60, GR, 2.4) + dash(x + 70, 60, x + 70, 210, GR, 2.4) + dash(x + 70, 210, x - 70, 210, GR, 2.4) + dash(x - 70, 210, x - 70, 60, GR, 2.4) : path(`M${x - 60} 56l12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10Q${x + 74} 130 ${x + 60} 210l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8Q${x - 74} 130 ${x - 60} 56Z`, RD, 3)) + N(x, 256, s)).join('') + arr(256, 134, 376, 134, C, 6) },
  es: es('Pide que siga una sola partícula y cuente sus choques durante cinco segundos en cada paso.', '«Las partículas crecen con el calor» y «entró aire a la bolsa» (E02).', 'The second bag is puffed up. The inside arrows are longer than the outside ones, because the cabin pressure is lower.')
});

/* ===================== CHEM-13.02 ===================== */
add('CHEM-13.02', {
  title: 'Three laws, one piston',
  steps: [
    st('Boyle: squeeze the gas at constant temperature. Half the volume, twice the pressure.', 'What stays constant here?'),
    st('Charles: heat it at constant pressure. The gas expands: twice the kelvins, twice the volume.', 'Why does the piston go up?'),
    st('Gay-Lussac: heat it in a rigid container. The volume can\'t change, so the pressure goes up.', 'What happens to a tire on a cold morning?')],
  draw: t => scn(t, 0, ...[0, 1, 2].map(k => p => { const q = ez(p, .15, .85), lv = [mx(.8, .4, q), mx(.4, .8, q), .55][k], sp = [2, mx(2, 4, q), mx(2, 5, q)][k], P = [mx(.3, .7, q), .4, mx(.3, .75, q)][k]; return piston(60, 40, 190, 200, lv) + gas(14, 62, 40 + 200 * (1 - lv), 186, 200 * lv - 2, p, k ? (q > .5 ? RD : C) : C, 8, sp) + (k === 2 ? path('M46 124h14M250 124h14', 'none', 8, RD) : '') + (k ? flame(155, 298, .8) : arr(155, 0, 155, mx(24, 60, q), RD, 7).slice(0, 0)) + M(155, k ? 0 : 280, k ? '' : 'T constant', 24) + gauge(330, 90, P, 'P')
    + at(0, -14, gr(430, 230, 190, 180, ['V', 'T (K)', 'T (K)'][k], ['P', 'V', 'P'][k]) + (k === 0 ? curve(u => 1 / (.35 + u), u => 440 + u * 150, y => 226 - y * 50, 1, S, 4) + dot(440 + mx(1, .325, q) * 150, 226 - 50 / (.35 + mx(1, .325, q)), 10, C) : dash(430, 230, 610, 80, S, 4) + dot(430 + mx(.42, .84, q) * 180, 230 - mx(.42, .84, q) * 150, 10, C))) + tag(490, 280, 270, ['P₁V₁ = P₂V₂', 'V₁/T₁ = V₂/T₂', 'P₁/T₁ = P₂/T₂'][k], F, I, 24, 38); })),
  mix: { cap: 'Celsius doesn\'t work here. From 10 °C to 20 °C, the kelvins only go from 283 to 293.', art: () => { const g = (a, b, c) => bar(100, 210, 70, a, S) + bar(220, 210, 70, b, c) + path('M50 210H270', 'none', 4); return duo(g(60, 120, RD) + N(100, 236, '10 °C') + N(220, 236, '20 °C'), g(116, 120, C) + N(100, 236, '283 K') + N(220, 236, '293 K'), 'Twice as hot?', 'Only 4% more'); } },
  turn: { q: 'The gas is squeezed to one half of its volume at constant temperature. Draw the particles and write the new pressure.', lines: 1, art: () => piston(80, 50, 170, 190, .8) + Array.from({ length: 8 }, (_, i) => circ(110 + (i % 4) * 36 + rn(i) * 8, 116 + (i / 4 | 0) * 66, 8, C, 2)).join('') + arr(280, 140, 360, 140, C, 6) + piston(390, 50, 170, 190, .4) + N(165, 272, '1.0 atm') + N(475, 272, '______ atm') },
  es: es('En cada paso, haz primero la pregunta «¿qué se queda constante?». Relaciona el paso 3 con las llantas frías del hook.', '«De 10 a 20 °C se duplica la presión» (E04) y «al enfriarse, las moléculas se encogen» (E02).', 'The same 8 particles, closer together. New pressure: 2.0 atm.')
});

/* ===================== CHEM-13.03 ===================== */
const wb = (x, y, r, k = 1) => at(x, y, `<path d="M0-${r}C${r * 1.05}-${r} ${r} ${r * .5} ${r * .12} ${r * 1.1}H-${r * .12}C-${r} ${r * .5}-${r * 1.05}-${r} 0-${r}Z" fill="#e3b58f" stroke="${F}" stroke-width="3"/>` + path(`M0 ${r * 1.1}v22`, 'none', 2.4) + rect(-9, r * 1.1 + 22, 18, 14, F, 2, 0));
add('CHEM-13.03', {
  title: 'A balloon goes up',
  steps: [
    st('On the ground: 2.00 m³ of gas at 1.00 atm and 293 K. The balloon looks almost empty.', 'What will happen to it higher up?', 3),
    st('Going up, the pressure drops a lot, so the gas expands. The cold shrinks it a little.', 'Which change wins, pressure or temperature?', 5),
    st('At 30 km: P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂ gives 152 m³. It is 76 times bigger.', 'What would happen if gas leaked out?')],
  draw: t => { const q = t <= 1 ? 0 : t <= 2 ? ez(t, 1.05, 1.9) : 1, h = 30 * q, r = mx(17, 72, q ** 1.6); return `<rect x="0" y="0" width="300" height="272" fill="${SKY}"/><rect x="0" y="0" width="300" height="272" fill="${BL}" opacity="${(q * .55).toFixed(2)}"/>` + ground(0, 300, 272) + wb(150, mx(214, 104, q), r) + N(20, 34, `${Math.round(h)} km`, 's')
      + (t <= 2 ? [['P', (1 * .01 ** q).toFixed(2) + ' atm', .01 ** q], ['T', `${Math.round(mx(293, 223, q))} K`, mx(1, .76, q)], ['V', `${Math.round(2 * 76.1 ** q)} m³`, 76.1 ** q / 76]].map(([s, v, f], i) => L(336, 74 + i * 74, s, 's', 800, F, 27) + rect(372, 50 + i * 74, 130, 32, W, 4, 2.4) + rect(372, 50 + i * 74, Math.max(3, 130 * f), 32, [RD, BL, C][i], 4, 2.4) + L(514, 75 + i * 74, v, 's', 700)).join('')
        : ap(t - 2, 0, L(470, 60, 'V₂ = P₁V₁T₂ ÷ (T₁P₂)', 'm', 800, F, 25)) + ap(t - 2, .25, N(470, 112, '1.00 × 2.00 × 223') + path('M370 126H570', 'none', 3) + N(470, 154, '293 × 0.0100')) + ap(t - 2, .6, tag(470, 216, 200, '152 m³', C, W, 32, 60))); },
  mix: { cap: 'Up high it is cold, but the balloon still grows. The pressure falls 100 times; the kelvins, only 24%.', art: () => duo(wb(90, 110, 40) + arr(150, 110, 190, 110, RD, 5) + wb(236, 110, 20) + N(160, 230, 'cold → shrinks?'), wb(70, 110, 20) + arr(106, 110, 146, 110, F, 5) + wb(222, 106, 62) + N(160, 230, 'low pressure wins'), 'Only looking at T', 'Looking at P and T') },
  turn: { q: 'Two balloons have the same T and P. A has 1 mol and B has 2 mol. Draw B and write its volume.', lines: 2, art: () => wb(170, 110, 52) + N(170, 236, 'A: 1 mol') + M(170, 276, '24 L', 25) + dash(330, 20, 330, 280, S, 2.4) + N(480, 236, 'B: 2 mol') + M(480, 276, '______ L', 25) },
  es: es('Detén el paso 2 a la mitad y pregunta qué cambia más: la presión o la temperatura. El tamaño dibujado sigue el diámetro aproximado, no el volumen.', '«Arriba hace frío, entonces se encoge» (E02) y usar °C (E04).', 'B is bigger: twice the volume, 48 L. (The width grows only about 1.26 times.)')
});

/* ===================== CHEM-13.04 ===================== */
add('CHEM-13.04', {
  title: 'Four quantities, one equation',
  steps: [
    st('A party balloon: 0.500 mol of helium at 22 °C and 1.00 atm. What is its volume?', 'Which quantities do you know?'),
    st('PV = nRT, so V = nRT ÷ P = 0.500 × 0.0821 × 295 ÷ 1.00 = 12.1 L.', 'Why did we write 295 and not 22?'),
    st('Change one quantity and the volume answers. More moles or higher T: bigger. More P: smaller.', 'What would double the volume?')],
  dial: { label: 'moles of helium', min: .1, max: 1, step: .1, val: .5, fmt: v => `${v.toFixed(1)} mol`, cap: 'At the same T and P, volume and moles go up together.' },
  draw: (t, v) => { const V = v * .0821 * 295, r = 34 * Math.cbrt(V / 4); return wb(150, 130, t <= 2 ? 34 * Math.cbrt(3.03) : r) + (t <= 2 ? '' : gas(Math.round(v * 24), 150 - r * .62, 130 - r * .7, r * 1.24, r * 1.3, t, F, 4)) + (t <= 1 ? [['n', '0.500 mol'], ['T', '22 °C = 295 K'], ['P', '1.00 atm'], ['V', '?']].map(([a, b], i) => ap(t, .05 + i * .18, tag(350, 48 + i * 62, 54, a, i === 3 ? RD : F, W, 27, 46) + L(394, 57 + i * 62, b, 's', 700, F, 26))).join('')
      : t <= 2 ? calc(t - 1, 450, 60, [['PV = nRT', 0], ['V = nRT ÷ P', .2], ['0.500 × 0.0821 × 295 ÷ 1.00', .4]], 56, 25) + ap(t - 1, .7, tag(450, 226, 190, '12.1 L', C, W, 34, 62))
      : M(460, 60, `V = ${V.toFixed(1)} L`, 36, BR) + [['n ↑', 'V ↑', C], ['T ↑', 'V ↑', C], ['P ↑', 'V ↓', BL]].map(([a, b, c], i) => ap(t - 2, .1 + i * .2, L(400, 124 + i * 54, a, 'm', 800, F, 28) + arr(440, 115 + i * 54, 490, 115 + i * 54, c, 5) + L(530, 124 + i * 54, b, 'm', 800, F, 28))).join('')) + N(150, 284, t <= 2 ? 'helium' : `${v.toFixed(1)} mol of helium`); },
  mix: { cap: 'R goes with your units: 0.0821 with atm, 8.314 with kPa.', art: () => duo(M(160, 90, 'P = 101.3 kPa', 27) + M(160, 150, 'R = 0.0821', 27, RD) + N(160, 206, 'V is 100 times too small'), M(160, 90, 'P = 101.3 kPa', 27) + M(160, 150, 'R = 8.314', 27) + N(160, 206, 'the units match'), 'Always 0.0821', 'Matching the units') },
  turn: { q: 'Which equation would you use, PV = nRT or the combined law? Write it under each case.', lines: 1, art: () => rect(20, 30, 290, 150, SS, 10, 2.4) + rect(330, 30, 290, 150, SS, 10, 2.4) + N(165, 74, '2.0 mol of O₂ at 300 K') + N(165, 104, 'and 1.5 atm.') + N(165, 146, 'V = ?') + N(475, 74, 'A tire: 2.4 atm at 298 K.') + N(475, 104, 'Then it cools to 263 K.') + N(475, 146, 'P = ?') + path('M50 232H280M360 232H590', 'none', 2.4) },
  es: es('Pide que haga siempre la lista P, V, n, T antes de escribir la ecuación. Con el control, pide que calcule el volumen de 1.0 mol.', '«R siempre es 0.0821» (E04) y «uso los gramos como n» (E08).', 'A: PV = nRT (one moment, with moles). B: combined law, before and after; V and n cancel: P₂ = 2.1 atm.')
});

/* ===================== CHEM-13.05 ===================== */
add('CHEM-13.05', {
  title: 'Each gas pushes on its own',
  steps: [
    st('Oxygen alone: 0.21 atm. Nitrogen alone in the same box: 0.79 atm.', 'What will the pressure be if we mix them?'),
    st('Together, each gas still pushes the same. The pressures add up: 0.21 + 0.79 = 1.00 atm.', 'Does nitrogen block the oxygen?'),
    st('On Everest, the total is only 0.33 atm. It is still 21% oxygen, but only 0.07 atm of it.', 'Is there a smaller percent of oxygen up there?')],
  dial: { label: 'total air pressure', min: .3, max: 1, step: .01, val: .33, fmt: v => `${v.toFixed(2)} atm`, cap: 'The percent stays at 21%. What changes is how much oxygen there is.' },
  draw: (t, v) => { const mixd = (x, w, P, tt_) => { const n = Math.round(P * 34); return box(x, 40, w, 170, '#f4f9fa') + gas(n, x, 40, w, 170, tt_, (X, Y, i) => circ(X, Y, 9, i * 21 % 100 < 21 ? RD : BL, 2), 9, 2); };
    return scn(t, v,
      p => [['O₂', 7, RD, '0.21 atm', 40], ['N₂', 27, BL, '0.79 atm', 350]].map(([s, n, c, a, x], i) => ap(p, i * .3, box(x, 40, 250, 170, '#f4f9fa') + gas(n, x, 40, 250, 170, p, c, 9, 2) + L(x + 125, 246, `${s}: ${a}`, 'm', 800, F, 27))).join(''),
      p => box(40, 40, 250, 170, '#f4f9fa') + gas(7, 40, 40, 250, 170, p, RD, 9, 2) + gas(27, 40, 40, 250, 170, p + 3, BL, 9, 2) + rect(360, 40 + 170 * .79, 90, 170 * .21 * ez(p, .1, .3), RD, 0, 2.6) + rect(360, 40 + 170 * .79 * (1 - ez(p, .3, .6)), 90, 170 * .79 * ez(p, .3, .6), BL, 0, 2.6) + ap(p, .2, L(466, 202, '0.21', 's', 800, F, 25)) + ap(p, .5, L(466, 118, '0.79', 's', 800, F, 25)) + ap(p, .65, M(440, 256, 'total: 1.00 atm', 27, BR)) + N(165, 246, 'air'),
      (p, w) => mixd(40, 250, w, p) + N(165, 246, w === .33 ? 'top of Everest' : 'air') + rect(360, 40, 90, 170, 'none', 0, 2, GR) + rect(360, 210 - 170 * w, 90, 170 * w, BL, 0, 2.6) + rect(360, 210 - 170 * w * .21, 90, 170 * w * .21, RD, 0, 2.6) + L(466, 216 - 170 * w, `${w.toFixed(2)} total`, 's', 800, F, 24) + L(466, 218, `O₂: ${(w * .21).toFixed(2)}`, 's', 800, RD, 24) + N(450, 252, `0.21 × ${w.toFixed(2)}`)); },
  mix: { cap: 'On a mountain, the percent of oxygen is the same. There are fewer molecules of every gas.', art: () => { const g = (n, o) => box(40, 40, 240, 160) + Array.from({ length: n }, (_, i) => circ(66 + (i % 6) * 38, 66 + (i / 6 | 0) * 36, 11, i % 5 === 0 && o || (!o && i === 7) ? RD : BL, 2)).join(''); return duo(g(24, 0) + N(160, 236, 'fewer red ones only?'), g(10, 1) + N(160, 236, 'fewer of everything'), 'Lower percent', 'Lower pressure'); } },
  turn: { q: 'A tank has He at 2.0 atm, O₂ at 1.0 atm and N₂ at 1.5 atm. Stack the bars and write the total.', lines: 1, art: () => gr(120, 244, 440, 226, '', 'atm') + [1, 2, 3, 4, 5].map(i => dash(120, 244 - i * 38, 540, 244 - i * 38, S, 2) + N(110, 251 - i * 38, i, 'e')).join('') + N(200, 272, 'He') + N(290, 272, 'O₂') + N(380, 272, 'N₂') + N(480, 272, 'total') + bar(200, 244, 60, 76, YE) },
  es: es('Antes del paso 3, pregunta «¿hay menos porcentaje de oxígeno en la montaña?». Con el control, compara la playa (1.00) con el Everest (0.33).', '«Arriba hay menos porcentaje de oxígeno» y «el gas más pesado empuja más» (E02).', 'Bars at 2.0, 1.0 and 1.5; stacked total: 4.5 atm.')
});

/* ===================== CHEM-13.06 ===================== */
add('CHEM-13.06', {
  title: 'Small, fast and out the door',
  steps: [
    st('Same temperature, same average energy. The light particles (He) move faster than the heavy ones (N₂).', 'Which one will find the hole first?'),
    st('Effusion: gas escapes through a tiny hole. Helium gets out 2.65 times faster than nitrogen.', 'Why does a helium balloon end up on the floor?', 5),
    st('Graham\'s law: √(28.02 ÷ 4.00) = 2.65. Helium is 7 times lighter, but not 7 times faster.', 'What does the square root change?')],
  draw: t => scn(t, 0,
    p => box(50, 40, 540, 190, '#f4f9fa') + gas(9, 50, 40, 540, 190, p, YE, 8, 5) + gas(9, 50, 40, 540, 190, p + 9, (x, y) => N2(x, y, x, .9), 18, 1.9) + circ(200, 262, 9, YE, 2.2) + L(218, 270, 'He: fast', 's') + N2(380, 262, 0, .9) + L(408, 270, 'N₂: slower', 's'),
    p => { const a = Math.round(13 * ez(p, .05, 1)), b = Math.round(5 * ez(p, .05, 1)); return box(30, 40, 280, 190, '#f4f9fa') + rect(306, 124, 12, 24, W, 0, 0) + path('M310 40V122M310 150V230', 'none', 7) + box(310, 40, 280, 190, 'none') + gas(14 - a, 30, 40, 274, 190, p, YE, 8, 5) + gas(14 - b, 30, 40, 274, 190, p + 9, (x, y) => N2(x, y, x, .85), 17, 1.9) + gas(a, 318, 40, 270, 190, p + 3, YE, 8, 5) + gas(b, 318, 40, 270, 190, p + 5, (x, y) => N2(x, y, x, .85), 17, 1.9) + M(450, 270, `He: ${a}    N₂: ${b}`, 27); },
    p => calc(p, 320, 60, [['rate He ÷ rate N₂ = √(M of N₂ ÷ M of He)', 0], ['√(28.02 ÷ 4.00) = √7.005', .25]], 48, 26) + ap(p, .5, rect(120, 142, 86, 34, BL, 4, 2.6) + rect(120, 188, 86 * 2.65, 34, YE, 4, 2.6) + N(110, 167, 'N₂', 'e') + N(110, 213, 'He', 'e') + L(220, 168, '1', 's', 800, F, 25) + L(362, 214, '2.65', 's', 800, F, 25)) + ap(p, .7, N(320, 268, '7 times lighter → 2.65 times faster'))),
  mix: { cap: 'Seven times lighter isn\'t seven times faster. Don\'t forget the square root.', art: () => duo(M(160, 90, '28.02 ÷ 4.00', 28) + M(160, 150, '7 times faster', 28, RD), M(160, 90, '√(28.02 ÷ 4.00)', 28) + M(160, 150, '2.65 times faster', 28), 'No square root', 'With the square root') },
  turn: { q: 'H₂ is 2.02 g/mol and O₂ is 32.00 g/mol. Which effuses faster, and how many times? Draw particles on the right side.', lines: 1, art: () => box(30, 40, 280, 180) + box(320, 40, 290, 180) + rect(304, 118, 22, 24, W, 0, 0) + [0, 1, 2, 3].map(i => H2(70 + (i % 2) * 130, 76 + (i / 2 | 0) * 90, i * 40, 1.2) + O2(130 + (i % 2) * 110, 110 + (i / 2 | 0) * 70, i * 60, 1.1)).join('') + N(170, 254, 'start') + N(465, 254, 'after a while') },
  es: es('En el paso 1, pide que siga una partícula de cada tipo. En el paso 2, detén a la mitad y compara los conteos.', '«Siete veces más ligero, siete veces más rápido» (E08) y «el nudo se aflojó» (E02).', 'H₂ effuses faster: √(32.00 ÷ 2.02) = 3.98, about 4 times. Draw about 4 H₂ for each O₂.')
});
}
