/* Forth v2.0: animaciones y guías visuales de CHEM-17 Electrochemistry. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const Cu_ = '#d79a66';

/* ===================== CHEM-17.01 ===================== */
const sumb = (x, w, s, n, f) => rect(x, 120, w, 60, f, 8, 3) + tt(x + w / 2, 160, s, 26, 'm', 800, W) + (n ? N(x + w / 2, 212, n) : '');
add('CHEM-17.01', {
  title: 'Keeping track of electrons',
  steps: [
    st('An element alone has oxidation number 0. Copper on a new statue: 0.', 'What happens when oxygen takes its electrons?'),
    st('Copper lost 2 electrons to oxygen: Cu is +2 and O is −2.', 'Why is the sum zero?'),
    st('In an ion, the sum is its charge. In NO₃⁻: N + 3 × (−2) = −1, so N is +5.', 'What would the sum be in SO₄²⁻?')],
  draw: t => scn(t, 0,
    p => [0, 1, 2].map(i => ball(130 + i * 80, 110, 38, Cu_, 'Cu', 27, F) + L(130 + i * 80, 186, '0', 'm', 800, BR, 32)).join('') + O2(480, 110, 0, 2.6) + L(480, 186, '0', 'm', 800, BR, 32) + N(210, 236, 'copper metal') + N(480, 236, 'oxygen gas'),
    p => { const q = ez(p, .2, .6); return ball(200, 120, 44, Cu_, 'Cu', 30, F) + ball(420, 120, 44, RD, 'O', 30) + [-14, 14].map(d => e(mx(248, 372, q), 120 + d, 10)).join('') + ap(p, .6, L(200, 212, '+2', 'm', 800, BR, 40) + L(420, 212, '−2', 'm', 800, '#3f6f92', 40)) + ap(p, .75, N(310, 266, '+2 − 2 = 0: a compound')); },
    p => M(320, 70, 'NO₃⁻', 50) + ap(p, .1, sumb(100, 110, 'N = ?', '', C) + M(240, 160, '+', 30)) + ap(p, .3, [0, 1, 2].map(i => sumb(270 + i * 78, 72, '−2', '', BL)).join('') + M(524, 160, '=', 30) + tt(580, 162, '−1', 32, 'm', 800)) + ap(p, .5, N(384, 212, '3 × (−2) = −6') + tag(155, 236, 150, 'N = +5', F, I, 28, 50))),
  mix: { cap: 'The number is for each atom. In Fe₂O₃ the two Fe add up to +6, so each one is +3.', art: () => { const g = (a, c) => M(160, 90, 'Fe₂O₃', 44) + L(100, 144, a, 'm', 800, c, 30) + L(214, 144, '−2', 'm', 800, '#3f6f92', 30); return duo(g('+6', RD) + N(160, 200, 'total of the two'), g('+3', BR) + N(160, 200, '2 × (+3) + 3 × (−2) = 0'), 'The total', 'Each atom'); } },
  turn: { q: 'Find the oxidation number of sulfur in H₂SO₄. Fill in the blocks so that they add up to 0.', lines: 1, art: () => M(320, 60, 'H₂SO₄', 44) + [0, 1].map(i => sumb(24 + i * 74, 68, '+1', '', C)).join('') + rect(182, 120, 110, 60, W, 8, 3) + M(237, 160, 'S = ?', 26) + [0, 1, 2, 3].map(i => sumb(306 + i * 74, 68, '−2', '', BL)).join('') + M(320, 240, '+2 + S − 8 = 0', 28) },
  es: es('Pide que diga en voz alta la regla que usa en cada átomo. El número lleva el signo primero: +2, no 2+.', '«En Fe₂O₃, Fe es +6» (E08) y «la suma siempre es cero» (E06).', 'S = +6.')
});

