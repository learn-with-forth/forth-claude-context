/* Forth v2.0: animaciones y guías visuales de PHYS-09 Waves. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
/* Cuerda: dibuja y = f(x) en píxeles alrededor de y0. */
const rope = (f, x0, x1, y0, c = C, w = 6) => line(Array.from({ length: 141 }, (_, i) => { const x = x0 + (x1 - x0) * i / 140; return [x, y0 - f(x)]; }), c, w);
const hump = (x, c, a, w = 42) => a * Math.exp(-(((x - c) / w) ** 2));

/* ===================== PHYS-09.01 ===================== */
add('PHYS-09.01', {
  title: 'The wave travels, the rope doesn\'t',
  steps: [
    st('Transverse wave: the wave goes to the right, but each point of the rope only goes up and down.', 'Follow the red dot. Does it move to the right?', 6),
    st('Longitudinal wave: each coil moves back and forth along the wave. Crowded zones travel.', 'What is similar to a rope wave?', 6),
    st('Wavelength: from crest to crest. Amplitude: from the middle to a crest.', 'Which one is horizontal?')],
  draw: t => scn(t, 0,
    p => rope(x => 60 * Math.sin((x - p * 540) / 180 * 6.283), 40, 600, 140) + dash(40, 140, 600, 140, S, 2) + [220, 400].map((x, i) => dash(x, 70, x, 210, GR, 2) + dot(x, 140 - 60 * Math.sin((x - p * 540) / 180 * 6.283), 11, i ? BL : RD)).join('') + arr(260, 34, 380, 34, F, 6) + N(320, 262, 'the points only go up and down'),
    p => { const X = i => 40 + i * 10 + 11 * Math.sin((i * 10 - p * 540) / 180 * 6.283); return Array.from({ length: 56 }, (_, i) => path(`M${X(i).toFixed(1)} 100V180`, 'none', 4, i === 20 ? RD : F)).join('') + arr(260, 50, 380, 50, F, 6) + dim(X(20) - 26, 206, X(20) + 26, 206, RD) + N(X(20), 236, 'back and forth').replace(/x="[\d.]+"/, 'x="250"') + N(500, 236, 'crowded zones move'); },
    p => rope(x => 60 * Math.sin((x - 40) / 180 * 6.283), 40, 600, 150) + dash(40, 150, 600, 150, S, 2) + ap(p, .1, dim(85, 62, 265, 62) + dash(85, 66, 85, 88) + dash(265, 66, 265, 88) + M(175, 48, 'λ', 30) + N(215, 44, 'wavelength', 's')) + ap(p, .5, dim(445, 90, 445, 150, RD) + L(445, 76, 'A', 'e', 800, RD, 28) + N(456, 76, 'amplitude', 's')) + N(320, 268, 'λ is horizontal, A is vertical')),
  mix: { cap: 'The amplitude goes from the middle to the crest, not from trough to crest.', art: () => { const g = s => rope(x => 50 * Math.sin((x - 20) / 140 * 6.283), 20, 300, 125) + dash(20, 125, 300, 125, GR, 2.4) + s; return duo(g(dim(195, 75, 195, 175, RD) + L(206, 60, 'A?', 's', 800, RD, 25)), g(dim(195, 75, 195, 125) + L(206, 60, 'A', 's', 800, F, 25)), 'Trough to crest', 'Middle to crest'); } },
  turn: { q: 'Mark the wavelength and the amplitude. Three full waves fit in 6.0 m: how long is λ?', lines: 1, art: () => rope(x => 50 * Math.sin((x - 50) / 180 * 6.283), 50, 590, 130) + dash(50, 130, 590, 130, GR, 2.4) + dim(50, 226, 590, 226) + N(320, 256, '6.0 m') + N(40, 88, '', 's') },
  es: es('Hazlo con una cuerda y un listón atado: el listón sube y baja, pero no avanza. Pide que siga el punto rojo.', '«La ola se lleva el agua a la orilla» (E02) y «la amplitud es de valle a cresta» (E07).', 'λ = 6.0 ÷ 3 = 2.0 m, from crest to crest. The amplitude goes from the middle line to a crest.')
});

