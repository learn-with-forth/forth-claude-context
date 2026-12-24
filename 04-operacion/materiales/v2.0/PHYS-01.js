/* Forth v2.0: animaciones y guías visuales de PHYS-01 One-Dimensional Kinematics. Formato: ver motor.js. */
{
const { F, C, S, I, D, W, SS, CR, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, add, cl, li, ez, mx, on, at, rn, box, duo } = window.V2;
const L = (x, y, s, a = 'm', w = 700, f = F, z = 22) => tt(x, y, s, z, a, w, f);
const walk = (x, y, k, ph, dir = 1, shirt = C) => { const s = Math.sin(ph) * 13; return `<g transform="translate(${x.toFixed(1)} ${y}) scale(${dir * k} ${k})">${fig(0, 0, 1, { ll: [[-s * .7 + 2, -24], [-s, -3]], lr: [[s * .7 + 2, -24], [s, -3]], la: [[s * .6, -58], [s, -44]], ra: [[-s * .6, -58], [-s, -44]], shirt })}</g>`; };
const axis = (x0, x1, y, a, b, u, st = 1, lab = q => q) => path(`M${x0} ${y}H${x1}`, 'none', 4) + Array.from({ length: Math.floor((b - a) / st) + 1 }, (_, i) => { const q = a + i * st, x = x0 + (q - a) * u; return path(`M${x} ${y - 8}v16`, 'none', q === 0 ? 5 : 3) + L(x, y + 32, String(lab(q)).replace('-', '−'), 'm', q === 0 ? 800 : 600, F, 21); }).join('');
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1);

/* ===================== PHYS-01.01 ===================== */
add('PHYS-01.01', {
  title: 'How far, and from where?',
  steps: [
    { s: 4, cap: 'Start at 0 and walk 6 m to the right. So far, distance and displacement are both 6 m.', ask: 'Which direction did we choose as positive?' },
    { s: 4, cap: 'Turn around and walk 4 m to the left. The distance keeps growing; the displacement gets smaller.', ask: 'Why does one number grow while the other one shrinks?' },
    { s: 3, cap: 'Distance: the whole path, 10 m. Displacement: from start to end, +2 m.', ask: 'Where should you go so that the displacement is zero?' }],
  draw: t => {
    const U = 66, X = q => 84 + q * U, a = 6 * li(t, .1, .95), b = 4 * li(t, 1.05, 1.95), x = a - b, k = ez(t, 2.1, 2.6);
    return axis(84, 614, 206, 0, 7, U) + walk(X(x), 200, 1.02, (a + b) * 5, b > 0 ? -1 : 1)
      + on(1 - k * .75, line([[X(0), 84], [X(a), 84]], C, 7) + (b > 0 ? line([[X(6), 84], [X(6), 64], [X(x), 64]], BL, 7) : '')) + dash(X(0), 22, X(0), 200, GR, 2.4)
      + (k > 0 ? on(k, arr(X(0), 34, X(2), 34, RD, 8)) : '')
      + rect(40, 252, 262, 42, SS, 8, 0) + L(54, 281, 'distance', 's', 600) + L(290, 281, `${(a + b).toFixed(1)} m`, 'e', 800, BR, 24) + rect(324, 252, 280, 42, SS, 8, 0) + L(338, 281, 'displacement', 's', 600) + L(592, 281, `${sg(x)} m`, 'e', 800, RD, 24);
  },
  mix: { cap: 'After a whole lap, the distance is 400 m but the displacement is 0: you are back where you started.', art: () => { const tr = (c, s, z) => `<rect x="50" y="62" width="220" height="150" rx="75" fill="${S}" stroke="${F}" stroke-width="4"/><rect x="82" y="94" width="156" height="86" rx="43" fill="${W}" stroke="${F}" stroke-width="3"/><rect x="66" y="78" width="188" height="118" rx="59" fill="none" stroke="${c}" stroke-width="6"/>` + path('M160 178V214', 'none', 4) + L(160, 146, s, 'm', 800, F, z) + L(160, 246, 'start = end', 'm', 600, F, 21); return duo(tr(RD, '400 m?', 27), tr(C, 'Δx = 0', 27), 'Displacement: 400 m', 'Displacement: 0'); } },
  turn: { q: 'A drone starts at 2 m, goes to 8 m and ends at −1 m. Find its distance and its displacement.', art: () => { const X = q => 130 + q * 54; return at(0, 0, axis(76, 610, 200, -1, 8, 54)) + line([[X(2), 80], [X(8), 80]], C, 7) + arr(X(8), 126, X(-1), 126, BL, 7) + path(`M${X(8)} 80V126`, 'none', 7, BL) + dot(X(2), 80, 9) + L(X(2), 58, 'start', 'm') + L(X(-1) + 4, 108, 'end', 'm') + L(604, 272, 'meters', 'e', 600, F, 21); } },
  es: { uso: 'Cubre los contadores al final del paso 1 y pide que prediga los dos números después de regresar.', error: 'Sumar todo para el desplazamiento o quitarle el signo (E02, E03).', clave: 'Distance: 6 + 9 = 15 m. Displacement: −1 − 2 = −3 m.' }
});

