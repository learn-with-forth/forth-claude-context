/* Forth v2.0: animaciones y guías visuales de PHYS-02 Two-Dimensional Motion. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const rad = a => a * Math.PI / 180;
const bball = (x, y, r = 11) => circ(x, y, r, '#d9853c', 2.6) + path(`M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}`, 'none', 1.8);
const boat = (x, y, r = 0, k = 1) => at(x, y, path('M-26-12H10Q30-6 34 0Q30 6 10 12H-26Z', C, 3) + rect(-14, -6, 16, 12, W, 2, 2.2), r, k);

/* ===================== PHYS-02.01 ===================== */
add('PHYS-02.01', {
  title: 'Tip to tail',
  steps: [
    st('A hiker walks 5.0 km east and then 4.0 km at 60° north of east. Put the second arrow at the tip of the first.', 'Is she 9.0 km from the start?'),
    st('Split the second walk: 4.0 cos 60° = 2.0 km east and 4.0 sin 60° = 3.46 km north.', 'Which part uses cosine here, and why?'),
    st('Add by parts: 7.0 km east and 3.46 km north. The resultant is 7.8 km at 26°.', 'What gives the longest resultant?')],
  dial: { label: 'direction of the second walk', min: 0, max: 180, step: 10, val: 60, fmt: v => `${v}°`, cap: '3, 4 or 5 kilometers don\'t just add up: the resultant depends on the angle.' },
  draw: (t, v) => { const u = 48, x0 = 60, y0 = 250, x1 = x0 + 5 * u, a = rad(v), x2 = x1 + 4 * u * Math.cos(a), y2 = y0 - 4 * u * Math.sin(a), R = Math.hypot(x2 - x0, y2 - y0) / u, th = Math.atan2(y0 - y2, x2 - x0) * 180 / Math.PI, q1 = ez(t, .1, .45), q2 = ez(t, .5, .95), c = t > 1 ? ez(t, 1.1, 1.5) : 0, r = t > 2 ? ez(t, 2.05, 2.5) : 0;
    return path(`M30 ${y0}H620`, 'none', 2, S) + (q1 > .05 ? arr(x0, y0, x0 + 5 * u * q1, y0, BL, 7) + (q1 > .9 ? L((x0 + x1) / 2, y0 + 30, '5.0 km', 'm', 800, '#3f6f92', 24) : '') : '') + (q2 > .05 ? arr(x1, y0, mx(x1, x2, q2), mx(y0, y2, q2), C, 7) + (v < 100 && t <= 2 ? L(mx(x1, x2, .5) - 16, mx(y0, y2, .5) - 8, '4.0 km', 'e', 800, BR, 24) : '') : '')
      + (c && v > 4 && v < 176 && v !== 90 ? on(c, dash(x1, y0, x2, y0, F, 4) + dash(x2, y0, x2, y2, F, 4) + (v === 60 ? ang(x1, y0, 42, 0, 60, BR, 3.5) + N(x1 + 50, y0 - 12, '60°', 's') + (t <= 2 ? N(x1 + 48, y0 + 28, '2.0') + N(x2 + 12, (y0 + y2) / 2 + 8, '3.46', 's') : '') : '')) : '') + (r > .05 ? arr(x0, y0, mx(x0, x2, r), mx(y0, y2, r), RD, 8) + on(r, N(616, 32, 'second walk: 4.0 km', 'e') + L(20, 60, `R = ${R.toFixed(1)} km`, 's', 800, RD, 30) + (R > .1 ? L(20, 94, `at ${th.toFixed(0)}°`, 's', 800, RD, 25) : '')) : '') + walk(t <= 1 ? mx(q1 < 1 ? x0 + 5 * u * q1 : x1, x2, q2) : x2, t <= 1 ? mx(y0, y2, q2) : y2, .42, t * 30); },
  mix: { cap: 'Don\'t add the sizes. 3 and 4 make 7 only if the vectors point the same way.', art: () => { const g = arr(60, 200, 180, 200, BL, 7) + arr(180, 200, 180, 40, C, 7) + N(120, 228, '3') + N(200, 126, '4', 's'); return duo(g + L(90, 90, '3 + 4 = 7', 'm', 800, RD, 25), g + arr(60, 200, 178, 44, RD, 7) + L(86, 110, '5', 'm', 800, RD, 30), 'Adding sizes', 'Tip to tail'); } },
  turn: { q: 'Two dogs pull you: 30 N east and 40 N north. Draw the resultant and find its size.', lines: 1, art: () => path('M60 250H400M60 250V30', 'none', 2, S) + dot(120, 220, 8) + arr(120, 220, 270, 220, BL, 7) + arr(120, 220, 120, 20, C, 7) + N(200, 250, '30 N') + N(108, 120, '40 N', 'e') + arr(520, 90, 520, 40, F, 4) + M(520, 120, 'N') },
  es: es('Antes del paso 3, pide que estime la resultante con la mano. Con el control, busca el ángulo que da la resultante más corta.', '«3 más 4 siempre es 7» (E02) y «x siempre lleva coseno» (E06).', 'R = √(30² + 40²) = 50 N, pointing 53° north of east.')
});

