/* Forth v2.0: animaciones y guías visuales de CHEM-05 The Periodic Table. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;

/* ===================== CHEM-05.01 ===================== */
const PT = (() => { const s = 'H 1 1,He 1 18,Li 2 1,Be 2 2,B 2 13,C 2 14,N 2 15,O 2 16,F 2 17,Ne 2 18,Na 3 1,Mg 3 2,Al 3 13,Si 3 14,P 3 15,S 3 16,Cl 3 17,Ar 3 18,K 4 1,Ca 4 2,Sc 4 3,Ti 4 4,V 4 5,Cr 4 6,Mn 4 7,Fe 4 8,Co 4 9,Ni 4 10,Cu 4 11,Zn 4 12,Ga 4 13,Ge 4 14,As 4 15,Se 4 16,Br 4 17,Kr 4 18'; return s.split(',').map((q, i) => { const [a, p, g] = q.split(' '); return { s: a, z: i + 1, p: +p, g: +g }; }); })();
const metaloid = ['B', 'Si', 'Ge', 'As'], nonm = q => (q.g > 13 && !metaloid.includes(q.s) && q.s !== 'Ga' && q.s !== 'Al') || q.s === 'H' || q.g === 18;
/* Tabla de los periodos 1 a 4; col(q) da el color de cada casilla. */
const table = (x, y, w, col, h = w) => PT.map(q => { const c = col(q); return c === null ? '' : rect(x + (q.g - 1) * w, y + (q.p - 1) * h, w - 2, h - 2, c || SS, 3, 1.6); }).join('');
const ptx = (x, w, g) => x + (g - .5) * w;
add('CHEM-05.01', {
  title: 'How to read the map',
  steps: [
    st('Rows are periods. Moving right, the atomic number goes up by one each time.', 'What changes from one box to the next?'),
    st('Columns are groups. Like the Fridays on a calendar, the elements in a column behave alike.', 'What do the elements in one column share?'),
    st('Metals are on the left and nonmetals on the right. The metalloids follow the staircase.', 'Where would you look for an element that conducts electricity well?')],
  draw: t => scn(t, 0,
    p => { const n = Math.round(36 * ez(p, .05, .8)); return table(32, 50, 32, q => q.z <= n ? (q.p === 4 ? C : S) : W, 40) + ap(p, .8, arr(38, 230, 600, 230, BR, 5) + L(320, 262, 'period 4: K to Kr, Z = 19 to 36')); },
    p => table(32, 50, 32, q => q.g === 17 ? C : q.g === 1 && q.p > 1 ? BL : SS, 40) + ap(p, .2, arr(ptx(32, 32, 17), 14, ptx(32, 32, 17), 80, BR, 5) + arr(ptx(32, 32, 1), 216, ptx(32, 32, 1), 236, BL, 4)) + ap(p, .3, L(500, 246, 'group 17: 7 valence e⁻', 'm', 700, BR) + L(150, 262, 'group 1: 1 valence e⁻', 'm', 700, BL)),
    p => table(32, 50, 32, q => nonm(q) ? BL : metaloid.includes(q.s) ? YE : C, 40) + ap(p, .2, [[70, C, 'metals'], [260, YE, 'metalloids'], [470, BL, 'nonmetals']].map(([x, c, s]) => rect(x, 232, 26, 26, c, 4, 2) + L(x + 36, 253, s, 's')).join(''))),
  mix: { cap: 'The table is ordered by atomic number, not by mass. Tellurium has more mass than iodine, but it comes first.', art: () => { const c = (x, z, s, m) => rect(x, 70, 104, 124, SS, 8, 3) + N(x + 52, 98, z) + M(x + 52, 142, s, 36) + N(x + 52, 180, m); return duo(c(50, 53, 'I', '126.9') + c(166, 52, 'Te', '127.6'), c(50, 52, 'Te', '127.6') + c(166, 53, 'I', '126.9'), 'Ordered by mass', 'Ordered by protons'); } },
  turn: { q: 'Find the element in period 3, group 16. Shade its box. Is it a metal or a nonmetal?', lines: 2, art: () => table(32, 64, 32, () => W, 44) + [1, 2, 3, 4].map(i => N(18, 64 + i * 44 - 14, i)).join('') + [1, 2, 13, 14, 15, 16, 17, 18].map(g => N(ptx(32, 32, g), g === 1 || g === 18 ? 56 : 100, g)).join('') },
  es: es('En el paso 2, pide que lea una columna completa y diga qué comparten. Compara con los viernes de un calendario, como en el hook.', '«Los periodos son las columnas» (E05) y «está ordenada por masa» (E02). El hidrógeno está a la izquierda, pero no es metal.', 'Sulfur, S (Z = 16). It is a nonmetal with 6 valence electrons.')
});

