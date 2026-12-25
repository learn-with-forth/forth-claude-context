/* Forth v2.0: animaciones y guías visuales de PHYS-03 Forces and Newton's Laws. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const rad = a => a * Math.PI / 180;
const crate = (x, y, w = 80, s = '', f = '#d9a05a') => rect(x - w / 2, y - w, w, w, f, 3, 3) + (s ? tt(x, y - w / 2 + 9, s, 24, 'm', 800) : path(`M${x - w / 2} ${y - w}l${w} ${w}M${x + w / 2} ${y - w}l${-w} ${w}`, 'none', 2, BR));
const push = (x, y, k = 1, ph = 0) => fig(x, y, k, { la: [[16, -66], [34, -66]], ra: [[16, -62], [34, -60]], ll: [[-14 + Math.sin(ph) * 5, -24], [-26 + Math.sin(ph) * 8, -3]], lr: [[8 - Math.sin(ph) * 5, -22], [2 - Math.sin(ph) * 8, -3]], rot: 8 });

/* ===================== PHYS-03.01 ===================== */
add('PHYS-03.01', {
  title: 'Who pushes? Who gets pushed?',
  steps: [
    st('A person sits on a chair. The Earth pulls the person down: gravity acts without touching.', 'If that were the only force, what would happen?'),
    st('The chair pushes up: the normal force. It acts by contact, and the seat bends a tiny bit.', 'How can a chair push?'),
    st('Name each force as "the force of ___ on ___". If you can\'t name who makes it, it isn\'t a force.', 'What forces act on a ball in the air?')],
  draw: t => { const ch = path('M250 210H350M260 210V264M340 210V264M350 210V120', 'none', 9, BR), pe = fig(300, 254, 1.25, { ll: [[28, -44], [30, -6]], lr: [[32, -42], [36, -4]], la: [[6, -56], [22, -46]], ra: [[8, -54], [26, -44]] }), b = t > 1 ? Math.sin(ez(t, 1, 1.4) * 1.57) * 3 : 0; return ground(120, 520, 268) + ch + at(0, b, pe) + (t > 0 ? ap(t, .2, arr(300, 180, 300, 256, C, 8) + L(180, 244, 'gravity', 'm', 800, BR, 25)) : '') + (t > 1 ? ap(t - 1, .2, arr(316, 206, 316, 120, F, 8) + L(180, 120, 'normal force', 'm', 800, F, 25)) : '') + (t > 2 ? ap(t - 2, .1, tag(510, 90, 240, 'of the Earth on you', C, W, 22, 44)) + ap(t - 2, .35, tag(510, 146, 240, 'of the chair on you', F, I, 22, 44)) + ap(t - 2, .6, N(510, 206, 'no owner? no force')) : ''); },
  mix: { cap: 'Motion isn\'t a force. A flying ball doesn\'t carry "the force of the kick".', art: () => { const g = circ(160, 110, 26, W, 3) + path('M148 100l12-8 12 8-4 14h-16Z', F, 1); return duo(g + arr(186, 110, 262, 110, RD, 7) + arr(160, 136, 160, 200, C, 7) + N(230, 90, 'kick?'), g + arr(160, 136, 160, 200, C, 7) + N(174, 190, 'gravity', 's'), 'The kick goes with it', 'Only real pushes'); } },
  turn: { q: 'A lamp hangs from a cord. Draw every force on the lamp and name who makes each one.', lines: 2, art: () => path('M180 24H460', 'none', 7) + path('M320 24V120', 'none', 4) + path('M280 170L300 120H340L360 170Z', YE, 3.5) + circ(320, 178, 14, W, 3) },
  es: es('Pide que complete la frase «la fuerza de ___ sobre ___» en cada paso. Presiona la mesa con la mano para sentir la normal.', '«Una silla no puede empujar» y «la fuerza de la patada va con la pelota» (E02).', 'Tension: the cord pulls the lamp up. Weight: the Earth pulls the lamp down. Both have the same size.')
});

