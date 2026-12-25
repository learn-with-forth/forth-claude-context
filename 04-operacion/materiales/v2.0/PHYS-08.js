/* Forth v2.0: animaciones y guías visuales de PHYS-08 Oscillations. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
/* Masa con resorte sobre una mesa: x = desplazamiento en pantalla; mitad en X0. */
const msp = (x, o = {}) => { const { X0 = 300, y = 170, w = 56, f = C, s = '' } = o; return path(`M60 ${y - 70}V${y}H${o.end || 540}`, 'none', 7) + spring(64, y - w / 2, X0 + x - w / 2, y - w / 2, 10, 13, F, 4) + rect(X0 + x - w / 2, y - w - 2, w, w, f, 4, 3) + (s ? tt(X0 + x, y - w / 2 + 7, s, 22, 'm', 800, W) : ''); };
/* Péndulo: ángulo a en radianes */
const pend = (x, y, Lp, a, r = 16, f = C) => path(`M${x - 34} ${y}h68`, 'none', 6) + path(`M${x} ${y}L${(x + Lp * Math.sin(a)).toFixed(1)} ${(y + Lp * Math.cos(a)).toFixed(1)}`, 'none', 3.5) + circ(x + Lp * Math.sin(a), y + Lp * Math.cos(a), r, f, 3);

/* ===================== PHYS-08.01 ===================== */
add('PHYS-08.01', {
  title: 'Always pulled back to the middle',
  steps: [
    st('Pull the mass and let go. The spring pulls it back to the middle, but it goes past.', 'Why doesn\'t it stop in the middle?', 5),
    st('At the ends: maximum force, zero speed. In the middle: zero force, maximum speed.', 'Where does it change direction?', 6),
    st('One full round trip is a cycle. Its time is the period, T. The amplitude, A, goes from the middle to one end.', 'How far does the mass travel in one cycle?', 6)],
  draw: t => { const p = t <= 1 ? t : t - (t <= 2 ? 1 : 2), a = 90, w = t <= 1 ? 1 : 2, c = Math.cos(p * 6.283 * w), s = -Math.sin(p * 6.283 * w), x = a * c; return t <= 2 ? msp(x) + dash(300, 60, 300, 180, GR, 2.6) + N(300, 204, 'middle') + (t > 1 ? (Math.abs(c) > .12 ? arr(300 + x, 86, 300 + x - 74 * c, 86, RD, 7) : dot(300 + x, 86, 6, RD)) + (Math.abs(s) > .12 ? arr(300 + x, 54, 300 + x + 74 * s, 54, BL, 7) : dot(300 + x, 54, 6, BL)) + L(560, 62, 'speed', 'm', 800, '#3f6f92', 24) + L(560, 94, 'force', 'm', 800, RD, 24) + N(320, 262, Math.abs(c) > .9 ? 'end: biggest force, v = 0' : Math.abs(c) < .3 ? 'middle: F = 0, fastest' : '') : N(320, 262, 'it goes past the middle'))
      : msp(x, { y: 110, end: 480, w: 46 }) + gr(80, 226, 520, 72, 't', 'x').replace('</text>', '</text>') + dash(80, 226, 590, 226, S, 0.1) + line(Array.from({ length: Math.max(2, Math.round(80 * p)) }, (_, i) => [80 + i / 80 * 480, 226 - 44 * Math.cos(i / 80 * 6.283 * 2)]), C, 5) + ap(p, .5, dim(80, 282, 320, 282) + N(200, 262 + 14, 'T').replace('276', '276')) + ap(p, .75, dim(320, 182, 320, 226) + N(334, 176, 'A', 's')); },
  mix: { cap: 'The amplitude goes from the middle to one end, not from end to end.', art: () => { const g = s => dash(160, 50, 160, 150, GR, 2.6) + rect(50, 94, 40, 40, 'none', 3, 2.4, GR) + rect(230, 94, 40, 40, C, 3, 3) + path('M30 138H290', 'none', 5) + s; return duo(g(dim(70, 176, 250, 176, RD) + N(160, 210, 'A?')), g(dim(160, 176, 250, 176) + N(205, 210, 'A')), 'End to end', 'Middle to end'); } },
  turn: { q: 'Mark the amplitude and the period on the graph. What is the frequency?', lines: 1, art: () => arr(80, 150, 600, 150, F, 2.6) + arr(80, 270, 80, 30, F, 2.6) + N(92, 40, 'x (cm)', 's') + N(600, 180, 't (s)', 'e') + line(Array.from({ length: 100 }, (_, i) => [80 + i * 4.8, 150 - 80 * Math.cos(i / 99 * 6.283 * 3)]), C, 6) + [[70, '4'], [230, '−4']].map(([y, s]) => N(70, y + 7, s, 'e') + dash(80, y, 560, y, S, 2)).join('') + [.8, 1.6, 2.4].map((s, i) => N(240 + i * 160 + (i === 2 ? -6 : 0), 262, s.toFixed(1)) + dash(240 + i * 158, 70, 240 + i * 158, 240, S, 1.8)).join('') },
  es: es('Pide que narre el movimiento como comentarista: «aquí va rápido, aquí se detiene». En el paso 2, detén en un extremo y en el centro.', '«En el centro se detiene» (E02) e «ir de un lado al otro es un ciclo» (E05).', 'A = 4 cm. T = 0.80 s. f = 1 ÷ 0.80 = 1.25 Hz.')
});