/* ===================== CHEM-05.02 ===================== */
add('CHEM-05.02', {
  title: 'Four chemical families',
  steps: [
    st('Group 1, alkali metals: 1 valence electron. They lose it easily and react with water.', 'What charge will their ions have?'),
    st('Group 2 loses 2 electrons. Group 17, the halogens, needs just 1 more.', 'Why do groups 1 and 17 react so well with each other?'),
    st('Group 18, noble gases: the outer level is already full, so they hardly ever react.', 'If you know one member of a family, what can you predict about the others?')],
  draw: t => { const k = Math.ceil(t - 1e-6) || 1, G = [[96, 'group 1', 1, 'Na', '1+', C], [246, 'group 2', 2, 'Mg', '2+', '#d9a05a'], [396, 'group 17', 7, 'Cl', '1−', BL], [546, 'group 18', 8, 'Ne', '0', S]];
    return G.map(([x, s, n, el, ch, c], i) => { const s0 = [0, 1, 1.4, 2][i], p = t - s0; return ap(p, .02, M(x, 40, s, 23) + shell(x, 126, 52, n, .02, 9) + ball(x, 126, 26, c, el, 23, i === 3 ? F : W) + ap(p, .35, L(x, 214, `${n} valence e⁻`, 'm', 700, F, 21) + tag(x, 252, 108, i === 3 ? 'no ion' : 'ion ' + ch, F, I, 22))); }).join(''); },
  mix: { cap: 'Hydrogen sits on top of group 1, but it isn\'t an alkali metal. It is a gas and a nonmetal.', art: () => { const g = c => cell(70, 40, 58, 'H', 1, c) + cell(70, 100, 58, 'Li', 3, C) + cell(70, 160, 58, 'Na', 11, C); return duo(g(C) + N(216, 76, 'a metal?'), g(BL) + N(222, 76, 'a nonmetal') + N(222, 150, 'metals'), 'Same column, same type', 'H is the exception'); } },
  turn: { q: 'Strontium (Sr) is below calcium in group 2. Draw its valence electrons and write the charge of its ion.', lines: 2, art: () => cell(60, 24, 74, 'Mg', 12) + cell(60, 104, 74, 'Ca', 20) + cell(60, 184, 74, 'Sr', 38, CR) + shell(360, 146, 96, 0) + ball(360, 146, 40, C, 'Sr', 30) + N(550, 130, 'ion:') + M(550, 176, 'Sr____', 30) },
  es: es('Pide que prediga la carga del ion antes de que aparezca el rótulo. Después pregunta qué familia usa cada producto del hook.', '«El hidrógeno es un metal alcalino» (E02) y «los vecinos de una fila se parecen» (E05).', 'Sr has 2 valence electrons. It loses both, so its ion is Sr²⁺.')
});