/* ===================== PHYS-03.02 ===================== */
add('PHYS-03.02', {
  title: 'One object, all its forces',
  steps: [
    st('Choose one object, the box, and draw it as a dot. Leave everything else out.', 'What touches the box?'),
    st('Weight, straight down: 50. N. The floor pushes up: 50. N. You pull with 30. N and friction is 12 N.', 'Which arrow should be the shortest?', 5),
    st('Add them: up and down cancel. Sideways: 30. − 12 = 18 N to the right. That is the net force.', 'Is the net force another arrow on the diagram?')],
  draw: t => { const q = ez(t, .3, .8), x = 180, y = 150, D_ = (k, s, s2) => t > 1 ? ap(t - 1, k, s + s2) : ''; return on(1 - ez(t, .85, 1) * .65, ground(20, 340, 214) + crate(x, 212, 84) + path('M222 170H300', 'none', 4) + `<g transform="translate(332 0) scale(-1 1)">${push(0, 212, .95, 0)}</g>`) + (q > 0 ? dot(mx(x, 480, q), mx(170, y, q), 12) : '')
      + D_(.02, arr(480, y, 480, y + 100, C, 6), L(494, y + 96, '50. N', 's', 800, BR, 24)) + D_(.2, arr(480, y, 480, y - 100, F, 6), L(494, y - 84, '50. N', 's', 800, F, 24)) + D_(.4, arr(480, y, 540, y, BL, 6), L(552, y + 8, '30. N', 's', 800, '#3f6f92', 24)) + D_(.6, arr(480, y, 456, y, RD, 6), L(446, y + 8, '12 N', 'e', 800, RD, 24)) + (t > 2 ? ap(t - 2, .1, tag(150, 260, 270, 'ΣF up and down = 0', F, I, 23, 44)) + ap(t - 2, .4, tag(440, 278, 300, 'ΣF sideways = 18 N →', C, W, 23, 40)) : ''); },
  mix: { cap: 'Draw only the forces on the object, not the ones that it makes on other things.', art: () => { const d = dot(160, 120, 11) + arr(160, 120, 160, 200, C, 6) + arr(160, 120, 160, 40, F, 6); return duo(d + arr(176, 120, 176, 200, RD, 6) + N(188, 180, 'box on floor', 's').replace('box on floor', 'on floor?'), d + N(174, 60, 'normal', 's') + N(174, 196, 'weight', 's'), 'Forces it makes', 'Forces on it'); } },
  turn: { q: 'A book is pushed to the right along a table and it slows down. Draw its free-body diagram after the push ends.', lines: 1, art: () => ground(30, 300, 190) + rect(110, 160, 100, 28, BL, 3, 3) + arr(130, 130, 200, 130, GR, 4) + N(160, 116, 'moving →') + dot(470, 150, 11) + rect(350, 30, 250, 240, 'none', 8, 2, S) },
  es: es('Tapa el dibujo de la izquierda y pide que cuente las fuerzas a partir de lo que toca la caja. El largo de cada flecha es proporcional.', '«La fuerza neta es otra flecha» (E06) y dibujar fuerzas que la caja hace sobre otros (E02).', 'Weight down, normal up (equal), and friction to the left. No forward arrow.')
});

/* ===================== PHYS-03.03 ===================== */
const bus = (x, y) => rect(x, y - 130, 300, 116, YE, 12, 4) + [30, 100, 170].map(d => rect(x + d, y - 114, 54, 44, SKY, 4, 2.6)).join('') + rect(x + 246, y - 114, 44, 60, SKY, 4, 2.6) + [60, 236].map(d => circ(x + d, y - 14, 17, D, 0) + circ(x + d, y - 14, 7, S, 0)).join('');
add('PHYS-03.03', {
  title: 'Why you lurch forward',
  steps: [
    st('The bus and the passenger move at the same constant velocity. The net force on the passenger is zero.', 'Does the passenger need a push to keep moving?'),
    st('The bus brakes, but the passenger keeps going. Nothing pushed them forward.', 'What finally slows the passenger down?', 5),
    st('Push a crate with 75 N at a steady speed: friction must be 75 N too. Constant velocity means ΣF = 0.', 'What would happen if you pushed with 100 N?')],
  draw: t => t <= 2 ? (() => { const p = t <= 1 ? t : t - 1, k = t <= 1, bx = k ? mx(20, 190, p) : mx(190, 250, ez(p, 0, .5)), lean = k ? 0 : mx(0, 26, ez(p, .15, .6)), px = k ? 0 : mx(0, 46, ez(p, .1, .6)); return ground(0, 640, 250) + bus(bx, 250) + at(bx + 128 + px, 234, fig(0, 0, .98, { la: [[10, -62], [k ? 12 : 30, -58]], ra: [[-10, -60], [k ? -12 : 26, -50]] }), lean) + (k ? arr(bx + 90, 86, bx + 170, 86, BL, 6) + N(320, 40, 'same velocity, no net force') : arr(bx + 220, 270, bx + 140, 270, RD, 7) + N(bx + 230, 278, 'brakes', 's') + N(320, 40, 'the body keeps going')); })()
    : (() => { const p = t - 2, x = mx(200, 420, p); return ground(0, 640, 230) + crate(x, 228, 90) + push(x - 82, 228, 1.05, p * 14) + arr(x - 124, 100, x - 50, 100, BL, 7) + arr(x + 124, 214, x + 50, 214, RD, 7) + N(x - 90, 82, '75 N') + N(x + 96, 196, '75 N') + tag(320, 270, 340, '75 − 75 = 0: steady speed', F, I, 24, 44); })(),
  mix: { cap: 'You don\'t need a force to keep something moving. You need one to change its motion.', art: () => { const g = a => path('M20 190H300', 'none', 4, BL) + circ(120, 168, 22, F, 0) + `<ellipse cx="120" cy="158" rx="22" ry="8" fill="${GR}"/>` + arr(120, 120, 200, 120, BL, 6) + N(160, 104, 'v') + a; return duo(g(arr(60, 168, 96, 168, RD, 7) + N(170, 226, 'a push all the time?')), g(N(160, 226, 'puck on ice: ΣF ≈ 0')), 'Moving needs force', 'Moving keeps going'); } },
  turn: { q: 'A 200 N sign hangs still from two equal ropes that go straight up. Draw the forces and find the pull of each rope.', lines: 1, art: () => path('M160 30H480', 'none', 7) + path('M230 30V130M410 30V130', 'none', 4) + rect(200, 130, 240, 80, SS, 6, 4) + M(320, 182, 'OPEN', 34) },
  es: es('Pide que recuerde un frenón en el camión. Pregunta «¿quién lo empujó?» hasta que diga «nadie».', '«Algo me empuja hacia delante» y «para seguir moviéndose hace falta fuerza» (E02).', 'Weight 200 N down; each rope pulls up with 100 N. ΣF = 0.')
});

