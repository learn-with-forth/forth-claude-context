/* Forth v2.0: animaciones y guías visuales de PHYS-10 Sound. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const spk = (x, y, k = 1) => at(x, y, rect(-34, -46, 50, 92, F, 6, 0) + circ(-8, 18, 17, GR, 3) + circ(-8, -22, 9, GR, 3), 0, k);
const ear = (x, y, k = 1) => at(x, y, path('M6-34Q-26-36-26-6-26 10-14 20-6 28-4 38 6 48 14 38 20 28 12 18 26 4 24-12 22-32 6-34ZM-10-6Q-10-20 4-20 14-18 12-6 8 4 0 6', '#d9a98a', 3), 0, k);

/* ===================== PHYS-10.01 ===================== */
add('PHYS-10.01', {
  title: 'Crowded and spread out',
  steps: [
    st('The speaker pushes the air. Each particle moves back and forth, and the crowded zones travel.', 'Does the red particle travel to your ear?', 6),
    st('Sound is slow and light is fast. You see the lightning first, and the thunder comes later.', 'How can you find out how far away it was?', 6),
    st('d = v × t = 343 m/s × 6.0 s = 2,058 m, about 2 km. Sound needs about 3 s for each kilometer.', 'Would you hear anything in space?')],
  dial: { label: 'seconds between flash and thunder', min: 0, max: 15, step: .5, val: 6, fmt: v => `${v.toFixed(1)} s`, cap: 'If you can hear thunder, you are close enough to be hit. Go inside.' },
  draw: (t, v) => scn(t, v,
    p => { const X = (x, i) => x + 13 * Math.sin((x - p * 520) / 130 * 6.283); return spk(50 + 5 * Math.sin(p * 25), 130) + Array.from({ length: 44 }, (_, i) => [0, 1, 2, 3, 4, 5].map(r => { const x0 = 88 + i * 11 + rn(i * 7 + r) * 8, y = 66 + r * 26 + rn(i + r * 50) * 14, red = i === 20 && r === 2; return dot(X(x0), y, red ? 8 : 3.6, red ? RD : F); }).join('')).join('') + ear(604, 134, 1.1) + arr(260, 246, 380, 246, C, 6) + N(320, 282, 'the crowded zones travel'); },
    p => { const q = li(p, .2, .95); return ground(0, 640, 250) + path('M40 70Q20 40 60 34 80 6 118 22 160 12 160 46 184 66 150 76H56Q44 78 40 70Z', GR, 3) + (p > .1 ? path('M110 78L84 140H112L88 236', 'none', 7, YE) : '') + fig(560, 248, 1.2, {}) + (p > .1 && p < .4 ? N(470, 120, 'you see it at once') : '') + (q > 0 ? [0, 24, 48].map(d => { const r = q * 440 - d; return r > 6 ? path(`M${(96 + r * .94).toFixed(1)} ${(200 - r * .34).toFixed(1)}A${r} ${r} 0 0 1 ${(96 + r * .94).toFixed(1)} ${(200 + r * .1).toFixed(1)}`, 'none', 4, C) : ''; }).join('') : '') + N(320, 286, q > .97 ? 'now you hear it' : 'the sound is on its way'); },
    (p, w) => { const d = 343 * w; return ground(0, 640, 170) + path('M40 40Q24 16 56 14 74-6 104 8 138 2 138 28 156 44 130 50H54Q44 50 40 40Z', GR, 3) + path('M92 52L72 96H96L78 160', 'none', 6, YE) + fig(Math.min(600, 110 + d * .092), 168, .9, {}) + dim(84, 200, Math.min(600, 110 + d * .092), 200) + M(320, 236, `343 × ${w.toFixed(1)}`, 26) + tag(320, 274, 230, `${Math.round(d).toLocaleString('en-US')} m`, C, W, 28, 44); }),
  mix: { cap: 'Sound travels through solids and liquids, and even faster than in air. What it can\'t cross is empty space.', art: () => { const g = (a, c) => [['air', 343], ['water', 1480], ['steel', 5960]].map(([s, m], i) => N(80, 72 + i * 54, s, 'e') + rect(92, 50 + i * 54, a[i], 32, c, 3, 2.6)).join(''); return duo(g([190, 90, 12], RD) + N(160, 232, 'blocked by solids?'), g([12, 50, 200], C) + N(160, 232, '343, 1,480, 5,960 m/s'), 'Fastest in air', 'Fastest in steel'); } },
  turn: { q: 'You see fireworks and hear them 2.0 s later. How far away are they? Mark the place on the line.', lines: 1, art: () => fig(60, 190, .9, {}) + path('M60 210H600', 'none', 4) + [0, 200, 400, 600, 800, 1000].map((m, i) => path(`M${60 + i * 104} 202v16`, 'none', 3) + N(60 + i * 104 - (i === 5 ? 8 : 0), 246, m)).join('') + N(320, 280, 'distance (m)') + spark(420, 60, 34, RD) + spark(490, 90, 24, BL) },
  es: es('Pide que siga la partícula roja: vibra, pero no viaja. Practica contar «uno, uno mil» entre el relámpago y el trueno.', '«El sonido más fuerte llega antes» y «en sólidos no pasa el sonido» (E02).', '343 × 2.0 = 686 m, about 690 m.')
});