/* ===================== PHYS-09.02 ===================== */
add('PHYS-09.02', {
  title: 'Higher frequency, shorter waves',
  steps: [
    st('A low note and a high note leave at the same time. They reach the back row together.', 'What sets the speed?', 6),
    st('In one second, the same distance fits more short waves: higher f, smaller λ.', 'If f doubles, what happens to λ?'),
    st('v = f × λ. For 440. Hz in air: λ = 343 ÷ 440. = 0.780 m.', 'What would change in water?')],
  dial: { label: 'frequency', min: 100, max: 1000, step: 20, val: 440, fmt: v => `${v} Hz`, cap: 'The product f × λ is always 343 m/s: the air sets the speed.' },
  draw: (t, v) => scn(t, v,
    p => { const f = 40 + 540 * li(p, .05, .95); return [[90, 150, C, 'low note'], [210, 50, BL, 'high note']].map(([y, l, c, s]) => (f > 50 ? wave(40, y, f - 40, 30, l, c, 5, -p * 540 / l) : '') + dot(f, y, 8, c) + N(40, y - 44, s, 's')).join('') + path('M600 40V250', 'none', 8) + N(600, 280, 'back row', 'e') + N(320, 280, p > .94 ? 'they arrive together' : 'same speed: 343 m/s'); },
    p => [[84, 260, C, '2 waves per second', 'λ'], [206, 130, BL, '4 waves per second', '½ λ']].map(([y, l, c, s, m], i) => ap(p, i * .35, wave(60, y, 520, 34, l, c, 6) + N(60, y - 44, s, 's') + dim(60 + l * .25, y + 46, 60 + l * 1.25, y + 46) + L(72 + l * 1.25, y + 54, m, 's', 800))).join('') + N(580, 24, 'same distance in 1 s', 'e'),
    (p, w) => { const l = 343 / w; return wave(40, 86, 560, 40, l * 200, C, 6) + (l * 200 < 540 ? dim(40 + l * 50, 34, 40 + l * 250, 34) : '') + N(40, 160, 'scale: 1.0 m', 's') + path('M180 152h200M180 146v12M380 146v12', 'none', 3) + M(320, 212, `λ = 343 ÷ ${w}${w % 10 === 0 ? '.' : ''}`.replace(/0\.$/, '0.'), 27) + tag(320, 262, 190, `${l.toFixed(l < 1 ? 3 : 2)} m`, C, W, 30, 54); }),
  mix: { cap: 'In the same medium, a higher frequency doesn\'t make the wave faster. It makes it shorter.', art: () => { const g = (a, b) => wave(20, 80, 200, 22, 80, C, 5) + wave(20, 160, 200, 22, 30, BL, 5) + arr(228, 80, 228 + a, 80, F, 5) + arr(228, 160, 228 + b, 160, F, 5) + N(120, 222, 'low and high'); return duo(g(34, 78), g(56, 56), 'High = faster', 'Same speed'); } },
  turn: { q: 'This wave has f = 2.0 Hz and v = 6.0 m/s. Draw below it a wave with f = 4.0 Hz in the same medium.', lines: 1, art: () => wave(60, 76, 520, 34, 260, C, 6) + dash(60, 76, 580, 76, S, 2) + dim(125, 126, 385, 126) + N(255, 154, 'λ = 3.0 m') + rect(60, 176, 520, 100, 'none', 6, 2, S) + dash(60, 226, 580, 226, S, 2) },
  es: es('Pide que imagine a la banda de guerra desde lejos: si los agudos llegaran antes, sonaría mal. Con el control, compara 200 y 400 Hz.', '«Las notas agudas llegan antes» y «si sube f, sube v» (E02).', 'λ = 6.0 ÷ 4.0 = 1.5 m: half as long, so 4 full waves in the box.')
});