/* ===================== PHYS-03.04 ===================== */
add('PHYS-03.04', {
  title: 'Force, mass and acceleration',
  steps: [
    st('A 25 kg cart: you push with 40. N and friction is 10. N. Net force: 30. N. a = 30. ÷ 25 = 1.2 m/s².', 'Which force goes into F = ma?', 5),
    st('Same net force on a cart with twice the mass: half the acceleration.', 'Which cart is ahead after a few seconds?', 5),
    st('Double the net force and the acceleration doubles too.', 'What if you double both the force and the mass?', 5)],
  dial: { label: 'net force on the 25 kg cart', min: 0, max: 100, step: 5, val: 60, fmt: v => `${v} N`, cap: 'The graph of a against net force is a straight line. Its slope is 1/m.' },
  draw: (t, v) => { const cart = (x, y, n) => path(`M${x} ${y - 60}H${x + 90}L${x + 80} ${y - 24}H${x + 12}Z`, W, 3.5) + path(`M${x} ${y - 60}l-14-12`, 'none', 5) + circ(x + 22, y - 10, 9, D, 0) + circ(x + 70, y - 10, 9, D, 0) + Array.from({ length: n }, (_, i) => rect(x + 12 + (i % 3) * 23, y - 82 - (i / 3 | 0) * 22, 20, 20, C, 2, 2.2)).join('');
    if (t <= 2 || v === 60) { const k = t <= 1 ? 0 : t <= 2 ? 1 : 2, p = t - k, q = li(p, .1, 1), a1 = 1.2, a2 = [0, .6, 2.4][k], X = a => 70 + a * 105 * q * q; return ground(0, 640, 126) + cart(X(a1), 126, 3) + arr(X(a1) - 54, 80, X(a1) - 18, 80, BL, 6) + N(600, 30, '25 kg, 30. N', 'e') + L(600, 60, 'a = 1.2 m/s²', 'e', 800, BR, 24) + (k ? ground(0, 640, 268) + cart(X(a2), 268, k === 1 ? 6 : 3) + arr(X(a2) - (k === 2 ? 66 : 54), 222, X(a2) - 18, 222, BL, k === 2 ? 9 : 6) + N(600, 166, k === 1 ? '50 kg, 30. N' : '25 kg, 60. N', 'e') + L(600, 196, `a = ${a2} m/s²`, 'e', 800, BR, 24) : ap(p, .3, M(320, 210, 'F net = 40. − 10. = 30. N', 27) + M(320, 254, '30. N ÷ 25 kg = 1.2 m/s²', 27, BR))); }
    return gr(90, 240, 480, 210, 'net force (N)', 'a (m/s²)') + line([[90, 240], [530, 64]], S, 5) + [25, 50, 75, 100].map(f => N(90 + f * 4.4, 267, f === 100 ? '' : f)).join('') + [1, 2, 3, 4].map(a => N(80, 247 - a * 44, a, 'e')).join('') + dash(90 + v * 4.4, 240, 90 + v * 4.4, 240 - v / 25 * 44, F, 2.4) + dash(90, 240 - v / 25 * 44, 90 + v * 4.4, 240 - v / 25 * 44, F, 2.4) + dot(90 + v * 4.4, 240 - v / 25 * 44, 11, C) + M(430, 210, `a = ${(v / 25).toFixed(1)} m/s²`, 28, BR); },
  mix: { cap: 'F in F = ma is the net force, not just your push. Subtract the friction first.', art: () => duo(M(160, 90, '40. ÷ 25', 32) + M(160, 150, '1.6 m/s²', 30, RD) + N(160, 200, 'only your push'), M(160, 90, '(40. − 10.) ÷ 25', 30) + M(160, 150, '1.2 m/s²', 30) + N(160, 200, 'the net force'), 'Your push', 'The net force') },
  turn: { q: 'A 10 kg box is pulled with 50 N to the right, and friction is 20 N. Find its acceleration and draw its direction.', lines: 1, art: () => ground(60, 580, 220) + crate(320, 218, 100, '10 kg') + arr(372, 168, 500, 168, BL, 7) + N(440, 150, '50 N') + arr(268, 206, 216, 206, RD, 7) + N(200, 190, '20 N') },
  es: es('Haz una carrera: pide que apueste cuál carrito llega primero. Con el control, pide que lea la pendiente de la recta.', '«F es lo que yo empujo» (E06) y «más fuerza es más velocidad» (E02).', 'F net = 30 N to the right; a = 30 ÷ 10 = 3.0 m/s² to the right.')
});