/* ===================== PHYS-01.02 ===================== */
const house = (x, y, c) => rect(x, y - 44, 56, 44, c, 0, 3) + path(`M${x - 7} ${y - 44}L${x + 28} ${y - 76}L${x + 63} ${y - 44}Z`, F, 2) + rect(x + 21, y - 24, 15, 24, F, 0, 0);
add('PHYS-01.02', {
  title: 'Why the average isn\'t in the middle',
  steps: [
    { s: 3, cap: 'Going there: 60 miles at 60 mph. It takes 1 hour.', ask: 'How long will the way back take at 30 mph?' },
    { s: 5, cap: 'Coming back: the same 60 miles at 30 mph. It takes 2 hours.', ask: 'At which speed did you spend more time?' },
    { s: 3, cap: 'Total distance ÷ total time = 120 mi ÷ 3 h = 40 mph. The slow part lasts longer, so it counts more.', ask: 'Which return speed would give an average of 45 mph? Try it with the slider.' }],
  dial: { label: 'speed on the way back', min: 10, max: 60, step: 5, val: 30, fmt: v => `${v} mph`, cap: 'Watch the orange bar: the slower you come back, the more time you spend at that speed.' },
  draw: (t, v) => {
    const a = li(t, .05, .95), b = li(t, 1.05, 1.95), tb = 60 / v, k = ez(t, 2.1, 2.6), u = Math.min(150, 500 / (1 + tb)), x = b > 0 ? mx(452, 100, b) : mx(100, 452, a), w1 = u * a, w2 = u * tb * b, av = 120 / (1 + tb);
    return path('M30 112H610', 'none', 5) + house(36, 109, SKY) + house(548, 109, CR) + car(x, 109, .8, b > 0 ? C : BL, b > 0 && b < 1 ? -1 : 1) + L(320, 36, b > 0 ? `${v} mph` : '60 mph', 'm', 800, F, 27) + L(320, 140, '60 miles', 'm', 600, F, 21)
      + L(56, 180, 'time', 's', 700) + rect(56, 190, Math.max(w1, 1), 40, BL, 3, 2.5) + (w2 > 0 ? rect(56 + u, 190, w2, 40, C, 3, 2.5) : '') + (a >= 1 ? L(56 + u / 2, 218, '1 h', 'm', 800, W) : '') + (b >= 1 ? L(56 + u + u * tb / 2, 218, `${+tb.toFixed(1)} h`, 'm', 800, W) : '')
      + on(k, L(320, 278, `120 mi ÷ ${+(1 + tb).toFixed(1)} h  =  ${+av.toFixed(1)} mph`, 'm', 800, BR, 29));
  },
  mix: { cap: 'Don\'t average the two speeds. Use total distance and total time.', art: () => duo(L(160, 96, '60 + 30', 'm', 800, F, 29) + path('M88 112h144', 'none', 4) + L(160, 146, '2', 'm', 800, F, 29) + L(160, 206, '= 45 mph', 'm', 800, F, 29), L(160, 96, '60 + 60 mi', 'm', 800, F, 29) + path('M76 112h168', 'none', 4) + L(160, 146, '1 + 2 h', 'm', 800, F, 29) + L(160, 206, '= 40 mph', 'm', 800, F, 29), 'Middle of the speeds', 'Total ÷ total') },
  turn: { q: 'The picture shows a run with a stop. Find the average speed for the whole 40 s.', art: () => { const r = (x, w, c, a, b) => rect(x, 104, w, 62, c, 3, 3) + L(x + w / 2, 144, a, 'm', 800) + L(x + w / 2, 200, b, 'm', 700); return L(40, 74, 'distance', 's', 700) + r(40, 140, S, '100 m', '10 s') + r(180, 140, W, 'stop', '10 s') + r(320, 280, CR, '100 m', '20 s') + arr(40, 236, 610, 236, F, 3.4) + L(606, 270, 'time', 'e', 700); } },
  es: { uso: 'Pide la predicción del promedio antes del paso 3. Con el control, busca la velocidad de regreso que da un promedio de 45 mph (36 mph: en el control queda entre 35 y 40).', error: 'Promediar las dos velocidades (E02). La barra de tiempo muestra por qué la parte lenta pesa más.', clave: '200 m ÷ 40 s = 5.0 m/s. The 10 s stopped also count.' }
});

