/* Forth v2.0: animaciones y guías visuales de CHEM-00 Foundations of Chemistry. Formato: ver motor.js. */
{
const { F, C, S, I, D, W, SS, CR, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, rect, circ, dot, ground, add, li, ez, mx, on, at, rn, box, duo } = window.V2;
const L = (x, y, s, a = 'm', w = 700, f = F, z = 22) => tt(x, y, s, z, a, w, f);

/* ===================== CHEM-00.01 ===================== */
const ice = (x, y, m, k = 1) => `<ellipse cx="${x}" cy="${y}" rx="78" ry="17" fill="${W}" stroke="${F}" stroke-width="3"/>`
  + (m > .02 ? `<ellipse cx="${x}" cy="${y - 2}" rx="${20 + 46 * m}" ry="${4 + 8 * m}" fill="${SKY}"/>` : '')
  + (m < .98 ? rect(x - 31 * k * (1 - m * .8), y - 2 - 60 * k * (1 - m), 62 * k * (1 - m * .8), 60 * k * (1 - m) + 2, '#e8f3f5', 7, 3) + (m < .5 ? path(`M${x - 18 * k} ${y - 48 * k * (1 - m)}h${16 * k}`, 'none', 4, BL) : '') : '');
const grains = (x, y, p, sq, n = 9) => Array.from({ length: n }, (_, i) => { const q = ez(p, i * .06, .5 + i * .06), gx = x - 26 + i * 6.5, gy = mx(y - 70, y + (i % 2 ? 0 : 4), q); return q <= 0 ? '' : sq ? rect(gx - 3, gy - 3, 7, 7, W, 0, 1.8) : dot(gx, gy, 3.4); }).join('');
add('CHEM-00.01', {
  title: 'A fair test: which melts ice faster?',
  steps: [
    { s: 3, cap: 'Keep these the same: ice cube size, plate and room. They are the controlled variables.', ask: 'Why would one bigger ice cube ruin the test?' },
    { s: 3, cap: 'Change one thing on purpose: what goes on top. That is the independent variable.', ask: 'Which cube is the control? What is it for?' },
    { s: 6, cap: 'Measure another: the time to melt. That is the dependent variable. Salt wins this race (sample times).', ask: 'What could you say if the salt cube had also been in the sun?' }],
  draw: t => {
    const X = [115, 320, 525], T = [15, 21, 24], min = 24 * li(t, 2, 3), a = ez(t, 0, .5);
    return L(320, 34, t <= 1 ? 'Same size, same plate, same room' : t <= 2 ? 'One change: what we add' : 'Measure: time to melt', 'm', 800, F, 25)
      + X.map((x, i) => { const m = Math.min(1, min / T[i]);
        return on(ez(t, i * .15, .4 + i * .15), ice(x, 196, m)) + (t > .6 && t <= 1.001 ? on(ez(t, .6, .9), dim(x - 31, 122, x + 31, 122) + L(x, 110, 'same', 'm', 600, F, 21)) : '')
          + (i < 2 && t > 1 ? on(1 - m, grains(x, 131 + 58 * m, li(t, 1, 1.8), i === 1)) : '') + on(ez(t, 1.2, 1.7), L(x, 246, ['salt', 'sugar', 'nothing'][i], 'm', 800))
          + (t > 2 ? L(x, 278, min >= T[i] ? `melted: ${T[i]} min` : 'melting…', 'm', 600, min >= T[i] ? BR : F, 21) : t > 1.7 && i === 2 ? on(ez(t, 1.7, 1.95), L(x, 278, '(the control)', 'm', 600, F, 21)) : ''); }).join('')
      + (t > 2 ? circ(596, 60, 30, W, 3.5) + `<path d="M596 60L${596 + 22 * Math.sin(min / 24 * 6.283)} ${60 - 22 * Math.cos(min / 24 * 6.283)}" stroke="${C}" stroke-width="5" stroke-linecap="round"/>` + L(556, 68, `${Math.round(min)} min`, 'e', 800) : '');
  },
  mix: { cap: 'If two things change at once, you can\'t tell which one made the difference. Change only one.', art: () => duo(ice(80, 190, .15, .6) + grains(80, 146, 1) + ice(240, 190, .1, 1.35) + circ(80, 82, 17, YE, 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${80 + 23 * Math.cos(a)} ${82 + 23 * Math.sin(a)}L${80 + 33 * Math.cos(a)} ${82 + 33 * Math.sin(a)}" stroke="${F}" stroke-width="3"/>`; }).join('') + L(80, 238, 'salt + sun', 'm', 600, F, 21) + L(240, 238, 'big, shade', 'm', 600, F, 21), ice(80, 190, .1) + grains(80, 134, 1) + ice(240, 190, .1) + L(80, 238, 'salt', 'm', 600, F, 21) + L(240, 238, 'nothing', 'm', 600, F, 21), 'Three things changed', 'One thing changed') },
  turn: { q: 'Does plant food make beans grow taller? Circle two things that make this test unfair. How would you fix them?', art: () => {
    const plant = (x, y, h, w) => path(`M${x} ${y}V${y - h}`, 'none', 5) + [.35, .6, .85].map((q, i) => path(`M${x} ${y - h * q}q${i % 2 ? -34 : 34}-26 ${i % 2 ? -40 : 40} 2q${i % 2 ? 24 : -24} 14 ${i % 2 ? 40 : -40}-2Z`, S, 2.6)).join('') + path(`M${x - w} ${y}h${2 * w}l-${w * .25} ${w * 1.1}h-${w * 1.5}Z`, C, 3);
    return plant(170, 176, 112, 54) + plant(460, 196, 74, 32) + rect(260, 206, 44, 32, YE, 4, 2.6) + L(282, 229, 'food', 'm', 700, F, 16) + circ(60, 60, 24, YE, 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${60 + 31 * Math.cos(a)} ${60 + 31 * Math.sin(a)}L${60 + 42 * Math.cos(a)} ${60 + 42 * Math.sin(a)}" stroke="${F}" stroke-width="3.5"/>`; }).join('') + rect(540, 30, 62, 74, S, 4, 3) + path('M571 30V104M540 67H602', 'none', 3) + L(170, 280, 'plant A: with food', 'm') + L(470, 280, 'plant B: no food', 'm') + L(571, 130, 'dark room', 'm', 600, F, 21); } },
  es: { uso: 'Corre un paso a la vez. En el paso 3, detén la animación cuando se derrita el primer cubo y pide que ordene lo que falta.', error: 'Confundir lo que se cambia con lo que se mide (E05). Pide que señale cada variable en el dibujo.', clave: 'Pot size and light also change. Use the same pots and put both plants in the same light, so that only the food changes.' }
});

/* ===================== CHEM-00.02 ===================== */
const cyl = (v, lo = 40, u = 24, bot = 276, xs = 190, w = 120, eye = '') => {   // probeta: v = lectura, lo = marca de abajo
  const Y = q => bot - (q - lo) * u, y = Y(v), n = Math.floor((bot - 14) / u);
  return `<path d="M${xs} ${y - 13}Q${xs + w / 2} ${y + 13} ${xs + w} ${y - 13}V${bot}H${xs}Z" fill="${SKY}"/><path d="M${xs} ${y - 13}Q${xs + w / 2} ${y + 13} ${xs + w} ${y - 13}" fill="none" stroke="${BL}" stroke-width="4"/>` + path(`M${xs} 12V${bot}H${xs + w}V12`, 'none', 4.5)
    + Array.from({ length: n + 1 }, (_, i) => { const yy = Y(lo + i); return path(`M${xs} ${yy}h${(lo + i) % 5 ? 20 : 36}`, 'none', (lo + i) % 5 ? 2.4 : 3.4) + ((lo + i) % 5 ? '' : L(xs - 12, yy + 8, lo + i, 'e', 700)); }).join('') + eye;
};
const eyeAt = (x, y) => `<path d="M${x} ${y}q22-24 44 0q-22 24-44 0Z" fill="${W}" stroke="${F}" stroke-width="3"/>` + dot(x + 16, y, 7);
add('CHEM-00.02', {
  title: 'Reading a graduated cylinder',
  steps: [
    { s: 3, cap: 'Pour the liquid and let it settle. In a glass cylinder, water curves: that curve is the meniscus.', ask: 'Which part of the curve should you read?' },
    { s: 3, cap: 'Put your eye level with the bottom of the meniscus. It is above 43 and below 44, so 43 mL is certain.', ask: 'What digits are you sure about?' },
    { s: 4, cap: 'Imagine ten small steps between the two marks and estimate one more digit: about 0.6. The reading is 43.6 mL.', ask: 'Would 43.62 mL be honest with this cylinder?' }],
  dial: { label: 'move the liquid', min: 40.5, max: 49.5, step: .1, val: 43.6, fmt: v => `${v.toFixed(1)} mL`, cap: 'Read the scale first. Then check your answer next to the slider.' },
  draw: (t, v) => {
    const lv = mx(39.6, v, ez(t, 0, .85)), y = 276 - (lv - 40) * 24, z = ez(t, 2, 2.4), lo = Math.floor(v), zy = q => 262 - (q - lo) * 196, ly = zy(v);
    return cyl(lv) + (t > .8 && t <= 1.001 ? on(ez(t, .8, 1), `<path d="M400 ${y - 34}L262 ${y - 3}" stroke="${F}" stroke-width="2.5"/>` + L(406, y - 34, 'meniscus', 's')) : '')
      + (t > 1 ? on(ez(t, 1, 1.4) * (1 - z), eyeAt(470, mx(60, y, ez(t, 1.1, 1.7)))) + (t > 1.6 ? on(ez(t, 1.6, 1.9), dash(200, y, z > .5 ? 390 : 462, y, C, 3.5)) : '') + (t > 1.7 ? on(ez(t, 1.7, 1.95) * (1 - z), L(400, y - 40, `between ${lo} and ${lo + 1}`, 's')) : '') : '')
      + on(z, box(392, 24, 226, 262, I) + `<rect x="394" y="${ly}" width="86" height="${284 - ly}" fill="${SKY}"/>` + Array.from({ length: 11 }, (_, i) => path(`M394 ${zy(lo + i / 10)}h${i % 10 ? 34 : 86}`, 'none', i % 10 ? 1.8 : 4, i % 10 ? GR : F)).join('') + L(492, zy(lo) + 7, `${lo} mL`, 's') + L(492, zy(lo + 1) + 7, `${lo + 1} mL`, 's') + on(ez(t, 2.5, 2.8), path(`M394 ${ly}h86`, 'none', 5, C) + (t >= 3 || t > 2.6 ? L(492, Math.max(98, Math.min(232, ly + 8)), t === 3 && v !== 43.6 ? 'here' : v.toFixed(1), 's', 800, BR, 30) : '')));
  },
  mix: { cap: 'Looking from above makes the reading too high. Put your eye level with the bottom of the curve.', art: () => {
    const c = e => cyl(3.6, 0, 34, 250, 40, 90).replace(/<text[^>]*>[^<]*<\/text>/g, '') + e;
    return duo(c(eyeAt(226, 34) + dash(222, 46, 85, 128, RD, 3.5) + L(226, 90, 'reads', 's', 600, F, 21) + L(226, 115, 'too high', 's', 600, F, 21)), c(eyeAt(226, 128) + dash(222, 128, 85, 128, F, 3.5)), 'From above', 'At eye level'); } },
  turn: { q: 'The marks are 1 mL apart. Write the reading with one estimated digit. Which digits are certain?', art: () => cyl(26.4, 20, 27, 276, 250, 140) + L(470, 60, '1 mL', 's') + L(470, 88, 'per mark', 's') },
  es: { uso: 'Después del paso 3, mueve el control sin que el alumno vea la lectura (tapa el número con el cursor) y pide que lea la escala.', error: 'Leer la orilla de la curva o quitar el dígito estimado (E09). La vista ampliada muestra de dónde sale ese dígito.', clave: '26.4 mL (accept 26.3 to 26.5). The 2 and the 6 are certain; the 4 is estimated.' }
});

/* ===================== CHEM-00.03 ===================== */
const digs = (s, x, y, sig, w = 38, off = 0) => [...s].map((c, i) => c === '.' ? L(x + i * w - 8, y, c, 'm', 800, F, 40) : (sig[i] === 1 ? rect(x + i * w - 17 - off, y - 37, 34, 48, F, 6, 0) : sig[i] === 2 ? rect(x + i * w - 17, y - 37, 34, 48, W, 6, 2, GR) : '') + L(x + i * w, y, c, 'm', 800, sig[i] === 1 ? I : sig[i] === 2 ? GR : F, 36)).join('');
add('CHEM-00.03', {
  title: 'Where do the extra digits come from?',
  steps: [
    { s: 3, cap: 'Two measurements: 46 g and 17 cm³. Each one has two digits that were really measured.', ask: 'How many significant figures does each one have?' },
    { s: 4, cap: 'The calculator divides and fills its screen with digits. It doesn\'t know how good your balance is.', ask: 'Which of these digits come from your measurements?' },
    { s: 4, cap: 'Keep as many significant figures as the weakest measurement: two. Round, and write 2.7 g/cm³.', ask: 'What if the volume had been 17.0 cm³ and the mass still 46 g?' }],
  draw: t => {
    const num = '2.7058823529', p = Math.floor(12 * li(t, 1, 1.8)), f = ez(t, 2.1, 2.6);
    return on(ez(t, 0, .35), rect(56, 40, 118, 74, C, 6, 3) + rect(36, 116, 158, 14, F, 4, 0) + digs('46', 236, 98, [1, 1]) + L(300, 97, 'g', 's', 700, F, 28)) + on(ez(t, .35, .8), rect(380, 26, 46, 104, W, 6, 3) + rect(382, 72, 42, 56, SKY, 3, 0) + digs('17', 468, 98, [1, 1]) + L(532, 97, 'cm³', 's', 700, F, 28))
      + (t > 1 ? on(ez(t, 1, 1.2), rect(48, 158, 544, 74, t > 2 ? I : SS, 10, 3)) : L(320, 210, t > .7 ? 'density = mass ÷ volume' : '', 'm', 700, F, 26))
      + [...num].slice(0, p).map((c, i) => { const x = 96 + i * 41, keep = i < 3, y = 208 + (keep ? 0 : f * (70 + rn(i) * 40)); return c === '.' ? L(x, y, '.', 'm', 800, F, 42) : on(keep ? 1 : 1 - f, (keep && f > .3 ? rect(x - 18, 171, 36, 50, F, 6, 0) : '') + L(x, y, c, 'm', 800, keep && f > .3 ? I : F, 40)); }).join('')
      + (f > .5 ? on(ez(t, 2.6, 2.9), L(236, 208, 'g/cm³', 's', 800, F, 34) + L(320, 272, '2 sig figs in, 2 sig figs out', 'm', 700, BR, 25)) : t > 1.8 && t <= 2.001 ? on(ez(t, 1.8, 2), L(320, 272, 'ten decimals, but only two digits per measurement', 'm', 600, F, 21)) : '');
  },
  mix: { cap: 'Zeros at the start only hold the decimal point. They don\'t count.', art: () => duo(digs('0.0052', 58, 150, [1, 0, 1, 1, 1, 1], 41) + L(160, 210, '5 sig figs?', 'm', 700), digs('0.0052', 58, 150, [2, 0, 2, 2, 1, 1], 41) + L(160, 210, '2 sig figs', 'm', 700), 'Counting every digit', 'Only measured digits') },
  turn: { q: 'Color the boxes of the significant digits. Then write how many there are in each number.', lines: 2, art: () => [['0.0305 m', 62], ['4.50 g', 152], ['120.0 mL', 242]].map(([s, y]) => { const [n, u] = s.split(' '); return [...n].map((c, i) => c === '.' ? L(70 + i * 50, y, '.', 'm', 800, F, 40) : rect(48 + i * 50, y - 40, 44, 54, W, 6, 2.4) + L(70 + i * 50, y, c, 'm', 800, F, 34)).join('') + L(382, y, u, 's', 700, F, 28) + `<path d="M450 ${y + 8}h74" stroke="${F}" stroke-width="3"/>` + L(534, y, 'sig figs', 's', 600, F, 21); }).join('') },
  es: { uso: 'Detén la animación al final del paso 2 y pide que el alumno decida qué dígitos conservar antes de verlos caer.', error: 'Copiar toda la pantalla de la calculadora (E09) o contar los ceros iniciales.', clave: '0.0305 m: 3 (3, 0, 5). 4.50 g: 3 (4, 5, 0). 120.0 mL: 4 (all of them).' }
});

/* ===================== CHEM-00.04 ===================== */
const frac = (x, y, a, b, w = 150, sa = 0, sb_ = 0) => L(x, y - 14, a, 'm', 800, F, 28) + `<path d="M${x - w / 2} ${y}h${w}" stroke="${F}" stroke-width="4"/>` + L(x, y + 34, b, 'm', 800, F, 28);
const strike = (x, y, w, p) => p <= 0 ? '' : `<path d="M${x - w / 2} ${y + 8}l${w * p} ${-20 * p}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
add('CHEM-00.04', {
  title: 'Changing the unit, not the amount',
  steps: [
    { s: 3, cap: 'A soda can holds 12.0 fl oz. We want the same amount in milliliters.', ask: 'Will the number in mL be bigger or smaller than 12?' },
    { s: 4, cap: '29.57 mL and 1 fl oz are the same amount, so this fraction equals 1. Multiplying by 1 changes nothing.', ask: 'Why does fl oz have to go on the bottom?' },
    { s: 4, cap: 'fl oz is on the top and on the bottom, so it cancels. Only mL is left: 355 mL.', ask: 'What would the units be if the fraction were upside down?' }],
  dial: { label: 'fluid ounces', min: 1, max: 20, step: 1, val: 12, fmt: v => `${v} fl oz`, cap: 'Same amount, two scales. One fluid ounce is always about 30 mL.' },
  draw: (t, v) => {
    const f = ez(t, 1, 1.5), r = ez(t, 2.4, 2.8), h = v * 9.4 * ez(t, 0, .7), num = v === 12 ? '12.0' : v + '.0', ml = v * 29.57;
    return path('M62 56V252H166V56', W, 4) + `<rect x="64" y="${250 - h}" width="100" height="${h}" fill="${C}" fill-opacity=".55"/><path d="M64 ${250 - h}h100" stroke="${BR}" stroke-width="4"/>` + [5, 10, 15, 20].map(q => path(`M62 ${250 - q * 9.4}h16`, 'none', 2.6) + L(54, 257 - q * 9.4, q, 'e', 600, F, 21)).join('') + L(60, 288, 'fl oz', 'm', 700, F, 21)
      + on(r, [200, 400, 591].map((q, i) => path(`M166 ${250 - q / 29.57 * 9.4}h-16`, 'none', 2.6) + (i < 2 ? L(174, 257 - q / 29.57 * 9.4, q, 's', 600, F, 21) : '')).join('') + L(170, 288, 'mL', 'm', 700, F, 21))
      + L(302, 142, `${num} fl oz`, 'm', 800, F, 28) + strike(328, 134, 66, li(t, 2, 2.3))
      + on(f, L(382, 142, '×', 'm', 800, F, 30) + at((1 - f) * 60, 0, frac(480, 132, '29.57 mL', '1 fl oz')) + strike(490, 160, 66, li(t, 2.1, 2.4)) + (t <= 2.001 ? on(ez(t, 1.5, 1.8), L(480, 226, '= 1', 'm', 800, BR, 30) + L(436, 258, 'same amount, top and bottom', 'm', 600, F, 21)) : ''))
      + on(r, rect(300, 204, 270, 62, F, 10, 0) + L(435, 246, `= ${v === 12 ? 355 : ml < 100 ? ml.toFixed(1) : Math.round(ml)} mL`, 'm', 800, I, 32));
  },
  mix: { cap: 'If the unit doesn\'t cancel, the fraction is upside down. Flip it.', art: () => duo(L(56, 142, '12 fl oz', 'm', 800, F, 23) + L(118, 142, '×', 'm', 800) + frac(204, 132, '1 fl oz', '29.57 mL', 138) + L(160, 226, 'nothing cancels', 'm', 600, F, 21), L(56, 142, '12 fl oz', 'm', 800, F, 23) + strike(72, 134, 50, 1) + L(118, 142, '×', 'm', 800) + frac(204, 132, '29.57 mL', '1 fl oz', 138) + strike(213, 160, 60, 1) + L(160, 226, 'only mL is left', 'm', 600, F, 21), 'Upside down', 'It cancels') },
  turn: { q: 'Change 2.0 km to meters. Fill in the boxes, cross out the unit that cancels and write the result.', lines: 2, art: () => L(78, 146, '2.0 km', 'm', 800, F, 32) + L(164, 146, '×', 'm', 800, F, 32) + rect(204, 68, 118, 52, W, 6, 2.6) + L(332, 106, 'm', 's', 800, F, 28) + `<path d="M196 136h190" stroke="${F}" stroke-width="4"/>` + rect(204, 152, 118, 52, W, 6, 2.6) + L(332, 190, 'km', 's', 800, F, 28) + L(420, 146, '=', 'm', 800, F, 32) + rect(446, 108, 130, 56, W, 6, 2.6) + L(586, 146, 'm', 's', 800, F, 28) + L(320, 264, 'Hint: 1 km = 1000 m', 'm', 600) },
  es: { uso: 'Antes del paso 2, pregunta si el número debe crecer o bajar. Al final, mueve el control para ver las dos escalas a la vez.', error: 'Poner el factor al revés (E04). Si la unidad no se cancela, el factor está invertido.', clave: '2.0 km × (1000 m / 1 km) = 2.0 × 10³ m (2000 m). km cancels.' }
});

/* ===================== CHEM-00.05 ===================== */
const wood = '#d9a05a', alu = '#c3ccd0';
const dots = (x, y, w, n, r = 4) => { const c = Math.ceil(Math.sqrt(n)), g = w / c; return Array.from({ length: n }, (_, i) => dot(x + (i % c + .5) * g, y + (Math.floor(i / c) + .5) * g, r)).join(''); };
add('CHEM-00.05', {
  title: 'Same size, different density',
  steps: [
    { s: 3, cap: 'Two blocks with the same volume, 50.0 cm³. One is wood and the other is aluminum.', ask: 'Which one do you think has more matter packed inside?' },
    { s: 4, cap: 'On the balance: 30.0 g and 135 g. More mass in the same volume means more density.', ask: 'How would you calculate each density?' },
    { s: 4, cap: 'In water (1.00 g/cm³), the block with less density floats and the denser one sinks.', ask: 'Would half of the aluminum block float?' }],
  dial: { label: 'density of the first block', min: .2, max: 3, step: .1, val: .6, fmt: v => `${v.toFixed(2)} g/cm³`, cap: 'Below 1.00 it floats. The closer it gets to 1.00, the deeper it sits in the water.' },
  draw: (t, v) => {
    const f = ez(t, 2, 2.6), sink = v > 1, wy = 118, s = 84;
    const y0 = 96, yw = sink ? 262 - s : wy - s * (1 - v), n = Math.round(v * 20);
    const bl = (x, y, c, k, on_) => rect(x, y, s, s, c, 5, 3) + (on_ > .02 ? on(on_, dots(x + 5, y + 5, s - 10, k, k > 40 ? 3.6 : 4.2)) : '');
    const p = ez(t, .5, .9), X = [mx(122, 160, f), mx(434, 396, f)];
    return (t > 2 ? on(ez(t, 2, 2.3), `<rect x="62" y="${wy}" width="516" height="146" fill="${SKY}"/><path d="M62 ${wy}H578" stroke="${BL}" stroke-width="4"/>` + path('M60 84V264H580V84', 'none', 5)) : '')
      + on(ez(t, 0, .3), bl(X[0], mx(y0, yw, f), wood, n, p) + bl(X[1], mx(y0, 262 - s, f), alu, 54, p))
      + (t <= 2.02 ? on(1 - f, L(164, 40, 'wood', 'm', 800, F, 25) + L(476, 40, 'aluminum', 'm', 800, F, 25) + L(320, 146, t <= 1 ? '50.0 cm³ each' : '', 'm', 700)) : '')
      + (t > 1 && f < 1 ? on(ez(t, 1, 1.25) * (1 - f), [[164, 30, '30.0 g', '0.600 g/cm³'], [476, 135, '135 g', '2.70 g/cm³']].map(([x, m, s1, s2]) => rect(x - 74, 184, 148, 44, F, 8, 0) + L(x, 215, li(t, 1.2, 1.6) < 1 ? `${Math.round(m * li(t, 1.2, 1.6))} g` : s1, 'm', 800, I, 27) + on(ez(t, 1.7, 1.95), L(x, 264, s2, 'm', 800, BR, 25))).join('') + on(ez(t, 1.7, 1.95), L(320, 264, 'm ÷ V', 'm', 700)) ) : '')
      + (f > .9 ? on(ez(t, 2.7, 2.95), L(202, 38, `${v.toFixed(2)}: ${sink ? 'sinks' : 'floats'}`, 'm', 800, BR, 25) + L(438, 38, '2.70: sinks', 'm', 800, BR, 25) + L(320, 292, 'water: 1.00 g/cm³', 'm', 700, F, 21)) : '');
  },
  mix: { cap: 'Big isn\'t the same as dense. A huge log floats and a tiny coin sinks: compare densities, not sizes.', art: () => {
    const w = `<rect x="16" y="120" width="288" height="122" fill="${SKY}"/><path d="M16 120H304" stroke="${BL}" stroke-width="4"/>`, log = y => rect(40, y, 170, 62, wood, 28, 3) + circ(182, y + 31, 24, CR, 2.6) + circ(182, y + 31, 11, CR, 2), coin = y => `<ellipse cx="256" cy="${y}" rx="18" ry="7" fill="${YE}" stroke="${F}" stroke-width="3"/>`;
    return duo(w + log(176) + coin(116) + L(160, 76, 'big sinks, small floats?', 'm', 600, F, 21), w + log(82) + coin(232) + L(160, 62, 'log 0.6   ·   coin 8.9', 'm', 600, F, 21), 'Judging by size', 'Comparing density'); } },
  turn: { q: 'Draw where each object stops: a wood bead (0.60), a grape (1.10) and an aluminum bolt (2.70). All in g/mL.', art: () => [['oil 0.92', 40, 74, YE], ['water 1.00', 114, 74, SKY], ['honey 1.42', 188, 80, '#d8973c']].map(([s, y, h, c]) => `<rect x="60" y="${y}" width="250" height="${h}" fill="${c}"/>` + L(334, y + 44, s, 's', 700)).join('') + path('M58 14V270H312V14', 'none', 5) + path('M60 40H310M60 114H310M60 188H310', 'none', 2.4) + circ(536, 60, 14, wood, 3) + L(560, 67, 'bead', 's', 600, F, 21) + circ(536, 136, 19, '#7a4a6d', 3) + L(562, 143, 'grape', 's', 600, F, 21) + rect(522, 198, 28, 30, alu, 3, 3) + L(560, 220, 'bolt', 's', 600, F, 21) },
  es: { uso: 'En el paso 3 pide la predicción antes de correrlo. Con el control, busca el valor en el que el bloque deja de flotar.', error: '«Lo grande se hunde» (E02). El control cambia la densidad sin cambiar el tamaño.', clave: 'Bead: floats on top of the oil. Grape: sinks through oil and water and rests on the honey. Bolt: sinks to the bottom of the honey.' }
});
}