/* ===================== PHYS-03.05 ===================== */
add('PHYS-03.05', {
  title: 'Forces come in pairs',
  steps: [
    st('Your foot pushes the ground backward. The ground pushes your foot forward, just as hard.', 'Which one of the two moves you?'),
    st('A 60. kg swimmer pushes the wall with 600 N. The wall pushes her with 600 N: a = 10. m/s².', 'Why doesn\'t the wall move?', 5),
    st('Two skaters push off. Equal forces, but the one with less mass accelerates more.', 'Do the two forces cancel?', 5)],
  dial: { label: 'mass of the skater on the right', min: 30, max: 120, step: 10, val: 40, fmt: v => `${v} kg`, cap: 'The forces are always equal. The accelerations depend on each mass.' },
  draw: (t, v) => scn(t, v,
    p => { const s = Math.sin(p * 9); return ground(60, 580, 230) + walk(300, 228, 1.75, p * 9) + arr(330, 250, 230, 250, C, 8) + L(220, 262, 'foot on ground', 'e', 800, BR, 23) + arr(320, 214, 420, 214, BL, 8) + L(430, 206, 'ground on foot', 's', 800, '#3f6f92', 23); },
    p => { const q = ez(p, .35, .95); return `<rect x="60" y="70" width="560" height="170" fill="${SKY}"/>` + rect(30, 40, 34, 210, GR, 0, 3) + at(150 + q * 230, 150, fig(0, 0, 1.3, { la: [[4, -100], [8, -124]], ra: [[-4, -100], [-6, -124]], ll: [[mx(-16, -4, q), mx(-20, -24, q)], [-2, -2]], lr: [[mx(16, 4, q), mx(-20, -24, q)], [2, -2]], hd: [0, -92] }), 90) + (q < .4 ? arr(120, 116, 68, 116, C, 8) + N(130, 100, '600 N on the wall', 's') + arr(96, 196, 180, 196, BL, 8) + N(194, 204, '600 N on her', 's') : '') + N(320, 280, 'a = 600 ÷ 60. = 10. m/s²'); },
    (p, w) => { const q = li(p, .2, 1) ** 1.3, F_ = 120, a1 = F_ / 80, a2 = F_ / w, x1 = 290 - q * a1 * 46, x2 = 350 + q * Math.min(230, a2 * 46); return path('M10 220H630', 'none', 4, BL) + fig(x1, 218, 1.2, { la: [[16, -64], [p < .25 ? 30 : 22, -64]], ra: [[16, -60], [28, -58]] }) + `<g transform="translate(${x2} 218) scale(-1 1)">${fig(0, 0, 1.2 * Math.cbrt(w / 80), { la: [[16, -64], [30, -64]], ra: [[16, -60], [28, -58]], shirt: BL })}</g>` + arr(x1 - 16, 70, x1 - 86, 70, RD, 7) + arr(x2 + 16, 70, x2 + 86, 70, RD, 7) + N(320, 30, 'same force: 120 N each way') + L(x1, 252, '80 kg', 'm', 800) + L(x2, 252, `${w} kg`, 'm', 800) + L(Math.max(110, x1), 284, `a = ${a1.toFixed(1)} m/s²`, 'm', 800, BR, 23) + L(Math.min(530, Math.max(x1 + 220, x2)), 284, `a = ${a2.toFixed(1)} m/s²`, 'm', 800, '#3f6f92', 23); }),
  mix: { cap: 'The two forces of a pair never cancel, because they act on different objects.', art: () => duo(dot(160, 120, 11) + arr(160, 120, 80, 120, C, 7) + arr(160, 120, 240, 120, BL, 7) + N(160, 200, 'same object: they cancel?'), dot(90, 120, 11) + dot(230, 120, 11) + arr(90, 120, 40, 120, C, 7) + arr(230, 120, 282, 120, BL, 7) + N(90, 170, 'skater A') + N(230, 170, 'skater B'), 'On one object', 'On two objects') },
  turn: { q: 'A truck hits a bug. Draw the force on the bug and the force on the truck. Which is bigger? Which one accelerates more?', lines: 2, art: () => ground(20, 620, 240) + car(120, 240, 2, BL) + dot(420, 160, 7) + path('M420 154l-10-10M424 154l8-12M414 162l-8 8M428 164l8 8', 'none', 2.4) },
  es: es('En el paso 3, pregunta primero por las fuerzas y después por las aceleraciones. Con el control, iguala las masas.', '«Se cancelan, porque son iguales» y «el camión le pega más fuerte al insecto» (E02).', 'The forces are equal and opposite. The bug accelerates much more, because its mass is tiny.')
});

