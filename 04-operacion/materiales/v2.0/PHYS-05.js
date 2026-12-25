/* Forth v2.0: animaciones y guías visuales de PHYS-05 Momentum and Impulse. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const cue = (x, y, f = W, r = 22) => circ(x, y, r, f, 3) + (f === W ? '' : circ(x, y, r * .45, W, 0));
const n0 = x => Math.round(x).toLocaleString('en-US');

/* ===================== PHYS-05.01 ===================== */
add('PHYS-05.01', {
  title: 'Mass times velocity',
  steps: [
    st('A fastball: 0.145 kg at 42 m/s. A bowling ball: 7.0 kg at 1.0 m/s.', 'Which one is harder to stop?'),
    st('p = m × v. Fastball: 6.1 kg·m/s. Bowling ball: 7.0 kg·m/s.', 'How can something so slow have more momentum?'),
    st('Momentum has a direction. To the right is positive; to the left, negative.', 'What is the momentum of a parked truck?')],
  dial: { label: 'speed of a 60. kg runner', min: 0, max: 10, step: .5, val: 8, fmt: v => `${v.toFixed(1)} m/s`, cap: 'Twice the speed, twice the momentum. At rest, p = 0.' },
  draw: (t, v) => scn(t, v,
    p => ground(0, 640, 130) + ground(0, 640, 250) + circ(40 + ((p * 3.2) % 1) * 560, 112, 9, W, 2.6, RD) + circ(80 + p * 60, 222, 26, F, 0) + dot(72 + p * 60, 212, 3, W) + dot(82 + p * 60, 208, 3, W) + N(620, 40, '0.145 kg at 42 m/s', 'e') + N(620, 176, '7.0 kg at 1.0 m/s', 'e'),
    p => [['fastball', '0.145 × 42', 6.1, RD, 70], ['bowling ball', '7.0 × 1.0', 7, F, 180]].map(([s, c, m, f, y], i) => ap(p, i * .3, L(30, y, s, 's', 800, F, 25) + N(300, y, c, 's') + rect(30, y + 14, m * 60 * ez(p, i * .3 + .1, i * .3 + .4), 40, f, 4, 2.6)) + ap(p, i * .3 + .4, L(44 + m * 60, y + 43, m.toFixed(1), 's', 800, F, 26))).join('') + N(620, 280, 'kg·m/s', 'e'),
    (p, w) => ground(0, 640, 200) + walk(200 + (w * p * 12) % 200, 198, 1.2, p * w * 2) + (w ? arr(200, 60, 200 + w * 26, 60, BL, 9) : '') + tag(450, 252, 330, `60. × ${w.toFixed(1)} = ${n0(60 * w)} kg·m/s`, BL, W, 25, 50) + N(190, 34, 'p', 'e') + ap(p, .3, N(620, 120, 'to the left: p < 0', 'e'))),
  mix: { cap: 'Something heavy at rest has zero momentum. A slow truck can have less than a bicycle.', art: () => { const g = s => ground(10, 310, 190) + car(30, 190, 1.5, BL) + walk(258, 188, .8, 1) + N(110, 66, 'at rest') + s; return duo(g(N(160, 226, 'the truck has more?')), g(N(110, 226, 'p = 0') + N(252, 226, 'p > 0')), 'Heavier = more', 'Mass × velocity'); } },
  turn: { q: 'Calculate the momentum of each one and draw its arrow. Which are negative?', lines: 1, art: () => ground(0, 640, 240) + walk(120, 238, 1, 1) + N(120, 110, '60. kg, 5.0 m/s →') + `<g transform="translate(420 238) scale(-1 1)">${car(-60, 0, 1.4, C)}</g>` + N(450, 110, '← 1,200 kg, 2.0 m/s') },
  es: es('Pide que apueste cuál de las dos bolas es más difícil de detener antes del paso 2.', '«Lo más pesado siempre tiene más» (E02) y «el signo no importa» (E03).', 'Runner: +300 kg·m/s. Car: −2,400 kg·m/s; its arrow points left and is 8 times longer.')
});

