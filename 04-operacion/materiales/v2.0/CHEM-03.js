/* Forth v2.0: animaciones y guías visuales de CHEM-03 Nuclear Chemistry. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-03.01 ===================== */
const alpha = (x, y, k = 1) => at(x, y, nuc(0, 0, 2, 2, 9), 0, k);
add('CHEM-03.01', {
  title: 'What stops each kind of radiation?',
  steps: [
    st('An unstable nucleus gives off radiation. Alpha is 2 protons and 2 neutrons; beta is a fast electron; gamma is only energy.', 'Which one is the heaviest?'),
    st('Paper or skin stops alpha particles. They are big and lose their energy quickly.', 'Why is a smoke detector safe on the ceiling?'),
    st('Thin aluminum stops beta particles. Gamma rays need thick lead.', 'Which one would you shield with lead?')],
  draw: t => { const q = t <= 1 ? 0 : 1, walls = ez(t, 1, 1.2), y = [70, 150, 230], end = [250, 380, 545], go = i => t <= 1 ? 96 + 60 * ez(t, .3, .9) : i === 0 ? mx(156, end[0] - 20, ez(t, 1.2, 1.7)) : i === 1 ? mx(mx(156, 236, ez(t, 1.2, 1.7)), end[1] - 14, ez(t, 2, 2.5)) : mx(mx(156, 236, ez(t, 1.2, 1.7)), end[2] - 10, ez(t, 2.1, 2.8));
    return nuc(54, 150, 11, 13, 8.5) + on(walls, rect(256, 24, 8, 252, W, 1, 2.4) + rect(388, 24, 16, 252, Me, 2, 2.4) + rect(550, 24, 46, 252, Cb, 3, 2.4) + (t > 1 ? '' : ''))
      + (t > 2.02 || t <= 1 ? '' : '') + path(`M96 ${y[0]}H${go(0)}`, 'none', 3, C) + alpha(go(0), y[0]) + path(`M96 ${y[1]}H${go(1)}`, 'none', 3, BL) + e(go(1), y[1], 11) + wave(96, y[2], Math.max(8, go(2) - 96), 11, 28, RD, 4)
      + (t <= 1 ? ap(t, .5, [['alpha, α', '2 p + 2 n'], ['beta, β⁻', 'a fast electron'], ['gamma, γ', 'energy only']].map(([a, b], i) => L(300, y[i] + 8, a, 's', 800, F, 25) + N(450, y[i] + 8, b, 's')).join('')) : on(walls, tag(300, 20, 82, 'paper', W, F, 21, 30) + tag(446, 20, 118, 'aluminum', Me, F, 21, 30) + tag(596, 20, 66, 'lead', Cb, W, 21, 30))); },
  mix: { cap: 'A beta particle is an electron, but it isn\'t one from the cloud. It is made in the nucleus, when a neutron changes into a proton.', art: () => duo(shell(160, 130, 76, 4, .1, 9) + nuc(160, 130, 4, 5, 10) + arr(224, 82, 282, 34, RD, 5), shell(160, 130, 76, 4, .1, 9) + nuc(160, 130, 4, 5, 10) + arr(166, 122, 282, 34, RD, 5), 'From the cloud', 'From the nucleus') },
  turn: { q: 'Draw how far each ray travels. Write the name of the material that stops it.', lines: 1, art: () => [['α', 60], ['β', 144], ['γ', 228]].map(([s, y]) => ball(50, y, 24, C, s, 26) + arr(84, y, 150, y, F, 4)).join('') + rect(240, 24, 8, 240, W, 1, 2.4) + rect(380, 24, 16, 240, Me, 2, 2.4) + rect(520, 24, 60, 240, Cb, 3, 2.4) + N(244, 290, 'paper') + N(388, 290, 'aluminum') + N(550, 290, 'thick lead') },
  es: es('Pide que ordene las tres por masa antes del paso 2 y que prediga cuál llega más lejos.', '«Toda radiación es peligrosa» y «la beta sale de la nube» (E02). En la práctica, los rayos gamma se debilitan con el espesor; el plomo no los frena por completo.', 'Alpha: stops at the paper. Beta: passes the paper and stops in the aluminum. Gamma: passes both; thick lead stops most of it.')
});

