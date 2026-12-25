/* Forth v2.0: animaciones y guías visuales de CHEM-04 Electrons and Light. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-04.01 ===================== */
const RB = ['#c9594a', '#e08a3c', '#f0c85a', '#7ab98b', '#5d8fb3', '#7a6bb0'];
add('CHEM-04.01', {
  title: 'Shorter wave, more energy',
  steps: [
    st('Wavelength (λ) is the distance from crest to crest. Frequency (ν) counts how many waves pass each second.', 'If the waves get shorter, do more or fewer pass each second?'),
    st('All light travels at the same speed in a vacuum. The short wave has a higher frequency.', 'Which of the two waves has more crests in the same space?'),
    st('Shorter wavelength means more energy. UV is just past violet: we can\'t see it, but it can damage skin.', 'Why doesn\'t bright red light give you a sunburn?')],
  dial: { label: 'wavelength', min: 300, max: 800, step: 10, val: 400, fmt: v => `${v} nm`, cap: 'Shorter wavelength: higher frequency and more energy. Below about 400 nm, it is ultraviolet.' },
  draw: (t, v) => scn(t, v,
    p => wave(50, 130, 540 * ez(p, 0, .4), 62, 180, C, 6, p * .0) + dash(40, 130, 600, 130, S, 2) + ap(p, .45, dim(95, 44, 275, 44) + dash(95, 50, 95, 70) + dash(275, 50, 275, 70) + M(185, 32, 'λ', 28)) + ap(p, .7, M(320, 262, 'crest to crest = one wavelength', 25)),
    p => [[90, 160, RD, 'long λ, low ν'], [214, 64, '#7a6bb0', 'short λ, high ν']].map(([y, l, c, s]) => wave(40, y, 560, 36, l, c, 6, -p * 180 / l) + L(320, y + 66, s)).join('') + ap(p, .2, arr(520, 30, 610, 30, F, 4) + N(500, 37, 'same speed', 'e')),
    (p, w) => { const x = u => 50 + (800 - u) * 1.08, E = 1240 / w; return RB.map((c, i) => `<rect x="${x(750 - i * 58.4)}" y="196" width="64" height="40" fill="${c}"/>`).join('') + rect(x(400), 196, x(300) - x(400), 40, SS, 0, 0) + rect(x(800), 196, x(750) - x(800), 40, SS, 0, 0) + N(x(775), 262, 'IR') + N(x(350), 262, 'UV') + N(x(575), 262, 'visible light') + `<path d="M${x(w)} 192l-11-18h22Z" fill="${F}"/>` + wave(40, 90, 360, 34, w / 8, w < 400 ? '#5a4a8a' : w > 750 ? '#7d3a30' : RB[Math.min(5, Math.floor((750 - w) / 58.4))], 5.5, -p) + bar(520, 150, 70, E * 27, YE) + N(520, 174, 'energy') + N(200, 36, `λ = ${w} nm`); }),
  mix: { cap: 'A longer wave carries less energy, not more. Compare radio waves with X-rays.', art: () => duo(wave(30, 120, 260, 44, 130, C, 6) + N(160, 220, 'radio: long wave'), wave(30, 120, 260, 44, 26, C, 5) + N(160, 220, 'X-ray: short wave'), 'Long = strong', 'Short = more energy') },
  turn: { q: 'Which wave carries more energy? Then draw a wave with twice the wavelength of A.', lines: 1, art: () => N(30, 78, 'A', 's') + wave(60, 70, 520, 34, 65, C, 5) + N(30, 158, 'B', 's') + wave(60, 150, 520, 34, 104, BL, 5) + rect(60, 200, 520, 84, 'none', 6, 2, S) + dash(60, 242, 580, 242, S, 2) },
  es: es('En el paso 2, pide que cuente crestas en las dos ondas. Con el control, pasa de 700 a 300 nm y pregunta dónde deja de verse la luz.', '«Más larga la onda, más energía» (E02) y «la luz UV viaja más rápido». La altura de la barra es proporcional a la energía de un fotón.', 'A has the shorter wavelength, so each photon carries more energy. The new wave has 4 full cycles in the box (A has 8).')
});