/* ===================== PHYS-02.02 ===================== */
add('PHYS-02.02', {
  title: 'Velocity depends on who is watching',
  steps: [
    st('A boat points straight across a river at 4.0 m/s. In still water it goes straight.', 'What will the current do to its path?'),
    st('With a current of 3.0 m/s, the boat drifts. From the shore: √(4.0² + 3.0²) = 5.0 m/s.', 'Does the current make it take longer to cross?', 5),
    st('The time to cross is the same: 80. m ÷ 4.0 m/s = 20. s. The current only moves it downstream.', 'How far downstream does it land?')],
  dial: { label: 'speed of the current', min: 0, max: 5, step: .5, val: 3, fmt: v => `${v.toFixed(1)} m/s`, cap: 'A faster current: more drift, but the same 20. s to cross.' },
  draw: (t, v) => { const cu = t <= 1 ? 0 : v, p = t <= 1 ? ez(t, .1, .95) : t <= 2 ? ez(t, 1.1, 1.95) : 1, x0 = 90, y0 = 232, W_ = 176, k = W_ / 4, X = x0 + cu * k * p, Y = y0 - W_ * p, fl = (t * 60 * cu) % 80;
    return `<rect x="0" y="50" width="420" height="190" fill="${SKY}"/>` + ground(0, 420, 240) + path('M0 50H420', 'none', 4) + (cu ? [90, 150, 205].map((y, i) => [0, 1, 2, 3, 4].map(j => { const x = (fl + j * 90 + i * 30) % 440 - 20; return x < 380 && x > 0 ? path(`M${x} ${y}q8-6 16 0t16 0`, 'none', 2.6, W) : ''; }).join('')).join('') : '') + dash(x0, y0, x0, 56, F, 2.4) + (cu ? line([[x0, y0], [X, Y]], RD, 4) : '') + boat(X, Y, -90, .8)
      + (t > 1 ? at(0, 0, arr(480, 210, 480, 210 - 26 * 4, C, 6) + (cu > .2 ? arr(480, 106, 480 + 26 * cu, 106, BL, 6) + arr(480, 210, 480 + 26 * cu, 108, RD, 6) : '') + N(470, 166, '4.0', 'e') + (cu > .2 ? N(480 + 13 * cu, 92, cu.toFixed(1)) : '') + L(530, 40, `${Math.hypot(4, cu).toFixed(1)} m/s`, 'm', 800, RD, 28)) : N(520, 130, 'boat: 4.0 m/s')) + (t > 2 ? ap(t - 2, .1, tag(530, 258, 200, '80. ÷ 4.0 = 20. s', F, I, 22, 44)) : '') + N(210, 280, `drift: ${(cu * 20 * p).toFixed(0)} m`); },
  mix: { cap: 'If the car next to you seems to go backward, it isn\'t in reverse. You are just faster.', art: () => { const g = (a, b) => ground(10, 310, 200) + car(40, 200, .9, C) + car(190, 200, .9, BL); return duo(g() + arr(240, 80, 180, 80, RD, 6) + N(200, 60, 'in reverse?'), g() + arr(60, 130, 140, 130, F, 6) + arr(230, 130, 276, 130, BL, 6) + N(100, 112, '30 m/s') + N(256, 112, '27 m/s'), 'Seen from your car', 'Seen from the road'); } },
  turn: { q: 'A train goes 20. m/s to the right. You walk inside at 1.5 m/s to the left. Draw both arrows and find your velocity relative to the ground.', lines: 1, art: () => ground(20, 620, 240) + rect(90, 80, 460, 130, SS, 14, 4) + [150, 260, 370, 480].map(x => rect(x - 34, 100, 68, 40, W, 5, 2.6)).join('') + [160, 260, 390, 490].map(x => circ(x, 222, 16, F, 0)).join('') + fig(320, 208, .8, {}) },
  es: es('Pide que prediga el tiempo de cruce antes del paso 3. Con el control, compara 0 y 5 m/s: el tiempo no cambia.', '«La corriente hace que tarde más en cruzar» (E02) y no decir «relativo a qué» (E05).', '+20. − 1.5 = 18.5 m/s to the right.')
});