/* ===================== CHEM-05.03 ===================== */
const Zr = { Li: 152, Be: 112, B: 85, C: 77, N: 75, O: 73, F: 72 };
add('CHEM-05.03', {
  title: 'A tug-of-war for the outer electrons',
  steps: [
    st('Across a period, atoms get smaller: more protons pull on the same level.', 'Lithium has fewer electrons than fluorine. Why is it bigger?'),
    st('Down a group, atoms get bigger: each row adds a level, and the inner electrons block part of the pull.', 'How many levels does each atom have?'),
    st('A positive ion is smaller than its atom. A negative ion is bigger.', 'Why does Na⁺ lose a whole level?')],
  draw: t => scn(t, 0,
    p => Object.entries(Zr).map(([s, r], i) => { const x = [66, 178, 270, 352, 430, 506, 582][i]; return ap(p, i * .1, ball(x, 130, r * .42, C, s, 23) + N(x, 222, `${i + 3}+`)); }).join('') + ap(p, .72, arr(60, 254, 580, 254, BR, 5) + N(320, 286, 'more protons, same level')),
    p => [['Li', 3, [2, 1]], ['Na', 11, [2, 8, 1]], ['K', 19, [2, 8, 8, 1]]].map(([s, z, sh], i) => ap(p, i * .25, sh.map((n, k) => shell([110, 290, 510][i], 130, 30 + k * 26, n, .03 * k, 6)).join('') + ball([110, 290, 510][i], 130, 18, C) + L([110, 290, 510][i], 272, `${s}: ${sh.length} levels`))).join(''),
    p => { const q = ez(p, .25, .7); return [['Na', 160, 186, 102, C, '1+'], ['Cl', 480, 100, 181, BL, '1−']].map(([s, x, a, b, c]) => circ(x, 130, a * .55, 'none', 2, GR) + ball(x, 130, mx(a, b, q) * .55, c, q > .8 ? s + (s === 'Na' ? '⁺' : '⁻') : s, 28) + L(x, 268, `${a} → ${b} pm`)).join('') + e(mx(262, 330, q), mx(130, 60, q), 10) + ap(p, .7, N(320, 296, '')).slice(0, 0); }),
  mix: { cap: 'More electrons doesn\'t always mean a bigger atom. Across a period, the extra protons win.', art: () => duo(ball(90, 130, 32, C, 'Li') + ball(220, 130, 62, C, 'F', 28) + N(160, 236, '3 e⁻        9 e⁻'), ball(100, 130, 64, C, 'Li', 28) + ball(230, 130, 30, C, 'F') + N(160, 236, '3 p⁺        9 p⁺'), 'Counting electrons', 'Comparing the pull') },
  turn: { q: 'Order these atoms from smallest to largest: Mg, P and Ca. Explain with protons and levels.', lines: 3, art: () => cell(150, 50, 90, 'Mg', 12) + cell(400, 50, 90, 'P', 15) + cell(150, 146, 90, 'Ca', 20) + N(60, 104, 'period 3') + N(60, 198, 'period 4') + N(195, 268, 'group 2') + N(445, 268, 'group 15') },
  es: es('Antes del paso 1, pide que apueste cuál es más grande, Li o F. Exige una razón con protones, niveles o electrones internos; «por la tendencia» no basta.', '«Más electrones, átomo más grande» (E02). Radios aproximados, en pm; los valores cambian según la fuente.', 'P < Mg < Ca. P and Mg have the same levels, but P has more protons. Ca has one more level.')
});

