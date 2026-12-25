/* Forth v2.0: animaciones y guías visuales de CHEM-02 Atomic Structure. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-02.01 ===================== */
const cloud = (x, y, R, n = 90) => Array.from({ length: n }, (_, i) => { const r = R * Math.sqrt(-Math.log(1 - rn(i) * .93)) * .62, a = rn(i + 200) * 6.283; return dot(x + r * Math.cos(a), y + r * Math.sin(a), 3, BL); }).join('');
const gold = (x, y) => circ(x, y, 46, '#fbf5e4', 2, S) + dot(x, y, 6, C);
add('CHEM-02.01', {
  title: 'How evidence changed the atom',
  steps: [
    st('Thomson, 1897: the ray bends toward the + plate. It is made of tiny negative particles: electrons.', 'What would the ray do if it had no charge?'),
    st('Rutherford, 1911: most alpha particles go straight through the gold. A few bounce back from something tiny, dense and positive.', 'What is most of the atom made of?', 5),
    st('Bohr, 1913: atoms give off only certain colors. An electron drops from one fixed level to another and gives off light.', 'Could the electron stop between two levels?'),
    st('Today: we don\'t know the path. The cloud shows where an electron is likely to be.', 'Where in the cloud is the electron most likely to be?')],
  frames: [1, 2, 4],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .1, .8), bend = q * 74; return box(36, 60, 350, 156, '#f7faf8') + rect(170, 74, 130, 14, C, 3, 2.4) + M(236, 52, '+ plate', 22) + rect(170, 188, 130, 14, BL, 3, 2.4) + M(236, 248, '− plate', 22) + rect(20, 122, 60, 32, F, 4, 0) + path(`M80 138H170Q250 138 380 ${138 - bend}`, 'none', 6, '#7ab98b') + ap(p, .7, circ(510, 138, 66, CR, 3) + [[480, 110], [530, 96], [552, 142], [500, 150], [470, 160], [526, 180]].map(([x, y]) => e(x, y, 9)).join('') + N(510, 236, 'electrons inside') + N(510, 262, 'a + cloud')); },
    p => { const c = [170, 270, 370, 470]; return c.map(x => [54, 150, 246].map(y => gold(x, y)).join('')).join('') + [22, 86, 104, 182, 200, 278].map((y, i) => { const X = -20 + ez(p, i * .04, .6 + i * .04) * 690; return X < 632 ? path(`M${Math.max(20, X - 60)} ${y}H${X}`, 'none', 2.5, GR) + dot(X, y, 6, RD) : ''; }).join('') + (() => { const q = li(p, .2, .55), r = li(p, .55, .95), x = r > 0 ? 258 - r * 220 : 20 + q * 238, y = r > 0 ? 150 + r * 62 : 150; return path(r > 0 ? `M20 150H258L${x} ${y}` : `M20 150H${x}`, 'none', 3, RD) + dot(x, y, 7, RD); })() + ap(p, .72, tag(540, 40, 176, 'most: straight', F, I, 21) + tag(92, 250, 150, 'a few: back', RD, W, 21)); },
    p => { const q = ez(p, .3, .6), r = mx(118, 74, q), a = -.9 + p * 2.2; return nuc(210, 150, 3, 3, 9) + [38, 74, 118].map((R, i) => ring(210, 150, R) + N(210 + R * .72 + 8, 150 + R * .72 + 14, `${i + 1}`)).join('') + e(210 + r * Math.cos(a), 150 + r * Math.sin(a), 10) + (p > .5 ? on(ez(p, .5, .6), wave(330 + 90 * li(p, .5, 1), 130, 110, 13, 26, RD, 5)) : '') + ap(p, .6, M(500, 200, 'light out') + N(500, 230, 'one exact color')); },
    p => on(ez(p, 0, .5), cloud(210, 150, 130, Math.round(40 + 130 * p))) + dot(210, 150, 8, C) + ap(p, .4, M(490, 120, 'more dots:') + N(490, 150, 'more likely here') + M(490, 206, 'fewer dots:') + N(490, 236, 'less likely'))),
  mix: { cap: 'Electrons don\'t circle the nucleus like planets. The cloud shows likely positions, not a path.', art: () => duo([44, 82].map((r, i) => shell(160, 138, r, i + 1, .1)).join('') + dot(160, 138, 12, C), cloud(160, 138, 112, 130) + dot(160, 138, 8, C), 'Planets on tracks', 'A cloud of positions') },
  turn: { q: 'Three alpha particles fly toward a gold atom. Draw the path of each one after it reaches the atom.', lines: 2, art: () => circ(360, 150, 118, '#fbf5e4', 2.4, S) + ball(360, 150, 12, C) + [62, 150, 226].map((y, i) => arr(40, y, 200, y, RD, 4) + L(24, y + 8, 'ABC'[i], 'm', 800)).join('') + N(360, 292, 'gold atom') },
  es: es('Antes del paso 2, pregunta qué pasaría si el átomo fuera una bola sólida. Detén la animación a la mitad y pide que prediga.', '«Los electrones giran como planetas» y «el átomo es una bolita sólida» (E02). El núcleo del dibujo está muy agrandado.', 'A and C go straight through (C may bend very slightly). B hits the nucleus and bounces back.')
});