/* ===================== CHEM-17.02 ===================== */
add('CHEM-17.02', {
  title: 'One loses, one gains',
  steps: [
    st('Mg + 2 HCl: a magnesium atom meets two H⁺ ions.', 'Who will lose electrons?', 3),
    st('Magnesium loses 2 electrons: it is oxidized. Each H⁺ gains 1: they are reduced.', 'Where do the electrons go?', 5),
    st('OIL RIG: Oxidation Is Loss, Reduction Is Gain. The numbers change: Mg 0 → +2, H +1 → 0.', 'Which one is the reducing agent?')],
  draw: t => { const q = t <= 1 ? 0 : ez(t, 1.15, 1.7), d = q > .95; return ball(150, 100, mx(48, 36, q), Me, d ? 'Mg²⁺' : 'Mg', 25, F) + [62, 142].map((y, i) => ball(mx(460, 440 + (i ? 0 : 0), q), mx(y, i ? 122 : 78, q), 22, W, d ? 'H' : 'H⁺', 22, F)).join('') + [-1, 1].map(s => e(mx(204, 412, q), mx(100 + s * 13, 100 + s * 26, q) - Math.sin(q * 3.14) * s * 14, 10)).join('') + (t > 1 && !d ? arr(240, 34, 370, 34, RD, 6) + N(305, 24, '2 electrons').replace('y="24.0"', 'y="66"') : '')
      + (t <= 1 ? N(150, 186, 'magnesium metal') + N(460, 196, 'from the acid') : '') + (t > 1 ? ap(t - 1, .6, tag(150, 186, 200, 'loses: oxidized', C, W, 23, 44) + tag(460, 186, 200, 'gains: reduced', BL, W, 23, 44)) : '') + (t > 2 ? ap(t - 2, .1, L(150, 240, '0 → +2', 'm', 800, BR, 27) + L(460, 240, '+1 → 0', 'm', 800, '#3f6f92', 27)) + ap(t - 2, .45, N(150, 276, 'reducing agent') + N(460, 276, 'oxidizing agent')) : ''); },
  mix: { cap: 'The oxidizing agent is the one that gets reduced. It takes electrons from the other one.', art: () => { const g = (a, c) => ball(90, 110, 32, Me, 'Mg', 23, F) + ball(236, 110, 26, W, 'H⁺', 23, F) + arr(130, 110, 202, 110, F, 5) + N(166, 92, 'e⁻') + L(160, 196, a, 'm', 800, c, 23); return duo(g('H⁺ is oxidized?', RD), g('H⁺ takes e⁻: reduced', F), 'Agent = what happens', 'Agent = what it does'); } },
  turn: { q: 'Zn + Cu²⁺ → Zn²⁺ + Cu. Draw the electrons that move. Label what is oxidized and what is reduced.', lines: 1, art: () => ball(150, 100, 46, GR, 'Zn', 28) + ball(480, 100, 36, BL, 'Cu²⁺', 23) + arr(150, 156, 150, 196, C, 5) + arr(480, 156, 480, 196, C, 5) + M(150, 236, 'Zn²⁺', 28) + M(480, 236, 'Cu', 28) },
  es: es('Pide que cuente los electrones que salen y los que entran: siempre son iguales. Relaciona con el blanqueador del hook.', '«El agente oxidante se oxida» (E02) y «se pierden 2 e⁻ y se gana 1» (E08).', 'Two electrons go from Zn to Cu²⁺. Zn is oxidized (0 → +2) and Cu²⁺ is reduced (+2 → 0).')
});