/* ===================== PHYS-10.02 ===================== */
add('PHYS-10.02', {
  title: 'High isn\'t the same as loud',
  steps: [
    st('Pitch depends on frequency: more waves per second, higher note.', 'Which one is a whistle, and which one is a drum?', 5),
    st('Loudness depends on intensity: a bigger amplitude sounds louder. The pitch is the same.', 'What changes when you turn up the volume?', 5),
    st('Decibels multiply: +10 dB is 10 times the intensity. From 60 dB to 100 dB: 10,000 times.', 'How much more is +3 dB?')],
  dial: { label: 'sound level', min: 0, max: 120, step: 10, val: 100, fmt: v => `${v} dB`, cap: 'Each step of 10 dB multiplies the intensity by 10.' },
  draw: (t, v) => scn(t, v,
    p => [[90, 160, C, 'low note'], [210, 46, BL, 'high note']].map(([y, l, c, s]) => wave(170, y, 440, 34, l, c, 6, -p * 6 * 60 / l) + L(150, y + 8, s, 'e', 800, F, 24)).join(''),
    p => [[80, 14, 'soft'], [206, 56, 'loud']].map(([y, a, s]) => wave(170, y, 440, a, 80, C, 6, -p * 5) + L(150, y + 8, s, 'e', 800, F, 24)).join(''),
    (p, w) => { const k = w / 10, L10 = ['you can barely hear it', 'leaves', 'a whisper', 'a library', 'a quiet room', 'light rain', 'conversation', 'a vacuum cleaner', 'heavy traffic', 'a lawn mower', 'a concert', 'a chainsaw', 'it hurts']; return Array.from({ length: 13 }, (_, i) => rect(30 + i * 45, 150 - i * 9, 40, 20 + i * 9, i <= k ? (i > 8 ? RD : C) : W, 3, 2.4)).join('') + N(50, 196, '0') + N(320, 196, '60') + N(590, 196, '120') + M(320, 240, `10${String(k).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} times the softest sound`, 27, BR) + N(320, 280, L10[k]) + (w === 100 ? ap(p, .3, N(200, 50, '60 → 100 dB: 4 steps') + N(200, 80, '10 × 10 × 10 × 10')) : ''); }),
  mix: { cap: '60 dB isn\'t twice as much as 30 dB. It is 1,000 times the intensity.', art: () => { const g = (n_, c, s) => bar(100, 200, 60, n_ === 2 ? 70 : 3, S) + bar(220, 200, 60, 140, c) + path('M50 200H280', 'none', 4) + N(100, 228, '30 dB') + N(220, 228, '60 dB') + L(100, n_ === 2 ? 120 : 184, '1', 'm', 800) + L(220, 50, s, 'm', 800, F, 24); return duo(g(2, RD, '2 times'), g(1000, C, '1,000 times'), 'Adding', 'Multiplying'); } },
  turn: { q: 'Match each wave with its description: loud and low, soft and high, loud and high.', lines: 1, art: () => [['A', 12, 34], ['B', 38, 130], ['C', 38, 34]].map(([s, a, l], i) => L(40, 58 + i * 92, s, 'm', 800, F, 26) + wave(70, 50 + i * 92, 520, a, l, C, 5)).join('') },
  es: es('Canta o silba para distinguir agudo de fuerte. Con el control, cuenta pasos de 10 dB en voz alta. Los ejemplos de cada nivel son aproximados.', '«Agudo es fuerte» (E02) y «60 dB es el doble de 30» (E03).', 'A: soft and high. B: loud and low. C: loud and high.')
});