/* ===================== CHEM-02.02 ===================== */
add('CHEM-02.02', {
  title: 'Build an atom',
  steps: [
    st('Protons decide the element. With 3 protons, the atom is lithium (Z = 3).', 'What would it be with 4 protons?'),
    st('Neutrons add mass but no charge. Mass number: 3 + 4 = 7.', 'Did the element change when we added neutrons?'),
    st('Electrons balance the charge: 3 electrons for 3 protons. The atom is neutral.', 'Why don\'t the electrons change the mass number?')],
  dial: { label: 'number of protons', min: 1, max: 10, step: 1, val: 3, fmt: v => ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'][v - 1] + `, Z = ${v}`, cap: 'Each time you add one proton, you get a different element.' },
  draw: (t, v) => { const pn = t <= 1 ? Math.max(1, Math.round(3 * ez(t, 0, .7))) : v, n = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10][v - 1], nn = t <= 1 ? 0 : t <= 2 ? Math.round(n * ez(t, 1, 1.7)) : n, ne = t <= 2 ? 0 : Math.round(v * ez(t, 2, 2.6)), s = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'][pn - 1];
    return (t > 2 ? shell(180, 146, 78, Math.min(2, ne), t * .1) + (v > 2 ? shell(180, 146, 122, Math.max(0, ne - 2), t * .06) : '') : '') + nuc(180, 146, pn, nn, 12) + tag(486, 48, 190, s, F, I, 30, 52)
      + [['protons, +1', pn, C], ['neutrons, 0', nn, S], ['electrons, −1', ne, BL]].map(([a, b, c], i) => circ(372, 108 + i * 42, 12, c, 2.4) + N(394, 116 + i * 42, a, 's') + L(610, 116 + i * 42, b, 'e', 800, F, 25)).join('') + path('M360 218H616', 'none', 2.4, S) + L(360, 248, 'mass number', 's') + L(610, 248, pn + nn, 'e', 800, BR, 27) + L(360, 282, 'charge', 's') + L(610, 282, t <= 2 ? `${pn}+` : pn === ne ? '0' : `${pn - ne}+`, 'e', 800, BR, 27); },
  mix: { cap: 'The mass number counts only protons and neutrons. An electron\'s mass is about 1/1836 of a proton\'s.', art: () => duo(M(160, 90, 'sodium, Na') + L(160, 140, '11 p + 12 n + 11 e') + M(160, 196, 'A = 34 ?', 30, RD), M(160, 90, 'sodium, Na') + L(160, 140, '11 p + 12 n') + M(160, 196, 'A = 23', 30), 'Adding electrons', 'Protons + neutrons') },
  turn: { q: 'Count the particles. What element is it? What are its mass number and its charge?', lines: 2, art: () => nuc(200, 146, 6, 7, 13) + shell(200, 146, 82, 2, .1, 9) + shell(200, 146, 126, 4, .05, 9) + [['proton', C], ['neutron', S], ['electron', BL]].map(([s, c], i) => circ(420, 90 + i * 52, 13, c, 2.4) + L(446, 98 + i * 52, s, 's')).join('') },
  es: es('Con el control, pide que nombre el elemento antes de soltar el botón. Los neutrones que aparecen son los del isótopo más común.', 'Sumar los electrones a la masa (E06) y creer que al calentar o mezclar cambia el elemento (E02).', '6 protons: carbon. Mass number 6 + 7 = 13 (carbon-13). Charge 0: 6 protons and 6 electrons.')
});