/* ===================== PHYS-08.02 ===================== */
add('PHYS-08.02', {
  title: 'What changes the rhythm?',
  steps: [
    st('Same spring: the bigger mass goes back and forth more slowly. With 4 times the mass, T is 2 times longer.', 'Why not 4 times longer?', 7),
    st('Pull it farther: it moves faster too, so the period stays the same.', 'Which one finishes a cycle first?', 7),
    st('T = 2π√(m ÷ k). For 0.50 kg and 200. N/m: 0.31 s.', 'What would a stiffer spring do?')],
  dial: { label: 'mass', min: .1, max: 2, step: .1, val: .5, fmt: v => `${v.toFixed(1)} kg`, cap: 'T grows with the square root of the mass: the curve bends.' },
  draw: (t, v) => { if (t <= 2) { const k = t <= 1, p = k ? t : t - 1, c1 = Math.cos(p * 6.283 * 4), c2 = Math.cos(p * 6.283 * (k ? 2 : 4)); return msp((k ? 60 : 36) * c1, { y: 126, w: 40, s: '1', end: 470 }) + msp((k ? 60 : 88) * c2, { y: 256, w: k ? 62 : 40, s: k ? '4' : '1', f: BL, end: 470 }) + N(552, 90, k ? 'mass m' : 'small pull') + L(552, 120, `cycles: ${(p * 4).toFixed(1)}`, 'm', 800, BR, 23) + N(552, 216, k ? 'mass 4m' : 'big pull') + L(552, 246, `cycles: ${(p * (k ? 2 : 4)).toFixed(1)}`, 'm', 800, '#3f6f92', 23); }
    const T = m => 6.283 * Math.sqrt(m / 200); return gr(330, 240, 290, 210, 'mass (kg)', 'T (s)') + curve(u => T(u * 2), u => 330 + u * 260, y => 240 - y * 290, 1, S, 5) + dash(330 + v * 130, 240, 330 + v * 130, 240 - T(v) * 290, F, 2.4) + dot(330 + v * 130, 240 - T(v) * 290, 11, C) + msp(34 * Math.cos((t - 2) * 25 / Math.sqrt(v / .5)), { X0: 190, y: 120, w: 34 + v * 10, end: 270 }) + M(160, 180, 'T = 2π√(m ÷ k)', 27) + tag(160, 232, 170, `${T(v).toFixed(2)} s`, C, W, 31, 56); },
  mix: { cap: 'Pulling it farther doesn\'t make the period longer. It travels more, but it also moves faster.', art: () => { const g = (a, b, c) => gr(40, 200, 250, 150, 't', '') + line(Array.from({ length: 60 }, (_, i) => [40 + i * 3.8, 126 - 26 * Math.cos(i / 59 * 6.283 * 2)]), C, 5) + line(Array.from({ length: 60 }, (_, i) => [40 + i * 3.8, 126 - 58 * Math.cos(i / 59 * 6.283 * a)]), c, 5); return duo(g(1.3, 0, RD), g(2, 0, BL), 'Bigger pull, longer T', 'Same T'); } },
  turn: { q: 'Spring 1 has T = 1.0 s. Write the new period if the mass is 4 times bigger, if k is 4 times bigger and if you pull twice as far.', lines: 1, art: () => ['mass × 4', 'k × 4', 'pull × 2'].map((s, i) => rect(40, 30 + i * 84, 300, 60, SS, 8, 2.4) + L(190, 69 + i * 84, s, 'm', 800, F, 26) + arr(352, 60 + i * 84, 410, 60 + i * 84, C, 5) + rect(424, 30 + i * 84, 180, 60, W, 8, 2.4) + N(590, 68 + i * 84, 's', 'e')).join('') },
  es: es('Pide que cuente ciclos en los dos bloques. Relaciona el paso 1 con la silla que mide la masa de los astronautas.', '«Si lo jalo más, tarda más» y «cuatro veces la masa, cuatro veces el periodo» (E02).', 'Mass × 4: 2.0 s. k × 4: 0.5 s. Pull × 2: 1.0 s, no change.')
});