/* ===================== PHYS-01.03 ===================== */
const mo = (v0, a, y, tm, o = {}) => { const K = o.k || 14, x0 = o.x || 70, X = s => x0 + K * (v0 * s + a * s * s / 2), n = Math.floor(tm + 1e-6); return Array.from({ length: n + 1 }, (_, i) => dot(X(i), y, 7) + (o.arrows === false ? '' : (Math.abs(v0 + a * i) > .05 ? arr(X(i), y - 26, X(i) + (v0 + a * i) * 6.5, y - 26, BL, 5) : ''))).join(''); };
add('PHYS-01.03', {
  title: 'What does acceleration look like?',
  steps: [
    { s: 4, cap: 'Constant velocity: one dot per second, evenly spaced. The velocity arrows are equal, so a = 0.', ask: 'Could this be a very fast jet? Why?' },
    { s: 4, cap: 'Speeding up: the dots spread out and the arrows grow by the same amount every second.', ask: 'How much does the velocity change each second?' },
    { s: 4, cap: 'Slowing down: the dots get closer and the arrows shrink. Here a points against v.', ask: 'What will happen one second after the car stops?' }],
  dial: { label: 'acceleration', min: -1.5, max: 1.5, step: .5, val: -1.5, fmt: v => `${sg(v)} m/s²`, cap: 'The car starts at 6 m/s. Compare the space between the dots and the length of the arrows.' },
  draw: (t, v) => {
    const i = Math.min(2, Math.max(0, Math.ceil(t) - 1)), u = t - i, dl = t === 3 && v !== -1.5, [v0, a] = dl ? [6, v] : [[6, 0], [2, 2], [6, -1.5]][i], s = 4 * li(u, .05, .92), K = 13.2, X = q => 104 + K * (v0 * q + a * q * q / 2), vv = v0 + a * s;
    return path('M20 236H620', 'none', 5) + mo(v0, a, 262, s, { k: K, x: 104, arrows: false }) + Array.from({ length: Math.floor(s + 1e-6) + 1 }, (_, n) => Math.abs(v0 + a * n) > .05 ? (() => { const y = 58 + n * 21; return arr(104, y, 104 + (v0 + a * n) * 15, y, BL, 6) + L(94, y + 8, `${n} s`, 'e', 600, F, 21); })() : L(94, 66 + n * 21, `${n} s`, 'e', 600, F, 21) + L(108, 66 + n * 21, 'v = 0', 's', 700, BL, 21)).join('')
      + car(X(s) - 85, 234, .8) + rect(400, 28, 214, 112, SS, 8, 0) + L(416, 62, 'v', 's', 800, BL, 25) + L(600, 62, `${vv.toFixed(1)} m/s`, 'e', 800, F, 25) + L(416, 102, 'a', 's', 800, C, 25) + L(600, 102, `${a ? sg(a) : '0'} m/s²`, 'e', 800, F, 25) + (a ? arr(507 - Math.sign(a) * 36 * Math.min(1.3, Math.abs(a) / 1.5), 122, 507 + Math.sign(a) * 36 * Math.min(1.3, Math.abs(a) / 1.5), 122, C, 6) : '')
      + L(320, 294, 'one dot every second', 'm', 600, F, 21);
  },
  mix: { cap: 'A negative acceleration doesn\'t always slow things down. If v is also negative, the object speeds up.', art: () => { const s = (a, d) => L(56, 92, 'v', 'm', 800, BL, 27) + (d ? arr(236, 84, 104, 84, BL, 8) : arr(104, 84, 236, 84, BL, 8)) + L(56, 148, 'a', 'm', 800, C, 27) + arr(212, 140, 128, 140, C, 8) + L(160, 206, a, 'm', 700); return duo(s('"minus a = slower"', 0).replace(BL, BL) + L(160, 234, 'only true if v is +', 'm', 600, F, 21), s('same direction:', 1) + L(160, 234, 'it speeds up', 'm', 600, F, 21), 'Looking at one sign', 'Comparing both signs'); } },
  turn: { q: 'One dot per second, moving to the right. Which one speeds up? Which one slows down? Which one has a = 0?', art: () => { const r = (y, s, p) => L(50, y + 9, s, 'm', 800, F, 27) + path(`M84 ${y}H620`, 'none', 2.4, S) + p.map(x => dot(x, y, 10)).join(''); return r(66, 'A', [100, 200, 300, 400, 500, 600]) + r(146, 'B', [100, 120, 180, 280, 420, 600]) + r(226, 'C', [100, 280, 420, 520, 580, 600]) + arr(420, 276, 600, 276, C, 5) + L(406, 283, 'direction of motion', 'e', 600, F, 21); } },
  es: { uso: 'Detente antes de que aparezca el último punto y pide que señale dónde caerá. Con el control, compara +1.5 y −1.5.', error: '«Aceleración negativa = frenar» (E02) y confundir rápido con acelerado.', clave: 'B speeds up (the dots spread out). C slows down (they get closer). A has a = 0 (even spacing).' }
});