/* ===================== CHEM-03.02 ===================== */
const nz = (x, y, A, Z, s, w = 0) => tt(x - 4, y - 10, A, 24, 'e', 700) + tt(x - 4, y + 18, Z, 24, 'e', 700) + tt(x, y + 12, s, 42, 's', 800);
add('CHEM-03.02', {
  title: 'Keep the totals equal',
  steps: [
    st('Americium-241 gives off an alpha particle: it loses 2 protons and 2 neutrons.', 'How much do the two numbers go down?'),
    st('Top: 241 = 237 + 4. Bottom: 95 = 93 + 2. Element 93 is neptunium.', 'Which number tells you the new element?'),
    st('Carbon-14 gives off a beta particle: a neutron becomes a proton. Z goes up to 7: nitrogen.', 'Why doesn\'t the top number change?', 5)],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .3, .9); return nuc(170 - q * 20, 146, 28, 42, 10) + alpha(mx(190, 430, q), mx(130, 70, q), 1.25) + (q > .2 ? spark(236, 130, 20 * (1 - q) + 6) : '') + M(160, 280, q > .7 ? 'Np-237' : 'Am-241', 27) + ap(p, .8, M(530, 76, "alpha", 25) + N(530, 106, '2 p + 2 n leave')); },
    p => nz(98, 118, 241, 95, 'Am') + M(212, 128, '→', 40) + ap(p, .1, nz(310, 118, 237, 93, 'Np')) + ap(p, .1, M(416, 130, '+', 36) + nz(486, 118, 4, 2, 'He')) + ap(p, .35, tag(320, 208, 350, 'top:  241 = 237 + 4', C, W, 24)) + ap(p, .6, tag(320, 258, 350, 'bottom:  95 = 93 + 2', F, I, 24)),
    p => { const q = ez(p, .15, .4); return nuc(110, 90, 6 + (q > .5 ? 1 : 0), 8 - (q > .5 ? 1 : 0), 13) + e(mx(110, 260, ez(p, .3, .7)), mx(90, 40, ez(p, .3, .7)), 11) + M(110, 178, q > .5 ? '7 p, 7 n' : '6 p, 8 n', 24) + ap(p, .45, nz(332, 118, 14, 6, 'C') + M(416, 128, '→', 36) + nz(484, 118, 14, 7, 'N') + M(552, 130, '+', 30) + nz(606, 118, 0, '−1', 'e')) + ap(p, .7, tag(400, 200, 360, 'top:  14 = 14 + 0', C, W, 24) + tag(400, 250, 360, 'bottom:  6 = 7 + (−1)', F, I, 24)); }),
  mix: { cap: 'Beta decay raises the atomic number by 1. The nucleus loses a −1 charge, so it ends up with one more +.', art: () => duo(nz(56, 100, 14, 6, 'C') + M(150, 112, '→', 32) + nz(218, 100, 14, 5, 'B') + M(160, 190, '6 − 1 = 5 ?', 26, RD), nz(56, 100, 14, 6, 'C') + M(150, 112, '→', 32) + nz(218, 100, 14, 7, 'N') + M(160, 190, '6 − (−1) = 7', 26), 'Z goes down', 'Z goes up') },
  turn: { q: 'Radium-226 (Z = 88) gives off an alpha particle. Fill in the two boxes and find the element.', lines: 2, art: () => nz(86, 118, 226, 88, 'Ra') + M(196, 128, '→', 38) + box(226, 66, 62, 44) + box(226, 118, 62, 44) + M(326, 134, '?', 46, C) + M(396, 130, '+', 34) + nz(480, 118, 4, 2, 'He') + N(320, 226, '85 At   86 Rn   87 Fr   88 Ra   89 Ac   90 Th') },
  es: es('Cubre el lado derecho en el paso 2 y pide que calcule A y Z antes de verlos. En el paso 3, detente antes de los totales.', '«Beta baja el número atómico» (E06) y buscar el elemento con A en lugar de Z. Con las beta también sale un antineutrino, que aquí se omite.', 'A = 226 − 4 = 222; Z = 88 − 2 = 86. The element is radon, Rn-222.')
});