/* ===================== PHYS-08.03 ===================== */
add('PHYS-08.03', {
  title: 'The rhythm of a swing',
  steps: [
    st('Two pendulums with the same length and different masses: they swing together.', 'Why doesn\'t the heavy one go faster?', 7),
    st('One is 4 times longer: its period is 2 times longer.', 'How many swings does the short one make for each long one?', 7),
    st('T = 2π√(L ÷ g). A swing with 2.5 m chains takes 3.2 s to go back and forth.', 'What would happen on the Moon?')],
  dial: { label: 'length', min: .1, max: 4, step: .1, val: 2.5, fmt: v => `${v.toFixed(1)} m`, cap: 'Longer chain, slower rhythm. The mass isn\'t in the equation.' },
  draw: (t, v) => { const T = q => 6.283 * Math.sqrt(q / 9.8); if (t <= 2) { const k = t <= 1, p = k ? t : t - 1, a = w => .24 * Math.cos(p * 6.283 * w); return k ? pend(200, 24, 190, a(3), 13) + pend(440, 24, 190, a(3), 28, BL) + N(200, 284, 'light') + N(440, 284, 'heavy') : pend(200, 24, 56, a(4) * 1.1, 14) + pend(440, 24, 224, a(2), 14, BL) + N(200, 130, 'L') + N(500, 276, '4L', 's') + L(200, 180, `swings: ${(p * 4).toFixed(1)}`, 'm', 800, BR, 23) + L(575, 140, `${(p * 2).toFixed(1)}`, 'm', 800, '#3f6f92', 25); }
    const p = t - 2; return pend(150, 20, 40 + v * 48, .22 * Math.cos(p * 14 / T(v)), 15) + gr(330, 240, 290, 220, 'length (m)', 'T (s)') + curve(u => T(u * 4), u => 330 + u * 256, y => 240 - y * 46, 1, S, 5) + dash(330 + v * 64, 240, 330 + v * 64, 240 - T(v) * 46, F, 2.4) + dot(330 + v * 64, 240 - T(v) * 46, 11, C) + tag(530, 204, 150, `${T(v).toFixed(1)} s`, C, W, 29, 50); },
  mix: { cap: 'A heavy person and a light one have the same rhythm. The period depends on L and g.', art: () => { const g = (a, s) => pend(90, 30, 140, .2, 13) + pend(230, 30, 140, a, 25, BL) + N(160, 230, s); return duo(g(-.22, 'the heavy one gets ahead?'), g(.2, 'they swing together'), 'Heavier = faster', 'Same period'); } },
  turn: { q: 'Which pendulums have the same period? Which one has the longest period?', lines: 1, art: () => [[90, 90, 12, 'A'], [240, 90, 26, 'B'], [390, 190, 12, 'C'], [540, 140, 26, 'D']].map(([x, l, r, s]) => pend(x, 24, l, .18, r) + L(x, 280, s, 'm', 800, F, 26)).join('') },
  es: es('Haz un péndulo con un hilo y llaves: cuenta 10 ciclos y cambia la masa. Con el control, busca la longitud que da 2.0 s (1.0 m).', '«Alguien pesado se columpia más rápido» (E02) y «T es g entre L» (E06). Vale para ángulos pequeños.', 'A and B have the same length, so the same period. C has the longest string and the longest period.')
});