/* ===================== PHYS-09.03 ===================== */
add('PHYS-09.03', {
  title: 'What happens at the end of the rope?',
  steps: [
    st('Fixed end: the pulse comes back upside down.', 'What if the end could move freely?', 5),
    st('Free end: the pulse comes back right side up.', 'Which end is like a guitar string?', 5),
    st('Light rope to heavy rope: part bounces back and part goes through, slower and shorter.', 'What doesn\'t change at the border?', 5)],
  draw: t => scn(t, 0, ...[0, 1].map(k => p => { const c = 80 + p * 900, E = 530, s = k ? 1 : -1, y = x => hump(x, c, 70) + s * hump(x, 2 * E - c, 70); return rope(y, 40, E, 160) + (k ? path('M530 50V250', 'none', 5, GR) + circ(530, 160 - y(E), 13, W, 5) : rect(530, 90, 26, 140, GR, 0, 3)) + (p < .5 ? arr(90 + 0, 50, 170, 50, F, 6) : arr(170, 50, 90, 50, RD, 6)) + N(320, 276, p < .5 ? (k ? 'free end' : 'fixed end') : k ? 'it comes back right side up' : 'it comes back upside down'); }),
    p => { const B = 330, c = 80 + p * 560, after = c > B, y = x => x < B ? hump(x, c, 64) * (after ? 0 : 1) + (after ? -26 * Math.exp(-(((x - (2 * B - c)) / 42) ** 2)) : 0) : after ? 44 * Math.exp(-(((x - (B + (c - B) * .45)) / 20) ** 2)) : hump(x, c, 0); return rope(y, 40, B, 160, C, 5) + rope(y, B, 600, 160, F, 11) + dash(B, 60, B, 240, GR, 2.4) + N(180, 244, 'light rope: fast') + N(470, 244, 'heavy rope: slow') + (after ? N(140, 60, 'reflected') + N(480, 60, 'transmitted') : '') + (p > .7 ? N(320, 284, 'the frequency stays the same') : ''); }),
  mix: { cap: 'In an echo, the sound travels the distance twice: there and back.', art: () => { const g = s => fig(50, 200, .95, {}) + path('M250 200L275 90 300 60V200Z', GR, 3) + s; return duo(g(arr(80, 120, 246, 120, RD, 6) + N(160, 104, 'd = v × t')), g(arr(80, 110, 246, 110, F, 5) + arr(246, 146, 80, 146, F, 5) + N(160, 94, '2d = v × t')), 'One way', 'There and back'); } },
  turn: { q: 'Draw the pulse after it bounces: A has a fixed end and B has a free ring.', lines: 1, art: () => [[80, 'A', 0], [210, 'B', 1]].map(([y, s, k]) => N(30, y + 7, s) + rope(x => hump(x, 200, 48, 30), 60, 560, y, C, 5) + (k ? circ(560, y, 11, W, 4) + path(`M560 ${y - 50}v100`, 'none', 4, GR) : rect(560, y - 40, 20, 80, GR, 0, 3)) + arr(250, y - 46, 320, y - 46, F, 5)).join('') },
  es: es('Pide que prediga la forma antes de que regrese el pulso. Haz la prueba con una cuerda atada a una puerta.', '«Al cambiar de medio, cambia la frecuencia» (E02) y «el eco recorre la distancia una vez» (E05).', 'A: upside down, moving to the left. B: right side up, moving to the left.')
});

/* ===================== PHYS-09.04 ===================== */
add('PHYS-09.04', {
  title: 'Waves add up and move on',
  steps: [
    st('Two pulses meet: for a moment, the heights add up. Then each one goes on as before.', 'What happens to the two pulses after they meet?', 6),
    st('A crest and a trough cancel for an instant, and then they appear again.', 'Where did the energy go in that instant?', 6),
    st('From two sources in step: if the path difference is a whole number of λ, they add. If it is ½ λ more, they cancel.', 'What do you hear if the difference is 1½ λ?')],
  dial: { label: 'path difference', min: 0, max: 2, step: .125, val: .5, fmt: v => `${v} λ`, cap: '0, 1λ, 2λ: loud. ½λ, 1½λ: quiet.' },
  draw: (t, v) => scn(t, v, ...[0, 1].map(k => p => { const a = 100 + p * 440, b = 540 - p * 440, s = k ? -1 : 1; return rope(x => hump(x, a, 60) + s * hump(x, b, 60), 40, 600, 160) + dash(40, 160, 600, 160, S, 2) + arr(60, 40, 130, 40, F, 5) + arr(580, 40, 510, 40, F, 5) + N(320, 270, Math.abs(a - b) < 60 ? (k ? '60 + (−60) = 0' : '60 + 60 = 120') : p < .5 ? 'before' : 'after: nothing changed'); }),
    (p, w) => { const A = (h, f, c, wd) => wave(70, h, 520, 26, 130, c, wd, f - p * 2), amp = Math.abs(Math.cos(Math.PI * w)); return A(56, 0, BL, 5) + A(130, w, C, 5) + N(60, 62, '1', 'e') + N(60, 136, '2', 'e') + wave(70, 214, 520, Math.max(.6, 44 * amp), 130, F, 7, w / 2 - p * 2) + N(60, 228, '1+2', 'e') + M(320, 292, amp > .95 ? 'they add: loud' : amp < .1 ? 'they cancel: quiet' : 'in between', 25, amp < .1 ? RD : F); }),
  mix: { cap: 'Waves don\'t crash and bounce off each other. They pass through.', art: () => { const g = (a, s) => rope(x => hump(x, 90, 50, 24) + hump(x, 230, 26, 24), 20, 300, 150, C, 5) + arr(a[0], 70, a[1], 70, F, 5) + arr(a[2], 100, a[3], 100, F, 5) + N(160, 220, s); return duo(g([110, 60, 210, 262], 'they bounce back?'), g([60, 116, 262, 206], 'each one keeps going'), 'They crash', 'They pass through'); } },
  turn: { q: 'Draw the sum of these two pulses when they are at the same place.', lines: 1, art: () => [0, 1, 2, 3, 4, 5].map(i => dash(60, 250 - i * 40, 580, 250 - i * 40, S, 1.8)).join('') + path('M60 170H120V90H200V170H260', 'none', 6, C) + path('M380 170H440V210H520V170H580', 'none', 6, BL) + arr(220, 60, 290, 60, C, 5) + arr(420, 60, 350, 60, BL, 5) + N(160, 76, '+2') + N(480, 240, '−1') },
  es: es('Usa «Move through time» en el paso 2 para detenerte en el instante en que se cancelan. Con el control, pide los valores donde se oye fuerte.', '«Las ondas chocan y rebotan» y «si se cancelan, desaparecen para siempre» (E02).', 'A pulse of height +1: 2 + (−1) = 1, where they overlap.')
});