/* ===================== CHEM-05.04 ===================== */
const IE = [1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 786, 1012, 1000, 1251, 1521, 419, 590];
add('CHEM-05.04', {
  title: 'Who holds on tighter?',
  steps: [
    st('Ionization energy is the energy needed to pull one electron off an atom. Lithium: level 2. Potassium: level 4.', 'Which electron is easier to pull off?'),
    st('Across a period the energy goes up. At the start of each new row it drops: the new electron is farther away.', 'Which kind of element is at each peak?', 5),
    st('Electronegativity is the pull on shared electrons. In H–Cl, chlorine pulls the pair closer.', 'Which side of the bond has more negative charge?')],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .35, .8); return [['Li', 160, 2, 520], ['K', 460, 4, 419]].map(([s, x, n, ie]) => Array.from({ length: n }, (_, k) => ring(x, 126, 30 + k * 24)).join('') + ball(x, 126, 20, C, s) + e(x + 6 + (n * 24) + q * 60, 126 - q * 40, 10) + (q > .1 ? arr(x + 16 + n * 24, 120, x + 16 + n * 24 + q * 40, 120 - q * 27, RD, 4) : '') + ap(p, .75, tag(x, 262, 170, `${ie} kJ/mol`, s === 'K' ? BL : C, W))).join(''); },
    p => { const n = Math.max(2, Math.round(20 * ez(p, .05, .9))), X = z => 66 + z * 26, Y = u => 244 - u * .083; return gr(66, 244, 560, 214, '', '') + N(616, 271, 'atomic number', 'e') + N(80, 32, 'ionization energy (kJ/mol)', 's') + line(IE.slice(0, n).map((u, i) => [X(i + 1), Y(u)]), C, 4) + IE.slice(0, n).map((u, i) => dot(X(i + 1), Y(u), 5)).join('') + [[2, 'He'], [10, 'Ne'], [18, 'Ar']].map(([z, s]) => n >= z ? L(X(z) + (z === 2 ? 26 : 0), Y(IE[z - 1]) - (z === 2 ? -8 : 12), s, 'm', 800, F, 22) : '').join('') + [[3, 'Li'], [11, 'Na'], [19, 'K']].map(([z, s]) => n >= z ? L(X(z), Y(IE[z - 1]) + 27, s, 'm', 800, BR, 22) : '').join(''); },
    p => { const q = ez(p, .2, .7) * 60; return ball(190, 136, 46, W, 'H', 34, F) + ball(420, 136, 74, Cl, 'Cl', 40) + e(262 + q, 118, 11) + e(262 + q, 154, 11) + (q > 5 ? arr(250, 60, 250 + q * 1.6, 60, RD, 6) : '') + ap(p, .7, M(190, 256, 'EN = 2.2') + M(420, 256, 'EN = 3.2') + N(560, 60, 'stronger pull')); }),
  mix: { cap: 'High ionization energy means the electron is hard to take away, not easy to give.', art: () => duo(ball(130, 130, 48, BL, 'F', 36) + arr(190, 100, 262, 56, RD, 6) + e(282, 46, 11) + N(160, 226, '1681 kJ/mol'), ball(130, 130, 48, BL, 'F', 36) + e(196, 130, 11) + arr(260, 130, 214, 130, F, 6) + N(160, 226, '1681 kJ/mol'), 'Gives it easily', 'Holds on tight') },
  turn: { q: 'Which has the higher ionization energy, magnesium or barium? Draw their levels and explain.', lines: 3, art: () => ball(170, 130, 22, C, 'Mg') + ball(470, 130, 22, C, 'Ba') + N(170, 268, 'period 3, group 2') + N(470, 268, 'period 6, group 2') },
  es: es('En el paso 2, tapa los símbolos y pide que ubique los gases nobles. Señala las dos bajadas pequeñas (B y O) solo si el alumno pregunta.', '«Energía de ionización alta: pierde electrones fácil» (E02) y leer mal el eje del número atómico (E07).', 'Magnesium: its outer electrons are in level 3, closer and less shielded. Barium\'s are in level 6.')
});

