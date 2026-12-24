/* Forth v2.0: animaciones y guías visuales de PHYS-00 Foundations of Physics. Formato: ver motor.js. */
{
const { F, C, S, I, D, W, SS, CR, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, ang, add, li, ez, mx, on, at, rn, box, duo } = window.V2;
const L = (x, y, s, a = 'm', w = 700, f = F, z = 22) => tt(x, y, s, z, a, w, f);
const ball = (x, y, r = 24, a = 0) => circ(x, y, r, C, 3) + at(x, y, path(`M${-r * .72} ${-r * .7}Q0 0 ${-r * .72} ${r * .7}M${r * .72} ${-r * .7}Q0 0 ${r * .72} ${r * .7}`, 'none', 2.4), a);
const feather = (x, y, r = 0) => at(x, y, path('M-26 0Q0-20 28 0Q0 18-26 0ZM-38 2L28 0', W, 2.6) + path('M-8-10l6 9M6-9l5 8M-6 9l6-8M8 8l5-7', 'none', 1.8), r);

/* ===================== PHYS-00.01 ===================== */
add('PHYS-00.01', {
  title: 'From a real ball to a model',
  steps: [
    { s: 3, cap: 'A real ball has seams, color, spin and air all around it. That is a lot to describe.', ask: 'Which of these details change how fast it falls?' },
    { s: 3, cap: 'A model keeps only what matters for the question. Here: one dot and one force, its weight.', ask: 'What did we leave out on purpose?' },
    { s: 4, cap: 'Test it: over a few meters, the ball almost matches the model without air. The feather doesn\'t.', ask: 'For which object does this model stop working?' }],
  draw: t => {
    if (t <= 2) { const g = ez(t, 1.05, 1.6); return on(1 - g, ball(mx(320, 320, g), 146, 62, t * 160) + [84, 146, 208].map((y, i) => path(`M${70 + (i % 2) * 20} ${y}q22-14 44 0t44 0t44 0`, 'none', 3.4, BL)).join('') + path('M398 84a98 98 0 0 1 20 96m-12-10l11 12 12-12', 'none', 3.4) + on(ez(t, .2, .5), L(160, 260, 'air', 'm', 600) + L(484, 142, 'spin', 'm', 600) + L(320, 262, 'seams, color, size…', 'm', 600)))
      + on(g, dot(320, 116, 13) + arr(320, 126, 320, mx(130, 236, ez(t, 1.5, 1.9)), C, 8) + on(ez(t, 1.7, 1.95), L(340, 196, 'weight', 's', 800, F, 25) + L(320, 280, 'one dot, one force', 'm', 700))); }
    const q = li(t, 2.05, 2.85), Y = k => 44 + 190 * Math.min(1, k), y1 = Y(q * q * 1.12), y2 = Y(q * q * 1.06), y3 = 44 + 78 * q;
    return ground(60, 580, 252) + dash(60, 44, 580, 44, S, 2.4) + dot(150, Math.min(240, y1), 12) + ball(320, Math.min(230, y2), 20) + feather(490, y3, 14 * Math.sin(q * 14)) + L(150, 290, 'model (no air)', 'm') + L(320, 290, 'ball', 'm') + L(490, 290, 'feather', 'm') + (q > .97 ? on(ez(t, 2.85, 2.98), L(320, 28, 'the model works here', 'm', 700, F, 21) + L(520, 192, 'but not here', 'm', 700, BR, 21)) : '');
  },
  mix: { cap: 'If you change the car and the ramp, you can\'t tell which one mattered. Change one variable at a time.', art: () => { const r = (x, h, m, s) => path(`M${x} 190V${190 - h}L${x + 124} 190Z`, S, 3) + at(x + 26, 190 - h + h * .2 - 3, rect(-18, -24, 36, 17, m ? D : C, 4, 2.4) + dot(-9, -5, 5) + dot(9, -5, 5), Math.atan(h / 124) * 57.3) + L(x + 62, 222, s, 'm', 600, F, 21); return duo(r(20, 92, 1, 'heavy') + r(172, 34, 0, 'light'), r(20, 62, 1, 'heavy') + r(172, 62, 0, 'light'), 'Two changes', 'One change'); } },
  turn: { q: 'The same toy car goes down two ramps. Label the drawing: what do you change, what do you measure, and what stays the same?', art: () => { const r = (x, h) => path(`M${x} 210V${210 - h}L${x + 180} 210Z`, S, 3) + at(x + 34, 210 - h + h * .19 - 3, rect(-20, -26, 40, 18, C, 4, 2.6) + dot(-10, -6, 6) + dot(10, -6, 6), Math.atan(h / 180) * 57.3) + ground(x - 6, x + 262, 212) + arr(x + 192, 192, x + 246, 192, C, 5) + L(x + 220, 176, 'v = ?', 'm', 700); return r(40, 60) + r(350, 126) + dim(26, 150, 26, 209) + dim(336, 84, 336, 209) + L(170, 270, 'low ramp', 'm') + L(480, 270, 'high ramp', 'm'); } },
  es: { uso: 'Antes del paso 2, pide que tache los detalles que no importan. En el paso 3, pregunta cuál objeto se parece más al modelo.', error: '«Un modelo simple está mal» (E02). El modelo es útil dentro de sus límites: la bola sí, la pluma no.', clave: 'Change: height of the ramp. Measure: speed at the bottom (v). Same: car, length of the base, floor and starting without a push.' }
});

/* ===================== PHYS-00.02 ===================== */
add('PHYS-00.02', {
  title: 'How many digits can a ruler give you?',
  steps: [
    { s: 3, cap: 'The edge is past 6 cm and before 7 cm. The big marks give the first digit: 6.', ask: 'What do the small marks between them mean?' },
    { s: 3, cap: 'Each small mark is 0.1 cm. The edge is between 6.3 and 6.4, so 6.3 is certain.', ask: 'Are you sure about the 3? How do you know?' },
    { s: 3, cap: 'Judge the last digit between the two marks: about halfway. The length is 6.35 cm.', ask: 'Why would 6.352 cm be too much?' }],
  dial: { label: 'move the edge', min: 6.02, max: 6.98, step: .01, val: 6.35, fmt: v => `${v.toFixed(2)} cm`, cap: 'Read the ruler first and say your number. Then check it next to the slider.' },
  draw: (t, v) => {
    const X = q => 50 + (q - 6) * 540, e = X(mx(6, v, ez(t, 0, .7))), z = ez(t, 1.1, 1.6), lo = Math.floor(v * 10 + 1e-6) / 10;
    return rect(-10, 48, e + 10, 76, C, 0, 4) + rect(-10, 126, 670, 96, I, 0, 3.5) + (z > 0 ? on(z, `<rect x="${X(lo)}" y="128" width="54" height="50" fill="${YE}" opacity=".75"/>`) : '')
      + Array.from({ length: 11 }, (_, i) => path(`M${X(6 + i / 10)} 127v${i % 10 ? i % 5 ? 32 : 44 : 56}`, 'none', i % 10 ? 3 : 5)).join('') + L(X(6), 212, '6 cm', 'm', 800, F, 25) + L(X(7), 212, '7 cm', 'm', 800, F, 25) + dash(e, 34, e, 186, RD, 4)
      + (t <= 1 ? on(ez(t, .7, .95), L(320, 270, '6 . _ _', 'm', 800, F, 34)) : t <= 2 ? on(ez(t, 1.6, 1.9), L(320, 270, `${lo.toFixed(1)} _`, 'm', 800, F, 34) + L(410, 268, 'certain', 's', 600)) : L(320, 270, t === 3 && v !== 6.35 ? '?' : `${lo.toFixed(1)}`, 'm', 800, F, 34) + (v === 6.35 ? on(ez(t, 2.3, 2.7), L(347, 270, '5', 's', 800, C, 34) + L(386, 268, 'cm (the 5 is estimated)', 's', 600, F, 21) ) : ''));
  },
  mix: { cap: 'Precise means the results agree with each other. Accurate means they are close to the real value. You want both.', art: () => { const tg = d => [92, 62, 32].map((r, i) => circ(160, 146, r, [W, SS, C][i], 3)).join('') + d.map(([x, y]) => dot(x, y, 8, D) + circ(x, y, 8, D, 2, W)).join(''); return duo(tg([[92, 96], [108, 90], [98, 112], [112, 106]]), tg([[152, 138], [168, 142], [156, 156], [170, 158]]), 'Precise, not accurate', 'Precise and accurate'); } },
  turn: { q: 'The pencil doesn\'t start at zero. How long is it? Write the certain digits and one estimated digit.', art: () => { const X = q => 40 + q * 100; return rect(X(1), 70, 316, 34, YE, 0, 3) + path(`M${X(1) + 316} 70L${X(4.65)} 87L${X(1) + 316} 104Z`, CR, 3) + path(`M${X(4.65) - 14} 80L${X(4.65)} 87L${X(4.65) - 14} 94Z`, D, 2) + rect(20, 126, 600, 92, I, 0, 3.5) + Array.from({ length: 56 }, (_, i) => path(`M${X(i / 10)} 127v${i % 10 ? i % 5 ? 16 : 25 : 38}`, 'none', i % 10 ? 1.8 : 3.6)).join('') + [0, 1, 2, 3, 4, 5].map(i => L(X(i), 196, i, 'm', 700, F, 24)).join('') + L(600, 204, 'cm', 'e', 600) + dash(X(1), 56, X(1), 126, GR, 2.6) + dash(X(4.65), 56, X(4.65), 126, GR, 2.6); } },
  es: { uso: 'Con el control, mueve la orilla sin que vea el número y pide tres lecturas. Compara cuánto cambia el último dígito.', error: 'Escribir más dígitos de los que da la regla (E09) y confundir preciso con exacto.', clave: '4.65 − 1.00 = 3.65 cm (accept 3.63 to 3.67). The 3 and the 6 are certain; the last digit is estimated.' }
});

/* ===================== PHYS-00.03 ===================== */
const strike = (x, y, w, p) => p <= 0 ? '' : `<path d="M${x - w / 2} ${y + 8}l${w * p} ${-20 * p}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
const fr = (x, a, b, w, y = 96) => L(x, y - 14, a, 'm', 800, F, 25) + `<path d="M${x - w / 2} ${y}h${w}" stroke="${F}" stroke-width="4"/>` + L(x, y + 32, b, 'm', 800, F, 25);
add('PHYS-00.03', {
  title: 'One speed, three units',
  steps: [
    { s: 4, cap: '60 mph and 97 km/h are the same speed. Only the unit is different, so the number is different.', ask: 'Which one is longer, a mile or a kilometer?' },
    { s: 5, cap: 'Multiply by fractions that equal 1. Miles and hours cancel, and only m/s is left.', ask: 'Why is "1 mi" on the bottom and "1 h" on the top?' },
    { s: 3, cap: '26.8 m/s means that the car covers 26.8 meters every second.', ask: 'Is that longer or shorter than your classroom?' }],
  dial: { label: 'speed of the car', min: 10, max: 80, step: 5, val: 60, fmt: v => `${v} mph`, cap: 'Look at the three numbers and at how far the car goes in one second.' },
  draw: (t, v) => {
    if (t <= 1) { const q = 60 * ez(t, 0, .7), a = Math.PI * (1 - q / 80); return path('M130 250a190 190 0 0 1 380 0Z', F, 4) + [0, 20, 40, 60, 80].map(m => { const b = Math.PI * (1 - m / 80), c = Math.cos(b), s = Math.sin(b); return `<path d="M${320 + 186 * c} ${248 - 186 * s}L${320 + 168 * c} ${248 - 168 * s}" stroke="${I}" stroke-width="5"/>` + L(320 + 144 * c, 254 - 144 * s, m, 'm', 700, I, 22) + (m ? L(320 + 96 * c, 254 - 100 * s, Math.round(m * 1.609), 'm', 700, S, 21) : ''); }).join('') + `<path d="M320 246L${320 + 76 * Math.cos(a)} ${246 - 76 * Math.sin(a)}" stroke="${C}" stroke-width="9" stroke-linecap="round"/><path d="M${320 + 164 * Math.cos(a)} ${248 - 164 * Math.sin(a)}L${320 + 187 * Math.cos(a)} ${248 - 187 * Math.sin(a)}" stroke="${C}" stroke-width="12"/>` + dot(320, 246, 13, C) + L(320, 290, `${Math.round(q)} mph  =  ${Math.round(q * 1.609)} km/h`, 'm', 800, F, 27); }
    if (t <= 2) { const f = ez(t, 1.05, 1.3), g = ez(t, 1.3, 1.55), c = i => li(t, 1.58 + i * .06, 1.68 + i * .06), r = ez(t, 1.85, 1.97); return on(ez(t, 1, 1.05), fr(80, '60 mi', '1 h', 92)) + strike(96, 74, 38, c(0)) + strike(88, 120, 30, c(2)) + on(f, L(152, 104, '×', 'm', 800, F, 28) + fr(258, '1609 m', '1 mi', 130)) + strike(269, 120, 38, c(1)) + on(g, L(352, 104, '×', 'm', 800, F, 28) + fr(450, '1 h', '3600 s', 120)) + strike(458, 74, 30, c(3)) + on(r, rect(170, 176, 300, 74, F, 10, 0) + L(320, 226, '= 26.8 m/s', 'm', 800, I, 36)); }
    const m = v * .44704, X = q => 30 + q * 15.4, p = li(t, 2.1, 2.9);
    return L(320, 40, `${v} mph  =  ${Math.round(v * 1.609)} km/h  =  ${m.toFixed(1)} m/s`, 'm', 800, F, 27) + path('M20 176H620', 'none', 5) + Array.from({ length: 8 }, (_, i) => path(`M${X(i * 5)} 176v14`, 'none', 3.4) + L(X(i * 5), 216, i * 5, 'm', 600, F, 21)).join('') + L(600, 246, 'meters', 'e', 600, F, 21) + rect(X(0), 160, m * 15.4 * p, 10, C, 0, 0) + car(X(m * p) - (X(m * p) > 90 ? 64 : 0), 158, .6) + L(320, 280, `1 second: ${(m * p).toFixed(1)} m`, 'm', 800, BR, 26);
  },
  mix: { cap: 'From km/h to m/s the number gets smaller: divide by 3.6. A car in town can\'t go 130 m/s.', art: () => { const b = (a, c, s) => L(160, 82, '36 km/h', 'm', 800, F, 27) + arr(160, 96, 160, 146, C, 6) + L(178, 128, a, 's', 700) + L(160, 184, c, 'm', 800, F, 30) + L(160, 222, s, 'm', 600, F, 21); return duo(b('× 3.6', '130 m/s', 'faster than a race car?'), b('÷ 3.6', '10 m/s', 'a car on a quiet street'), 'Multiplying', 'Dividing'); } },
  turn: { q: 'The arrows mark the same speed on the three scales. Read it in each unit. Which unit gives the biggest number? Why?', art: () => { const sc = (y, max, st, u) => path(`M96 ${y}H596`, 'none', 4) + Array.from({ length: Math.floor(max / st) + 1 }, (_, i) => path(`M${96 + 500 * i * st / max} ${y - 9}v18`, 'none', 3) + L(96 + 500 * i * st / max, y - 16, i * st, 'm', 600, F, 21)).join('') + L(82, y + 7, u, 'e', 800); return sc(60, 70, 10, 'mph') + sc(146, 112.6, 20, 'km/h') + sc(232, 31.3, 5, 'm/s') + [60, 146, 232].map(y => `<path d="M${(96 + 500 * 40 / 70).toFixed(1)} ${y + 4}l-11 22h22Z" fill="${C}" stroke="${F}" stroke-width="2"/>`).join(''); } },
  es: { uso: 'En el paso 2, detente antes de que se tachen las unidades y pide que diga cuáles se cancelan. Con el control, prueba velocidades de su ciudad.', error: 'Multiplicar por 3.6 en lugar de dividir (E03) y usar mph en una fórmula con metros (E04).', clave: '40 mph, about 64 km/h and about 18 m/s. km/h gives the biggest number because it is the smallest of the three units.' }
});

/* ===================== PHYS-00.04 ===================== */
const pizza = (x, y, r) => circ(x, y, r, '#d9a05a', 3) + circ(x, y, r * .84, YE, 1.6) + Array.from({ length: Math.max(3, Math.round(r * r / 480)) }, (_, i) => { const a = i * 2.4, q = r * .74 * Math.sqrt((i + .5) / Math.max(3, Math.round(r * r / 480))); return circ(x + q * Math.cos(a), y + q * Math.sin(a), 6, '#a8463a', 1.4); }).join('');
const G = (f, x0, y0, w, h, q) => { const p = plot(f, 0.0001, Math.max(.01, q), 40).filter(a => a[1] <= 1.04 && isFinite(a[1])); return p.length > 1 ? line(p.map(([a, b]) => [x0 + a * w, y0 - b * h]), C, 6) : ''; };
add('PHYS-00.04', {
  title: 'What happens when you double it?',
  steps: [
    { s: 4, cap: 'Linear: twice as many hours, twice the pay. The graph is a straight line through zero.', ask: 'If you work three times as long, what happens to your pay?' },
    { s: 4, cap: 'Quadratic: a pizza twice as wide has 4 times the area. The graph gets steeper and steeper.', ask: 'Why 4 times and not twice?' },
    { s: 4, cap: 'Inverse: at twice the speed, the same trip takes half the time. The graph falls toward zero.', ask: 'Can the time ever get to zero?' }],
  draw: t => {
    const i = Math.min(2, Math.max(0, Math.ceil(t) - 1)), u = t - i, q = ez(u, .35, .85), ax = 360, ay = 236;
    const g = [z => z * .92, z => z * z * .92, z => .23 / z][i], a = .5, b = mx(.5, 1, q), N = [['hours', 'pay'], ['width', 'area'], ['speed', 'time']][i], pt = z => [ax + z * 220, ay - g(z) * 186], [px, py] = pt(b), [qx, qy] = pt(a);
    const x0 = i === 2 ? .23 : .001;
    return on(ez(u, 0, .12), axes(ax, ay, 256, 214, '', '') + L(616, 266, N[0], 'e', 600) + L(374, 34, N[1], 's', 600) + line(plot(g, x0, 1).map(([z, h]) => [ax + z * 220, ay - h * 186]), S, 5) + line(plot(g, x0, b).map(([z, h]) => [ax + z * 220, ay - h * 186]), C, 7) + dash(qx, ay, qx, qy, F, 2.4) + dash(ax, qy, qx, qy, F, 2.4) + (q > .05 ? dash(px, ay, px, py, F, 2.4) + dash(ax, py, px, py, F, 2.4) : '') + dot(qx, qy, 7) + dot(px, py, 9)
      + [() => { const n = 2 + 2 * q; return Array.from({ length: Math.ceil(n) }, (_, k) => on(k < 2 ? 1 : cl2(n - k), circ(70 + k * 62, 90, 25, W, 3.4) + path(`M${70 + k * 62} 90v-15M${70 + k * 62} 90h11`, 'none', 3.4) + rect(46 + k * 62, 136, 48, 28, S, 3, 2.8) + L(70 + k * 62, 158, '$', 'm', 800, F, 21))).join('') + L(162, 216, q > .9 ? '4 h, 4 bills' : '2 h, 2 bills', 'm', 700); },
         () => pizza(160, 122, mx(46, 92, q)) + L(160, 250, q > .9 ? '2 × width  →  4 × area' : '8 inches', 'm', 700),
         () => { const s = (y, v, w) => car(24 + w * 150, y, .62, v ? RD : C) + path(`M24 ${y + 2}H290`, 'none', 4); return s(96, 0, ez(u, .1, 1) * .5) + s(186, 1, ez(u, .1, 1)) + L(24, 40, '30 mph: 2 h', 's', 700) + L(24, 130, '60 mph: 1 h', 's', 700) + L(160, 250, '2 × speed  →  ½ time', 'm', 700); }][i]()
      + L(488, 294, ['linear', 'quadratic', 'inverse'][i], 'm', 800, BR, 25));
  },
  mix: { cap: 'Doubling the side of a square doesn\'t double its area. It takes 4 small squares to cover it.', art: () => { const s = (x, y, k, n) => rect(x, y, k, k, n ? S : C, 0, 3); return duo(s(30, 128, 62, 0) + s(140, 66, 124, 0) + L(202, 136, '2 ×', 'm', 800, W, 32), s(30, 128, 62, 0) + [0, 1, 2, 3].map(i => s(140 + (i % 2) * 62, 66 + (i >> 1) * 62, 62, 0) + L(171 + (i % 2) * 62, 105 + (i >> 1) * 62, i + 1, 'm', 800, W, 25)).join(''), 'Twice the area?', '4 times the area'); } },
  turn: { q: 'Match each graph to a story: (1) area and width of a square, (2) time and speed of a trip, (3) cost and gallons of gas.', art: () => [z => .23 / z, z => z * .92, z => z * z * .92].map((g, i) => { const x = 30 + i * 208; return axes(x, 226, 180, 186, '', '') + line(plot(g, i ? .001 : .23, 1).map(([z, h]) => [x + z * 160, 226 - h * 160]), C, 6) + L(x + 90, 268, 'ABC'[i], 'm', 800, F, 28); }).join('') },
  es: { uso: 'Detente a la mitad de cada paso y pide que adivine qué pasará cuando la cantidad se duplique.', error: '«Las dos crecen, así que es proporcional» (E02). Solo es lineal si la gráfica es recta y pasa por cero.', clave: '1 → C (quadratic). 2 → A (inverse). 3 → B (linear).' }
});
function cl2(x) { return Math.max(0, Math.min(1, x)); }

/* ===================== PHYS-00.05 ===================== */
const school = (x, y, w, h) => rect(x, y - h, w, h, CR, 0, 4) + (h > 60 ? Array.from({ length: Math.floor((h - 24) / 44) }, (_, r) => [0, 1, 2].map(c => rect(x + 12 + c * (w - 24) / 3, y - h + 14 + r * 44, (w - 24) / 3 - 10, 24, SKY, 0, 2.4)).join('')).join('') : '') + rect(x - 5, y - h - 8, w + 10, 9, F, 0, 0);
add('PHYS-00.05', {
  title: 'Measuring your school without climbing it',
  steps: [
    { s: 3, cap: 'Stand 20.0 m away and look at the top. Your line of sight makes an angle of 31° with the horizontal.', ask: 'Which side of the triangle do you already know?' },
    { s: 4, cap: 'You know the adjacent side and want the opposite one: tan θ. 20.0 × tan 31° = 12.0 m.', ask: 'If the angle were 45°, how tall would this side be?' },
    { s: 3, cap: 'The triangle starts at your eyes, not at the ground. Add 1.6 m: the school is 13.6 m tall.', ask: 'What if you measured the angle lying on the ground?' }],
  dial: { label: 'angle to the top', min: 15, max: 40, step: 1, val: 31, fmt: v => `${v}°`, cap: 'Same distance, taller building: watch how the opposite side grows.' },
  draw: (t, v) => {
    const k = 13.4, gx = 92, gy = 262, ey = gy - 1.6 * k, bx = gx + 20 * k, h = 20 * Math.tan(v * Math.PI / 180), ty = ey - h * k, a = ez(t, .2, .8), b = ez(t, 1.1, 1.6), c = ez(t, 2.1, 2.5);
    return ground(20, 520, gy) + school(bx, gy, 92, h * k + 1.6 * k) + fig(gx, gy, .24, {}) + dash(gx, ey, bx, ey, F, 3) + line([[gx, ey], [mx(gx, bx, a), mx(ey, ty, a)]], C, 5) + on(a, ang(gx, ey, 62, 0, v, C, 4) + L(gx + (v < 24 ? 142 : 74), ey - 8, `${v}°`, 's', 800)) + dim(gx, gy + 22, bx, gy + 22) + `<rect x="${(gx + bx) / 2 - 44}" y="${gy + 9}" width="88" height="26" fill="${W}"/>` + L((gx + bx) / 2, gy + 30, '20.0 m', 'm', 700)
      + on(b, path(`M${bx} ${ey}V${ty}`, 'none', 8, C) + L(626, 44, `20.0 × tan ${v}°`, 'e', 700) + L(626, 74, `= ${h.toFixed(1)} m`, 'e', 800, BR, 27)) + on(c, path(`M${bx} ${gy}V${ey}`, 'none', 8, BL) + L(626, 122, '+ 1.6 m (eyes)', 'e', 700) + rect(490, 142, 138, 50, F, 8, 0) + L(559, 176, `${(h + 1.6).toFixed(1)} m`, 'm', 800, I, 28));
  },
  mix: { cap: 'The triangle gives the height above your eyes. Add the height of your eyes to get the whole building.', art: () => { const s = (e, c) => ground(16, 304, 226) + school(214, 226, 70, 150) + fig(56, 226, .34, {}) + dash(56, 192, 214, 192, F, 2.6) + line([[56, 192], [214, 76]], C, 4) + e; return duo(s(path('M214 192V76', 'none', 8, C) + L(204, 158, '12.0 m', 'e', 800)), s(path('M214 192V76', 'none', 8, C) + path('M214 226V192', 'none', 8, BL) + L(204, 158, '12.0 +', 'e', 800) + L(204, 219, '1.6 m', 'e', 800)), 'Only the triangle', 'Triangle + eyes'); } },
  turn: { q: 'Each square is 1 m. Draw the horizontal and vertical parts of this vector. Find its length and its angle.', art: () => Array.from({ length: 8 }, (_, i) => path(`M${70 + i * 50} 30V280`, 'none', 1.6, S)).join('') + Array.from({ length: 6 }, (_, i) => path(`M70 ${30 + i * 50}H420`, 'none', 1.6, S)).join('') + arr(120, 230, 320, 80, C, 7) + dot(120, 230, 6) + L(530, 90, 'length:', 'm', 700) + path('M470 126h96', 'none', 3) + L(576, 126, 'm', 's', 700) + L(530, 186, 'angle:', 'm', 700) + path('M470 222h96', 'none', 3) + L(576, 222, '°', 's', 700) },
  es: { uso: 'En el paso 1 pide que nombre los lados vistos desde el ángulo. Con el control, compara 15°, 25° y 35°: la altura no crece en línea recta.', error: 'Olvidar la altura de los ojos (E08) y elegir seno en lugar de tangente (E06).', clave: '4 m horizontal and 3 m vertical. Length: √(16 + 9) = 5 m. Angle: tan θ = 3 ÷ 4, so θ = 37° above the horizontal.' }
});
}