/* ===================== CHEM-04.02 ===================== */
const lev = [[1, 250], [2, 150], [3, 92], [4, 58]], rows = (x, w) => lev.map(([n, y]) => path(`M${x} ${y}h${w}`, 'none', 4.5) + N(x - 12, y + 8, `n = ${n}`, 'e')).join('');
add('CHEM-04.02', {
  title: 'Why each element has its own colors',
  steps: [
    st('Heat gives energy to the atom. The electron jumps up to a higher level.', 'Could the electron stop halfway between two levels?'),
    st('The electron falls back down and gives off light. The energy of the light is the size of the drop.', 'Which gives more energy: a big drop or a small one?'),
    st('Different drops give different colors. The set of lines works like a fingerprint of the element.', 'How could you tell which metal is in a firework?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .35, .75); return rows(130, 230) + flame(245, 299, .72) + e(245, mx(250, 92, q), 12) + (q > .05 ? arr(290, 246, 290, mx(246, 100, q), RD, 4) : '') + ap(p, .75, M(500, 130, 'energy in') + N(500, 162, 'the electron goes up')); },
    p => { const q = ez(p, .2, .5); return rows(130, 230) + e(245, mx(92, 150, q), 12) + arr(290, 94, 290, mx(98, 144, q), C, 4) + (p > .45 ? wave(320 + 60 * li(p, .45, 1), 121, 150, 14, 34, RD, 5) : '') + ap(p, .65, M(500, 190, 'light out') + N(500, 222, 'red: 656 nm')); },
    p => rows(116, 250) + [[3, 150, RD], [4, 210, '#4f9aa8'], [5, 270, '#5a4fa0']].map(([n, x, c], i) => { const q = ez(p, .05 + i * .25, .25 + i * .25), y0 = n === 5 ? 40 : lev[n - 1][1]; return q > 0 ? arr(x, y0, x, mx(y0 + 14, 146, q), c, 4.5) : ''; }).join('') + rect(410, 86, 210, 70, '#101a15', 4, 0) + [[RD, 596], ['#4f9aa8', 484], ['#5a4fa0', 442]].map(([c, x], i) => ap(p, .25 + i * .25, `<rect x="${x}" y="86" width="7" height="70" fill="${c}"/>`)).join('') + N(515, 186, 'hydrogen')),
  mix: { cap: 'The atom gives off light when the electron comes down. Going up, it absorbs energy.', art: () => { const g = (a, b, c) => path('M60 200H250M60 90H250', 'none', 4.5) + e(120, b, 12) + arr(160, a, 160, b, c, 5) + wave(190, 145, 90, 12, 26, c, 4.5); return duo(g(196, 98, RD), g(94, 192, F), 'Light going up', 'Light coming down'); } },
  turn: { q: 'Draw an arrow for the drop that gives the most energy, and one for the drop that gives the least.', lines: 1, art: () => lev.map(([n, y]) => path(`M180 ${y}H520`, 'none', 4.5) + L(160, y + 8, `n = ${n}`, 'e')).join('') },
  es: es('Detén el paso 1 antes del salto y pide que muestre con la mano a dónde puede llegar el electrón. En el paso 3, relaciona las líneas con los colores de los fuegos artificiales.', '«Al subir de nivel, emite luz» y «puede quedarse entre dos niveles» (E02). Las distancias entre niveles son aproximadas.', 'Most energy: from n = 4 to n = 1. Least energy: from n = 4 to n = 3.')
});

/* ===================== CHEM-04.03 ===================== */
const puff = (x, y, rx, ry, n, s, c = BL, r = 2.6) => Array.from({ length: n }, (_, i) => { const q = Math.sqrt(rn(i + s)), a = rn(i + s + 300) * 6.283; return dot(x + rx * q * Math.cos(a), y + ry * q * Math.sin(a), r, c); }).join('');
const porb = (x, y, k, o) => o === 'z' ? puff(x, y - 40 * k, 20 * k, 36 * k, 60, 1) + puff(x, y + 40 * k, 20 * k, 36 * k, 60, 80) : o === 'x' ? puff(x - 40 * k, y, 36 * k, 20 * k, 60, 1) + puff(x + 40 * k, y, 36 * k, 20 * k, 60, 80) : at(x, y, puff(-40 * k, 0, 36 * k, 18 * k, 60, 1) + puff(40 * k, 0, 36 * k, 18 * k, 60, 80), -45);
add('CHEM-04.03', {
  title: 'A map of where electrons are likely to be',
  steps: [
    st('Each dot is one possible position of the electron. After many dots, a shape appears: an s orbital, a sphere.', 'Can you tell which dot came first?'),
    st('The p orbitals have two lobes. There are three of them, and they point in different directions.', 'How many electrons fit in the three together?'),
    st('Each orbital holds 2 electrons. In level 3: 2 + 6 + 10 = 18 electrons.', 'How many electrons fit in level 2?', 5)],
  draw: t => scn(t, 0,
    p => puff(200, 146, 112, 112, Math.round(8 + 230 * p), 5) + dot(200, 146, 8, C) + M(480, 120, 's orbital', 28) + N(480, 154, 'a region, not a path') + N(480, 210, `${Math.round(8 + 230 * p)} positions`),
    p => ['x', 'z', 'y'].map((o, i) => ap(p, i * .22, porb(112 + i * 208, 130, 1.05, o) + dot(112 + i * 208, 130, 6, C) + L(112 + i * 208, 256, 'one p orbital'))).join(''),
    p => [['3s', 1, 2], ['3p', 3, 6], ['3d', 5, 10]].map(([s, n, k], r) => ap(p, .05 + r * .22, M(70, 66 + r * 62, s, 27) + Array.from({ length: n }, (_, i) => rect(120 + i * 62, 40 + r * 62, 54, 40, W, 4, 2.6) + e(136 + i * 62, 60 + r * 62, 8) + e(158 + i * 62, 60 + r * 62, 8)).join('') + L(500, 69 + r * 62, `${k} electrons`, 's'))).join('') + ap(p, .75, tag(320, 252, 320, '2 + 6 + 10 = 18', F, I, 27, 48))),
  mix: { cap: 'An orbital isn\'t an orbit. An orbit is a path; an orbital is a region.', art: () => duo(shell(160, 134, 84, 1, .1, 11) + dot(160, 134, 10, C) + N(160, 246, 'a line to follow'), puff(160, 134, 92, 92, 220, 9) + dot(160, 134, 8, C) + N(160, 246, 'a cloud of positions'), 'Orbit', 'Orbital') },
  turn: { q: 'Name the type of each orbital. How many electrons fit in one of them?', lines: 2, art: () => puff(130, 130, 86, 86, 200, 3) + dot(130, 130, 6, C) + porb(330, 130, 1.05, 'z') + dot(330, 130, 6, C) + porb(520, 130, 1.05, 'x') + dot(520, 130, 6, C) + M(130, 268, 'A') + M(330, 268, 'B') + M(520, 268, 'C') },
  es: es('Corre el paso 1 despacio y pregunta en qué momento el alumno reconoce la forma. En el paso 3, pide que calcule el total antes de que aparezca.', '«Orbital y órbita son lo mismo» (E02) y «un orbital p tiene 6 electrones» (E05): son 6 en el subnivel, 2 en cada orbital.', 'A: s. B: p. C: p, in another direction. Each orbital holds 2 electrons.')
});

/* ===================== CHEM-04.04 ===================== */
const SUB = [['1s', 1, 262], ['2s', 1, 222], ['2p', 3, 194], ['3s', 1, 154], ['3p', 3, 126], ['4s', 1, 88], ['3d', 5, 60], ['4p', 3, 22]];
const seats = z => { const r = []; let l = z; SUB.forEach(([s, n]) => { const k = Math.min(2 * n, Math.max(0, l)); r.push(k); l -= k; }); return r; };
const conf = z => seats(z).map((k, i) => k ? SUB[i][0] + String(k).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) : '').filter(Boolean);
add('CHEM-04.04', {
  title: 'Fill the lowest seats first',
  steps: [
    st('Electrons take the lowest energy first: 1s, then 2s, then 2p.', 'Where will electron number 11 go?', 5),
    st('After 3p comes 4s, not 3d: 4s has a little less energy.', 'Which sublevel looks out of order?', 5),
    st('Iron has 26 electrons: the last 6 go into 3d. Add the superscripts to check: 26.', 'What does the 6 in 3d⁶ mean?')],
  dial: { label: 'number of electrons', min: 1, max: 36, step: 1, val: 26, fmt: v => `${v}`, cap: 'Read the address list: level, sublevel and number of electrons.' },
  draw: (t, v) => { const z = t <= 1 ? Math.round(10 * ez(t, .05, .9)) : t <= 2 ? Math.round(mx(10, 20, ez(t, 1.05, 1.9))) : v === 26 ? Math.round(mx(20, 26, ez(t, 2.05, 2.7))) : v, k = seats(z), c = conf(z);
    return arr(40, 284, 40, 14, F, 3) + tt(22, 150, 'energy', 21, 'm', 600).replace('<text', '<text transform="rotate(-90 22 150)"') + SUB.map(([s, n, y], i) => N(88, y + 9, s) + Array.from({ length: n }, (_, j) => rect(116 + j * 42, y - 12, 38, 28, k[i] ? CR : W, 3, 2.2) + (k[i] > j ? path(`M${128 + j * 42} ${y + 11}v-18m-5 6l5-6 5 6`, 'none', 2.6) : '') + (k[i] > n + j ? path(`M${142 + j * 42} ${y - 7}v18m-5-6l5 6 5-6`, 'none', 2.6, BR) : '')).join('')).join('') + M(490, 58, `${z} electrons`, 27) + [c.slice(0, 3), c.slice(3, 6), c.slice(6)].map((q, i) => M(490, 118 + i * 48, q.join(' '), 30, BR)).join('') + (t > 1.9 && t <= 2 ? on(ez(t, 1.9, 2), tag(490, 262, 220, '4s before 3d')) : t > 2.7 && v === 26 ? on(ez(t, 2.7, 2.9), tag(490, 270, 270, 'iron: [Ar] 4s² 3d⁶')) : ''); },
  mix: { cap: 'In 2p⁶, the big 2 is the level and the small 6 is the number of electrons.', art: () => duo(M(160, 130, '2p⁶', 60) + arr(120, 200, 128, 150, RD, 4) + N(130, 226, '2 electrons?'), M(160, 130, '2p⁶', 60) + arr(116, 200, 126, 150, F, 4) + N(90, 226, 'level') + arr(236, 56, 218, 78, F, 4) + N(232, 48, '6 electrons'), 'The wrong number', 'Level and count') },
  turn: { q: 'Oxygen has 8 electrons. Draw them as arrows in the boxes and write its configuration.', lines: 1, art: () => [['1s', 1, 226], ['2s', 1, 150], ['2p', 3, 74]].map(([s, n, y]) => M(130, y + 32, s, 28) + Array.from({ length: n }, (_, j) => rect(180 + j * 104, y, 92, 50, W, 4, 3)).join('')).join('') + arr(60, 280, 60, 40, F, 3) + N(66, 28, 'energy') },
  es: es('Avanza con el control de 18 a 21 y pregunta por qué el electrón 19 no va a 3d. El cromo (24) y el cobre (29) son excepciones: el control muestra la regla general, no la excepción.', '«Después de 3p va 3d» (E09) y «en 2p⁶ hay 2 electrones» (E05).', '1s² 2s² 2p⁴. In 2p: one arrow up in each box, then one arrow down in the first box.')
});

