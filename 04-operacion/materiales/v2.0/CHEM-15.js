/* Forth v2.0: animaciones y guías visuales de CHEM-15 Kinetics and Equilibrium. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const AB = (x, y, a, b, r = 0, k = 1) => at(x, y, ball(-17, 0, 19, a) + ball(17, 0, 19, b), r, k);
/* Perfil de energía: reactivos r, pico pk, productos q (en unidades del eje) */
const prof = (r, pk, q) => u => u < .2 ? r : u > .8 ? q : u < .5 ? mx(r, pk, ez(u, .2, .5)) : mx(pk, q, ez(u, .5, .8));

/* ===================== CHEM-15.01 ===================== */
add('CHEM-15.01', {
  title: 'Not every collision works',
  steps: [
    st('Too slow: the particles collide but don\'t have enough energy. They just bounce.', 'What would you change to make it work?'),
    st('Wrong position: there is enough energy, but the wrong atoms touch. They bounce again.', 'Which atoms need to touch?'),
    st('Enough energy and the right position: old bonds break and new ones form.', 'What does striking a match do?'),
    st('The activation energy, Ea, is the hill they must climb: from 50 to 130 kJ, that is 80 kJ.', 'Is the reaction exothermic?')],
  frames: [1, 3, 4],
  draw: t => scn(t, 0,
    p => { const q = li(p, .1, .5), b = li(p, .5, 1), d = mx(190, 23, q) + b * 90; return AB(320 - d, 130, C, BL, 90) + AB(320 + d, 130, C, BL, 90) + arr(320 - d - 80, 84, 320 - d - 44, 84, GR, 4) + M(320, 236, b > 0 ? 'bounce: too little energy' : 'slow collision', 27); },
    p => { const q = li(p, .05, .3), b = li(p, .3, 1), d = mx(230, 62, q) + b * 130; return AB(320 - d, 130, BL, C, 0) + AB(320 + d, 130, BL, C, 0) + path(`M${320 - d - 96} 110h40M${320 - d - 100} 130h40M${320 - d - 96} 150h40`, 'none', 4, RD) + M(320, 236, b > 0 ? 'bounce: wrong position' : 'fast collision', 27); },
    p => { const q = li(p, .05, .35), b = ez(p, .45, .95); return p < .4 ? AB(320 - mx(230, 20, q), 130, C, BL, 90) + AB(320 + mx(230, 20, q), 130, C, BL, 90) + path(`M${320 - mx(230, 20, q) - 80} 130h40`, 'none', 4, RD) : (b < .5 ? spark(320, 130, 46) : '') + AB(320, 130 - 30 - b * 40, C, C, 0) + AB(320, 130 + 30 + b * 40, BL, BL, 0) + M(500, 138, 'new bonds!', 30, BR) + M(130, 138, 'it works', 30); },
    p => { const f = prof(50, 130, 20), Y = e_ => 250 - e_ * 1.6, X = u => 90 + u * 360; return gr(90, 250, 400, 236, '', '') + N(102, 32, 'energy (kJ)', 's') + curve(f, X, Y, ez(p, .05, .7), C, 6) + dot(X(ez(p, .05, .7)), Y(f(ez(p, .05, .7))), 10) + N(82, Y(50) + 7, '50', 'e') + N(82, Y(130) + 7, '130', 'e') + N(82, Y(20) + 7, '20', 'e') + dash(90, Y(50), 480, Y(50), GR, 2) + ap(p, .5, arr(270, Y(50), 270, Y(130) + 4, RD, 6) + L(322, 70, 'Ea = 80', 's', 800, RD, 25)) + ap(p, .72, arr(470, Y(50), 470, Y(20) - 3, BL, 6) + L(486, 200, 'ΔH = −30', 's', 800, '#3f6f92', 25)); }),
  mix: { cap: 'Exothermic doesn\'t mean that it starts by itself. It still has to climb the hill first.', art: () => { const X = u => 40 + u * 240, Y = e_ => 220 - e_ * 1.3; return duo(curve(u => mx(100, 20, ez(u, .2, .8)), X, Y, 1, RD, 6) + N(200, 60, 'just rolls down?'), curve(prof(60, 125, 20), X, Y, 1, C, 6) + arr(160, Y(60), 160, Y(125) + 6, F, 4.5) + L(182, 110, 'Ea', 's', 800, F, 25), 'No hill', 'A hill to climb'); } },
  turn: { q: 'On the diagram, draw and label Ea and ΔH. Is the reaction exothermic or endothermic?', lines: 1, art: () => gr(90, 250, 440, 236, 'progress', '') + N(102, 32, 'energy (kJ)', 's') + curve(prof(30, 140, 70), u => 90 + u * 420, e_ => 250 - e_ * 1.5, 1, C, 6) + [30, 70, 140].map(e_ => N(82, 257 - e_ * 1.5, e_, 'e') + dash(90, 250 - e_ * 1.5, 510, 250 - e_ * 1.5, S, 2)).join('') },
  es: es('Pide que clasifique cada choque antes de ver el rótulo. En el paso 4, insiste en medir Ea desde los reactivos.', '«Todo choque reacciona» y «si libera calor, empieza sola» (E02); medir Ea desde cero (E07).', 'Ea = 140 − 30 = 110 kJ. ΔH = 70 − 30 = +40 kJ: endothermic.')
});