/* ===================== PHYS-05.02 ===================== */
const phone = (x, y, cs, sq = 0) => (cs ? rect(x - 34, y - 104 + sq, 68, 104 - sq, C, 14, 3) : '') + rect(x - 26, y - (cs ? 98 : 92), 52, cs ? 88 : 92, F, 7, 0) + rect(x - 21, y - (cs ? 90 : 84), 42, cs ? 70 : 74, SKY, 3, 0);
add('PHYS-05.02', {
  title: 'More time, less force',
  steps: [
    st('Two equal phones fall and land at 4.4 m/s. One has a soft case.', 'Do both have the same momentum when they land?'),
    st('Both stop, so Δp is the same: 0.88 kg·m/s. But the case squeezes, and the stop takes 5 times longer.', 'Which one feels the bigger force?', 5),
    st('F = Δp ÷ Δt: 880 N for the bare phone and 180 N with the case. The areas are equal.', 'What does the area under the curve mean?')],
  dial: { label: 'time to stop', min: 1, max: 10, step: .5, val: 5, fmt: v => `${v.toFixed(1)} ms`, cap: 'The same impulse, spread over more time: a smaller force.' },
  draw: (t, v) => t <= 2 ? (() => { const q = t <= 1 ? li(t, .05, .95) ** 2 : 1, s = t > 1 ? ez(t, 1.05, 1.6) : 0; return ground(60, 580, 250) + phone(190, mx(110, 248, q), 0) + phone(450, mx(110, 248, q), 1, s * 14) + N(190, 288, 'bare') + N(450, 288, 'soft case') + (t > 1 ? ap(t - 1, .3, L(300, 150, 'stops in', 'm', 700, F, 22) + L(300, 184, '1.0 ms', 'm', 800, RD, 27)) + ap(t - 1, .6, L(560, 150, 'stops in', 'm', 700, F, 22) + L(560, 184, '5.0 ms', 'm', 800, F, 27)) : ''); })()
    : (() => { const p = t - 2, X = m => 80 + m * 44, Y = f => 246 - f * .22, w = 880 / v; return gr(80, 246, 520, 232, 'time (ms)', 'force (N)') + rect(X(0), Y(880), 44, 880 * .22, RD, 0, 2.6).replace('/>', ' fill-opacity=".8"/>') + (v > 1 ? ap(p, .2, rect(X(0), Y(w), v * 44, w * .22, C, 0, 2.6).replace('/>', ' fill-opacity=".8"/>')) : '') + L(X(1) + 12, Y(880) + 24, 'bare: 880 N', 's', 800, RD, 24) + (v > 1 ? ap(p, .3, L(Math.max(X(1) + 12, X(v) + 12), Math.min(236, Y(w) + 8), `${v === 5 ? 'case: 180' : Math.round(w)} N`, 's', 800, BR, 24)) : '') + N(X(1), 273, '1') + (v > 1.5 && v < 9 ? N(X(v), 273, v % 1 ? v.toFixed(1) : v) : '') + ap(p, .5, N(610, 110, 'each area = 0.88 N·s', 'e')); })(),
  mix: { cap: 'The case doesn\'t change Δp. Both phones stop. It changes how long the stop takes.', art: () => duo(phone(100, 190, 0) + phone(226, 190, 1, 10) + ground(20, 300, 192) + N(160, 230, 'less Δp with the case?'), phone(100, 190, 0) + phone(226, 190, 1, 10) + ground(20, 300, 192) + N(160, 230, 'same Δp, more time'), 'Changes Δp', 'Changes Δt') },
  turn: { q: 'The bare hand stops a ball in 0.01 s with 500 N. A glove takes 0.05 s. Draw the rectangle for the glove and find its force.', lines: 1, art: () => gr(90, 244, 500, 224, 'time (s)', 'force (N)') + rect(90, 54, 80, 190, RD, 0, 2.6) + N(82, 62, '500', 'e') + [1, 2, 3, 4, 5].map(i => path(`M${90 + i * 80} 244v7`, 'none', 3) + (i < 5 ? N(90 + i * 80, 272, `0.0${i}`) : '')).join('') + dash(90, 206, 570, 206, S, 2) + N(82, 213, '100', 'e') },
  es: es('Pide que extienda la mano y atrape un objeto «cediendo» y sin ceder. Con el control, busca la fuerza para 10 ms.', '«La funda quita momentum» y «la funda hace que caiga más lento» (E02). 180 N es el valor redondeado de 176 N.', 'Same area: 500 × 0.01 = 5 N·s. With 0.05 s, F = 100 N: a rectangle five times wider and five times lower.')
});