/* ===================== CHEM-17.03 ===================== */
const cellg = (t, o = {}) => { const { run = 1, a = 'Zn', b = 'Cu', fa = GR, fb = Cu_, grow = 0 } = o; return beaker(50, 120, 200, 140, .8, '#dfe8ea') + beaker(390, 120, 200, 140, .8, '#b9d3e3') + rect(130 + grow * 5, 90, 36 - grow * 10, 140, fa, 3, 3) + rect(474 - grow * 5, 90, 36 + grow * 10, 140, fb, 3, 3) + tt(148, 116, a, 24, 'm', 800) + tt(492, 116, b, 24, 'm', 800) + path('M148 90V36H290M350 36H492V90', 'none', 4.5) + circ(320, 36, 28, run ? YE : W, 3.5) + path('M210 180V108Q210 84 234 84H406Q430 84 430 108V180', 'none', 22) + path('M210 180V108Q210 84 234 84H406Q430 84 430 108V180', 'none', 15, CR); };
const wireE = (t, n = 6) => Array.from({ length: n }, (_, i) => { const u = ((i / n + t * .45) % 1) * 454, x = u < 54 ? 148 : u < 400 ? 148 + (u - 54) * 1 : 492, y = u < 54 ? 90 - u : u < 400 ? 36 : 36 + (u - 400); return Math.abs(x - 320) < 32 ? '' : e(x, y, 9); }).join('');
add('CHEM-17.03', {
  title: 'Send the electrons through a wire',
  steps: [
    st('Zinc is more active than copper. Its atoms lose electrons at the anode, and the electrons go through the wire.', 'Which way will the electrons move?', 5),
    st('At the cathode, Cu²⁺ ions take those electrons and become copper metal.', 'Which piece of metal gets heavier?', 5),
    st('The salt bridge moves ions, not electrons. It keeps both sides neutral, so the cell keeps working.', 'What would happen without the bridge?', 5)],
  draw: t => { const k = Math.ceil(t - 1e-6) || 1; return cellg(t, { grow: ez(t, 0, 3) }) + wireE(t) + (k === 1 ? [0, 1].map(i => { const u = (t * 1.6 + i * .5) % 1; return on(1 - u * .6, ball(mx(128, 84, u), 190 + i * 30, 17, GR, '2+', 21)); }).join('') + tag(148, 280, 230, 'anode: oxidation', C, W, 22, 34) : '') + (k === 2 ? [0, 1].map(i => { const u = (t * 1.6 + i * .5) % 1; return on(.4 + .6 * (1 - u), ball(mx(566, 526, u), 184 + i * 34, 17, BL, '2+', 21)); }).join('') + tag(492, 280, 250, 'cathode: reduction', BL, W, 22, 34) : '') + (k === 3 ? [0, 1, 2].map(i => { const u = (t * .8 + i / 3) % 1; return dot(mx(400, 240, u), 84, 6, F) + dot(mx(240, 400, u), 84, 6, RD); }).join('') + tag(320, 134, 190, 'only ions here', F, I, 21, 36) + N(320, 284, '− ions to the anode, + ions to the cathode') : ''); },
  mix: { cap: 'Electrons go through the wire, never through the salt bridge. The bridge only moves ions.', art: () => { const g = k => at(-12, 0, at(0, 40, cellg(0), 0, .54)) + (k ? [100, 130, 210, 236].map(x => e(x, 60, 7)).join('') : [120, 150, 180, 206].map(x => e(x, 86, 7)).join('')); return duo(g(0), g(1), 'Through the bridge', 'Through the wire'); } },
  turn: { q: 'Zinc and silver. Label the anode and the cathode, and draw which way the electrons go.', lines: 1, art: () => at(0, 10, cellg(0, { run: 0, b: 'Ag', fb: '#dfe3e4' })) },
  es: es('Pide que siga un electrón desde el zinc hasta el cobre. Recuerda: «An Ox, Red Cat».', '«Los electrones cruzan el puente salino» y «la batería se queda sin electrones» (E02).', 'Zn is the anode and Ag the cathode. The electrons go through the wire from Zn to Ag.')
});