/* ===================== CHEM-15.02 ===================== */
add('CHEM-15.02', {
  title: 'Four ways to go faster',
  steps: [
    st('Higher temperature: the particles move faster and collide harder and more often.', 'Why does food last longer in the fridge?'),
    st('More concentration, or smaller pieces: more particles can touch, so there are more collisions.', 'Which dissolves faster: a cube or powder?'),
    st('A catalyst offers a path with a lower Ea. It isn\'t used up, and ΔH doesn\'t change.', 'Does a catalyst make more product?')],
  draw: t => scn(t, 0,
    p => [['cold', 40, 1.2, BL], ['hot', 350, 5, RD]].map(([s, x, sp, c], j) => box(x, 36, 250, 180, '#f4f9fa') + gas(8, x, 36, 250, 180, p + j * 3, C, 11, sp) + gas(8, x, 36, 250, 180, p + 7 + j, BL, 11, sp) + M(x + 125, 256, s, 27, c)).join(''),
    p => rect(60, 70, 120, 120, W, 4, 3.5) + ap(p, .15, arr(196, 130, 236, 130, C, 5) + Array.from({ length: 16 }, (_, i) => rect(254 + (i % 4) * 36, 60 + (i / 4 | 0) * 36, 24, 24, W, 3, 2.6)).join('') + N(120, 226, 'one block') + N(324, 226, 'more surface')) + ap(p, .5, gr(440, 220, 180, 180, 'time', 'gas') + curve(u => 1 - Math.exp(-u * 9), u => 440 + u * 160, y => 220 - y * 120, ez(p, .5, .9), RD, 5) + curve(u => 1 - Math.exp(-u * 3), u => 440 + u * 160, y => 220 - y * 120, ez(p, .5, .9), BL, 5)).replace('N(324', 'N(324'),
    p => { const X = u => 80 + u * 380, Y = e_ => 250 - e_ * 1.6; return gr(80, 250, 420, 236, '', '') + N(92, 32, 'energy', 's') + curve(prof(50, 130, 20), X, Y, 1, GR, 5) + curve(prof(50, 92, 20), X, Y, ez(p, .15, .75), C, 7) + N(270, 34, 'without catalyst') + ap(p, .5, N(350, 136, 'with catalyst', 's', BR)) + ap(p, .75, N(560, 130, 'same start,') + N(560, 158, 'same end')); }),
  mix: { cap: 'Faster doesn\'t mean more product. The crushed tablet makes the same gas in less time.', art: () => { const g = (a, c) => gr(50, 210, 240, 160, 'time', 'gas') + curve(u => 1 - Math.exp(-u * 3), u => 50 + u * 210, y => 210 - y * 100, 1, BL, 5) + curve(u => a * (1 - Math.exp(-u * 9)), u => 50 + u * 210, y => 210 - y * 100, 1, c, 5); return duo(g(1.32, RD), g(1, C), 'Faster = more gas', 'Faster, same amount'); } },
  turn: { q: 'Whole tablet: 48 mL in 60 s. Crushed: 48 mL in 20 s. Draw the line of the crushed tablet and find both rates.', lines: 1, art: () => gr(100, 240, 460, 214, 'time (s)', 'gas (mL)') + line([[100, 240], [460, 96], [540, 96]], BL, 6) + dash(100, 96, 540, 96, S, 2) + N(92, 103, '48', 'e') + [20, 40, 60].map(s => N(100 + s * 6, 267, s)).join('') + N(360, 170, 'whole', 's') },
  es: es('En cada factor, pide que lo explique con choques: ¿más frecuentes, más fuertes o por otro camino?', '«Molida produce más gas» (E02) y «el frío mata las bacterias» (E02): solo las hace más lentas.', 'The crushed line reaches 48 mL at 20 s and then stays flat. Rates: 0.80 mL/s and 2.4 mL/s, three times faster.')
});