/* ===================== PHYS-02.03 ===================== */
add('PHYS-02.03', {
  title: 'Two motions at the same time',
  steps: [
    st('One ball drops and another is thrown sideways at the same time. They fall side by side.', 'Which one hits the floor first?', 5),
    st('Sideways, the ball covers equal distances in equal times: nothing pushes it forward.', 'What force acts on it while it flies?'),
    st('A ball thrown up in an arc: v<sub>x</sub> stays the same, and v_y shrinks, becomes zero and grows downward.'.replace('v_y', 'v<sub>y</sub>'), 'At the top, is the ball at rest?', 5)],
  draw: t => { if (t <= 2) { const T = t <= 1 ? ez(t, .15, .9) * 5 : 5, y = s => 50 + s * s * 7.6, x = s => 210 + s * 74; return rect(60, 50, 90, 200, SS, 0, 3) + ground(30, 620, 252) + [0, 1, 2, 3, 4, 5].filter(s => s <= T + .01).map(s => circ(180, y(s), 10, 'none', 2, C) + circ(x(s) - 30, y(s), 10, 'none', 2, BL) + (t > 1 || 1 ? dash(190, y(s), x(s) - 42, y(s), S, 2) : '')).join('') + bball(180, y(T)) + circ(x(T) - 30, y(T), 11, BL, 2.6) + (t > 1 ? on(ez(t, 1.1, 1.4), [1, 2, 3, 4, 5].map(s => dash(x(s) - 30, y(s), x(s) - 30, 274, C, 2) + dim(x(s - 1) - 30, 278, x(s) - 30, 278, BR)).join('')) + N(440, 60, 'equal steps sideways') : N(460, 60, 'same height at each moment')); }
    const p = t - 2, s = ez(p, .05, .5) < .5 ? li(p, .05, .95) : li(p, .05, .95), X = u => 60 + u * 420, Y = u => 240 - 700 * u * (1 - u), vy = (1 - 2 * s) * 78; return ground(30, 620, 252) + line(Array.from({ length: 40 }, (_, i) => [X(i / 39 * s), Y(i / 39 * s)]), S, 4) + [0, .25, .5, .75, 1].filter(u => u <= s + .001).map(u => circ(X(u), Y(u), 7, W, 2)).join('') + bball(X(s), Y(s), 13) + arr(X(s), Y(s), X(s) + 62, Y(s), BL, 6) + (Math.abs(vy) > 9 ? arr(X(s), Y(s), X(s), Math.min(246, Y(s) - vy), C, 6) : '') + L(486, 60, window.V2.sb('v', 'x', ' constant'), 's', 800, '#3f6f92', 22) + L(486, 92, Math.abs(vy) < 9 ? 'v up = 0' : vy > 0 ? 'going up' : 'coming down', 's', 800, BR, 22); },
  mix: { cap: 'After it leaves the hand, nothing pushes the ball forward. Only gravity acts on it.', art: () => { const c = line(Array.from({ length: 20 }, (_, i) => [40 + i * 12, 210 - 560 * (i / 19) * (1 - i / 19)]), S, 4) + bball(140, 78, 14); return duo(c + arr(140, 78, 210, 60, RD, 6) + arr(140, 78, 140, 140, C, 6) + N(226, 46, 'hand?'), c + arr(140, 78, 140, 140, C, 6) + N(152, 140, 'gravity', 's'), 'Force of the throw', 'Only gravity'); } },
  turn: { q: 'Draw the horizontal and vertical velocity of the ball at A, B and C. Which one is zero, and where?', lines: 1, art: () => ground(30, 610, 262) + line(Array.from({ length: 40 }, (_, i) => [90 + i * 11.8, 240 - 720 * (i / 39) * (1 - i / 39)]), S, 4) + [[.18, 'A'], [.5, 'B'], [.82, 'C']].map(([u, s]) => bball(90 + u * 460, 240 - 720 * u * (1 - u), 13) + L(90 + u * 460 - 26, 240 - 720 * u * (1 - u) - 10, s, 'e', 800, F, 25)).join('') },
  es: es('Haz la demostración con dos monedas: una cae y otra sale de lado. En el paso 3, detente en lo más alto.', '«Arriba la velocidad es cero» y «la que va de lado tarda más en caer» (E02).', 'The horizontal arrow is the same at A, B and C. Vertical: up at A, zero at B, down at C.')
});