/* ===================== CHEM-03.03 ===================== */
add('CHEM-03.03', {
  title: 'Half, and half again',
  steps: [
    st('Start: 64 radioactive atoms. Nobody knows which one will decay next.', 'How many will be left after one half-life?', 3),
    st('After one half-life, half are left: 32. The others changed into another element.', 'After two half-lives, will there be zero?'),
    st('After two: 16. After three: 8. Each time, half of what was left decays.', 'What fraction of the start is left after three?', 5)],
  dial: { label: 'half-lives that have passed', min: 0, max: 6, step: 1, val: 3, fmt: v => `${64 / 2 ** v} of 64`, cap: 'The curve gets closer and closer to zero, but it drops less each time.' },
  draw: (t, v) => { const h = t <= 1 ? 0 : t <= 2 ? ez(t, 1.1, 1.8) : v !== 3 ? v : 1 + (t < 2.5 ? ez(t, 2.05, 2.45) : 1 + ez(t, 2.55, 2.95)), left = 64 * .5 ** h, ord = i => (i * 37 + 11) % 64;
    return box(24, 24, 248, 248) + Array.from({ length: 64 }, (_, i) => circ(48 + (i % 8) * 28.5, 48 + (i >> 3) * 28.5, 10.5, ord(i) < left - .01 ? C : SS, 2)).join('') + gr(362, 244, 256, 210, 'half-lives', 'atoms left') + curve(u => .5 ** (u * 6), u => 362 + u * 228, y => 244 - y * 170, Math.max(.001, h / 6)) + dot(362 + h * 38, 244 - left / 64 * 170, 9) + [[1, '64'], [.5, '32']].map(([y, s]) => N(354, 251 - y * 170, s, 'e')).join('') + [1, 2, 3].map(i => N(362 + i * 38, 271, i)).join('') + M(520, 100, `${Math.round(left)} left`, 28, BR); },
  mix: { cap: 'After two half-lives, one quarter is left, not zero. You take half of what is left, not half of the start.', art: () => { const g = a => gr(56, 226, 230, 180, '', '') + a.map((h, i) => bar(96 + i * 62, 226, 44, h * 1.5, C) + (h ? N(96 + i * 62, 216 - h * 1.5, h + '%') : M(96 + i * 62, 216, '0', 25, RD))).join(''); return duo(g([100, 50, 0]), g([100, 50, 25]), 'Subtracting 50% twice', 'Halving twice'); } },
  turn: { q: 'A hospital has 80 mg of iodine-131. Its half-life is 8 days. Draw the bars for days 8, 16 and 24.', lines: 1, art: () => gr(90, 236, 470, 206, '', 'mg left') + bar(160, 236, 60, 160, C) + N(80, 84, '80', 'e') + N(80, 164, '40', 'e') + dash(90, 76, 540, 76, S, 2) + dash(90, 156, 540, 156, S, 2) + dash(90, 196, 540, 196, S, 2) + ['0', '8', '16', '24'].map((s, i) => N(160 + i * 110, 264, s === '0' ? 'day 0' : s)).join('') },
  es: es('Detente al final del paso 2 y pide la predicción para la segunda vida media. Usa el control para llegar a 6 y preguntar si alguna vez es cero.', '«Tras dos vidas medias no queda nada» (E02) y restar siempre lo mismo (E03). Con pocos átomos reales el resultado varía un poco; aquí se muestra el promedio.', 'Day 8: 40 mg. Day 16: 20 mg. Day 24: 10 mg.')
});