/* ===================== CHEM-05.05 ===================== */
const act = (x, y, r, s, n, d, t) => ball(x, y, r, C, s, 24) + (n ? Array.from({ length: Math.round(n * t) }, (_, i) => circ(x - r + rn(i + d) * 2 * r, y - r - 8 - ((rn(i + d + 40) + t * 2) % 1) * 60, 4 + rn(i) * 4, W, 2, BL)).join('') : '');
add('CHEM-05.05', {
  title: 'Two corners that react the most',
  steps: [
    st('Metals react by losing electrons. Going down group 1, the outer electron is easier to lose: the reaction with water gets stronger.', 'What would cesium do?', 5),
    st('Nonmetals react by gaining electrons. The smallest ones pull hardest: fluorine is the champion.', 'Why is chlorine more reactive than iodine?'),
    st('On the table, the trends point to opposite corners. Noble gases don\'t join in.', 'Where would you find the least reactive metals?')],
  draw: t => scn(t, 0,
    p => [['Li', 116, 24, 6, '520'], ['Na', 320, 30, 14, '496'], ['K', 524, 36, 28, '419']].map(([s, x, r, n, ie], i) => beaker(x - 84, 90, 168, 130, .5) + act(x + 16 * Math.sin(p * 9 + i), 146, r, s, n, i * 60, ez(p, .1, .7)) + (s === 'K' && p > .5 ? spark(x, 74, 24) : '') + N(x, 254, `IE: ${ie} kJ/mol`)).join('') + N(320, 286, 'easier to lose → reacts more', 'm', BR),
    p => [['F', 100, 30], ['Cl', 250, 42], ['Br', 410, 48], ['I', 566, 56]].map(([s, x, r], i) => { const q = ez(p, .1, .3 + i * .16); return ball(x, 170, r, BL, s, 28) + e(x, mx(40, 170 - r - 12, q), 10) + arr(x + 24, 44, x + 24, 44 + [70, 52, 40, 28][i], RD, [8, 6, 4.5, 3][i]); }).join('') + N(100, 262, 'strongest pull') + N(566, 262, 'weakest'),
    p => table(32, 40, 32, q => q.g === 18 ? W : q.g < 13 ? C : BL, 44) + ap(p, .15, arr(330, 60, 76, 60, C, 6).slice(0, 0) + arr(200, 236, 60, 236, BR, 6) + L(210, 244, 'metals: down and left', 's', 700, BR)) + ap(p, .4, circ(ptx(32, 32, 17), 104, 26, 'none', 5, RD) + arr(430, 56, 536, 88, BL, 6) + L(420, 46, 'nonmetals: fluorine', 'e', 700, BL)) + ap(p, .65, N(320, 282, 'white column: noble gases, almost no reactions'))),
  mix: { cap: 'Not every element reacts more as you go down. For nonmetals it is the other way around.', art: () => { const g = (a, b) => ['F', 'Cl', 'Br'].map((s, i) => cell(80, 30 + i * 66, 60, s, '', '#cfdfe9')).join('') + arr(200, a, 200, b, a < b ? RD : F, 7) + N(210, 250, 'more reactive').slice(0, 0) + N(246, b < a ? 36 : 226, 'more'); return duo(g(40, 210), g(216, 44), 'Always downward', 'Upward for halogens'); } },
  turn: { q: 'Mark with an M the most reactive metal shown, and with an N the most reactive nonmetal. Explain one.', lines: 3, art: () => ['Li', 'Na', 'K'].map((s, i) => cell(90, 26 + i * 84, 80, s, [3, 11, 19][i])).join('') + ['F', 'Cl', 'Br'].map((s, i) => cell(400, 26 + i * 84, 80, s, [9, 17, 35][i], '#cfdfe9')).join('') + N(240, 150, 'group 1') + N(556, 150, 'group 17') },
  es: es('Antes de cada paso, pregunta primero «¿pierde o gana electrones?». El sodio y el potasio en agua son demostraciones de laboratorio: usa video, nunca en casa.', '«Todos reaccionan más hacia abajo» (E08) y «los gases nobles son los más reactivos» (E02).', 'M: potassium, its outer electron is the farthest and easiest to lose. N: fluorine, the smallest, with the strongest pull.')
});
}