/* ===================== CHEM-02.03 ===================== */
add('CHEM-02.03', {
  title: 'Isotope, ion or new element?',
  steps: [
    st('Start with a lithium atom: 3 protons, 4 neutrons and 3 electrons.', 'Which particle could you change without changing the element?', 3),
    st('Take away a neutron and you get an isotope: lithium-6. Same element, less mass, no charge.', 'Why is the charge still zero?'),
    st('Take away an electron and you get an ion: Li⁺. It has 3 protons and only 2 electrons.', 'Where does the + come from if we took something away?'),
    st('Add a proton and it is no longer lithium: now it is beryllium.', 'Which particle gives an element its name?')],
  frames: [2, 3, 4],
  draw: t => scn(t, 0, ...[0, 1, 2, 3].map(k => p => { const q = ez(p, .2, .75), P = k === 3 && q > .9 ? 4 : 3, n = k === 1 ? (q > .05 ? 3 : 4) : 4;
    return shell(210, 146, 66, 2, .1) + (k === 2 ? ring(210, 146, 110) + e(210 + 110 * (1 + q * 1.1), 146 - q * 90, 9) : shell(210, 146, 110, 1, .25, 9)) + nuc(210, 146, P, n, 13) + (k === 1 && q > .05 ? circ(210 + 230 * q, 146 + 120 * q, 13, S, 2) : '') + (k === 3 && q <= .9 ? circ(210 + 230 * (1 - q), 146 + 120 * (1 - q), 13, C, 2) + path(`M${210 + 230 * (1 - q) - 6} ${146 + 120 * (1 - q)}h12m-6-6v12`, 'none', 2.4, W) : '')
      + M(520, 62, ['lithium-7', 'lithium-6', 'Li⁺', 'beryllium'][k], 30) + ap(p, .6, tag(520, 104, 180, ['neutral atom', 'isotope', 'ion', 'new element'][k], [F, S, BL, C][k], k === 1 ? F : W)) + (k === 2 ? ap(p, .6, L(520, 160, '3 − 2 = 1+', 'm', 800, BR, 25)) : k === 1 ? ap(p, .6, L(520, 160, '3 p + 3 n = 6', 'm', 800, BR, 25)) : k === 3 ? ap(p, .75, L(520, 160, 'Z = 4', 'm', 800, BR, 25)) : L(520, 160, '3 p, 4 n, 3 e', 'm', 800, BR, 25)); })),
  mix: { cap: 'A positive ion didn\'t gain protons. It lost electrons, and the protons stayed the same.', art: () => { const g = (p, el) => nuc(160, 130, p, 4, 11) + shell(160, 130, 72, el, .1, 10); return duo(g(4, 3) + N(160, 240, '4 p, 3 e: that\'s Be⁺'), g(3, 2) + N(160, 240, '3 p, 2 e: that\'s Li⁺'), 'Adds a proton', 'Loses an electron'); } },
  turn: { q: 'This is an atom of chlorine-35. Cross out or draw particles to turn it into a Cl⁻ ion. What would chlorine-37 need?', art: () => circ(230, 146, 34, CR, 3) + N(230, 141, '17 p') + N(230, 164, '18 n') + shell(230, 146, 56, 2, .1, 6) + shell(230, 146, 88, 8, .02, 6) + shell(230, 146, 124, 7, 0, 7) + M(500, 120, 'Cl-35', 32) + N(500, 160, 'neutral atom') + N(500, 190, '17 electrons') },
  es: es('Antes de cada paso, pide que diga qué pasará con la masa, la carga y el nombre. Compara los tres resultados al final.', '«Un ion positivo ganó protones» (E02) y «un isótopo tiene carga».', 'Cl⁻: add one electron to the outer level (18 e, 17 p). Chlorine-37: two more neutrons (20), with no change in charge.')
});