/* ===================== CHEM-03.04 ===================== */
add('CHEM-03.04', {
  title: 'Split big or join small',
  steps: [
    st('Fission: a neutron hits uranium-235. The nucleus splits into two smaller ones and gives off 3 neutrons and energy.', 'What could those 3 neutrons do next?', 5),
    st('Chain reaction: each neutron can split another nucleus. A power plant keeps it under control.', 'What would happen if we absorbed most of the neutrons?', 5),
    st('Fusion: two small hydrogen nuclei join and form helium. This is what makes the Sun shine.', 'Why does fusion need such a high temperature?', 5)],
  draw: t => scn(t, 0,
    p => { const h = li(p, 0, .3), q = ez(p, .38, .85); return (h < 1 ? circ(mx(20, 220, h), 150, 10, S, 2) : '') + (q <= 0 ? nuc(270, 150, 26, 40, 10) : nuc(270 - 130 * q, 150 + 34 * q, 15, 24, 10) + nuc(270 + 130 * q, 150 - 24 * q, 11, 16, 10) + [-.5, 0, .5].map(a => circ(270 + 300 * q * Math.cos(a), 160 + 300 * q * Math.sin(a) * .7, 10, S, 2)).join('') + (q < .9 ? spark(270, 150, 24 + 60 * q) : '')) + M(q > .5 ? 120 : 270, q > .5 ? 290 : 262, q > .5 ? 'Ba-141' : 'U-235') + (q > .5 ? M(400, 212, "Kr-92") + M(320, 34, '3 neutrons + energy', 25, BR) : ''); },
    p => { const X = [80, 270, 480], N3 = [[150], [70, 150, 230], [34, 63, 92, 121, 150, 179, 208, 237, 266]]; return N3.map((ys, k) => ys.map((y, i) => { const s = li(p, .05 + k * .28, .25 + k * .28), r = [44, 28, 13][k]; return s <= 0 ? '' : (k ? line([[X[k - 1] + [46, 30][k - 1], N3[k - 1][i / 3 | 0]], [mx(X[k - 1] + 40, X[k] - r - 6, s), mx(N3[k - 1][i / 3 | 0], y, s)]], GR, 2.6) : '') + (s > .95 || !k ? circ(X[k], y, r, C, 2.6) + (k < 2 ? path(`M${X[k]} ${y - r}V${y + r}`, 'none', 4, YE) : '') : circ(mx(X[k - 1] + 40, X[k] - r, s), mx(N3[k - 1][i / 3 | 0], y, s), 6, S, 1.8)); }).join('')).join('') + ap(p, .1, M(80, 240, '1', 28)) + ap(p, .4, M(270, 292, "3", 28)) + ap(p, .72, M(560, 160, '9', 28)); },
    p => { const q = ez(p, .1, .5), j = p > .5, r = ez(p, .5, .95); return (j ? spark(320, 140, 40 + r * 70) + alpha(320 - 0, 140, 1.7) + circ(320 + r * 210, 140 - r * 80, 13, S, 2.4) : at(mx(90, 300, q), 140, nuc(0, 0, 1, 1, 14)) + at(mx(550, 344, q), 140, nuc(0, 0, 1, 2, 14)) + (q < .8 ? arr(mx(90, 300, q) - 70, 140, mx(90, 300, q) - 34, 140, RD, 4) + arr(mx(550, 344, q) + 76, 140, mx(550, 344, q) + 40, 140, RD, 4) : '')) + M(320, 252, j ? 'helium + 1 neutron + energy' : 'H-2   +   H-3', 27); }),
  mix: { cap: 'The Sun isn\'t burning. Burning needs oxygen and only moves electrons. In the Sun, nuclei join.', art: () => duo(circ(160, 130, 52, YE, 3) + [0, 1, 2, 3, 4, 5].map(i => flame(160 + 74 * Math.cos(i * 1.047), 146 + 74 * Math.sin(i * 1.047), .7)).join(''), circ(160, 130, 76, YE, 3) + nuc(118, 130, 1, 1, 11) + nuc(202, 130, 1, 2, 11) + arr(134, 130, 156, 130, F, 3) + arr(184, 130, 164, 130, F, 3), 'A big fire', 'Nuclei that join') },
  turn: { q: 'Name each reaction, fission or fusion, and write where it happens.', lines: 2, art: () => nuc(82, 100, 20, 30, 6.5) + arr(144, 100, 200, 100, F, 4) + nuc(240, 62, 10, 15, 6.5) + nuc(256, 144, 9, 14, 6.5) + M(170, 220, 'A') + path('M320 20V270', 'none', 2.4, S) + nuc(380, 76, 1, 1, 12) + nuc(380, 134, 1, 2, 12) + arr(424, 104, 480, 104, F, 4) + alpha(530, 104, 1.3) + M(480, 220, 'B') },
  es: es('Antes del paso 2, pide que cuente cuántos núcleos se parten en cada vuelta (1, 3, 9). Pregunta qué haría una barra de control.', '«El Sol se quema» y «una planta puede explotar como una bomba» (E02). El Sol fusiona sobre todo hidrógeno-1; aquí se dibuja la reacción H-2 + H-3 porque es más simple.', 'A: fission, in a nuclear power plant. B: fusion, in the Sun and other stars.')
});
}