/* ===================== PHYS-05.03 ===================== */
add('PHYS-05.03', {
  title: 'The total never changes',
  steps: [
    st('A 60. kg skater stands still on the ice with a 5.0 kg ball. Total momentum: zero.', 'What will happen when she throws the ball?', 3),
    st('The ball goes forward with +60. The skater goes backward with −60. The total is still zero.', 'Who goes faster?', 5),
    st('A rocket works the same way: gas goes back, and the rocket goes forward. No air needed.', 'What does the rocket push against?', 5)],
  dial: { label: 'speed of the ball', min: 0, max: 15, step: 1, val: 12, fmt: v => `${v} m/s`, cap: 'The skater always gets the same amount of momentum, in the opposite direction.' },
  draw: (t, v) => { const bars = (a, k) => path('M320 214V292', 'none', 3) + (a ? rect(320, 222, a * 2.4 * k, 26, BL, 2, 2.4) + rect(320 - a * 2.4 * k, 256, a * 2.4 * k, 26, C, 2, 2.4) + (k > .95 ? L(330 + a * 2.4, 243, `ball +${Math.round(a)}`, 's', 800, '#3f6f92', 23) + L(310 - a * 2.4, 277, `skater −${Math.round(a)}`, 'e', 800, BR, 23) : '') : '');
    const sk = (q, w) => path('M10 196H630', 'none', 4, BL) + fig(300 - q * w / 12 * 46, 192, 1.35, { la: [[16, -66], [q > .02 ? 34 : 20, -66]], ra: [[14, -62], [q > .02 ? 32 : 18, -60]] }) + circ(q > 0 ? Math.min(610, 346 + q * w * 21) : 336, 106, 13, BL, 3);
    return t <= 1 ? sk(0, 12) + N(320, 250, 'total: p = 0') : t <= 2 ? sk(li(t, 1.2, 2), 12) + bars(60, ez(t, 1.2, 1.5)) : v !== 12 ? sk(1, v) + bars(5 * v, 1) + N(110, 40, `skater: ${(5 * v / 60).toFixed(2)} m/s`) : (() => { const p = t - 2, x = 210 + ez(p, .1, 1) * 200; return `<rect width="640" height="300" fill="#22352d"/>` + Array.from({ length: 26 }, (_, i) => dot(rn(i) * 640, rn(i + 40) * 300, 2, W)).join('') + Array.from({ length: 14 }, (_, i) => { const u = (p * 3 + i / 14) % 1; return circ(x - 70 - u * 150, 150 + (rn(i) - .5) * 70 * u, 6 + u * 8, YE, 0).replace('/>', ` opacity="${(1 - u).toFixed(2)}"/>`); }).join('') + at(x, 150, path('M-60-26H40Q84-20 100 0Q84 20 40 26H-60Z', W, 3.5) + path('M-60-26L-84-50V-20M-60 26L-84 50V20', RD, 3) + circ(40, 0, 11, SKY, 3)) + arr(x + 116, 150, x + 176, 150, C, 8) + arr(x - 90, 230, x - 170, 230, YE, 7) + tt(x - 80, 238, 'gas', 23, 's', 800, W) + tt(x + 146, 126, 'rocket', 23, 'm', 800, W); })(); },
  mix: { cap: 'A total of zero doesn\'t mean that nothing moves. Two momenta can cancel.', art: () => { const g = s => path('M20 190H300', 'none', 4, BL) + fig(110, 188, 1, {}) + circ(220, 120, 13, BL, 3) + s; return duo(g(N(160, 226, 'p = 0: nobody moves?')), g(arr(90, 60, 40, 60, C, 6) + arr(236, 60, 286, 60, BL, 6) + N(160, 226, '−60 + 60 = 0')), 'Zero = at rest', 'Zero = they cancel'); } },
  turn: { q: 'Two skaters at rest push off: 50. kg and 75 kg. The first one moves at 3.0 m/s to the left. Draw both momentum arrows and find the other speed.', lines: 1, art: () => path('M20 220H620', 'none', 4, BL) + fig(260, 218, 1.4, { la: [[16, -64], [30, -64]] }) + `<g transform="translate(380 218) scale(-1 1)">${fig(0, 0, 1.55, { la: [[16, -64], [30, -64]], shirt: BL })}</g>` + N(230, 260, '50. kg') + N(410, 260, '75 kg') },
  es: es('Pide que defina el sistema: patinador + pelota. Con el control en 0, pregunta por qué nadie se mueve.', '«El cohete empuja el aire» y «si el total es cero, nada se mueve» (E02).', '−150 and +150 kg·m/s: equal arrows, opposite directions. 150 ÷ 75 = 2.0 m/s to the right.')
});