/* ===================== PHYS-01.04 ===================== */
const story = q => q <= 4 ? 2 + 3 * q : q <= 6 ? 14 : 14 - 6 * (q - 6);   // x en m, q en s
add('PHYS-01.04', {
  title: 'Draw the graph while you walk',
  steps: [
    { s: 5, cap: 'Walking away at a steady 3 m/s: the x–t line goes up, and the v–t line is flat at 3.', ask: 'Does a line that goes up mean a hill?' },
    { s: 3, cap: 'Standing still: time passes but x doesn\'t change. The x–t line is flat, and v = 0.', ask: 'What would a flat line on the v–t graph above zero mean?' },
    { s: 4, cap: 'Coming back, faster: the x–t line goes down and it is steeper. The velocity is −6 m/s.', ask: 'How do you read the velocity from the x–t graph?' }],
  draw: t => {
    const q = t <= 1 ? 4 * t : t <= 2 ? 4 + 2 * (t - 1) : 6 + 2 * (t - 2), x = story(q), X = m => 60 + m * 36, gx = s => 74 + s * 26, hx = s => 392 + s * 26, gy = m => 268 - m * 8.4, hy = v => 206 - v * 9, v = q <= 4 ? 3 : q <= 6 ? 0 : -6;
    const mv = q > 0 && (q < 4 || q > 6);
    const vl = [[0, 3], [Math.min(q, 4), 3]].concat(q > 4 ? [[4, 0], [Math.min(q, 6), 0]] : [], q > 6 ? [[6, -6], [q, -6]] : []);
    return path('M40 92H624', 'none', 4.5) + Array.from({ length: 8 }, (_, i) => path(`M${X(i * 2)} 92v9`, 'none', 3) + L(X(i * 2), 122, i * 2, 'm', 600, F, 21)).join('') + walk(X(x), 90, .8, mv ? x * 4 : 0, q > 6 ? -1 : 1)
      + axes(74, 268, 240, 132, '', '') + L(88, 152, 'x (m)', 's', 700, F, 21) + L(312, 294, 't (s)', 'e', 600, F, 21) + line([[0, 2]].concat(q > 4 ? [[4, 14]] : [], q > 6 ? [[6, 14]] : [], [[q, x]]).map(([a, b]) => [gx(a), gy(b)]), C, 6) + dot(gx(q), gy(x), 8) + L(66, gy(14) + 7, '14', 'e', 600, F, 21) + L(66, gy(2) + 7, '2', 'e', 600, F, 21)
      + arr(392, 206, 622, 206, F, 2.2) + arr(392, 278, 392, 136, F, 2.2) + L(406, 152, 'v (m/s)', 's', 700, F, 21) + L(626, 234, 't (s)', 'e', 600, F, 21) + vl.reduce((o, p, i) => i % 2 ? o + line([[hx(vl[i - 1][0]), hy(vl[i - 1][1])], [hx(p[0]), hy(p[1])]], BL, 6) : o, '') + dot(hx(q), hy(v), 8) + L(384, hy(3) + 7, '3', 'e', 600, F, 21) + L(384, hy(-6) + 7, '−6', 'e', 600, F, 21) + L(384, 213, '0', 'e', 600, F, 21);
  },
  mix: { cap: 'A graph isn\'t a picture of the road. A line that goes up on x–t means that you are moving away.', art: () => { const g = axes(60, 226, 220, 164, '', '') + line([[62, 220], [236, 96]], C, 7) + L(74, 82, 'x', 's', 700) + L(278, 252, 't', 'e', 700); return duo(g + at(148, 154, walk(0, 0, .72, 1), -35), g + dot(236, 96, 8) + L(216, 210, 'farther away', 'm', 600, F, 21), 'Walking up a hill?', 'Moving away'); } },
  turn: { q: 'Use the x–t graph to draw the v–t graph of the same motion. Write the values on the axis.', lines: 2, art: () => axes(60, 220, 236, 180, '', '') + L(74, 56, 'x (m)', 's', 700, F, 21) + L(296, 252, 't (s)', 'e', 600, F, 21) + line([[60, 220], [160, 90], [260, 90]], C, 7) + dash(160, 90, 160, 220) + dash(60, 90, 160, 90) + L(160, 246, '5', 'm', 700, F, 21) + L(52, 97, '10', 'e', 700, F, 21) + axes(384, 220, 236, 180, '', '') + L(398, 56, 'v (m/s)', 's', 700, F, 21) + L(620, 252, 't (s)', 'e', 600, F, 21) + [484, 584].map(x => dash(x, 60, x, 220, S, 2.4)).join('') + L(484, 246, '5', 'm', 700, F, 21) + path('M260 220v8', 'none', 3) + L(180, 284, 'from 0 s to 10 s', 'm', 600, F, 21) },
  es: { uso: 'Corre el paso 1 y pide que dibuje con el dedo cómo seguirá la línea si se queda quieto. Usa «Move through time» para ir y volver en los cambios.', error: 'Leer la gráfica como un dibujo del camino (E07) y creer que una línea plana en v–t es «quieto».', clave: 'From 0 to 5 s: a flat line at 2 m/s (10 m ÷ 5 s). From 5 to 10 s: a flat line at 0.' }
});