/* ===================== PHYS-10.03 ===================== */
const dop = (t0, vs, n, S0) => Array.from({ length: n }, (_, i) => { const tm = i * .5, age = t0 - tm; return age > .02 ? [S0 + vs * tm, age * 74] : null; }).filter(Boolean);
add('PHYS-10.03', {
  title: 'Chasing its own waves',
  steps: [
    st('A parked ambulance sends out waves. They are evenly spaced in every direction.', 'What will change if it moves?', 5),
    st('Moving: the waves in front bunch up, and the ones behind spread out.', 'Which person hears the higher pitch?', 6),
    st('Coming at 30. m/s, a 700. Hz siren sounds like 767 Hz. Going away: 644 Hz.', 'Did the driver change the siren?')],
  dial: { label: 'speed of the ambulance', min: 0, max: 60, step: 5, val: 30, fmt: v => `${v} m/s`, cap: 'The faster it moves, the bigger the difference between front and back.' },
  draw: (t, v) => { const mv = t > 1, p = t <= 1 ? t : t <= 2 ? t - 1 : 1, tm = p * 4, vs = t <= 1 ? 0 : t <= 2 ? 34 : v * 1.13, X = 320 - (mv ? 34 * 2 : 0) + (t > 2 ? 68 - vs * 2 : 0), fx = 343 / (343 - v), bx = 343 / (343 + v); return at(0, 0, `<g>${dop(tm, vs, 9, X).map(([x, r]) => r < 250 ? `<circle cx="${x.toFixed(1)}" cy="126" r="${r.toFixed(1)}" fill="none" stroke="${C}" stroke-width="3" opacity="${Math.max(.15, 1 - r / 260).toFixed(2)}"/>` : '').join('')}</g>`) + at(X + vs * tm, 126, rect(-34, -24, 68, 36, W, 5, 3) + rect(14, -18, 16, 16, SKY, 2, 2.2) + path('M-14-14v16M-22-6h16', 'none', 5, RD) + rect(-8, -32, 14, 8, RD, 2, 0) + circ(-18, 13, 7, D, 0) + circ(18, 13, 7, D, 0)) + fig(40, 240, .8, {}) + fig(600, 240, .8, { shirt: BL })
      + (mv ? arr(290, 30, 360, 30, RD, 6) : '') + (t <= 1 ? N(320, 286, 'the same pitch for both') : t <= 2 ? N(110, 286, 'lower pitch') + N(530, 286, 'higher pitch') : L(116, 286, `${Math.round(700 * bx)} Hz`, 'm', 800, BR, 25) + N(320, 286, 'siren: 700. Hz') + L(524, 286, `${Math.round(700 * fx)} Hz`, 'm', 800, '#3f6f92', 25)); },
  mix: { cap: 'The pitch doesn\'t keep going up as it gets closer. It stays high and then drops when it passes. What goes up is the loudness.', art: () => { const g = q => gr(40, 200, 250, 160, 'time', 'pitch') + line(q, C, 6) + dash(170, 50, 170, 200, GR, 2.4); return duo(g([[50, 170], [165, 70], [180, 150], [270, 170]]), g([[50, 90], [155, 90], [185, 160], [270, 160]]), 'It climbs', 'High, then low'); } },
  turn: { q: 'The source moves to the left. Mark where the pitch is higher and where it is lower.', lines: 1, art: () => [[180, 30], [210, 62], [240, 94], [270, 126]].map(([x, r]) => ring(x + 60, 150, r, C, 3.5)).join('') + dot(212, 150, 11) + arr(200, 150, 150, 150, RD, 6) + N(50, 60, 'A') + N(560, 60, 'B') + fig(50, 260, .9, {}) + fig(560, 260, .9, { shirt: BL }) },
  es: es('Imita la sirena con la voz: aguda al acercarse, grave al alejarse. En el paso 2, pregunta cuántas ondas llegan por segundo a cada persona.', '«El tono sube mientras se acerca» y «el chofer cambia la sirena» (E02).', 'Higher at A (in front, waves close together). Lower at B (behind, waves spread out).')
});