/* ===================== CHEM-15.03 ===================== */
add('CHEM-15.03', {
  title: 'Busy, but nothing seems to change',
  steps: [
    st('At the start, only N₂O₄. The forward reaction is fast, and the backward one hasn\'t started.', 'What will happen to the two concentrations?'),
    st('As NO₂ builds up, the backward reaction gets faster. The lines start to flatten.', 'What does it mean when the lines cross?'),
    st('Equilibrium: both rates are equal. The amounts stay constant, but nothing has stopped.', 'Are the two concentrations equal?')],
  draw: t => { const u = t / 3 * 1.0, A = x => .04 + .06 * Math.exp(-x * 7), B = x => 2 * (.1 - A(x)), r = 1 - Math.exp(-u * 7), n = Math.round(12 * (A(u) / .1)), fw = .45 + .55 * (1 - r), bw = .45 * r + .0;
    return box(24, 30, 230, 180, '#fbf6ee') + gas(n, 24, 30, 230, 180, t, (x, y, i) => AB(x, y, '#b9793f', '#b9793f', i * 50 + t * 60, .72), 26, .9) + gas((12 - n) * 2, 24, 30, 230, 180, t + 5, (x, y) => circ(x, y, 13, '#b9793f', 2.4), 14, 1.6) + N(139, 238, 'N₂O₄ ⇌ 2 NO₂') + arr(60, 262, 60 + fw * 150, 262, C, 6) + arr(60 + 150, 284, 60 + 150 - Math.max(.08, bw / .45 * .45) * 150, 284, BL, 6) + N(220, 268, 'forward', 's') + (bw > .02 ? N(220, 291, 'backward', 's') : '')
      + gr(370, 200, 250, 176, 'time', 'mol/L') + curve(A, x => 370 + x * 226, y => 200 - y * 1100, Math.max(.01, u), C, 6) + curve(B, x => 370 + x * 226, y => 200 - y * 1100, Math.max(.01, u), BL, 6) + (t > 1.4 ? on(ez(t, 1.4, 1.7), L(610, 200 - B(1) * 1100 - 12, 'NO₂', 'e', 800, '#3f6f92', 23) + L(610, 200 - A(1) * 1100 + 28, 'N₂O₄', 'e', 800, BR, 23)) : '') + (t > 2 ? on(ez(t, 2, 2.3), rect(520, 40, 100, 158, 'none', 6, 2.6, RD) + L(490, 266, 'flat: equilibrium', 'm', 800, RD, 24)) : ''); },
  mix: { cap: 'Equilibrium is where the lines become flat, not where they cross.', art: () => { const g = () => gr(40, 210, 250, 170, 'time', '') + curve(x => .04 + .06 * Math.exp(-x * 6), x => 40 + x * 230, y => 210 - y * 1080, 1, C, 5) + curve(x => .12 * (1 - Math.exp(-x * 6)), x => 40 + x * 230, y => 210 - y * 1080, 1, BL, 5), xc = 40 + 230 * (-Math.log(.08 / .18) / 6); return duo(g() + circ(xc, 210 - .0667 * 1080, 16, 'none', 5, RD), g() + rect(190, 64, 84, 118, 'none', 6, 4, F), 'Where they cross', 'Where they are flat'); } },
  turn: { q: 'Mark on the graph the moment when equilibrium starts. Then write what is equal and what is constant.', lines: 2, art: () => gr(90, 244, 480, 220, 'time (s)', 'mol/L') + line([[90, 44], [210, 124], [330, 164], [450, 164], [540, 164]], C, 6) + line([[90, 244], [210, 84], [330, 30], [450, 30], [540, 30]].map(([x, y]) => [x, y === 30 ? 60 : y === 84 ? 110 : y]), BL, 6) + [10, 20, 30].map((s, i) => N(210 + i * 120, 271, s) + dash(210 + i * 120, 40, 210 + i * 120, 244, S, 2)).join('') + N(560, 54, 'NO₂', 'e') + N(560, 190, 'N₂O₄', 'e') },
  es: es('Pide que observe las dos flechas de velocidad: al final miden lo mismo. Relaciona con la botella cerrada del hook.', '«Ya se detuvo» y «en equilibrio hay lo mismo de cada uno» (E02).', 'At 20 s, where both lines become flat. Equal: the two rates. Constant: the concentrations (not equal to each other).')
});