/* ===================== PHYS-01.05 ===================== */
const ped = (x, y) => at(x, y, walk(0, 0, .5, 1.2, -1, YE));
add('PHYS-01.05', {
  title: 'Reaction plus braking',
  steps: [
    { s: 4, cap: 'The driver sees the danger. During 1.5 s of reaction, the car keeps its velocity: 26.8 m/s × 1.5 s = 40 m.', ask: 'Why doesn\'t the car slow down yet?' },
    { s: 5, cap: 'Now it brakes at −7.0 m/s². The velocity drops to zero in another 51 m.', ask: 'Which equation doesn\'t need the time?' },
    { s: 3, cap: 'Total: 91 m, about 300 ft. That is a football field without the end zones.', ask: 'If the speed is half, is the braking distance half?' }],
  dial: { label: 'speed before braking', min: 10, max: 80, step: 5, val: 60, fmt: v => `${v} mph`, cap: 'Compare 30 and 60 mph. Reaction doubles, but braking is 4 times as long.' },
  draw: (t, v) => {
    const m = v * .44704, r = m * 1.5, b = m * m / 14, tb = m / 7, K = 580 / 150, X = q => 30 + q * K, a = li(t, .1, .95), u = li(t, 1.05, 1.95), s = tb * u, x = a * r + (u > 0 ? m * s - 3.5 * s * s : 0), vv = u > 0 ? m - 7 * s : m, k = ez(t, 2.05, 2.4);
    return path('M10 128H630', 'none', 5) + Array.from({ length: 6 }, (_, i) => path(`M${X(i * 30)} 128v10`, 'none', 3.4) + L(X(i * 30), 160, i === 5 ? '150 m' : i * 30, 'm', 600, F, 21)).join('') + (v === 60 ? ped(X(108), 126) : '') + car(X(x) - (X(x) > 60 ? 53 : 20), 126, .5, u > 0 && u < 1 ? RD : C)
      + rect(X(0), 178, Math.max(1, a * r * K), 34, BL, 2, 2.6) + (u > 0 ? rect(X(r), 178, Math.max(1, (x - r) * K), 34, C, 2, 2.6) : '') + (a >= 1 && r * K > 60 ? L(X(r / 2), 203, `${Math.round(r)} m`, 'm', 800, W) : '') + (u >= 1 && b * K > 60 ? L(X(r + b / 2), 203, `${Math.round(b)} m`, 'm', 800, W) : '')
      + rect(30, 24, 206, 46, F, 8, 0) + L(133, 56, `v = ${Math.max(0, vv).toFixed(1)} m/s`, 'm', 800, I, 24)
      + L(30, 244, 'reaction', 's', 700, '#3f6f92') + L(150, 244, 'braking', 's', 700, BR) + on(k, L(610, 246, `${Math.round(r)} + ${Math.round(b)} = ${Math.round(r) + Math.round(b)} m`, 'e', 800, F, 27) + dim(X(0), 266, X(r + b), 266) + L(320, 294, `about ${Math.round((r + b) * 3.281 / 5) * 5} ft`, 'm', 700, BR));
  },
  mix: { cap: 'Double the speed isn\'t double the braking distance. It is 4 times as long, because v is squared.', art: () => { const c = (y, w, s, a) => L(24, y - 12, s, 's', 700) + rect(24, y, w, 34, C, 2, 2.6) + (w > 90 ? L(24 + w / 2, y + 25, a, 'm', 800, W) : L(34 + w, y + 25, a, 's', 800)); return duo(c(96, 62, '30 mph', '13 m') + c(178, 124, '60 mph', '26 m?'), c(96, 62, '30 mph', '13 m') + c(178, 248, '60 mph', '51 m'), 'Twice as long', '4 times as long'); } },
  turn: { q: 'A car goes 20 m/s, reacts for 1 s and brakes to a stop in 4 s. Shade the area and find the total distance.', art: () => axes(90, 236, 480, 206, '', '') + L(104, 44, 'v (m/s)', 's', 700, F, 21) + L(570, 286, 't (s)', 'e', 600, F, 21) + line([[90, 96], [176, 96], [520, 236]], C, 7) + L(80, 103, '20', 'e', 700) + [1, 2, 3, 4, 5].map(i => path(`M${90 + i * 86} 230v12`, 'none', 3) + L(90 + i * 86, 264, i, 'm', 600, F, 21)).join('') + dash(176, 96, 176, 236, F, 2.4) },
  es: { uso: 'Antes del paso 3, pide que compare el resultado con su predicción de la Hook card. Con el control, compara 30 y 60 mph.', error: '«Al doble de velocidad, el doble de frenado» (E02) y olvidar la reacción (E08). Supone 1.5 s y 7.0 m/s² en pavimento seco.', clave: 'Rectangle 20 × 1 = 20 m, plus triangle ½ × 4 × 20 = 40 m. Total: 60 m.' }
});