/* ===================== CHEM-02.04 ===================== */
const clAvg = f => 34.969 * f + 36.966 * (1 - f);
add('CHEM-02.04', {
  title: 'Where does 35.45 come from?',
  steps: [
    st('In nature, about 76 of every 100 chlorine atoms are Cl-35 and 24 are Cl-37.', 'Will the average be closer to 35 or to 37?'),
    st('A simple average gives 36, but the isotopes are not equally common.', 'What is wrong with adding and dividing by two?', 3),
    st('The weighted average is the balance point. Cl-35 pulls harder because there is more of it: 35.45.', 'What if half of the atoms were Cl-37?')],
  dial: { label: 'percent that is Cl-35', min: 0, max: 100, step: 1, val: 76, fmt: v => `${v}%`, cap: 'The balance point moves toward the more common isotope.' },
  draw: (t, v) => { const X = m => 90 + (m - 34.6) * 170, f = v / 100, bx = X(35), cx = X(37), ax = t <= 1 ? 0 : t <= 2 ? X(36) : v === 76 ? mx(X(36), X(35.45), ez(t, 2, 2.6)) : X(clAvg(f)), gr2 = ez(t, 0, .7);
    return (t <= 1 ? Array.from({ length: Math.round(100 * gr2) }, (_, i) => circ(118 + (i % 20) * 21, 40 + (i / 20 | 0) * 24, 8, i * 7 % 100 < 76 ? C : BL, 1.8)).join('') + circ(196, 200, 11, C, 2.4) + L(216, 208, 'Cl-35: 76', 's', 800) + circ(376, 200, 11, BL, 2.4) + L(396, 208, 'Cl-37: 24', 's', 800) + N(320, 262, '100 atoms of chlorine')
      : bar(bx, 200, 78, 150 * f, C) + bar(cx, 200, 78, 150 * (1 - f), BL) + L(bx, 192 - 150 * f, `${v}%`, 'm', 800) + L(cx, 192 - 150 * (1 - f), `${100 - v}%`, 'm', 800) + path(`M50 203H590`, 'none', 7) + `<path d="M${ax} 208l-18 30h36Z" fill="${t <= 2 ? RD : F}"/>` + L(Math.min(560, Math.max(90, ax)), 272, t <= 2 ? '36?' : (v === 76 ? 35.45 : clAvg(f)).toFixed(2), 'm', 800, t <= 2 ? RD : F, 30) + [35, 37].map((m, i) => Math.abs(X(m) - ax) > 74 ? N(X(m), 232, m) : '').join('')); },
  mix: { cap: 'No chlorine atom weighs 35.45. That number is the average of a mixture of 35s and 37s.', art: () => duo(ball(160, 130, 66, S, '35.45', 30, F), [[70, 90, 0], [130, 80, 0], [200, 90, 1], [260, 84, 0], [90, 160, 0], [160, 156, 0], [230, 160, 1]].map(([x, y, k]) => ball(x, y, 29, k ? BL : C, k ? 37 : 35, 21)).join('') + N(160, 230, 'average: about 35.5'), 'One atom of 35.45', 'A mix of two masses') },
  turn: { q: 'Boron: 20% of the atoms are B-10 and 80% are B-11. Mark the balance point and calculate the average.', lines: 2, art: () => path('M60 210H580', 'none', 6) + bar(170, 207, 90, 36, C) + bar(470, 207, 90, 144, BL) + L(170, 160, '20%', 'm', 800) + L(470, 52, '80%', 'm', 800) + M(170, 246, '10 u') + M(470, 246, '11 u') },
  es: es('Pide la estimación «¿más cerca de 35 o de 37?» antes del paso 3. Con el control en 50 % el promedio queda justo en medio.', 'Sumar y dividir entre dos (E06) o usar 76 en lugar de 0.76 (E03). Las masas exactas son 34.969 y 36.966 u.', 'Closer to 11: (10 × 0.20) + (11 × 0.80) = 2.0 + 8.8 = 10.8 u.')
});

