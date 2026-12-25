/* Forth v2.0: animaciones y guías visuales de CHEM-08 Intermolecular Forces. Formato: ver motor.js y formas.js. */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, add, cl, li, ez, mx, on, at, rn, atom, box, no, ok, duo } = window.V2;
const { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc } = window.V2;
const HB = (x1, y1, x2, y2, c = BL, w = 5) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/>`;
const W2 = (x, y, r = 0, k = 2) => H2O(x, y, r, k);

/* ===================== CHEM-08.01 ===================== */
add('CHEM-08.01', {
  title: 'Weak attractions between neighbors',
  steps: [
    st('Dispersion: electrons bunch up on one side for an instant and attract a neighbor. All particles have it.', 'Would a bigger cloud attract more or less?'),
    st('Dipole–dipole: in polar molecules, the δ+ side of one attracts the δ− side of the next.', 'Which molecules can\'t do this?'),
    st('Hydrogen bond: a strong attraction when H is bonded to N, O or F, and it is near another N, O or F.', 'Is the hydrogen bond inside the molecule or between two?')],
  draw: t => scn(t, 0,
    p => { const s = Math.sin(p * 11) * 26; return [190, 450].map((x, i) => circ(x, 130, 84, '#eaf1f6', 2.4, BL) + Array.from({ length: 26 }, (_, j) => { const q = Math.sqrt(rn(j + i * 60)) * 74, a = rn(j + 200 + i * 60) * 6.283; return dot(x + q * Math.cos(a) * .85 + s * (1 - q / 160), 130 + q * Math.sin(a) * .9, 4, BL); }).join('') + ball(x, 130, 13, C, '+')).join('') + (Math.abs(s) > 12 ? HB(284, 130, 356, 130, RD) : '') + M(320, 256, 'a pull that comes and goes', 25); },
    p => { const q = ez(p, .1, .6); return [0, 1, 2].map(i => at(130 + i * 190, 130, ball(-32, 0, 26, W, 'H', 23, F) + ball(22, 0, 40, Cl, 'Cl', 27) + tt(-36, -40, 'δ+', 23, 'm', 800, BR) + tt(24, -52, 'δ−', 23, 'm', 800, BR), 0)).join('') + on(q, HB(196, 130, 262, 130, RD) + HB(386, 130, 452, 130, RD)) + M(320, 246, 'opposite sides attract', 25); },
    p => W2(210, 130, 0, 3) + W2(410, 130, 0, 3).slice(0, 0) + ap(p, .15, mol(420, 150, [[-10, 9, 7, W], [10, 9, 7, W], [0, 0, 11, RD]], 0, 3)) + ap(p, .4, HB(262, 158, 386, 152)) + ap(p, .55, N(320, 82, "hydrogen bond", 'm', '#3f6f92') + N(120, 246, 'covalent bond') + arr(130, 224, 178, 158, GR, 3)) + ap(p, .7, N(470, 246, 'about 20 times weaker'))),
  mix: { cap: 'The O–H bond inside the molecule is covalent. The hydrogen bond is between two molecules.', art: () => { const g = W2(100, 120, 0, 2.6) + W2(236, 150, 0, 2.6); return duo(g + circ(116, 134, 24, 'none', 5, RD), g + HB(146, 146, 208, 146), 'Inside one molecule', 'Between molecules') } },
  turn: { q: 'Draw dotted lines where hydrogen bonds can form. Which molecule can\'t form them?', lines: 2, art: () => W2(110, 90, 0, 2.4) + W2(210, 170, 0, 2.4) + W2(90, 210, 0, 2.4) + CH4(420, 90, 0, 2.2) + CH4(520, 190, 0, 2.2) + N(150, 290, 'water, H₂O') + N(480, 290, 'methane, CH₄') },
  es: es('Pregunta en cada paso «¿la atracción está dentro o entre moléculas?». Relaciónalo con los pelitos del geco: muchas atracciones débiles suman mucho.', '«El puente de hidrógeno es el enlace O–H» (E02) y «si tiene H, hay puentes de hidrógeno» (E06). La relación «20 veces» es aproximada para el agua.', 'Dotted lines go from an H of one water to the O of another. Methane can\'t: its H atoms are bonded to C.')
});

/* ===================== CHEM-08.02 ===================== */
add('CHEM-08.02', {
  title: 'Stronger attractions, higher boiling point',
  steps: [
    st('To boil, molecules must break away from their neighbors. With weak attractions, a little energy is enough.', 'Which jar will empty first?', 5),
    st('Among similar molecules, the bigger one has more dispersion: octane boils far above butane.', 'Which of these is a gas at room temperature?'),
    st('Boiling separates water molecules from each other. The O–H bonds don\'t break: steam is still H₂O.', 'What is between the molecules in steam?')],
  draw: t => scn(t, 0,
    p => [['weak attractions', 50, .9, C], ['strong attractions', 350, .3, BL]].map(([s, x, k, c], j) => path(`M${x} 40V250H${x + 240}V40`, 'none', 4.5) + Array.from({ length: 18 }, (_, i) => { const up = i < 18 * k ? ez(p, .1 + i * .03, .5 + i * .03) : 0, [dx, dy] = wob(i + j * 9, p, 4); return circ(x + 28 + (i % 6) * 37 + dx, mx(232 - (2 - (i / 6 | 0)) * 32, 56 + (i % 4) * 24, up) + dy, 13, c, 2.2); }).join('') + flame(x + 120, 300, .7) + N(x + 120, 22, s)).join(''),
    p => gr(90, 250, 520, 220, '', 'boiling point (°C)') + dash(90, 170, 600, 170, GR, 2.4) + N(606, 162, 'room, 25 °C', 'e') + [['butane', 'C₄H₁₀', 210, 0, 34], ['octane', 'C₈H₁₈', 400, 126, 66]].map(([s, f, x, b], i) => ap(p, .1 + i * .35, bar(x, 250, 80, (b + 40) * 1.23 * ez(p, .1 + i * .35, .5 + i * .35), i ? BL : C) + L(x, 238 - (b + 40) * 1.23, `${b}`, 'm', 800, F, 25) + N(x, 278, `${s}, ${f}`))).join(''),
    p => { const q = ez(p, .15, .8); return Array.from({ length: 6 }, (_, i) => { const [dx, dy] = wob(i, p, 5), X = mx(240 + (i % 3) * 82, 80 + (i % 3) * 230 + (i > 2 ? 60 : 0), q), Y = mx(150 + (i / 3 | 0) * 66, 60 + (i / 3 | 0) * 120, q); return W2(X + dx, Y + dy, i * 50 * q, 1.9); }).join('') + (q < .3 ? on(1 - q * 3, [[266, 166, 300, 156], [348, 166, 382, 156], [240, 176, 240, 196], [322, 176, 322, 196]].map(a => HB(...a)).join('')) : '') + M(320, 280, q < .4 ? 'liquid water' : 'steam: still H₂O', 25); }),
  mix: { cap: 'When water boils, the molecules separate. They don\'t break into hydrogen and oxygen.', art: () => duo(H2(80, 80, 20, 1.9) + H2(230, 90, 60, 1.9) + H2(90, 190, 0, 1.9) + O2(180, 160, 30, 1.9) + H2(250, 200, 0, 1.9), W2(80, 80, 20, 1.8) + W2(220, 90, 80, 1.8) + W2(90, 190, 200, 1.8) + W2(230, 190, 0, 1.8), 'Broken molecules', 'Separated molecules') },
  turn: { q: 'Order from lowest to highest boiling point: CH₄, H₂O and CH₃Cl. Name the strongest force in each.', lines: 3, art: () => CH4(120, 110, 0, 2.6) + at(320, 110, atom(-13, -9, 7, W) + atom(-10, 12, 7, W) + atom(-2, -16, 7, W) + atom(20, 2, 15, Cl) + atom(0, 0, 12, Cb), 0, 2.6) + W2(520, 100, 0, 2.8) + M(120, 210, 'CH₄') + M(330, 210, 'CH₃Cl') + M(520, 210, 'H₂O') + N(120, 246, 'nonpolar') + N(330, 246, 'polar') + N(520, 246, 'H on O') },
  es: es('En el paso 1, pide que prediga cuál frasco se vacía antes. Compara primero el tipo de fuerza y después el tamaño.', '«Al hervir se rompen los enlaces O–H» (E02) y «más pesada siempre hierve más alto» (E06). Puntos de ebullición redondeados: butano 0 °C, octano 126 °C.', 'CH₄ (dispersion) < CH₃Cl (dipole–dipole) < H₂O (hydrogen bonds).')
});

/* ===================== CHEM-08.03 ===================== */
const hex = (x, y, r) => Array.from({ length: 6 }, (_, i) => { const a = i * 60 * Math.PI / 180 + .52; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
add('CHEM-08.03', {
  title: 'Why ice floats',
  steps: [
    st('In liquid water, hydrogen bonds break and form all the time. The molecules stay close together.', 'What will change when they stop moving around?'),
    st('In ice, the bonds hold the molecules in an open pattern with empty space inside.', 'Did the molecules get bigger?'),
    st('The same mass takes up more space: 500 g of water is 500 mL, but 500 g of ice is 545 mL. So ice floats.', 'Why can a full glass bottle break in the freezer?')],
  draw: t => { const pts = [[175, 84], [272, 84], [369, 84], [466, 84], [223.5, 168], [320.5, 168], [417.5, 168]].flatMap(([x, y]) => hex(x, y, 56)).reduce((o, q) => o.some(z => Math.hypot(z[0] - q[0], z[1] - q[1]) < 18) ? o : [...o, q], []);
    if (t <= 2) { const q = ez(t, 1.1, 1.8); return box(96, 12, 448, 236, '#f4f9fa') + (q > .9 ? on(ez(q, .9, 1), pts.flatMap((a, i) => pts.slice(i + 1).filter(b => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); return d > 40 && d < 66; }).map(b => HB(a[0], a[1], b[0], b[1], BL, 3.4))).join('')) : '') + pts.map(([x, y], i) => { const [dx, dy] = wob(i, t, mx(9, 1.5, q)); return H2O(mx(134 + (i % 8) * 50 + rn(i) * 12, x, q) + dx, mx(110 + (i / 8 | 0) * 36 + rn(i + 5) * 8, y, q) + dy, mx(rn(i) * 360, (i * 60) % 360, q), 1.15); }).join('') + M(320, 288, q < .5 ? 'liquid: close together' : 'ice: open pattern', 25); }
    const p = t - 2; return [['water', 100, 500, SKY], ['ice', 270, 545, '#eef6f8']].map(([s, x, v, c], i) => ap(p, i * .25, rect(x - 55, 250 - v * .33, 110, v * .33, c, 5, 3) + L(x, 236 - v * .33, `${v} mL`, 'm', 800) + N(x, 280, `500 g ${s}`))).join('') + ap(p, .5, beaker(390, 90, 220, 160, .72) + at(500, 128 + Math.sin(p * 9) * 3, rect(-40, -10, 80, 74, '#f4fafb', 6, 3) + path('M-26 2h24', 'none', 4, BL)) + N(500, 280, '0.917 < 1.00 g/mL')); },
  mix: { cap: 'The molecules don\'t swell or shrink. What changes is the space between them.', art: () => duo(hex(160, 130, 78).map(([x, y]) => W2(x, y, 0, 2.3)).join('') + N(160, 226, '').slice(0, 0), hex(160, 130, 78).map(([x, y]) => W2(x, y, 0, 1.4)).join('') + hex(160, 130, 78).map((a, i, z) => HB(...a, ...z[(i + 1) % 6], BL, 3)).join(''), 'Bigger molecules', 'More empty space') },
  turn: { q: 'A bottle is full of water and goes into the freezer. Draw the bottle a day later and explain.', lines: 3, art: () => { const b = x => path(`M${x - 18} 30V70Q${x - 50} 90 ${x - 50} 120V250H${x + 50}V120Q${x + 50} 90 ${x + 18} 70V30Z`, 'none', 5); return path('M102 72Q72 92 72 122V248H168V122Q168 92 138 72Z', SKY, 0) + b(120) + arr(220, 150, 380, 150, F, 5) + N(300, 130, 'freezer') + b(480) + N(120, 284, 'today') + N(480, 284, 'tomorrow'); } },
  es: es('En el paso 2, pregunta qué hay dentro de los huecos: nada, ni aire. Usa la botella olvidada en el congelador como ejemplo.', '«Las moléculas se encogen con el frío» y «el hielo flota porque tiene aire» (E02). El patrón real es tridimensional; aquí se ve una capa.', 'The ice needs about 9% more space, so it pushes up the cap or cracks the bottle. The mass is the same.')
});

/* ===================== CHEM-08.04 ===================== */
const sld = [['ionic', '801 °C', 'NaCl'], ['molecular', '0 °C', 'ice'], ['network', '> 3500 °C', 'diamond'], ['metallic', '1085 °C', 'copper']];
const solid = (k, x, y, t = 0, g = 40) => k === 0 ? lattice(x, y, 4, 3, g, 14, 19, Na, Cl) : k === 1 ? Array.from({ length: 6 }, (_, i) => H2O(x + 6 + (i % 3) * 52, y + 8 + (i / 3 | 0) * 66, i * 60, 1.5)).join('') + [[30, 14, 42, 12], [82, 14, 94, 12]].map(([a, b, c, d]) => HB(x + a, y + b, x + c, y + d, BL, 3)).join('') : k === 2 ? Array.from({ length: 12 }, (_, i) => { const a = i % 4, b = i / 4 | 0; return (a < 3 ? bd(x + a * g, y + b * g, x + a * g + g, y + b * g, 1, 8, F, 5) : '') + (b < 2 ? bd(x + a * g, y + b * g, x + a * g, y + b * g + g, 1, 8, F, 5) : ''); }).join('') + Array.from({ length: 12 }, (_, i) => circ(x + (i % 4) * g, y + (i / 4 | 0) * g, 11, Cb, 2.2)).join('') : Array.from({ length: 12 }, (_, i) => ball(x + (i % 4) * g, y + (i / 4 | 0) * g, 14, '#d79a66', '+', 21) + (() => { const [dx, dy] = wob(i, t, 9); return i % 4 < 3 ? e(x + (i % 4) * g + g / 2 + dx * .6, y + (i / 4 | 0) * g + g / 2 * (i > 7 ? -1 : 1) + dy, 5.5) : ''; })()).join('');
add('CHEM-08.04', {
  title: 'What holds a solid together?',
  steps: [
    st('Molecular solids are held by weak forces between molecules. They melt easily, like ice or butter.', 'What breaks when ice melts?'),
    st('Ionic and metallic solids have strong attractions in every direction. They melt much higher.', 'Which of the two conducts electricity as a solid?'),
    st('In a network solid, covalent bonds connect every atom. It is very hard and barely melts.', 'Where would you use a solid like this?')],
  draw: t => { const o = [1, 0, 3, 2], s0 = [0, 1, 1.45, 2]; return o.map((k, i) => { const x = 28 + i * 156; return ap(t - s0[i], .02, M(x + 60, 34, sld[k][0], 23) + solid(k, x + 8, 74, t, 34) + tag(x + 60, 206, 136, sld[k][1], [BL, C, '#a8642f', F][i], W, 22, 38) + N(x + 60, 248, sld[k][2]) + N(x + 60, 278, ['no current', 'if melted', 'conducts', 'no current'][i])); }).join(''); },
  frames: [1, 2, 3],
  mix: { cap: 'Having covalent bonds doesn\'t make a solid hard. In ice they are only inside each molecule.', art: () => duo(at(76, 60, solid(1, 0, 0), 0, 1.15) + M(160, 230, 'hard like diamond?', 23, RD), at(24, 66, solid(1, 0, 0), 0, .86) + at(196, 74, solid(2, 0, 0, 0, 34)) + N(86, 220, 'weak links') + N(246, 220, 'bonds all over'), 'Any covalent bond', 'Bonds in every direction') },
  turn: { q: 'Name the type of each solid. Which one conducts electricity as a solid?', lines: 2, art: () => [2, 3, 0].map((k, i) => solid(k, 50 + i * 210, 60, 0, 44) + M(116 + i * 210, 220, 'ABC'[i], 28)).join('') },
  es: es('Pide que prediga el orden de fusión antes de mostrar los números. Conecta con la mantequilla, la sal y el sartén del hook.', '«Si tiene enlaces covalentes, es muy duro» y «la sal no se derrite nunca» (E02). El diamante no funde a presión normal: el valor es solo una referencia.', 'A: network covalent. B: metallic, it conducts. C: ionic, it conducts only when melted or dissolved.')
});

/* ===================== CHEM-08.05 ===================== */
const vp = T => Math.exp(13.32 - 4970 / (T + 273.15));   // atm, 1.00 a 100 °C
add('CHEM-08.05', {
  title: 'When does water boil?',
  steps: [
    st('Some molecules always escape from the liquid. Their push is the vapor pressure, and it grows with temperature.', 'What happens to the vapor pressure if you heat the water?'),
    st('Water boils when its vapor pressure equals the pressure of the air around it. At sea level: 100 °C.', 'What pushes against the bubbles?'),
    st('In Denver, the air pressure is lower (0.83 atm), so water boils at about 95 °C.', 'Would pasta cook faster or slower in Denver?')],
  dial: { label: 'air pressure', min: .3, max: 1.2, step: .01, val: .83, fmt: v => `${v.toFixed(2)} atm`, cap: 'Less air pressure, lower boiling point. On top of Everest (0.33 atm), water boils near 71 °C.' },
  draw: (t, v) => { const pa = t <= 2 ? 1 : v === .83 ? mx(1, .83, ez(t, 2.05, 2.5)) : v, X = T => 350 + (T - 20) * 2.6, Y = q => 244 - q * 170, Tb = 4970 / (13.32 - Math.log(pa)) - 273.15, Tn = t <= 1 ? 20 + 60 * ez(t, .1, .9) : t <= 2 ? mx(80, 100, ez(t, 1.1, 1.8)) : Tb, bo = vp(Tn) >= pa - .02;
    return beaker(50, 90, 200, 160, .62) + gas(Math.round(3 + vp(Tn) * 16), 56, 40, 188, 104, t, BL, 6) + (bo ? Array.from({ length: 9 }, (_, i) => circ(74 + rn(i) * 152, 240 - ((rn(i + 20) + t * 2.5) % 1) * 74, 5 + rn(i + 3) * 6, W, 2, BL)).join('') : '') + flame(150, 299, .72) + arr(150, 2, 150, 2 + 44 * pa, F, 6) + N(168, 26, 'air', 's')
      + gr(350, 244, 266, 222, '', '') + N(612, 271, 'T (°C)', 'e') + N(364, 40, 'P (atm)', 's') + curve(u => vp(20 + u * 90), u => X(20 + u * 90), Y, Math.max(.02, Math.min(1, (Tn - 20) / 90)), C, 6) + (t > 1 ? dash(350, Y(pa), 610, Y(pa), F, 2.6) + N(342, Y(pa) + 7, pa.toFixed(2), 'e') : '') + dot(X(Tn), Y(vp(Tn)), 8) + (bo && t > 1 ? dash(X(Tn), Y(vp(Tn)), X(Tn), 244, F, 2.6) + tag(X(Math.min(92, Tn)) - 74, 210, 92, `${Math.round(Tn)} °C`, C, W, 23, 38) : ''); },
  mix: { cap: 'Boiling sooner isn\'t cooking faster. In Denver the water is cooler while it boils, so food takes longer.', art: () => { const g = (T, s, c) => beaker(80, 96, 160, 120, .7) + [110, 150, 190, 210].map((x, i) => circ(x, 150 + (i % 2) * 34, 9, W, 2, BL)).join('') + M(160, 60, T, 30, c) + N(160, 246, s); return duo(g('boils sooner', 'ready sooner?', RD), g('95 °C', 'cooler: cook longer', F), 'Boils = cooks', 'Look at the temperature'); } },
  turn: { q: 'Use the phase diagram of CO₂. What happens to dry ice at 1 atm when it warms up? Draw its path.', lines: 2, art: () => gr(120, 244, 440, 220, 'temperature', 'pressure') + curve(u => u, u => 120 + 200 * u, u => 236 - 72 * u * u, 1, F, 5) + line([[320, 164], [350, 40]], F, 5) + curve(u => u, u => 320 + 200 * u, u => 164 - 110 * u * u, 1, F, 5) + dot(320, 164, 9, C) + N(300, 150, '−57 °C, 5.1 atm', 'e') + M(210, 100, "solid") + M(420, 60, 'liquid').replace('420', '408') + M(470, 192, "gas") + dash(120, 216, 540, 216, C, 3) + N(112, 222, '1 atm', 'e') },
  es: es('Con el control, baja la presión y pide que siga la línea punteada hasta la curva. Relaciona el resultado con las instrucciones de altitud de las recetas.', '«Todo hierve a 100 °C», «las burbujas son aire» (E02) y confundir los ejes (E07). La curva se calcula con una fórmula aproximada para el agua.', 'At 1 atm, the horizontal path goes from solid straight to gas: dry ice sublimes. It never crosses the liquid region, because 1 atm < 5.1 atm.')
});
}