/* ===================== CHEM-17.04 ===================== */
add('CHEM-17.04', {
  title: 'Rust runs by itself, plating needs a push',
  steps: [
    st('Rust: iron loses electrons to the oxygen of the air. A drop of water lets the ions move.', 'What two things does rust need?', 5),
    st('Protection: a more active metal, such as magnesium, gives its electrons first. The iron stays whole.', 'What happens to the magnesium?'),
    st('Electrolysis: a battery pushes electrons the other way. Silver covers the spoon.', 'Which one runs by itself, rust or plating?', 5)],
  draw: t => scn(t, 0,
    p => { const q = ez(p, .1, .9); return rect(60, 170, 520, 90, GR, 4, 3) + tt(120, 226, 'iron', 25, 'm', 800, W) + `<path d="M180 170Q200 70 320 66T460 170Z" fill="${SKY}" stroke="${BL}" stroke-width="3"/>` + `<path d="M270 170Q320 ${170 + 40 * q} 370 170Z" fill="${W}" stroke="${F}" stroke-width="3"/>` + [0, 1].map(i => { const u = (p * 1.4 + i * .5) % 1; return ball(320 + (i ? 14 : -14), mx(170, 104, u), 16, '#c07a4a', '2+', 21) + e(mx(340, 440, u), 196 - Math.sin(u * 3.14) * -14, 9); }).join('') + [0, 1].map(i => O2(500 + i * 60, 70 + i * 30 + Math.sin(p * 6 + i) * 6, i * 40, 1.2)).join('') + on(q, path('M196 166q14-16 30-4t30-2', 'none', 9, '#b5622f') + path('M400 164q14-12 28 0t26-2', 'none', 9, '#b5622f')) + N(320, 290, 'water + oxygen → rust'); },
    p => { const q = ez(p, .05, .95); return rect(60, 100, 520, 60, GR, 28, 3.5) + tt(320, 139, 'steel pipe', 25, 'm', 800, W) + ground(20, 620, 60) + path('M430 160V200', 'none', 5) + rect(380 + q * 14, 200 + q * 8, 100 - q * 28, 60 - q * 16, Me, 5, 3) + tt(430, 238, 'Mg', 25, 'm', 800) + [0, 1, 2].map(i => { const u = (p * 1.5 + i / 3) % 1; return e(430 - u * 220, u < .18 ? mx(196, 150, u / .18) : 150, 9); }).join('') + [0, 1].map(i => { const u = (p * 1.3 + i * .5) % 1; return on(1 - u * .7, ball(mx(486, 570, u), 216 + i * 34, 17, Me, '2+', 21, F)); }).join('') + N(200, 236, 'Mg goes, the pipe stays'); },
    p => { const q = ez(p, .1, .9), shine = `rgb(${Math.round(mx(200, 222, q))},${Math.round(mx(150, 226, q))},${Math.round(mx(100, 230, q))})`; return beaker(120, 110, 400, 150, .85, '#dfe8ea') + rect(170, 84, 30, 140, '#dfe3e4', 3, 3) + path('M430 84V150', 'none', 8, shine) + `<ellipse cx="430" cy="184" rx="22" ry="36" fill="${shine}" stroke="${F}" stroke-width="3"/>` + path('M185 84V34H290M350 34H430V84', 'none', 4.5) + rect(290, 14, 60, 40, YE, 4, 3) + tt(320, 42, '+  −', 25, 'm', 800) + [0, 1, 2, 3].map(i => { const u = (p * 1.4 + i / 4) % 1; return ball(mx(212, 402, u), 160 + (i % 2) * 44, 15, '#aab3b6', '+', 21); }).join('') + [0, 1].map(i => e(mx(356, 430, (p * 2 + i * .5) % 1), 34, 8)).join('') + N(120, 290, 'silver bar', 's') + N(520, 290, 'the spoon gets silver', 'e'); }),
  mix: { cap: 'Rust needs both water and oxygen. A nail under oil or in boiled, sealed water hardly rusts.', art: () => { const n = (x, r) => rect(x - 5, 80, 10, 100, r ? '#b5622f' : GR, 2, 2.4) + rect(x - 12, 74, 24, 8, r ? '#b5622f' : GR, 2, 2.4); return duo(beaker(110, 60, 100, 140, .9) + n(160, 1) + N(160, 230, 'water is enough?'), beaker(40, 60, 100, 140, .5) + n(90, 1) + beaker(180, 60, 100, 140, .9) + n(230, 0) + `<rect x="182" y="66" width="96" height="16" fill="${YE}"/>` + N(90, 230, '+ air') + N(230, 230, 'no air'), 'Only water', 'Water and oxygen'); } },
  turn: { q: 'Write galvanic or electrolytic under each case. In which one do electrons need a push?', lines: 1, art: () => [['a phone in use', 110], ['a phone charging', 320], ['rust on a bike', 530]].map(([s, x], i) => (i < 2 ? rect(x - 30, 50, 60, 110, W, 10, 4) + rect(x - 18, i ? 84 : 110, 36, i ? 62 : 36, i ? Cl : YE, 3, 0) + (i ? path(`M${x} 160V190`, 'none', 5) : '') : ring(x, 110, 50, '#b5622f', 9) + dot(x, 110, 7) + path(`M${x} 60v100M${x - 50} 110h100`, 'none', 2.4)) + N(x, 220, s) + path(`M${x - 80} 264h160`, 'none', 2.4)).join('') },
  es: es('Compara los pasos 1 y 3: ¿quién empuja los electrones? En los dos casos la oxidación ocurre en el ánodo.', '«Solo hace falta agua» (E02) y «el ánodo es siempre negativo» (E06). La herrumbre se forma en pasos; aquí se muestra solo el primero.', 'Phone in use: galvanic. Phone charging: electrolytic, it needs a push. Rust: galvanic.')
});
}