/* ===================== PHYS-08.04 ===================== */
add('PHYS-08.04', {
  title: 'Energy goes back and forth',
  steps: [
    st('At the end, all the energy is in the spring: ½kA² = 1.0 J. The mass isn\'t moving.', 'Where does the energy go when you let go?', 3),
    st('As it comes back, PE turns into KE. In the middle, it is all kinetic: that is where it goes fastest.', 'What does the total do?', 6),
    st('Halfway, it isn\'t half and half: PE is only ¼, and KE is ¾.', 'Why ¼ and not ½?')],
  dial: { label: 'position', min: -10, max: 10, step: 1, val: 5, fmt: v => `x = ${String(v).replace('-', '−')} cm`, cap: 'PE = ½kx² is a parabola. KE is what is missing to reach the total.' },
  draw: (t, v) => { const x = t <= 1 ? 10 * ez(t, .1, .6) : t <= 2 ? 10 * Math.cos((t - 1) * 6.283 * 1.25) : v === 5 ? mx(0, 5, ez(t, 2.05, 2.5)) : v, u = (x / 10) ** 2, mv = t > 1; return msp(x * 9, { X0: 190, y: 130, w: 46, end: 310 }) + dash(190, 40, 190, 136, GR, 2.4) + (t <= 1 ? '' : '') + [['PE', u, BL], ['KE', mv ? 1 - u : 0, C]].map(([s, h, c], i) => rect(70 + i * 120, 176, 70, 86, 'none', 0, 2, GR) + rect(70 + i * 120, 262 - 86 * h, 70, 86 * h, c, 0, h > .02 ? 2.6 : 0) + N(105 + i * 120, 290, `${s} ${h.toFixed(2)}`)).join('')
      + gr(480, 250, 0.1, 0.1).slice(0, 0) + arr(350, 250, 620, 250, F, 2.6) + dash(360, 80, 610, 80, F, 2.6) + N(610, 66, 'total: 1.0 J', 'e') + curve(q => (q * 2 - 1) ** 2, q => 375 + q * 220, y => 250 - y * 170, 1, BL, 5) + curve(q => 1 - (q * 2 - 1) ** 2, q => 375 + q * 220, y => 250 - y * 170, 1, C, 5) + path(`M${485 + x * 11} 250V80`, 'none', 2.4) + dot(485 + x * 11, 250 - u * 170, 9, BL) + (mv ? dot(485 + x * 11, 80 + u * 170, 9, C) : '') + N(375, 278, '−A') + N(485, 278, '0') + N(595, 278, 'A'); },
  mix: { cap: 'Where the speed is zero, the energy isn\'t. It is stored in the spring.', art: () => { const g = (h, c) => at(0, 0, path('M40 60V126H290', 'none', 6) + spring(44, 104, 226, 104, 9, 12, F, 4) + rect(226, 82, 42, 42, C, 3, 3)) + rect(120, 150, 70, 60, 'none', 0, 2, GR) + rect(120, 210 - 60 * h, 70, 60 * h, c, 0, h ? 2.6 : 0) + N(240, 190, h ? 'all PE' : 'zero?'); return duo(g(0, RD), g(1, BL), 'No motion, no energy', 'Stored in the spring'); } },
  turn: { q: 'The total energy is 8.0 J. Draw the PE and KE bars at x = A, x = 0 and x = A/2.', lines: 1, art: () => ['x = A', 'x = 0', 'x = A/2'].map((s, i) => { const x = 60 + i * 200; return path(`M${x - 10} 240H${x + 140}`, 'none', 4) + [2, 4, 6, 8].map(k => dash(x - 6, 240 - k * 24, x + 136, 240 - k * 24, S, 1.8)).join('') + N(x + 28, 266, 'PE') + N(x + 98, 266, 'KE') + L(x + 62, 34, s, 'm', 800, F, 24); }).join('') },
  es: es('Usa el control despacio y pide que prediga las dos barras antes de cada parada. Busca dónde son iguales (x ≈ 7 cm).', '«En los extremos no hay energía» y «a la mitad del camino, mitad y mitad» (E02).', 'x = A: PE 8.0, KE 0. x = 0: PE 0, KE 8.0. x = A/2: PE 2.0, KE 6.0.')
});
}