/* ===================== CHEM-15.04 ===================== */
const see = (x, y, tl, a, b) => { const an = tl * 9; return `<path d="M${x - 26} ${y + 62}L${x} ${y + 8}L${x + 26} ${y + 62}Z" fill="${F}"/>` + at(x, y, rect(-220, -6, 440, 12, F, 5, 0) + at(-150, -6, a) + at(150, -6, b), an); };
const pile = (n, f, r = 17) => Array.from({ length: n }, (_, i) => circ(((i % 4) - Math.min(3, n - 1) / 2) * r * 2.05, -r - (i / 4 | 0) * r * 2, r, f, 2.4)).join('');
add('CHEM-15.04', {
  title: 'The system pushes back',
  steps: [
    st('N₂ + 3 H₂ ⇌ 2 NH₃ + heat, at equilibrium.', 'What will happen if we add more N₂?', 3),
    st('Add N₂: the system shifts away from it, to the right. More NH₃ forms.', 'Does it use up all the N₂ that we added?', 5),
    st('Heat it: heat is a product, so the system shifts to the left. Make it smaller: it shifts to fewer moles of gas.', 'Which side has fewer moles of gas?', 5)],
  draw: t => scn(t, 0,
    p => see(320, 170, 0, pile(8, C), pile(8, BL)) + M(170, 266, 'N₂ + 3 H₂', 28) + M(470, 266, '2 NH₃ + heat', 28) + M(320, 60, 'balanced', 27),
    p => { const add_ = ez(p, .05, .25), s = ez(p, .35, .85), k = Math.round(s * 2); return see(320, 170, -.9 * add_ * (1 - s * .85), pile(8 + (add_ > .9 ? 4 : 0) - k, C), pile(8 + k, BL)) + (add_ < 1 ? circ(170, mx(-20, 70, add_), 17, C, 2.4) : '') + M(170, 280, 'N₂ + 3 H₂', 27) + M(470, 280, '2 NH₃ + heat', 27) + (s > .02 ? arr(250, 40, 390, 40, RD, 9) + ap(p, .5, M(500, 50, 'more NH₃', 25, BR)) : M(320, 50, '+ N₂', 28, RD)); },
    p => p < .5 ? M(320, 50, 'N₂ + 3 H₂ ⇌ 2 NH₃ + heat', 30) + flame(500, 160, 1.4) + N(500, 190, 'more heat') + ap(p, .12, arr(420, 236, 220, 236, RD, 10) + M(320, 280, 'shifts left', 27, BR)) : piston(60, 50, 180, 190, mx(.85, .45, ez(p, .52, .7))) + gas(p > .75 ? 6 : 8, 62, 50 + 190 * (1 - mx(.85, .45, ez(p, .52, .7))), 176, 190 * mx(.85, .45, ez(p, .52, .7)) - 2, p, C, 9, 2) + M(440, 70, 'left: 1 + 3 = 4 mol', 26) + M(440, 110, 'right: 2 mol', 26) + ap(p, .72, arr(340, 170, 540, 170, RD, 10) + M(440, 224, 'shifts right', 27, BR))),
  frames: [1, 2, 2.4].map((x, i) => i === 2 ? 3 : x),
  mix: { cap: 'The shift undoes only part of the change. Some of the N₂ that you added is still there.', art: () => { const g = (a, c) => path('M40 210H290', 'none', 4) + bar(80, 210, 50, 80, S) + bar(160, 210, 50, 140, C) + bar(240, 210, 50, a, c) + N(80, 236, 'before') + N(160, 236, 'add') + N(240, 236, 'after'); return duo(g(80, RD), g(116, F), 'Back to the start', 'Partly undone'); } },
  turn: { q: '2 SO₂ + O₂ ⇌ 2 SO₃ + heat. Draw an arrow, left or right, for each change.', lines: 1, art: () => ['add O₂', 'heat it up', 'make the container smaller', 'remove SO₃'].map((s, i) => rect(30, 20 + i * 66, 330, 50, SS, 8, 2.4) + L(195, 53 + i * 66, s) + box(400, 20 + i * 66, 200, 50)).join('') },
  es: es('Pide la predicción antes de cada cambio. El sube y baja es una analogía: en equilibrio, los dos lados no tienen que ser iguales.', '«Se desplaza hasta borrar el cambio» y «más presión siempre da más producto» (E02).', 'Add O₂: right. Heat: left. Smaller container: right (3 mol → 2 mol of gas). Remove SO₃: right.')
});