/* ===================== PHYS-09.05 ===================== */
add('PHYS-09.05', {
  title: 'Only the waves that fit',
  steps: [
    st('Fundamental, n = 1: one loop. The string holds half a wave, so λ₁ = 2L.', 'Where doesn\'t the string move?', 5),
    st('n = 2 and n = 3: two and three loops. The frequency is 2 and 3 times higher.', 'How many nodes does n = 3 have?', 6),
    st('A 0.650 m guitar string with v = 429 m/s: f₁ = 429 ÷ 1.30 = 330. Hz. A shorter string gives a higher note.', 'What does your finger change on the neck?')],
  dial: { label: 'harmonic, n', min: 1, max: 6, step: 1, val: 1, fmt: v => `n = ${v}`, cap: 'The number of loops is n. The frequency is n × f₁.' },
  draw: (t, v) => { const st_ = (n_, y, a, tt_, x1 = 580) => { const c = Math.cos(tt_ * 6.283 * 3); return [1, -1].map(s => rope(x => s * a * Math.sin(n_ * Math.PI * (x - 60) / (x1 - 60)), 60, x1, y, S, 2.6)).join('') + rope(x => c * a * Math.sin(n_ * Math.PI * (x - 60) / (x1 - 60)), 60, x1, y, C, 6) + Array.from({ length: n_ + 1 }, (_, i) => dot(60 + i * (x1 - 60) / n_, y, 7)).join(''); };
    return t <= 1 ? st_(1, 130, 66, t) + dim(60, 226, 580, 226) + N(320, 256, 'L = ½ λ') + N(320, 30, 'loop') + N(60, 180, 'node') + N(580, 180, 'node') : t <= 2 ? st_(2, 80, 44, t) + st_(3, 210, 44, t * 1.5) + N(30, 87, '2') + N(30, 217, '3') + N(620, 146, '2 loops, f = 2 f₁', 'e') + N(620, 282, '3 loops, f = 3 f₁', 'e') : st_(v, 110, 58, t * v) + dim(60, 192, 580, 192) + N(320, 220, '0.650 m') + tag(320, 262, 330, `f = ${v > 1 ? `${v} × 330 = ` : ''}${330 * v}${v === 1 ? '.' : ''} Hz`, C, W, 27, 50); },
  mix: { cap: 'The fundamental is half a wave, so λ₁ = 2L, not L.', art: () => { const g = (n_, s) => rope(x => 46 * Math.sin(n_ * Math.PI * (x - 30) / 260), 30, 290, 120, C, 6) + dot(30, 120, 7) + dot(290, 120, 7) + dim(30, 190, 290, 190) + N(160, 222, s); return duo(g(2, 'L = λ ?'), g(1, 'L = ½ λ'), 'One full wave', 'Half a wave'); } },
  turn: { q: 'Draw the harmonic n = 4 on this string. How many nodes and loops does it have? If f₁ = 100 Hz, what is f₄?', lines: 1, art: () => dash(60, 140, 580, 140, GR, 2.4) + dot(60, 140, 9) + dot(580, 140, 9) + dim(60, 226, 580, 226) + N(320, 256, 'L') },
  es: es('Muestra los armónicos con un resorte o una cuerda larga entre dos personas. Con el control, pide que cuente nodos y vientres.', '«La fundamental es una onda completa» (E07) y «uso 343 m/s para la cuerda» (E06).', '4 loops and 5 nodes (with the ends). f₄ = 400 Hz.')
});
}