/* ===================== PHYS-03.06 ===================== */
add('PHYS-03.06', {
  title: 'What does the scale read?',
  steps: [
    st('Elevator at rest: a 60. kg person weighs 588 N, and the scale reads 588 N.', 'What does a scale really measure?'),
    st('It accelerates downward at 1.5 m/s². The floor pushes less: 60. × (9.8 − 1.5) = 498 N.', 'Did the weight change?'),
    st('It accelerates upward: the floor pushes harder, and the scale reads more.', 'What would it read in free fall?')],
  dial: { label: 'acceleration (+ is up)', min: -9.8, max: 4.2, step: .7, val: 1.4, fmt: v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)} m/s²`, cap: 'N = m × (g + a). The weight stays at 588 N; the reading changes.' },
  draw: (t, v) => { const a = t <= 1 ? 0 : t <= 2 ? -1.5 : v, n = 60 * (9.8 + a), p = t <= 1 ? 0 : t <= 2 ? li(t, 1, 2) ** 2 : v === 1.4 ? li(t, 2, 3) ** 2 : .5, dy = a === 0 ? 0 : a < 0 ? p * 26 - 10 : 12 - p * 26; return rect(60, 6, 240, 288, SS, 0, 3) + at(0, dy, path('M180 0V30', 'none', 5) + rect(84, 30, 192, 226, W, 5, 4) + rect(130, 236, 100, 18, F, 4, 0) + fig(180, 234, 1.5, {}) + arr(196, 150, 196, 150 + 588 * .13, C, 7) + (n > 5 ? arr(166, 232, 166, 232 - n * .13, BL, 7) : '')) + (a ? arr(330, 150, 330, 150 - Math.sign(a) * (24 + Math.abs(a) * 7), RD, 8) + L(346, 158, 'a', 's', 800, RD, 28) : N(346, 158, 'a = 0', 's'))
      + N(510, 60, 'weight (always)') + tag(510, 94, 170, '588 N', C, W, 27, 48) + N(510, 160, 'the scale reads') + tag(510, 200, 190, `${Math.round(n)} N`, BL, W, 32, 58) + N(510, 262, n < 5 ? 'free fall: 0 N' : a < 0 ? 'you feel lighter' : a > 0 ? 'you feel heavier' : 'same as your weight'); },
  mix: { cap: 'What matters is the acceleration, not if the elevator goes up or down.', art: () => { const g = s => rect(100, 50, 120, 150, W, 4, 4) + fig(160, 196, 1.05, {}) + s; return duo(g(arr(250, 80, 250, 160, RD, 7) + N(160, 230, 'going down: always less?')), g(arr(250, 80, 250, 160, F, 7) + N(262, 60, 'v') + N(160, 230, 'steady speed: N = mg')), 'Looking at v', 'Looking at a'); } },
  turn: { q: 'The elevator slows down while it goes up. Draw a, the weight and the normal force. Does the scale read more or less?', lines: 1, art: () => rect(200, 20, 220, 240, W, 5, 4) + rect(260, 240, 100, 18, F, 4, 0) + fig(310, 238, 1.5, {}) + arr(470, 180, 470, 100, GR, 6) + N(486, 146, 'v', 's') },
  es: es('Pide que recuerde lo que sintió en un elevador. Con el control, llega a −9.8: la báscula marca 0, pero el peso sigue ahí.', '«La normal siempre es igual al peso» y «en caída libre no hay gravedad» (E02).', 'a points down (it slows down while moving up). The normal force is smaller than the weight: the scale reads less.')
});

/* ===================== PHYS-03.07 ===================== */
add('PHYS-03.07', {
  title: 'Stuck, stuck… sliding!',
  steps: [
    st('A 400. N wooden couch. You push with 100 N and it doesn\'t move: static friction is 100 N too.', 'What will friction do if you push harder?'),
    st('Static friction grows with your push, up to 0.5 × 400. = 200 N. Then the couch slips.', 'What is the maximum called?', 5),
    st('Once it slides, kinetic friction is smaller: 0.3 × 400. = 120 N.', 'Why is it easier to keep it moving?')],
  dial: { label: 'your push', min: 0, max: 300, step: 10, val: 150, fmt: v => `${v} N`, cap: 'Up to 200 N, friction matches your push. After that it drops to 120 N.' },
  draw: (t, v) => { const P = t <= 1 ? 100 * ez(t, .1, .7) : t <= 2 ? mx(100, 215, ez(t, 1.05, 1.9)) : v === 150 ? 215 : v, sl = P > 200, f = sl ? 120 : P, off = t <= 2 ? (sl ? (t - 1.8) * 60 : 0) : v === 150 ? 12 + (t - 2) * 70 : sl ? 60 : 0;
    return ground(0, 330, 190) + at(90 + off, 188, rect(0, -70, 150, 56, C, 10, 3) + rect(-8, -50, 26, 40, BR, 8, 3) + rect(132, -50, 26, 40, BR, 8, 3) + path('M10 0v-10M140 0v-10', 'none', 6)) + push(46 + off, 188, .95, off * .2) + arr(10, 90, 10 + Math.max(16, P * .36), 90, BL, 7) + L(10, 72, `push ${Math.round(P)} N`, 's', 800, '#3f6f92', 23) + (f > 4 ? arr(250 + off * .6, 214, 250 + off * .6 - Math.max(16, f * .36), 214, RD, 7) : '') + L(150, 250, `friction ${Math.round(f)} N`, 'm', 800, RD, 23) + N(150, 284, sl ? 'it slides' : 'it doesn\'t move')
      + gr(400, 240, 226, 200, 'push (N)', 'friction (N)') + line([[400, 240], [533, 100]].map(([x, y], i) => i && P < 200 ? [400 + P * .667, 240 - P * .7] : [x, y]), C, 6) + (sl ? line([[533, 100], [540, 156], [400 + P * .667, 156]], C, 6) : '') + dot(400 + P * .667, 240 - f * .7, 9) + (t > 1 ? N(394, 107, '200', 'e') : '') + (sl ? N(394, 163, '120', 'e') : ''); },
  mix: { cap: 'μₛN is the maximum. If the box doesn\'t slide, friction is just equal to your push.', art: () => { const g = (f, c) => ground(20, 300, 180) + crate(160, 178, 80) + arr(60, 120, 116, 120, BL, 6) + N(70, 104, '50 N') + arr(268, 168, 268 - f, 168, c, 6) + N(250, 150, f > 60 ? '200 N?' : '50 N', 'm', c); return duo(g(66, RD), g(56, F), 'Always the maximum', 'Just enough'); } },
  turn: { q: 'A 100 N wooden box is on a wooden floor (μₛ = 0.5, μₖ = 0.3). You push with 40 N. Draw the friction. Does it move?', lines: 1, art: () => ground(60, 580, 220) + crate(320, 218, 100, '100 N') + arr(190, 168, 266, 168, BL, 7) + N(216, 150, '40 N') },
  es: es('Pide que empuje la mesa poco a poco y diga cuándo se mueve. El control repite la gráfica: detente en 200 y en 210 N.', '«La fricción estática siempre es μN» y «no se mueve porque la fricción es mayor» (E02).', 'The maximum static friction is 50 N. The push is 40 N, so friction is 40 N to the left and the box doesn\'t move.')
});

/* ===================== PHYS-03.08 ===================== */
add('PHYS-03.08', {
  title: 'Split the weight on a ramp',
  steps: [
    st('The weight points straight down, but the box can only move along the ramp.', 'Which part of the weight pulls it down the slope?'),
    st('Along the ramp: mg sin θ. Into the ramp: mg cos θ. The normal force balances only the second part.', 'What happens to sin θ when θ = 0?', 5),
    st('With no friction, a = g sin θ. A 20. kg sled at 25°: F = 83 N and a = 4.1 m/s².', 'Would a 40 kg sled go faster?')],
  dial: { label: 'angle of the ramp', min: 0, max: 60, step: 5, val: 25, fmt: v => `${v}°`, cap: 'Steeper ramp: more pull along it and less normal force.' },
  draw: (t, v) => { const th = rad(v), x0 = 60, y0 = 260, Lr = 400, x1 = x0 + Lr * Math.cos(th), y1 = y0 - Lr * Math.sin(th), u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], sl = t > 2 && v === 25 ? li(t, 2.1, 3) ** 2 * 90 : 0, d = (v > 40 ? 160 : 240) - sl, bx = x0 + u[0] * d + n[0] * 28, by = y0 + u[1] * d + n[1] * 28, W_ = 100, c1 = t > 1 ? ez(t, 1.1, 1.5) : 0, s = W_ * Math.sin(th), c = W_ * Math.cos(th);
    return (v ? `<path d="M${x0} ${y0}L${x1} ${y1}V${y0}Z" fill="${SS}" stroke="${F}" stroke-width="3.5" stroke-linejoin="round"/>` + ang(x0, y0, 60, 0, v, BR, 3.5) + (v > 9 ? N(x0 + 70, y0 - 6, `${v}°`, 's') : '') : path(`M${x0} ${y0}H${x1}`, 'none', 5)) + at(bx, by, rect(-30, -27, 60, 54, '#d9a05a', 3, 3), -v) + arr(bx, by, bx, Math.min(292, by + W_), C, 7) + (c1 > .1 ? (s > 6 ? arr(bx, by, bx - u[0] * s * c1, by - u[1] * s * c1, RD, 7) : '') + arr(bx, by, bx - n[0] * c * c1, by - n[1] * c * c1, BL, 5) + arr(bx + n[0] * 27, by + n[1] * 27, bx + n[0] * (27 + c * c1), by + n[1] * (27 + c * c1), F, 7) : '')
      + (t <= 1 ? L(560, 60, 'weight = mg', 'm', 800, BR, 24) : L(484, 210, 'mg sin θ', 's', 800, RD, 24) + L(484, 242, 'mg cos θ', 's', 800, '#3f6f92', 24) + L(484, 274, 'N = mg cos θ', 's', 800, F, 22)) + (t > 2 ? on(ez(t, 2.1, 2.3), tag(536, 40, 190, `F = ${Math.round(196 * Math.sin(th))} N`, RD, W, 24, 42) + tag(536, 92, 190, `a = ${(9.8 * Math.sin(th)).toFixed(1)} m/s²`, F, I, 24, 42)) : ''); },
  mix: { cap: 'On a ramp, the normal force isn\'t mg. It balances only the part that presses into the ramp.', art: () => { const g = (a, c) => path('M30 210L290 210L290 90Z', SS, 3.5) + at(170, 124, rect(-24, -22, 48, 44, '#d9a05a', 3, 3), -25) + arr(170, 124, 170, 200, C, 6) + a; return duo(g(arr(170, 100, 170, 24, RD, 6) + N(184, 40, 'N = mg?', 's')), g(arr(160, 102, 131, 40, F, 6) + N(150, 40, 'N = mg cos θ', 's')), 'Straight up', 'Perpendicular'); } },
  turn: { q: 'Draw the weight, its two parts and the normal force. Which part makes the skier speed up?', lines: 1, art: () => path('M50 260L560 260L560 60Z', SS, 4) + ang(50, 260, 80, 0, 21, BR, 3.5) + N(142, 250, '21°', 's') + at(330, 148, fig(0, 0, 1, { ll: [[8, -22], [2, -3]], lr: [[14, -22], [8, -3]] }) + path('M-40 2H46', 'none', 5), -21) },
  es: es('Usa la prueba de θ = 0 para decidir entre seno y coseno. Con el control, compara 10° y 50°.', '«Voy a usar coseno para lo que baja» (E06) y «más masa, baja más rápido» (E02).', 'The weight points straight down; mg sin θ points down the slope and makes the skier speed up; mg cos θ points into the slope and N points out of it, with the same size.')
});

/* ===================== PHYS-03.09 ===================== */
add('PHYS-03.09', {
  title: 'Two blocks, one rope',
  steps: [
    st('Blocks of 3.0 kg and 5.0 kg hang from a rope over a pulley. The heavy one wins.', 'Do both blocks have the same acceleration?'),
    st('Whole system: a = (5.0 − 3.0) × 9.8 ÷ 8.0 = 2.45 m/s². The tension is internal, so leave it out.', 'Why do we divide by 8.0 kg?'),
    st('Now only the 3.0 kg block: T = 3.0 × (9.8 + 2.45) = 37 N. The rope pulls just as hard at both ends.', 'Is the tension equal to the weight of a block?')],
  dial: { label: 'mass of the block on the right', min: 1, max: 9, step: 1, val: 5, fmt: v => `${v}.0 kg`, cap: 'With equal masses, a = 0. The bigger the difference, the bigger the acceleration.' },
  draw: (t, v) => { const m1 = 3, a = (v - m1) * 9.8 / (v + m1), T = m1 * (9.8 + a), q = t <= 1 ? li(t, .25, 1) ** 2 : v === 5 ? 1 : cl(.5 + a / 14) * 1, y1 = v === 5 || t <= 1 ? 170 - q * 50 : 145 - a * 6, y2 = v === 5 || t <= 1 ? 120 + q * 50 : 145 + a * 6, s1 = 50, s2 = 26 + 15 * Math.cbrt(v) * 1.2;
    return path('M100 16H300', 'none', 7) + path('M200 16V52', 'none', 5) + path(`M144 66V${y1}M256 66V${y2}`, 'none', 4) + path('M144 66a56 56 0 0 1 112 0', 'none', 4) + circ(200, 66, 50, SS, 4) + dot(200, 66, 7) + rect(144 - s1 / 2, y1, s1, s1, C, 3, 3) + tt(144, y1 + 33, '3.0', 22, 'm', 800, W) + rect(256 - s2 / 2, y2, s2, s2, BL, 3, 3) + tt(256, y2 + s2 / 2 + 8, `${v}.0`, 22, 'm', 800, W) + (t > 2 ? arr(144, y1, 144, y1 - 48, RD, 7) + arr(256, y2, 256, y2 - 48, RD, 7) + L(120, y1 - 24, 'T', 'e', 800, RD, 26) + L(280, y2 - 20, 'T', 's', 800, RD, 26) : '')
      + (t <= 1 ? N(470, 120, 'the 5.0 kg goes down,') + N(470, 150, 'the 3.0 kg goes up') : ap(t - 1, .05, N(476, 50, 'whole system') + M(476, 90, `(${v}.0 − 3.0) × 9.8 ÷ ${v + 3}.0`, 23) + L(476, 130, `a = ${a.toFixed(2).replace('-', '−')} m/s²`, 'm', 800, BR, 27))) + (t > 2 ? ap(t - 2, .1, N(476, 184, 'only the 3.0 kg block') + M(476, 222, `3.0 × (9.8 ${a < 0 ? '−' : '+'} ${Math.abs(a).toFixed(2)})`, 23) + L(476, 264, `T = ${T.toFixed(0)} N`, 'm', 800, RD, 29)) : ''); },
  mix: { cap: '100 N at each end of a rope is a tension of 100 N, not 200 N.', art: () => { const g = s => path('M50 120H270', 'none', 6, BR) + arr(80, 90, 30, 90, BL, 6) + arr(240, 90, 290, 90, BL, 6) + N(60, 74, '100 N') + N(260, 74, '100 N') + s; return duo(g(M(160, 180, 'T = 200 N ?', 27, RD)), g(M(160, 180, 'T = 100 N', 27)), 'Adding both ends', 'Same all along') } },
  turn: { q: 'Find the acceleration of the two boxes. Then draw the forces on box B and find the tension. There is no friction.', lines: 2, art: () => ground(40, 600, 200) + crate(180, 198, 80, 'B 4 kg').replace('font-size="24"', 'font-size="21"') + crate(360, 198, 80, 'A 6 kg').replace('font-size="24"', 'font-size="21"') + path('M220 158H320', 'none', 4) + arr(400, 158, 520, 158, BL, 7) + N(470, 140, '20 N') },
  es: es('Pide el orden: primero todo el sistema, después un solo bloque. Con el control, prueba 3 kg: el sistema queda en equilibrio.', '«La tensión es el peso del bloque» y «100 y 100 dan 200 N» (E02).', 'a = 20 ÷ 10 = 2.0 m/s². Box B: T is the only horizontal force, T = 4 × 2.0 = 8.0 N.')
});
}