/* ===================== PHYS-10.04 ===================== */
add('PHYS-10.04', {
  title: 'The note of a column of air',
  steps: [
    st('Resonance: small pushes at the right rhythm make a big vibration, like a swing.', 'What happens if you push at the wrong moment?', 6),
    st('In a tube closed at one end, the air can\'t move at the bottom. A quarter of a wave fits: f₁ = v ÷ 4L.', 'Where does the air move the most?', 5),
    st('As the bottle fills, the air column gets shorter and the note gets higher.', 'What note does it make with 0.20 m of air?')],
  dial: { label: 'height of the air', min: .05, max: .25, step: .01, val: .2, fmt: v => `${v.toFixed(2)} m`, cap: 'L is the length of the air, not of the water. Less air, higher note.' },
  draw: (t, v) => scn(t, v,
    p => { const n_ = Math.floor(p * 6.01), a = (.1 + p * .5) * Math.cos(p * 6 * 6.283), x = 300 + 190 * Math.sin(a), y = 10 + 190 * Math.cos(a); return path('M260 10H340', 'none', 7) + path(`M300 10L${x} ${y}`, 'none', 4) + at(x, y, rect(-28, -4, 56, 10, C, 3, 3) + fig(0, 2, .7, { ll: [[10, -46], [20, -26]], lr: [[14, -46], [24, -26]] }), -a * 40) + fig(90, 262, 1.1, { la: [[16, -66], [34, -66]], ra: [[14, -62], [34, -60]] }) + ground(20, 620, 264) + L(540, 60, `push ${Math.max(1, n_)}`, 'm', 800, BR, 27) + N(540, 92, 'same small push,') + N(540, 120, 'bigger swing'); },
    p => { const c = Math.cos(p * 18), x = 170, h = 200; return rect(x - 40, 40, 80, h, '#f4f9fa', 0, 0) + path(`M${x - 40} 40V${40 + h}H${x + 40}V40`, 'none', 6) + [1, -1].map(s => line(Array.from({ length: 30 }, (_, i) => [x + s * 36 * Math.cos(i / 29 * 1.571) * c, 40 + h * i / 29]), RD, 4)).join('') + dim(100, 40, 100, 240) + N(86, 146, 'L', 'e') + N(230, 50, 'open: moves a lot', 's') + N(230, 238, 'closed: can\'t move', 's') + ap(p, .4, M(470, 130, 'L = ¼ λ', 34) + M(470, 180, 'f₁ = v ÷ 4L', 30, BR)); },
    (p, w) => { const f = 343 / 4 / w, h = w * 800; return path('M130 20V44Q96 60 96 90V266H224V90Q224 60 190 44V20', 'none', 5) + `<rect x="99" y="${40 + h}" width="122" height="${224 - h}" fill="${SKY}"/>` + path(`M99 ${40 + h}H221`, 'none', 4, BL) + dim(76, 40, 76, 40 + h) + N(66, 46 + h / 2, 'air', 'e') + path('M160 0V20', 'none', 7, SKY) + [0, 1, 2].map(i => path(`M${236 + i * 22} ${20 - i * 5}q14 14 0 28`, 'none', 4, C)).join('') + M(460, 90, '343 ÷ (4 × L)', 28) + N(460, 126, `343 ÷ ${(4 * w).toFixed(2)}`) + tag(460, 180, 190, `${Math.round(f)} Hz`, C, W, 31, 58) + N(460, 240, f > 700 ? 'high note: almost full' : f > 450 ? 'higher and higher' : 'low note'); }),
  mix: { cap: 'More water, higher note: what sounds is the air, and there is less of it.', art: () => { const g = (s, c) => [[90, .3], [230, .75]].map(([x, l]) => rect(x - 30, 40, 60, 140, W, 4, 4) + `<rect x="${x - 28}" y="${178 - 136 * l}" width="56" height="${136 * l}" fill="${SKY}"/>`).join('') + N(90, 212, s[0], 'm', c) + N(230, 212, s[1], 'm', c); return duo(g(['high', 'low'], RD), g(['low', 'high'], F), 'More water, lower', 'Less air, higher'); } },
  turn: { q: 'Two tubes have the same length. One is open at both ends and the other is closed at one end. Which one has the lower note? Draw the wave in each.', lines: 1, art: () => path('M80 70H560M80 120H560', 'none', 6) + N(320, 56, 'open at both ends') + path('M80 190H560V240H80', 'none', 6) + N(320, 176, 'closed at one end') + dim(80, 268, 560, 268) + N(320, 294, 'L') },
  es: es('Sopla una botella con distinta cantidad de agua. Con el control, busca la nota más cercana a 440 Hz (0.19 m).', '«Más agua, sonido más grave» (E05) y «uso 2L para la botella» (E06).', 'The closed tube is lower: λ = 4L, so f = v ÷ 4L, half of v ÷ 2L. Open: half a wave; closed: a quarter.')
});