/* ===================== PHYS-01.06 ===================== */
add('PHYS-01.06', {
  title: 'Up, stop, down: gravity never turns off',
  steps: [
    { s: 4, cap: 'Going up: the velocity points up and gets smaller by 9.8 m/s every second. The acceleration points down.', ask: 'What will v and a be at the highest point?' },
    { s: 3, cap: 'At the top, v = 0 for an instant, but a is still 9.8 m/s² downward.', ask: 'What would the ball do if a were also zero there?' },
    { s: 4, cap: 'Going down: the velocity grows downward. At the same height, it has the same speed as on the way up.', ask: 'How long is the whole trip if the way up takes 1.50 s?' }],
  dial: { label: 'gravity', min: 1.6, max: 9.8, step: .1, val: 9.8, fmt: v => `${v.toFixed(1)} m/s²`, cap: 'A weaker gravity bends the line less, and the ball takes longer to come down. The Moon has g = 1.6 m/s².' },
  draw: (t, g) => {
    if (t === 3 && g !== 9.8) { const v = 14.7, T = 2 * v / g, H = v * v / 2 / g, sy = Math.min(17, 190 / H), sx = 400 / Math.max(T, 6), gx = 110, gy = 240, yy = q => v * q - g * q * q / 2; return axes(gx, gy, 460, 218, '', '') + L(124, 38, 'height', 's', 700, F, 21) + L(570, 270, 'time', 'e', 600, F, 21) + line(plot(q => 14.7 * q - 4.9 * q * q, 0, 3).map(([q, h]) => [gx + q * sx, gy - h * sy]), S, 6) + line(plot(yy, 0, T).map(([q, h]) => [gx + q * sx, gy - h * sy]), C, 7) + L(330, 292, `${H.toFixed(1)} m high, ${T.toFixed(1)} s in the air (Earth: 11.0 m, 3.0 s)`, 'm', 700, BR, 21); }
    const q = t <= 1 ? 1.4 * t : t <= 2 ? 1.4 + .1 * ez(t, 1, 1.4) : 1.5 + 1.5 * (t - 2), y = 14.7 * q - 4.9 * q * q, v = 14.7 - 9.8 * q, Y = h => 254 - h * 19, V = z => 156 - z * 7.2, gx = s => 400 + s * 66;
    const bx = q <= 1.5 ? 130 : 190, z = Math.abs(v) < .06 ? 0 : v;
    return ground(40, 260, 268) + Array.from({ length: 7 }, (_, i) => i * .5 < q - .02 ? `<g opacity=".35">${circ(i * .5 <= 1.5 ? 130 : 190, Y(14.7 * i * .5 - 4.9 * i * i * .25), 12, C, 2)}</g>` : '').join('') + circ(bx, Y(y), 14, C, 3) + (Math.abs(z) > .4 ? ((e) => arr(bx - 32, e + z * 5, bx - 32, e, BL, 7))(Math.min(262, Y(y) - z * 5)) : L(bx - 24, Y(y) + 7, 'v = 0', 'e', 800, BL)) + ((e) => arr(bx + 34, e - 54, bx + 34, e, C, 7))(Math.min(262, Y(y) + 32)) + L(bx + 48, Math.min(244, Y(y) + 14), 'a', 's', 800, BR, 25)
      + L(300, 150, 'v', 'm', 800, BL, 25) + L(300, 178, `${(z >= 0 ? '' : '−') + Math.abs(z).toFixed(1)}`, 'm', 800, F, 24) + L(300, 204, 'm/s', 'm', 600, F, 21)
      + arr(400, 156, 626, 156, F, 2.2) + arr(400, 272, 400, 34, F, 2.2) + L(414, 50, 'v (m/s)', 's', 700, F, 21) + L(628, 186, 't (s)', 'e', 600, F, 21) + L(392, V(14.7) + 7, '14.7', 'e', 600, F, 21) + L(392, V(-14.7) + 7, '−14.7', 'e', 600, F, 21) + line([[gx(0), V(14.7)], [gx(q), V(v)]], BL, 6) + dot(gx(q), V(v), 8) + (t > 2 ? on(ez(t, 2.4, 2.8), L(414, 274, 'slope = −9.8', 's', 700, BR, 21)) : '');
  },
  mix: { cap: 'Without air, heavier things don\'t fall faster. Both gain 9.8 m/s of velocity every second.', art: () => { const p = (a, b) => ground(20, 300, 234) + dash(40, 60, 280, 60, S, 2.4) + rect(74, a - 40, 40, 40, F, 4, 0) + circ(226, b - 12, 12, C, 3) + L(94, 48, '10 kg', 'm', 700, F, 21) + L(226, 48, '0.1 kg', 'm', 700, F, 21); return duo(p(232, 130), p(170, 170) + arr(136, 146, 136, 196, BL, 6) + arr(196, 146, 196, 196, BL, 6), 'Heavy first?', 'Side by side'); } },
  turn: { q: 'A ball goes straight up and comes down (no air). At each dot, draw the velocity arrow. Then draw the acceleration arrow.', art: () => { const p = [[200, 226], [200, 118], [320, 64], [440, 118], [440, 226]]; return ground(60, 580, 262) + dash(200, 212, 200, 86, S, 4) + dash(440, 86, 440, 212, S, 4) + p.map(([x, y]) => circ(x, y, 12, C, 3)).join('') + L(320, 36, 'top', 'm') + L(104, 172, 'going up', 'm', 700, F, 21) + L(552, 172, 'coming down', 'm', 700, F, 21) + L(320, 296, 'It is one vertical line: here the two halves are drawn apart.', 'm', 600, F, 21); } },
  es: { uso: 'Detente justo antes de la parte más alta y pide que diga v y a. Con el control, llega hasta 1.6 m/s² (la Luna).', error: '«Arriba, la aceleración es cero» (E02). La recta de v–t no cambia de pendiente al pasar por cero.', clave: 'Velocity: up on the way up, down on the way down; longer at the bottom, and no arrow at the top (v = 0). Acceleration: the same downward arrow at all five dots, also at the top.' }
});
}