/* ===================== CHEM-04.05 ===================== */
const ob = (x, y, a, w = 62, h = 74) => a.map((k, j) => rect(x + j * (w + 6), y, w, h, W, 4, 3) + (k & 1 ? arr(x + j * (w + 6) + w * .32, y + h - 12, x + j * (w + 6) + w * .32, y + 12, C, 4) : '') + (k & 2 ? arr(x + j * (w + 6) + w * .68, y + 12, x + j * (w + 6) + w * .68, y + h - 12, F, 4) : '') + (k & 4 ? arr(x + j * (w + 6) + w * .68, y + h - 12, x + j * (w + 6) + w * .68, y + 12, RD, 4) : '')).join('');
add('CHEM-04.05', {
  title: 'Empty seats first',
  steps: [
    st('Iron ends in 3d⁶. The first five electrons take one box each, all pointing up.', 'Where does the sixth one go?', 5),
    st('The sixth pairs up in the first box, with the opposite spin.', 'How many electrons are still alone?', 3),
    st('Four unpaired electrons act like tiny magnets. In zinc (3d¹⁰), all are paired and the effects cancel.', 'Why does a magnet pick up a nail but not a zinc penny?')],
  draw: t => scn(t, 0,
    p => { const n = Math.min(5, Math.floor(p * 6.2)); return M(320, 60, 'iron, 3d⁶', 30) + ob(142, 100, [0, 1, 2, 3, 4].map(i => i < n ? 1 : 0)) + M(320, 226, `${n} of 6 electrons`) + N(320, 262, 'one per box first (Hund)'); },
    p => M(320, 60, 'iron, 3d⁶', 30) + ob(142, 100, [p > .4 ? 3 : 1, 1, 1, 1, 1]) + ap(p, .5, M(320, 226, '4 unpaired electrons', 25, BR) + N(320, 262, 'opposite spins in one box (Pauli)')),
    p => ob(40, 50, [3, 1, 1, 1, 1], 46, 58) + M(172, 38, 'iron: 4 unpaired', 23) + ob(346, 50, [3, 3, 3, 3, 3], 46, 58) + M(478, 38, 'zinc: 0 unpaired', 23) + [[172, 1], [478, 0]].map(([x, k]) => at(x, 166, path('M-44 0V-26H-16V0Q-16 16 0 16T16 0V-26H44V0Q44 44 0 44T-44 0Z', RD, 3) + rect(-44, -26, 28, 14, Me, 0, 2.4) + rect(16, -26, 28, 14, Me, 0, 2.4), 180) + path(`M${x - 46} ${k ? mx(270, 206, ez(p, .3, .7)) : 270}h92`, 'none', 12, k ? GR : Me)).join('') + N(172, 260, 'picked up') + N(478, 250, 'stays there')),
  mix: { cap: 'Electrons take an empty box before sharing one. Fill all the boxes with ↑ before you add any ↓.', art: () => duo(ob(58, 90, [3, 0, 0]) + N(160, 220, '2p²'), ob(58, 90, [1, 1, 0]) + N(160, 220, '2p²'), 'Paired too soon', 'One per box first') },
  turn: { q: 'Draw the electrons of nitrogen (2p³) and oxygen (2p⁴). How many are unpaired in each one?', lines: 1, art: () => M(150, 60, 'N, 2p³', 28) + ob(50, 90, [0, 0, 0]) + M(490, 60, 'O, 2p⁴', 28) + ob(390, 90, [0, 0, 0]) + N(150, 220, 'unpaired: ____') + N(490, 220, 'unpaired: ____') },
  es: es('Pide que dibuje cada flecha antes de que aparezca. El orden de las cajas no importa; lo que cuenta es cuántas quedan con un solo electrón.', 'Llenar una caja completa antes de pasar a la otra (E08) y creer que todos los metales se pegan al imán (E02).', 'N: ↑ ↑ ↑, 3 unpaired. O: ↑↓ ↑ ↑, 2 unpaired.')
});