/* ===================== PHYS-10.05 ===================== */
add('PHYS-10.05', {
  title: 'Sound plus sound can be silence',
  steps: [
    st('Noise-cancelling headphones listen to the noise and play the same wave upside down. The sum is almost zero.', 'What would happen if they played the same wave right side up?', 5),
    st('Two notes with slightly different frequencies go in and out of step: loud, soft, loud, soft. These are beats.', 'When is it loud?', 6),
    st('The number of beats per second is the difference: |440 − 437| = 3 beats per second.', 'Could the string also be 443 Hz?')],
  dial: { label: 'frequency of the string', min: 434, max: 446, step: 1, val: 437, fmt: v => `${v} Hz`, cap: 'When the beats disappear, the string is in tune: 440 Hz.' },
  draw: (t, v) => { const sum = (y, d, ph, a = 38) => line(Array.from({ length: 300 }, (_, i) => { const u = i / 299; return [60 + u * 540, y - a / 2 * (Math.sin(6.283 * (30 * u - ph)) + Math.sin(6.283 * ((30 + d) * u - ph)))]; }), C, 3) + (d ? [1, -1].map(s => line(Array.from({ length: 90 }, (_, i) => { const u = i / 89; return [60 + u * 540, y - s * a * Math.cos(3.1416 * d * u)]; }), GR, 2)).join('') : ''); return scn(t, v,
    p => wave(170, 62, 420, 34, 90, RD, 6, -p * 3) + N(150, 69, 'noise', 'e') + ap(p, .2, wave(170, 146, 420, 34, 90, BL, 6, .5 - p * 3) + N(150, 153, 'headphones', 'e')) + ap(p, .45, path('M150 196H600', 'none', 2.4, S) + path('M170 240H590', 'none', 7) + N(150, 247, 'sum', 'e') + N(380, 282, 'almost silence')),
    p => wave(60, 44, 540, 20, 540 / 30, BL, 3, -p * 2) + wave(60, 100, 540, 20, 540 / 33, RD, 3, -p * 2) + sum(196, 3, p * 2) + [150, 320, 510].map((x, i) => '').join('') + N(60, 270, 'loud', 's') + N(150, 270, 'soft') + N(240, 270, 'loud') + N(330, 270, 'soft') + N(420, 270, 'loud') + N(510, 270, 'soft'),
    (p, w) => sum(90, Math.abs(440 - w), p, 58) + N(330, 180, '1 second') + dim(60, 162, 600, 162) + M(320, 222, `|440 − ${w}|`, 27) + tag(320, 266, 300, w === 440 ? 'in tune: no beats' : `${Math.abs(440 - w)} beat${Math.abs(440 - w) > 1 ? 's' : ''} per second`, w === 440 ? F : C, W, 25, 48)); },
  mix: { cap: 'Beats don\'t tell you which note is higher. With 3 beats, the string could be 437 or 443 Hz.', art: () => duo(M(160, 90, '3 beats', 30) + arr(160, 104, 160, 140, RD, 5) + M(160, 180, '443 Hz', 30, RD), M(160, 90, '3 beats', 30) + arr(140, 104, 96, 144, F, 5) + arr(180, 104, 224, 144, F, 5) + M(90, 182, '437 Hz', 27) + M(230, 182, '443 Hz', 27), 'Only one answer', 'Two answers') },
  turn: { q: 'Draw the wave that would cancel this one, and the sum of the two.', lines: 1, art: () => wave(60, 50, 520, 30, 130, C, 6) + rect(60, 104, 520, 80, 'none', 6, 2, S) + dash(60, 144, 580, 144, S, 2) + rect(60, 206, 520, 70, 'none', 6, 2, S) + dash(60, 241, 580, 241, S, 2) },
  es: es('Afina una guitarra (o usa un generador de tonos) y cuenta las pulsaciones. Con el control, llega a 440 Hz desde los dos lados.', '«Los audífonos tapan el ruido con música» y «sé cuál es más aguda por las pulsaciones» (E05).', 'The same wave upside down: troughs under crests. The sum is a flat line.')
});
}