/* ===================== CHEM-02.05 ===================== */
add('CHEM-02.05', {
  title: 'Sorting atoms by mass',
  steps: [
    st('Ionize: each atom loses an electron and becomes a + ion. Then an electric field speeds the ions up.', 'Why do the atoms need a charge first?'),
    st('Separate: a magnetic field bends the paths. The lighter ions bend more.', 'Which path belongs to the heavier ion?', 5),
    st('Detect: count the ions of each mass. A taller peak means a more common isotope.', 'What do the two peaks tell you about this element?')],
  draw: t => scn(t, 0,
    p => box(40, 96, 150, 110) + [[76, 126, 0], [120, 146, 1], [156, 122, 0], [92, 180, 0], [150, 182, 0]].map(([x, y, h], i) => { const q = ez(p, .5 + i * .05, .95), X = x + q * 340; return ball(X, mx(y, 151 + (i - 2) * 24, q), h ? 16 : 13, h ? BL : C, p > .25 ? '+' : '', 21); }).join('') + [0, 1, 2].map(i => ap(p, .1, e(60 + i * 50 + p * 20, 80 - p * 40, 7), .6)).join('') + [250, 290].map(x => rect(x, 84, 10, 50, F, 2, 0) + rect(x, 168, 10, 50, F, 2, 0)).join('') + M(115, 244, 'ionize') + M(275, 254, 'accelerate') + arr(360, 246, 460, 246, C, 5),
    p => { const path2 = (R, q) => { const a = q * 1.5; return [230 + R * Math.sin(a), 40 + R * (1 - Math.cos(a))]; }; return `<path d="M230 20H560V250H230Z" fill="${SS}"/>` + N(480, 50, 'magnet') + [[152, C, 13], [210, BL, 16]].map(([R, c, r]) => { const pts = Array.from({ length: 30 }, (_, i) => path2(R, i / 29 * li(p, .15, .85))); return line([[40, 40], ...pts], c, 3) + (p < .95 ? Array.from({ length: c === C ? 4 : 1 }, (_, i) => { const u = li(p, .05 + i * .07, .75 + i * .07), [X, Y] = path2(R, u); return u > 0 ? ball(X, Y, r, c, '+') : ''; }).join('') : ''); }).join('') + ap(p, .8, tag(382, 226, 84, 'light', C, W) + tag(500, 226, 100, 'heavy', BL, W)); },
    p => { const q = ez(p, .1, .8); return gr(120, 240, 420, 210, 'mass (u)', 'percent') + bar(260, 240, 40, 130 * q, C) + bar(400, 240, 40, 130 * q * 24 / 76, BL) + N(230, 267, '35', 's') + N(388, 267, '37', 's') + ap(p, .75, L(260, 100, '76%', 'm', 800) + L(400, 190, '24%', 'm', 800) + tag(500, 60, 210, 'two isotopes')); }),
  mix: { cap: 'The tallest peak is the most common isotope, not the heaviest. Read the mass on the bottom axis.', art: () => { const g = k => gr(50, 226, 236, 176, 'mass', '') + bar(110, 226, 34, 130, k ? C : RD) + bar(200, 226, 34, 44, S); return duo(g(0) + N(196, 80, 'heaviest?'), g(1) + N(206, 80, 'most common'), 'Tall = heavy', 'Tall = common'); } },
  turn: { q: 'How many isotopes does this element have? Which is the most common, and which is the heaviest?', lines: 2, art: () => gr(80, 236, 480, 200, 'mass (u)', 'percent') + [[190, 126, '24', '79'], [300, 16, '25', '10'], [410, 18, '26', '11']].map(([x, h, m, s]) => bar(x, 236, 40, h, C) + N(x, 264, m) + L(x, 226 - h, s + '%', 'm', 800)).join('') },
  es: es('En el paso 2, pide que señale con el dedo cuál camino toma el ion ligero antes de correrlo. Relaciónalo con el muestreo antidopaje del hook.', 'Leer el pico más alto como el más pesado (E07) o contar picos como protones.', 'Three isotopes. The most common is mass 24 (79%); the heaviest is mass 26. The element is magnesium.')
});
}
