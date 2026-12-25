/* Forth v2.0: animaciones y guías visuales de CHEM-07 Covalent Bonding. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-07.01 ===================== */
add('CHEM-07.01', {
  title: 'Sharing pairs of electrons',
  steps: [
    st('Two chlorine atoms have 7 valence electrons each. They share one pair, and both end up with 8.', 'Who owns the shared pair?', 5),
    st('Oxygen needs 2 more, so O₂ shares two pairs. Nitrogen needs 3, so N₂ shares three.', 'How many electrons do the two N atoms share?'),
    st('More shared pairs pull the atoms closer and make the bond harder to break.', 'Is a triple bond three times as strong as a single one?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .1, .65), x = [mx(150, 240, q), mx(490, 400, q)]; return x.map((X, s) => ring(X, 136, 84, F, 2.4) + at2(X, 136, 'Cl', 36) + Array.from({ length: 7 }, (_, i) => { const a = (s ? 180 : 0) + (i ? [0, 78, 102, 168, 192, 258, 282][i] : 0), r = a * Math.PI / 180, sh = !i ? 0 : 0; return dot(X + 84 * Math.cos(r), 136 - 84 * Math.sin(r) + (i ? 0 : (s ? 9 : -9)), 7.5, i ? C : RD); }).join('')).join('') + ap(p, .7, circ(320, 136, 24, 'none', 3, RD) + M(320, 262, 'one shared pair: 8 around each', 25)); },
    p => [['O', 'O₂', 2, 150, '4 shared e⁻'], ['N', 'N₂', 3, 470, '6 shared e⁻']].map(([s, m, n, x, c], k) => ap(p, k * .4, at2(x - 56, 116, s, 46) + at2(x + 56, 116, s, 46) + bd(x - 56, 116, x + 56, 116, n, 26, RD, 5) + (n === 2 ? lp(x - 56, 116, 120, 34) + lp(x - 56, 116, 240, 34) + lp(x + 56, 116, 60, 34) + lp(x + 56, 116, -60, 34) : lp(x - 56, 116, 180, 32) + lp(x + 56, 116, 0, 32)) + M(x, 210, m, 34) + N(x, 246, c))).join(''),
    p => [['C–C', 154, 347, 1], ['C=C', 134, 614, 2], ['C≡C', 120, 839, 3]].map(([s, l, en, n], i) => ap(p, i * .22, ball(110, 60 + i * 86, 20, Cb) + ball(110 + l * .7, 60 + i * 86, 20, Cb) + bd(110, 60 + i * 86, 110 + l * .7, 60 + i * 86, n, 21, F, 4) + N(110 + l * .35, 100 + i * 86, `${l} pm`) + rect(300, 44 + i * 86, en * .25, 32, C, 4, 2.4) + L(312 + en * .25, 68 + i * 86, `${en}`, 's'))).join('') + N(420, 24, 'energy to break (kJ/mol)')),
  mix: { cap: 'Covalent means sharing: both atoms count the pair. Ionic means that one atom gives its electron away.', art: () => duo(ball(80, 130, 44, W, 'Cl', 28, F) + ball(240, 130, 44, W, 'Cl', 28, F) + e(160, 100, 10) + arr(132, 130, 190, 130, RD, 6), ball(112, 130, 54, W, 'Cl', 28, F) + ball(208, 130, 54, W, 'Cl', 28, F) + e(160, 118, 10) + e(160, 142, 10), 'Giving', 'Sharing') },
  turn: { q: 'Draw dots to show how two hydrogen atoms and one oxygen atom share electrons in water.', lines: 1, art: () => at2(320, 110, 'O', 60) + at2(200, 220, 'H', 50) + at2(440, 220, 'H', 50) + N(70, 60, 'O: 6 dots', 's') + N(70, 92, 'H: 1 dot', 's') },
  es: es('Pide que cuente 8 alrededor de cada átomo: el par compartido se cuenta dos veces. Conecta el triple enlace del N₂ con las bolsas de papas.', '«Un triple enlace es el triple de fuerte» (E05): 839 es menos que 3 × 347.', 'One shared pair between O and each H, and two lone pairs on O. O has 8 around it and each H has 2.')
});

/* ===================== CHEM-07.02 ===================== */
const PRE = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa'];
add('CHEM-07.02', {
  title: 'Prefixes count the atoms',
  steps: [
    st('CO has one oxygen: carbon monoxide. CO₂ has two: carbon dioxide.', 'Why does one little prefix matter so much?'),
    st('P₂O₅: di- means 2 and penta- means 5. The second element ends in -ide.', 'What would N₂O₄ be called?'),
    st('Acids: no oxygen, hydro-…-ic. With -ate it becomes -ic; with -ite, -ous.', 'Why isn\'t HNO₃ called "hydronitric"?', 5)],
  draw: t => scn(t, 0,
    p => [['CO', 'monoxide', 160, 1, RD], ['CO₂', 'dioxide', 480, 2, F]].map(([f, s, x, n, c], k) => ap(p, k * .35, (n === 1 ? ball(x - 22, 80, 26, Cb) + ball(x + 24, 80, 24, RD) : ball(x - 46, 80, 24, RD) + ball(x + 46, 80, 24, RD) + ball(x, 80, 26, Cb)) + M(x, 160, f, 38) + L(x, 204, `carbon ${s}`, 'm', 800, F, 25) + N(x, 244, n === 1 ? 'toxic gas' : 'bubbles in soda'))).join('') + path('M320 30V250', 'none', 2, S),
    p => M(320, 76, 'P₂O₅', 60) + ap(p, .1, arr(296, 92, 200, 140, C, 5) + tag(180, 170, 90, 'di', C, W, 28, 50) + L(232, 180, 'phosphorus', 's', 800, F, 25)) + ap(p, .4, arr(366, 92, 440, 140, BL, 5).slice(0, 0) + tag(200, 240, 110, 'penta', BL, W, 28, 50) + L(262, 250, 'oxide  (oxygen → -ide)', 's', 800, F, 25)),
    p => [['HCl', 'chloride, Cl⁻', 'hydrochloric acid', C], ['HNO₃', 'nitrate, NO₃⁻', 'nitric acid', BL], ['HNO₂', 'nitrite, NO₂⁻', 'nitrous acid', '#5a7f5a']].map(([f, a, n, c], i) => ap(p, i * .25, tag(80, 60 + i * 84, 120, f, c, W, 27, 52) + N(240, 68 + i * 84, a) + arr(330, 60 + i * 84, 372, 60 + i * 84, F, 4) + L(384, 68 + i * 84, n, 's', 800, F, 25))).join('')),
  mix: { cap: 'Prefixes are only for two nonmetals. With a metal, the charges already tell you the numbers.', art: () => duo(M(160, 100, 'MgCl₂', 42) + L(160, 160, 'magnesium', 'm', 800, RD, 25) + L(160, 192, 'dichloride?', 'm', 800, RD, 25), M(160, 80, 'MgCl₂', 42) + L(160, 122, 'magnesium chloride', 'm', 800, F, 25) + M(160, 192, 'SCl₂', 42) + L(160, 234, 'sulfur dichloride', 'm', 800, F, 25), 'Metal + prefix', 'Only two nonmetals') },
  turn: { q: 'Count the atoms and name each molecule.', lines: 2, art: () => ball(110, 116, 34, YE, 'S', 25, F) + ball(56, 158, 26, RD, 'O') + ball(164, 158, 26, RD, 'O') + bd(320, 116, 320, 116, 0) + ball(320, 110, 34, Cb, 'C', 25) + [[262, 70], [378, 70], [270, 166], [370, 166]].map(([x, y]) => ball(x, y, 27, Cl, 'Cl')).join('') + ball(506, 116, 30, BL, 'N') + ball(566, 116, 30, BL, 'N') + ball(620 - 10, 160, 0, W).slice(0, 0) + ball(606, 166, 26, RD, 'O') + ['A', 'B', 'C'].map((s, i) => M([110, 320, 550][i], 262, s)).join('') },
  es: es('En el paso 3, tapa la tercera columna y pide el nombre del ácido a partir del anión.', '«Mono- va siempre» y «todos los ácidos empiezan con hydro-» (E06).', 'A: sulfur dioxide, SO₂. B: carbon tetrachloride, CCl₄. C: dinitrogen monoxide, N₂O.')
});

/* ===================== CHEM-07.03 ===================== */
add('CHEM-07.03', {
  title: 'Draw CH₂O in five steps',
  steps: [
    st('Count the valence electrons: C has 4, each H has 1 and O has 6. Total: 12.', 'Which atom goes in the center?'),
    st('Connect with single bonds: 6 electrons used. The other 6 go on oxygen.', 'Does every atom have a full level now?'),
    st('Carbon has only 6. Turn one lone pair of oxygen into a second bond.', 'How do you check that no electron got lost?', 5)],
  draw: t => scn(t, 0,
    p => [['C', 4, 1], ['H', 1, 2], ['O', 6, 1]].map(([s, n, k], i) => ap(p, i * .2, at2(120 + i * 190, 80, s, 50) + N(120 + i * 190, 134, k > 1 ? `${k} × ${n}` : `${n}`) + Array.from({ length: n * k }, (_, j) => dot(120 + i * 190 - (n * k - 1) * 9 + j * 18, 160, 7, C)).join(''))).join('') + ap(p, .65, tag(320, 236, 330, '4 + 2 + 6 = 12 electrons', F, I, 27, 52)),
    p => { const n = Math.round(6 * ez(p, .45, .9)); return at2(240, 150, 'C', 46) + at2(140, 60, 'H', 40) + at2(140, 240, 'H', 40) + at2(400, 150, 'O', 46) + ap(p, .05, bd(240, 150, 140, 60, 1, 28, C, 5) + bd(240, 150, 140, 240, 1, 28, C, 5) + bd(240, 150, 400, 150, 1, 30, C, 5)) + (n > 0 ? lp(400, 150, 90, 38) : '') + (n > 2 ? lp(400, 150, 0, 38) : '') + (n > 4 ? lp(400, 150, -90, 38) : '') + N(560, 130, 'used:') + M(560, 170, `${6 + n}`, 40, BR); },
    p => { const q = ez(p, .3, .7); return at2(240, 150, 'C', 46) + at2(140, 60, 'H', 40) + at2(140, 240, 'H', 40) + at2(400, 150, 'O', 46) + bd(240, 150, 140, 60, 1, 28, C, 5) + bd(240, 150, 140, 240, 1, 28, C, 5) + (q < .95 ? bd(240, 150, 400, 150, 1, 30, C, 5) + dot(mx(393, 300, q), mx(112, 142, q), 5, RD) + dot(mx(407, 340, q), mx(112, 142, q), 5, RD) + crv(390, 98, 320, 130, -26, RD, 3.5) : bd(240, 150, 400, 150, 2, 30, C, 5)) + lp(400, 150, mx(0, 45, q), 38) + lp(400, 150, mx(-90, -45, q), 38) + ap(p, .75, N(550, 100, 'C has 8') + N(550, 132, 'O has 8') + N(550, 164, 'total: 12') + ok(550, 206)); }),
  mix: { cap: 'You are not done when the bonds are drawn. The lone pairs are part of the structure.', art: () => { const g = k => at2(160, 100, 'O', 46) + at2(76, 180, 'H', 40) + at2(244, 180, 'H', 40) + bd(160, 100, 76, 180, 1, 28) + bd(160, 100, 244, 180, 1, 28) + (k ? lp(160, 100, 60, 38) + lp(160, 100, 120, 38) : ''); return duo(g(0) + N(160, 240, '4 of 8 electrons'), g(1) + N(160, 240, '8 of 8 electrons'), 'Only the bonds', 'With lone pairs'); } },
  turn: { q: 'Complete the Lewis structure of CO₂. It has 16 valence electrons.', lines: 1, art: () => at2(140, 140, 'O', 60) + at2(320, 140, 'C', 60) + at2(500, 140, 'O', 60) + N(320, 250, 'count: 6 + 4 + 6 = 16') },
  es: es('Pide que lleve la cuenta «usados / faltan» en cada paso. En el paso 3, detente antes de mover el par y pregunta a quién le faltan electrones.', '«Dibujo primero y cuento después» (E08) y olvidar los pares solitarios (E01).', 'O=C=O, with two lone pairs on each O and none on C. 4 bonds (8 e⁻) + 4 lone pairs (8 e⁻) = 16.')
});

/* ===================== CHEM-07.04 ===================== */
/* Forma: lista de ángulos con 'b' (enlace) o 'l' (par solitario). */
const shp = (x, y, s, ds, o = {}) => { const { r = 78, c = Cb, h = W, hs = 'H', cc = W } = o; return ds.map(([a, k]) => { const q = a * Math.PI / 180, X = x + r * Math.cos(q), Y = y - r * Math.sin(q); return k === 'l' ? `<g transform="translate(${x} ${y}) rotate(${-a})"><ellipse cx="${r * .56}" cy="0" rx="${r * .44}" ry="${r * .27}" fill="${CR}" stroke="${C}" stroke-width="2.4"/>${dot(r * .62, -7, 5)}${dot(r * .62, 7, 5)}</g>` : bd(x, y, X, Y, k === 'd' ? 2 : 1, 8, F, 5) + ball(X, Y, 19, h, hs, 21, F); }).join('') + ball(x, y, 27, c, s, 25, cc); };
add('CHEM-07.04', {
  title: 'Electron pairs push each other away',
  steps: [
    st('Two domains spread out to 180°: CO₂ is straight. A double bond counts as one domain.', 'Why isn\'t it 90°?'),
    st('Three domains: 120°. Four domains: 109.5°, a tetrahedron that comes out of the page.', 'Why doesn\'t four domains make a flat cross?', 5),
    st('Water has 4 domains, but 2 are lone pairs. They push the bonds closer: bent, about 104.5°.', 'Which atoms do you look at to name the shape?', 5)],
  draw: t => scn(t, 0,
    p => { const a = mx(100, 180, ez(p, .15, .7)); return shp(320, 150, 'C', [[90 + a / 2 - 0, 'd'], [90 - a / 2, 'd']], { r: 120, h: RD, hs: 'O', c: Cb }) + ap(p, .7, ang(320, 150, 46, 0, 180, BR, 4) + M(320, 76, '180°', 30, BR) + M(320, 256, 'linear')); },
    p => ap(p, 0, shp(160, 140, 'C', [[90, 'd'], [210, 'b'], [330, 'b']], {}) + ang(160, 140, 46, -30, 90, BR, 4) + M(226, 94, '120°', 25, BR) + M(160, 264, 'trigonal planar', 25)) + ap(p, .4, bd(470, 130, 470, 48, 1, 8, F, 5) + ball(470, 48, 19, W, 'H', 21, F) + bd(470, 130, 392, 166, 1, 8, F, 5) + ball(392, 166, 19, W, 'H', 21, F) + `<path d="M470 130L542 178L528 194Z" fill="${F}"/>` + ball(538, 188, 22, W, 'H', 21, F) + dash(470, 130, 548, 126, F, 5) + ball(556, 126, 16, W, 'H', 21, F) + ball(470, 130, 27, Cb, 'C', 25) + M(400, 92, '109.5°', 25, BR) + M(480, 264, 'tetrahedral', 25)),
    p => { const q = ez(p, .3, .75), a = mx(109.5, 104.5, q) / 2; return shp(210, 120, 'O', [[mx(35, 40, q), 'l'], [mx(145, 140, q), 'l'], [270 - a, 'b'], [270 + a, 'b']], { r: 100, c: RD }) + ang(210, 120, 48, 270 - a, 270 + a, BR, 4) + N(480, 80, '4 domains:') + N(480, 110, '2 bonds + 2 lone pairs') + ap(p, .6, M(480, 170, '104.5°', 32, BR) + M(480, 214, 'bent', 32)); }),
  mix: { cap: 'The lone pairs push, but they don\'t count in the name. Water\'s atoms make a bent shape.', art: () => { const w = shp(160, 110, 'O', [[40, 'l'], [140, 'l'], [218, 'b'], [322, 'b']], { r: 80, c: RD }); return duo(w + L(160, 226, '"tetrahedral"', 'm', 800, RD, 25), w + L(160, 226, '"bent"', 'm', 800, F, 25), 'Naming the domains', 'Naming the atoms'); } },
  turn: { q: 'Ammonia, NH₃, has 3 bonds and 1 lone pair. How many domains is that? Name its shape.', lines: 2, art: () => shp(200, 120, 'N', [[90, 'l'], [205, 'b'], [270, 'b'], [335, 'b']], { r: 96, c: BL }) + N(470, 90, 'domains: ____') + N(470, 140, 'shape: __________') + N(470, 190, 'less than 109.5°') },
  es: es('Usa globos atados o plastilina para mostrar el tetraedro. En el dibujo, la cuña sale de la hoja y la línea punteada va hacia atrás.', '«Un doble enlace cuenta como dos», «el agua es tetraédrica» (E06) y «CH₄ es una cruz plana».', '4 domains. The shape is trigonal pyramidal, with angles of about 107°.')
});

/* ===================== CHEM-07.05 ===================== */
const pull = (x1, y1, x2, y2, c = RD) => arr(x1, y1, x2, y2, c, 6) + (() => { const d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d; return path(`M${x1 + u * 12 - v * 9} ${y1 + v * 12 + u * 9}L${x1 + u * 12 + v * 9} ${y1 + v * 12 - u * 9}`, 'none', 5, c); })();
add('CHEM-07.05', {
  title: 'Check the bonds, then the shape',
  steps: [
    st('Oxygen pulls the shared electrons harder than hydrogen. O gets a little negative (δ−) and H a little positive (δ+).', 'Which atom has the higher electronegativity?'),
    st('In CO₂, both bonds are polar, but the pulls are equal and opposite. They cancel: nonpolar.', 'What happens in tug-of-war when both teams pull the same?'),
    st('Water is bent, so the pulls don\'t cancel. The molecule has a negative side and a positive side: polar.', 'Which side of water would face a Na⁺ ion?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .2, .7) * 34; return ball(200, 140, 60, W, 'H', 38, F) + ball(400, 140, 84, RD, 'O', 42) + e(276 + q, 124, 10) + e(276 + q, 156, 10) + ap(p, .6, M(200, 60, 'δ+', 32, BR) + M(400, 40, 'δ−', 32, BR) + pull(210, 244, 400, 244)) + N(200, 286, 'EN 2.2') + N(400, 286, 'EN 3.4'); },
    p => bd(160, 130, 480, 130, 2, 40, F, 6) + ball(160, 130, 44, RD, 'O', 30) + ball(480, 130, 44, RD, 'O', 30) + ball(320, 130, 42, Cb, 'C', 30) + ap(p, .2, pull(280, 50, 160, 50) + pull(360, 50, 480, 50)) + ap(p, .6, tag(320, 236, 320, 'pulls cancel: nonpolar', F, I, 26, 52)),
    p => bd(220, 100, 120, 196, 1, 20, F, 6) + bd(220, 100, 320, 196, 1, 20, F, 6) + ball(120, 196, 30, W, 'H', 28, F) + ball(320, 196, 30, W, 'H', 28, F) + ball(220, 100, 46, RD, 'O', 32) + ap(p, .15, pull(76, 170, 158, 92) + pull(364, 170, 282, 92)) + ap(p, .5, pull(500, 220, 500, 70, F) + N(500, 256, 'the pulls add up') + M(220, 38, 'δ−', 27, BR) + M(220, 250, 'δ+', 27, BR)) + ap(p, .72, M(560, 150, 'polar', 30))),
  mix: { cap: 'Polar bonds don\'t always make a polar molecule. If the pulls cancel, the molecule is nonpolar.', art: () => { const g = bd(60, 130, 260, 130, 2, 30) + ball(60, 130, 32, RD, 'O', 25) + ball(260, 130, 32, RD, 'O', 25) + ball(160, 130, 30, Cb, 'C', 25); return duo(g + M(160, 56, 'polar?', 27, RD), g + pull(134, 60, 60, 60, F) + pull(186, 60, 260, 60, F), 'Only checking bonds', 'Bonds, then shape'); } },
  turn: { q: 'Draw the arrows that show the pull of each bond in NH₃. Is the molecule polar?', lines: 2, art: () => shp(220, 90, 'N', [[205, 'b'], [270, 'b'], [335, 'b']], { r: 116, c: BL }) + lp(220, 90, 90, 40) + N(490, 110, 'N: EN 3.0') + N(490, 146, 'H: EN 2.2') },
  es: es('Haz siempre las dos preguntas en orden: «¿los enlaces son polares?» y «¿los jalones se cancelan?». La flecha apunta hacia el lado δ−.', '«Si los enlaces son polares, la molécula es polar» (E02) y confundir δ− con 1−.', 'Three arrows point from each H toward N. They add up toward N, so NH₃ is polar.')
});

/* ===================== CHEM-07.06 ===================== */
const lobe = (x, y, a, r, f = C, w = .3) => `<g transform="translate(${x} ${y}) rotate(${-a})"><ellipse cx="${r * .54}" cy="0" rx="${r * .5}" ry="${r * w}" fill="${f}" fill-opacity=".72" stroke="${F}" stroke-width="2.2"/></g>`;
add('CHEM-07.06', {
  title: 'Mixing orbitals into equal ones',
  steps: [
    st('Carbon has one s and three p orbitals. To make 4 equal bonds, it mixes all four: sp³.', 'How many orbitals went in, and how many came out?', 5),
    st('With 3 domains, it mixes one s and two p: sp², flat, 120°. One p is left over.', 'What is the leftover p orbital for?'),
    st('In a double bond, one bond is σ (head-on) and the other is π (the leftover p orbitals side by side).', 'How many σ and π bonds are in a triple bond?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .35, .75); return on(1 - ez(p, .3, .5), circ(80, 130, 34, BL, 2.4) + [90, 0, 45].map((a, i) => lobe(200 + i * 130, 130, a, 62) + lobe(200 + i * 130, 130, a + 180, 62)).join('') + M(80, 230, 's') + [200, 330, 460].map(x => M(x, 230, 'p')).join('')) + on(q, [90, 200, 250, 340].map((a, i) => lobe(300, 140, a, 118, [C, C, BR, C][i], .24)).join('') + dot(300, 140, 7) + M(520, 120, 'four sp³', 30) + N(520, 154, '109.5° apart') + N(520, 196, 'as in CH₄, diamond')); },
    p => [90, 210, 330].map((a, i) => ap(p, i * .12, lobe(200, 150, a, 122, C, .24))).join('') + dot(200, 150, 7) + ap(p, .4, M(480, 90, 'three sp²', 30) + N(480, 124, '120° apart, flat')) + ap(p, .6, lobe(480, 210, 90, 66, BL) + lobe(480, 210, 270, 66, BL) + N(560, 216, '+ one p')),
    p => { const g = x => lobe(x, 150, 90, 100, BL, .22) + lobe(x, 150, 270, 100, BL, .22); return ap(p, .05, lobe(200, 150, 0, 96, C, .26) + lobe(330, 150, 180, 96, C, .26) + M(265, 158, 'σ', 27)) + ap(p, .4, g(200) + g(330) + `<path d="M200 78Q265 44 330 78M200 222Q265 256 330 222" fill="none" stroke="${BL}" stroke-width="7" stroke-dasharray="8 7"/>` + M(265, 46, 'π', 30, '#3f6f92')) + dot(200, 150, 8) + dot(330, 150, 8) + M(520, 130, 'C=C', 40) + ap(p, .65, N(520, 170, '1 σ + 1 π')); }),
  mix: { cap: 'Count domains, not lines. A double bond is one domain, so this carbon has 3, not 4.', art: () => { const g = at2(160, 120, 'C', 44) + at2(262, 120, 'O', 36) + at2(80, 60, 'H', 34) + at2(80, 180, 'H', 34) + bd(160, 120, 262, 120, 2, 27) + bd(160, 120, 80, 60, 1, 26) + bd(160, 120, 80, 180, 1, 26); return duo(g + M(160, 236, '4 lines → sp³ ?', 25, RD), g + M(160, 236, '3 domains → sp²', 25), 'Counting lines', 'Counting domains'); } },
  turn: { q: 'How many domains does each marked carbon have? Write its hybridization.', lines: 2, art: () => at2(110, 130, 'C', 46, BR) + [[110, 46], [110, 214], [30, 130], [190, 130]].map(([x, y]) => at2(x, y, 'H', 32) + bd(110, 130, x, y, 1, 24)).join('') + at2(370, 130, 'C', 46, BR) + at2(470, 130, 'C', 46) + bd(370, 130, 470, 130, 3, 28) + at2(290, 130, 'H', 32) + bd(370, 130, 290, 130, 1, 24) + at2(552, 130, 'H', 32) + bd(470, 130, 552, 130, 1, 24) + M(110, 280, 'A') + M(370, 280, 'B') },
  es: es('Tema de Honors. Usa la regla corta: número de dominios = número de orbitales que se mezclan. En el paso 1, los lóbulos salen en tres dimensiones.', '«El doble enlace es dos enlaces sigma» y «sp³ significa tres dominios» (E06).', 'A: 4 domains, sp³. B: 2 domains (one single, one triple), sp.')
});
}