/* ===================== PHYS-02.04 ===================== */
add('PHYS-02.04', {
  title: 'Which angle goes the farthest?',
  steps: [
    st('Water leaves a hose at 10. m/s. At 20° it goes fast sideways, but it falls too soon: 6.6 m.', 'What happens if you point it higher?'),
    st('At 70° it stays in the air longer, but it moves slowly sideways. Also 6.6 m!', 'What do 20 and 70 have in common?'),
    st('45° gives the longest range: 10.2 m. Two angles that add up to 90° give the same range.', 'Which angle gives the highest path?')],
  dial: { label: 'launch angle', min: 5, max: 85, step: 5, val: 45, fmt: v => `${v}°`, cap: 'Range grows up to 45° and then shrinks. Height keeps growing.' },
  draw: (t, v) => { const g = 9.8, u = 46, tr = (a, p, c, w) => { const A = rad(a), T = 2 * 10 * Math.sin(A) / g; return line(Array.from({ length: 40 }, (_, i) => { const s = i / 39 * T * p; return [60 + u * 10 * Math.cos(A) * s, 246 - u * (10 * Math.sin(A) * s - 4.9 * s * s)]; }), c, w); }, R = a => 100 * Math.sin(2 * rad(a)) / g, a = t <= 1 ? 20 : t <= 2 ? 70 : v, p = t <= 1 ? ez(t, .1, .8) : t <= 2 ? ez(t, 1.1, 1.8) : v === 45 ? ez(t, 2.05, 2.6) : 1;
    return ground(20, 620, 250) + [0, 2, 4, 6, 8, 10].map(m => N(60 + m * u, 284, m + (m === 10 ? ' m' : ''))).join('') + (t > 1 ? tr(20, 1, S, 5) : '') + (t > 2 ? tr(70, 1, S, 5) : '') + tr(a, p, BL, 7) + at(60, 246, rect(-6, -9, 52, 18, C, 4, 3), -a) + (p > .95 ? dot(60 + R(a) * u, 246, 9, RD) + L(500, 40, `${a}°: ${R(a).toFixed(1)} m`, 'm', 800, BR, 27) : L(460, 40, `${a}°`, 'm', 800, BR, 27)); },
  mix: { cap: 'The highest path isn\'t the farthest one. At 70° the water goes higher, but it lands closer.', art: () => { const g = (a, c) => { const A = rad(a), T = 2 * Math.sin(A); return line(Array.from({ length: 30 }, (_, i) => { const s = i / 29 * T; return [40 + 220 * Math.cos(A) * s, 214 - 220 * (Math.sin(A) * s - s * s / 2)]; }), c, 6); }; return duo(ground(20, 300, 216) + g(70, RD) + N(200, 60, 'highest'), ground(20, 300, 216) + g(70, S) + g(45, C) + N(220, 130, '45°'), 'Highest = farthest', '45° = farthest'); } },
  turn: { q: 'The path for 30° is drawn. Draw the path of the other angle that lands in the same place. What angle is it?', lines: 1, art: () => { const u = 46, A = rad(30), T = 2 * 10 * Math.sin(A) / 9.8; return ground(30, 610, 262) + line(Array.from({ length: 40 }, (_, i) => { const s = i / 39 * T; return [80 + u * 10 * Math.cos(A) * s, 258 - u * (10 * Math.sin(A) * s - 4.9 * s * s)]; }), C, 6) + N(290, 180, '30°') + dot(80 + u * 8.84, 258, 8); } },
  es: es('Pide que elija su ángulo «para llegar más lejos» antes de empezar. Con el control, recorre de 5° a 85° y pide que describa el alcance.', '«Entre más alto, más lejos» y «45° siempre es lo mejor» (E02): solo si cae a la misma altura y sin aire.', '60°, because 30° + 60° = 90°. Its path is higher and lands at the same point.')
});
}