/* ===================== CHEM-15.05 ===================== */
add('CHEM-15.05', {
  title: 'How far does it go?',
  steps: [
    st('K compares products with reactants at equilibrium. Products go on top, and coefficients become exponents.', 'For N₂O₄ ⇌ 2 NO₂, what goes on top?'),
    st('[NO₂] = 0.120 and [N₂O₄] = 0.040. K = (0.120)² ÷ 0.040 = 0.36.', 'Why is 0.120 squared and not doubled?'),
    st('A huge K means mostly products. A tiny K means almost no reaction.', 'What is K like for N₂ and O₂ in your room?')],
  dial: { label: 'K (powers of ten)', min: -4, max: 4, step: .5, val: 0, fmt: v => v === 0 ? 'K = 1' : v % 1 ? `K = 10^${v}`.replace('-', '−') : `K = 10${String(v).replace('-', '⁻').replace(/\d/, d => '⁰¹²³⁴'[d])}`, cap: 'For A ⇌ B: the bigger K is, the more product there is at equilibrium.' },
  draw: (t, v) => scn(t, v,
    p => M(320, 56, 'a A + b B ⇌ c C + d D', 30) + M(180, 176, 'K  =', 38) + ap(p, .15, M(370, 144, '[C]ᶜ [D]ᵈ', 36, BR) + N(540, 142, 'products')) + path('M280 164H460', 'none', 4) + ap(p, .45, M(370, 208, '[A]ᵃ [B]ᵇ', 36, '#3f6f92') + N(540, 206, 'reactants')) + ap(p, .7, N(320, 268, 'leave out solids and pure liquids')),
    p => M(320, 50, 'N₂O₄ ⇌ 2 NO₂', 30) + calc(p, 320, 120, [['K = [NO₂]² ÷ [N₂O₄]', .05], ['= (0.120)² ÷ 0.040', .3]], 48, 28) + ap(p, .6, tag(320, 236, 200, 'K = 0.36', C, W, 34, 62)),
    (p, w) => { const K = 10 ** w, f = K / (1 + K); return rect(80, 60, 480, 90, W, 6, 3.5) + `<rect x="82" y="62" width="${(476 * (1 - f)).toFixed(1)}" height="86" fill="${C}"/><rect x="${(82 + 476 * (1 - f)).toFixed(1)}" y="62" width="${(476 * f).toFixed(1)}" height="86" fill="${BL}"/>` + (f < .75 ? tt(96, 114, 'reactants', 26, 's', 800, W) : '') + (f > .25 ? tt(544, 114, 'products', 26, 'e', 800, W) : '') + N(320, 40, 'at equilibrium') + arr(320, 206, 560, 206, BL, 6) + arr(320, 206, 80, 206, C, 6) + N(80, 240, 'tiny K: mostly reactants', 's') + N(560, 268, 'huge K: mostly products', 'e') + dot(320 + w * 60, 206, 12); }),
  mix: { cap: 'K tells how far the reaction goes, not how fast. A big K can still be very slow.', art: () => duo(M(160, 90, 'K = 10²⁰', 34) + arr(80, 140, 240, 140, RD, 10) + N(160, 190, 'very fast?'), M(160, 80, 'K = 10²⁰', 34) + rect(50, 110, 220, 46, W, 4, 3) + `<rect x="54" y="112" width="214" height="42" fill="${BL}"/>` + N(160, 190, 'almost all products'), 'How fast', 'How far') },
  turn: { q: 'Write the K expression for N₂ + 3 H₂ ⇌ 2 NH₃. Then compare: if Q is smaller than K, which way does it shift?', lines: 1, art: () => M(320, 60, 'N₂ + 3 H₂ ⇌ 2 NH₃', 32) + M(170, 168, 'K  =', 38) + rect(260, 96, 240, 56, W, 6, 2.6) + path('M250 164H510', 'none', 4) + rect(260, 176, 240, 56, W, 6, 2.6) + N(320, 278, 'Q < K → shifts ________') },
  es: es('Con el control, pide que describa qué habría en un frasco con K = 10⁴ y con K = 10⁻⁴. En esa parte se usa A ⇌ B, con un mol de cada uno.', '«El 2 multiplica a [NO₂]» (E06) y «K grande es reacción rápida» (E02).', 'K = [NH₃]² ÷ ([N₂][H₂]³). If Q < K, it shifts to the right, toward the products.')
});
}