/* ===================== PHYS-05.04 ===================== */
add('PHYS-05.04', {
  title: 'Bounce or stick?',
  steps: [
    st('Elastic: a billiard ball hits an equal one head-on. The first stops, and the second leaves with all the speed.', 'Where did the momentum go?', 5),
    st('Inelastic: the cars stick together. 1,500 × 20. = 2,500 × 12: momentum is conserved.', 'Why is the final speed smaller?', 5),
    st('Kinetic energy isn\'t: 300,000 J before and 180,000 J after. The rest bent the metal.', 'Where did the other 120,000 J go?')],
  draw: t => scn(t, 0,
    p => { const h = p < .5; return `<rect x="20" y="70" width="600" height="110" rx="10" fill="#7aa58a"/>` + cue(h ? mx(60, 296, p / .5) : 296, 125) + cue(h ? 340 : mx(340, 580, (p - .5) / .5), 125, RD) + (h ? arr(60, 44, 160, 44, BL, 6) : arr(400, 44, 500, 44, RD, 6)) + M(320, 230, h ? 'before: p = mv' : 'after: p = mv', 27) + N(320, 268, 'momentum and kinetic energy are conserved'); },
    p => { const h = p < .45, x = h ? mx(30, 250, p / .45) : mx(250, 380, (p - .45) / .55); return ground(0, 640, 170) + car(x, 170, 1.15, C) + car(h ? 372 : x + 116, 170, 1, BL) + (h ? '' : p < .55 ? spark(x + 122, 120, 34) : '') + N(140, 40, h ? '1,500 kg, 20. m/s' : '2,500 kg, 12 m/s') + (h ? N(440, 40, '1,000 kg, parked') : '') + [['before', 30000], ['after', 30000]].map(([s, m], i) => i && h ? '' : L(150, 226 + i * 44, s, 'e', 800) + rect(164, 206 + i * 44, 300, 30, F, 3, 0) + L(476, 229 + i * 44, '30,000 kg·m/s', 's', 700, F, 21)).join(''); },
    p => [['before', 300, C], ['after', 180, C]].map(([s, e_, c], i) => ap(p, i * .25, L(120, 86 + i * 80, s, 'e', 800, F, 25) + rect(136, 58 + i * 80, e_ * 1.2 * ez(p, i * .25, i * .25 + .3), 44, c, 4, 2.6))).join('') + ap(p, .2, L(512, 88, '300,000 J', 's', 800, F, 23)) + ap(p, .5, rect(136 + 216, 138, 144, 44, '#f3d9d4', 4, 2.6, RD) + L(424, 168, 'lost: 120,000', 'm', 800, RD, 21).replace('font-size="21"', 'font-size="21"') + L(512, 168, '180,000 J', 's', 800, F, 23)) + ap(p, .7, N(320, 240, 'bent metal, heat and sound'))),
  mix: { cap: 'Momentum is conserved in every collision. Kinetic energy, only in elastic ones.', art: () => { const g = (a, b, c) => N(90, 60, 'p') + N(230, 60, 'KE') + bar(64, 200, 36, 110, F) + bar(112, 200, 36, 110, F) + bar(204, 200, 36, 110, C) + bar(252, 200, 36, b, c) + path('M30 200H290', 'none', 4); return duo(g(0, 110, RD) + N(160, 230, 'cars that stick'), g(0, 66, C) + N(160, 230, 'cars that stick'), 'Both conserved', 'Only p conserved'); } },
  turn: { q: 'A 2.0 kg cart at 3.0 m/s hits a 1.0 kg cart at rest, and they stick. Draw the momentum bars and find the final speed.', lines: 1, art: () => ground(20, 620, 130) + rect(80, 80, 110, 40, C, 4, 3) + rect(400, 86, 80, 34, BL, 4, 3) + [100, 170, 414, 466].map(x => circ(x, 120, 9, D, 0)).join('') + arr(200, 100, 270, 100, BL, 6) + N(135, 64, '2.0 kg') + N(440, 70, '1.0 kg') + N(60, 190, 'before', 's') + N(60, 250, 'after', 's') + rect(150, 166, 440, 34, 'none', 4, 2.4, GR) + rect(150, 226, 440, 34, 'none', 4, 2.4, GR) },
  es: es('Haz dos preguntas en cada choque: «¿se conserva p?» (siempre) y «¿se conserva KE?» (depende).', '«La energía cinética siempre se conserva» y «si se pegan, se detienen» (E02).', 'Before: 6.0 kg·m/s. After: 6.0 kg·m/s. 6.0 ÷ 3.0 = 2.0 m/s.')
});