/* ===================== CHEM-04.06 ===================== */
/* Símbolo de Lewis: los puntos van uno por lado antes de formar pares. */
const lewis = (x, y, s, n, k = 1, c = C) => tt(x, y + 16 * k, s, 46 * k, 'm', 800) + [[1, -.28], [0, 1], [3, 0], [2, 0]].slice(0, 0).join('') + Array.from({ length: n }, (_, i) => { const sd = i % 4, tw = n > sd + 4, o = i > 3 ? 9 : tw ? -9 : 0, D2 = 40 * k; return sd === 0 ? dot(x + D2, y + o * k, 6 * k, c) : sd === 1 ? dot(x + o * k, y - D2, 6 * k, c) : sd === 2 ? dot(x - D2, y + o * k, 6 * k, c) : dot(x + o * k, y + D2, 6 * k, c); }).join('');
add('CHEM-04.06', {
  title: 'Only the outer level counts',
  steps: [
    st('Sulfur has 16 electrons in three levels: 2, 8 and 6. The outer level has 6: its valence electrons.', 'How many electrons does sulfur show the world?'),
    st('The Lewis symbol draws only those 6 dots: one on each side first, then pairs.', 'Why don\'t we draw the other 10?'),
    st('Sulfur gains 2 electrons and becomes S²⁻, with a full level of 8.', 'Why do we write brackets and a charge?')],
  draw: t => scn(t, 0,
    p => circ(200, 146, 24, C, 2.6) + L(200, 154, '16+', 'm', 800, W) + shell(200, 146, 50, 2, .1, 7) + shell(200, 146, 84, 8, .03, 7) + shell(200, 146, 124, 6, .04, 9) + ap(p, .45, circ(200, 146, 124, 'none', 7, C) + shell(200, 146, 124, 6, .04, 10) + M(480, 130, '6 valence', 30, BR) + M(480, 164, 'electrons', 30, BR)),
    p => lewis(200, 146, 'S', Math.min(6, Math.floor(p * 8)), 2) + N(480, 120, 'group 16:') + M(480, 158, '16 − 10 = 6', 30, BR),
    p => { const q = ez(p, .15, .6); return (p < .7 ? lewis(200, 146, 'S', 6, 1.8) : '') + [0, 1].map(i => dot(mx(420, i ? 200 + 72 : 200 + 0, q) + (i ? 0 : 16 * q), mx(100 + i * 90, i ? 146 : 146 + 72, q) + (i ? 0 : 0), 11, BL)).slice(0, 0).join('') + (q < 1 ? e(mx(430, 184, q), mx(90, 218, q), 12) + e(mx(430, 216, q), mx(200, 218, q), 12) : '') + ap(p, .62, lewis(200, 146, 'S', 8, 1.8) + path('M104 46H84V246H104M296 46H316V246H296', 'none', 5) + M(346, 66, '2−', 32, BR) + M(490, 150, '8 dots', 30) + N(490, 184, 'full outer level')); }),
  mix: { cap: 'Count only the outer level. Oxygen has 8 electrons in total, but only 6 valence electrons.', art: () => duo(lewis(160, 130, 'O', 8, 1.4, RD) + N(160, 240, '8 electrons in total'), lewis(160, 130, 'O', 6, 1.4) + N(160, 240, '6 in the outer level'), 'All the electrons', 'Valence electrons') },
  turn: { q: 'Draw the Lewis symbol of nitrogen (group 15), magnesium (group 2) and helium.', lines: 1, art: () => ['N', 'Mg', 'He'].map((s, i) => rect(24 + i * 204, 40, 184, 200, W, 10, 2.4, S) + tt(116 + i * 204, 158, s, 56, 'm', 800)).join('') },
  es: es('Pide que cuente en voz alta los electrones de cada nivel. En el paso 2, detente en 4 puntos y pregunta dónde va el quinto.', '«Oxígeno tiene 8 electrones de valencia» (E05) y poner 8 puntos al helio. Se cuentan los del nivel exterior.', 'N: 5 dots (one pair, three single). Mg: 2 dots. He: 2 dots, drawn as a pair.')
});
}