/* ===================== PHYS-05.05 ===================== */
add('PHYS-05.05', {
  title: 'Two directions, two sums',
  steps: [
    st('A car goes east with 18,000 kg·m/s and a van goes north with 18,000 kg·m/s.', 'Which way will they go after the crash?'),
    st('Each direction is conserved separately: 18,000 east and 18,000 north, before and after.', 'Does the van have any momentum to the east before?'),
    st('Together: √(18,000² + 18,000²) = 25,500 kg·m/s at 45°. Divided by 2,700 kg: 9.4 m/s.', 'Why isn\'t it 36,000?')],
  dial: { label: 'momentum of the van (thousands)', min: 0, max: 30, step: 2, val: 18, fmt: v => `${v},000`.replace('0,000', v ? `${v},000` : '0'), cap: 'More momentum to the north turns the final path toward the north.' },
  draw: (t, v) => { const cx = 210, cy = 172, u = 5.4, q = t <= 1 ? li(t, 0, .95) : 1, r = t > 1 ? li(t, 1.1, 2) : 0, th = Math.atan2(v, 18), sz = t > 2 ? 1 : 0, top = (x, y, c, a, k = 1) => at(x, y, rect(-34 * k, -17, 68 * k, 34, c, 8, 3) + rect(6 * k, -12, 14, 24, SKY, 3, 2), a); const d = t > 2 ? 70 : r * 90, X = cx + d * Math.cos(th), Y = cy - d * Math.sin(th);
    return `<rect x="0" y="${cy - 34}" width="420" height="68" fill="${SS}"/><rect x="${cx - 34}" y="0" width="68" height="300" fill="${SS}"/>` + (q < 1 ? top(mx(40, cx - 34, q), cy, C, 0) + top(cx, mx(330, cy + 40, q), BL, -90, 1.15) : dash(cx, cy, X, Y, F, 3) + top(X - 14, Y + 8, C, -th * 57.3 + 8) + top(X + 14, Y - 8, BL, -th * 57.3 - 20, 1.1))
      + (t > 1 ? at(0, 0, arr(460, 230, 460 + 18 * u, 230, C, 6) + (v ? arr(460 + 18 * u, 230, 460 + 18 * u, 230 - v * u, BL, 6) : '') + L(508, 258, '18,000', 'm', 800, BR, 22) + (v > 5 ? L(566, 230 - v * u / 2 + 8, `${v}k`, 's', 800, '#3f6f92', 22) : '')) : N(520, 120, 'car: east') + N(520, 156, 'van: north')) + (t > 2 ? arr(460, 230, 460 + 18 * u, 230 - v * u, RD, 7) + L(600, 34, `p = ${n0(Math.hypot(18, v) * 10) === '255' ? '25,500' : n0(Math.hypot(18000, v * 1000) / 100) + '00'}`.replace(/^p = (\d+)(\d)00$/, (m, a, b) => 'p = ' + (+(a + b) * 100).toLocaleString('en-US')), 'e', 800, RD, 26) + L(600, 284, `${(Math.hypot(18000, v * 1000) / 2700).toFixed(1)} m/s at ${Math.round(th * 57.3)}°`, 'e', 800, F, 24) : ''); },
  mix: { cap: 'Don\'t add x and y as plain numbers. Use Pythagoras.', art: () => { const g = s => arr(70, 190, 200, 190, C, 7) + arr(200, 190, 200, 60, BL, 7) + N(135, 220, '6') + N(214, 130, '8', 's') + s; return duo(g(L(90, 90, '14 ?', 'm', 800, RD, 30)), g(arr(70, 190, 198, 64, RD, 7) + L(100, 110, '10', 'm', 800, RD, 30)), '6 + 8', '√(6² + 8²)'); } },
  turn: { q: 'A puck at rest breaks into three pieces. Two are drawn. Draw the momentum of the third one.', lines: 1, art: () => ring(320, 150, 128, S, 2) + dot(320, 150, 10) + arr(320, 150, 420, 150, C, 7) + arr(320, 150, 320, 50, BL, 7) + N(400, 184, '4 kg·m/s') + N(336, 62, '4 kg·m/s', 's') },
  es: es('Pide que señale hacia dónde saldrán los autos antes del paso 2. Con el control, busca el ángulo cuando p del norte es 0 y 30,000.', '«Sumo 6 + 8 = 14» (E06) y «si iba en x, no puede haber nada en y» (E02).', 'It points down and to the left, at 45°, with size √(4² + 4²) = 5.7 kg·m/s, so that the total is zero.')
});
}
