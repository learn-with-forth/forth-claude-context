/* Forth: kits v1.0, unidad CHEM-06 Ionic and Metallic Bonding. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', CL = '#BB8055', SG = '#B9C4AD', DK = '#172820', IV = '#EDF0E7';
// Ion o átomo con su símbolo al centro
const ion = (x, y, r, f, s, t = DK, fs = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="1.8"/>${s ? `<text x="${x}" y="${y + fs * .36}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${fs}" font-weight="800" fill="${t}">${s}</text>` : ''}`;

window.ART = Object.assign(window.ART || {}, {
  milk: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A milk carton whose label says calcium, next to a glass of milk">
    <path d="M52 46L70 18H128L146 46V150H52Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M52 46H146M70 18L82 46M128 18L116 46" stroke="${F}" stroke-width="2.5"/><rect x="68" y="8" width="62" height="11" rx="2" fill="${F}"/>
    <rect x="52" y="58" width="94" height="30" fill="${F}"/>${T(99, 80, 'MILK', 'text-anchor="middle" font-size="20" font-weight="800" fill="#EDF0E7"')}
    <rect x="62" y="98" width="74" height="42" rx="3" fill="none" stroke="${F}" stroke-width="2"/>${T(99, 115, 'Calcium', 'text-anchor="middle" font-size="14" font-weight="700"')}${T(99, 132, '300 mg', 'text-anchor="middle" font-size="13" font-weight="500"')}
    <path d="M190 52L200 150H254L264 52" fill="${W}" fill-opacity=".5" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M193.500 76H260.500L253 148.500H201Z" fill="#fdfbf4" stroke="${F}" stroke-width="1.5"/></svg>`,

  octet: ({ T, F, C, S, D }) => {
    const shell = (cx, sym, rings, fill, t) => {
      const R = [17, 28, 39]; let g = '';
      rings.forEach((n, i) => { g += `<circle cx="${cx}" cy="58" r="${R[i]}" fill="none" stroke="${SG}" stroke-width="1.6"/>`; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n + (n === 1 ? .8 : 0); g += `<circle cx="${(cx + R[i] * Math.cos(a)).toFixed(1)}" cy="${(58 + R[i] * Math.sin(a)).toFixed(1)}" r="3.3" fill="${i === rings.length - 1 ? C : F}"/>`; } });
      return g + `<circle cx="${cx}" cy="58" r="11.500" fill="${fill}"/>` + T(cx, 62.5, sym, 'text-anchor="middle" font-size="11.5" font-weight="800"') + T(cx, 116, t[0], 'text-anchor="middle" font-weight="700"') + T(cx, 132, t[1], 'text-anchor="middle" font-weight="500" font-size="12"');
    };
    const ar = x => `<path d="M${x} 58h22m-7-6l7 6-7 6" fill="none" stroke="${F}" stroke-width="2.6"/>`;
    return `<svg viewBox="0 0 440 160" role="img" aria-label="A sodium atom loses its one outer electron and becomes a sodium ion with 8 outer electrons; a chlorine atom gains one electron and becomes a chloride ion with 8 outer electrons">
      ${shell(46, 'Na', [2, 8, 1], '#ead7c6', ['Na', '11 p⁺, 11 e⁻'])}${ar(91)}${shell(150, 'Na', [2, 8], '#ead7c6', ['Na⁺', '11 p⁺, 10 e⁻'])}
      ${shell(278, 'Cl', [2, 8, 7], '#dfe5d8', ['Cl', '17 p⁺, 17 e⁻'])}${ar(323)}${shell(392, 'Cl', [2, 8, 8], '#dfe5d8', ['Cl⁻', '17 p⁺, 18 e⁻'])}
      ${T(98, 153, 'loses 1 → 8 outside', 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(335, 153, 'gains 1 → 8 outside', 'text-anchor="middle" font-weight="700" font-size="12.5"')}<path d="M212 14V148" stroke="${SG}" stroke-width="1.5"/></svg>`;
  },

  saltbulb: ({ T, F, C, S, W, D }) => {
    const set = (x, on, l1) => `<path d="M${x} 78L${x + 8} 146H${x + 96}L${x + 104} 78" fill="${W}" fill-opacity=".5" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 2.500} 96H${x + 101.500}L${x + 96} 144.500H${x + 8}Z" fill="#7fa9b8" fill-opacity=".7"/>
      <path d="M${x + 28} 128V56H${x + 42}M${x + 76} 128V56H${x + 62}" fill="none" stroke="${F}" stroke-width="3"/><rect x="${x + 24}" y="98" width="8" height="34" fill="${D}"/><rect x="${x + 72}" y="98" width="8" height="34" fill="${D}"/>
      ${on ? [-60, -30, 0, 30, 60].map(a => { const r = a * Math.PI / 180; return `<path d="M${(x + 52 + 24 * Math.sin(r)).toFixed(1)} ${(32 - 24 * Math.cos(r)).toFixed(1)}L${(x + 52 + 31 * Math.sin(r)).toFixed(1)} ${(32 - 31 * Math.cos(r)).toFixed(1)}" stroke="#c98f2f" stroke-width="3.500" stroke-linecap="round"/>`; }).join('') : ''}
      <circle cx="${x + 52}" cy="32" r="17" fill="${on ? '#f0c85a' : W}" stroke="${F}" stroke-width="2.500"/><path d="M${x + 46} 46V34l6 5 6-5V46" fill="none" stroke="${F}" stroke-width="1.8"/><rect x="${x + 43}" y="48" width="18" height="13" rx="2" fill="${F}"/>${T(x + 52, 163, l1, 'text-anchor="middle" font-size="14"')}`;
    return `<svg viewBox="0 0 300 170" role="img" aria-label="Two glasses with wires and a light bulb: the bulb is off with pure water and on with salt water">${set(26, false, 'pure water')}${set(170, true, 'salt water')}</svg>`;
  },

  lattice: ({ T, F, C, S, W, D }) => {
    const p = (x, y) => ion(x, y, 12, C, '+', D, 15), n = (x, y) => ion(x, y, 12, S, '−', D, 15);
    let a = '', c = '';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) a += ((r + k) % 2 ? n : p)(28 + k * 25, 24 + r * 25);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) c += ((r + k) % 2 ? n : p)(320 + k * 25 + (r < 2 ? 25 : 0), (r < 2 ? 18 : 30) + r * 25);
    const mv = (x, y, dx, dy) => `<path d="M${x} ${y}l${dx} ${dy}" stroke="${F}" stroke-width="2" stroke-dasharray="4 3"/>`;
    const t = (x, a, b) => T(x, 136, a, 'text-anchor="middle" font-weight="700"') + T(x, 153, b, 'text-anchor="middle" font-weight="400" font-size="12.5"');
    return `<svg viewBox="0 0 440 160" role="img" aria-label="Three pictures of an ionic crystal: in the solid the ions are locked in place; dissolved in water the ions move freely; when the crystal is hit, layers shift, like charges line up and the crystal cracks">
      ${a}<rect x="152" y="8" width="124" height="106" rx="6" fill="#7fa9b8" fill-opacity=".35" stroke="${F}" stroke-width="1.5"/>${mv(172, 32, 26, 12)}${mv(250, 34, -20, 18)}${mv(176, 92, 20, -18)}${mv(254, 90, -26, -6)}${mv(214, 98, 2, -26)}${p(170, 30)}${n(252, 32)}${n(174, 94)}${p(256, 90)}${n(214, 98)}${p(212, 40)}
      ${c}<path d="M304 61.5H434" stroke="${D}" stroke-width="1.500" stroke-dasharray="5 4"/><path d="M294 30h14m-6-5l6 5-6 5" fill="none" stroke="${F}" stroke-width="2.600"/>
      ${t(66, 'solid', 'ions locked in place')}${t(214, 'dissolved', 'ions free to move')}${t(368, 'hit', '+ meets +: it cracks')}</svg>`;
  },

  hotdogs: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A pack of 10 hot dogs and a bag of 8 buns">
    <rect x="10" y="22" width="134" height="106" rx="9" fill="${W}" stroke="${F}" stroke-width="3"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${19 + (i % 5) * 24}" y="${30 + Math.floor(i / 5) * 47}" width="19" height="42" rx="9.500" fill="${C}" stroke="${F}" stroke-width="2"/>`).join('')}
    <rect x="166" y="22" width="134" height="106" rx="9" fill="${W}" stroke="${F}" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${174 + (i % 4) * 30}" y="${30 + Math.floor(i / 4) * 47}" width="27" height="42" rx="11" fill="#dcb67c" stroke="${F}" stroke-width="2"/><path d="M${187.500 + (i % 4) * 30} ${37 + Math.floor(i / 4) * 47}v28" stroke="${F}" stroke-width="2" stroke-linecap="round"/>`).join('')}
    ${T(77, 150, '10 hot dogs', 'text-anchor="middle" font-size="15"')}${T(233, 150, '8 buns', 'text-anchor="middle" font-size="15"')}</svg>`,

  cross: ({ T, F, C, S, D }) => `<svg viewBox="0 0 430 176" role="img" aria-label="Criss-cross method: aluminum 3 plus and oxide 2 minus give Al2O3; three plus charges times two equals six, and two minus charges times three equals six">
    ${T(40, 62, 'Al', 'font-size="38" font-weight="800"')}${T(78, 40, '3+', 'font-size="20" font-weight="800" fill="#8a5631"')}${T(138, 62, 'O', 'font-size="38" font-weight="800"')}${T(168, 40, '2−', 'font-size="20" font-weight="800" fill="#8a5631"')}
    <path d="M96 48Q104 80 160 96M146.4 99L160 96 150.8 85.6M182 48Q176 80 92 94M105 98.6L92 94 102.5 85" fill="none" stroke="${C}" stroke-width="2.600"/>
    <path d="M222 58h34m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3"/>
    ${T(278, 68, 'Al', 'font-size="40" font-weight="800"')}${T(318, 78, '2', 'font-size="24" font-weight="800" fill="#8a5631"')}${T(336, 68, 'O', 'font-size="40" font-weight="800"')}${T(368, 78, '3', 'font-size="24" font-weight="800" fill="#8a5631"')}
    ${T(80, 101, '2', 'font-size="20" font-weight="800" fill="#8a5631" text-anchor="middle"')}${T(172, 105, '3', 'font-size="20" font-weight="800" fill="#8a5631" text-anchor="middle"')}
    <rect x="28" y="130" width="374" height="36" rx="8" fill="#e3e8dc"/>${T(215, 153, 'Check: 2 × (+3) + 3 × (−2) = +6 − 6 = 0', 'text-anchor="middle" font-size="15" font-weight="700"')}</svg>`,

  jar: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A glass jar of white powder with a label that says sodium hydrogen carbonate">
    <rect x="66" y="8" width="120" height="22" rx="5" fill="${F}"/><path d="M72 30H180q12 6 12 20V136a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14V50q0-14 12-20Z" fill="#dfe8e6" stroke="${F}" stroke-width="3"/><path d="M62 60q30-9 62-2t66-2V136a12 12 0 0 1-12 12H74a12 12 0 0 1-12-12Z" fill="#ffffff"/>
    <rect x="70" y="74" width="112" height="58" rx="4" fill="#f3e6db" stroke="${F}" stroke-width="2.500"/>${T(126, 98, 'sodium hydrogen', 'text-anchor="middle" font-size="12" font-weight="700"')}${T(126, 116, 'carbonate', 'text-anchor="middle" font-size="12.5" font-weight="700"')}
    <path d="M206 140q30-24 62 0Z" fill="#ffffff" stroke="${F}" stroke-width="2"/><path d="M200 141H280" stroke="${F}" stroke-width="3" stroke-linecap="round"/><path d="M240 118L282 66" stroke="${F}" stroke-width="5" stroke-linecap="round"/><ellipse cx="236" cy="123" rx="13" ry="7" transform="rotate(-50 236 123)" fill="#a9b0ad" stroke="${F}" stroke-width="2"/></svg>`,

  namemap: ({ T, F, C, S, W, D }) => {
    const b = (x, y, w, h, f, ls, t = F) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}"/>${ls.map((s, i) => T(x + w / 2, y + h / 2 + 4.500 + (i - (ls.length - 1) / 2) * 16, s, `text-anchor="middle" font-size="12.5" font-weight="${i ? 500 : 700}" fill="${t}"`)).join('')}`;
    const v = (x, y, h) => `<path d="M${x} ${y}v${h}m-5-6l5 6 5-6" fill="none" stroke="${C}" stroke-width="2.200"/>`;
    return `<svg viewBox="0 0 440 178" role="img" aria-label="Naming map. First word: the metal, plus a Roman numeral if the metal can have several charges. Second word: ending in ide for one element, or the name of the polyatomic ion">
      ${b(6, 4, 206, 26, F, ['First word: the positive ion'], IV)}${b(228, 4, 206, 26, F, ['Second word: the negative ion'], IV)}
      ${v(56, 32, 14)}${v(162, 32, 14)}${v(278, 32, 14)}${v(384, 32, 14)}
      ${b(6, 50, 100, 54, '#e3e8dc', ['One charge', 'groups 1, 2,', 'Al, Zn, Ag'])}${b(112, 50, 100, 54, '#e3e8dc', ['Several', 'Fe, Cu, Pb,', 'Sn, Co…'])}${b(228, 50, 100, 54, '#e3e8dc', ['One element', 'Cl, O, S, N…'])}${b(334, 50, 100, 54, '#e3e8dc', ['Polyatomic', 'NO₃⁻, SO₄²⁻…'])}
      ${v(56, 106, 14)}${v(162, 106, 14)}${v(278, 106, 14)}${v(384, 106, 14)}
      ${b(6, 124, 100, 50, '#f3e6db', ['just the name', 'calcium'])}${b(112, 124, 100, 50, '#f3e6db', ['add its charge', 'iron(III)'])}${b(228, 124, 100, 50, '#f3e6db', ['change to -ide', 'oxide'])}${b(334, 124, 100, 50, '#f3e6db', ['use its name', 'nitrate'])}</svg>`;
  },

  clipchalk: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A paper clip bent open and a stick of chalk snapped in two">
    <path d="M30 104L96 58q12-8 20 2t-2 19L58 118q-8 5-13-2t3-12L104 66" fill="none" stroke="${F}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 104q-14 12 4 22l74 18" fill="none" stroke="${F}" stroke-width="6" stroke-linecap="round"/>
    <g transform="rotate(-18 200 70)"><path d="M158 58H214l-7 7 9 7-8 8 4 6H158q-6-14 0-28Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/></g><g transform="rotate(22 262 100)"><path d="M226 84l8 6-7 8 8 7-6 7H282q6-14 0-28Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/></g>
    ${[[214, 92], [222, 104], [210, 108], [226, 120], [216, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="${W}" stroke="${F}" stroke-width="1.200"/>`).join('')}</svg>`,

  sea: ({ T, F, C, S, W, D }) => {
    const box = (x, body, a, b) => `<rect x="${x}" y="6" width="134" height="112" rx="8" fill="#e3e8dc"/>${body}${T(x + 67, 138, a, 'text-anchor="middle" font-weight="700"')}${T(x + 67, 155, b, 'text-anchor="middle" font-weight="400" font-size="12.5"')}`;
    const cells = (x, f) => { let g = ''; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) g += f(x + 22 + k * 30, 28 + r * 34, r, k); return g; };
    const e = [[37, 45], [67, 45], [97, 45], [37, 79], [67, 79], [97, 79], [22, 45], [52, 79], [82, 45], [112, 79], [126, 45], [8, 79]];
    const es = x => e.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="2.800" fill="${F}"/>`).join('');
    const co = '#8d9a94';
    return `<svg viewBox="0 0 440 162" role="img" aria-label="Three metals: a pure metal with positive ions in a sea of electrons; brass, where zinc atoms take the place of some copper atoms; and steel, where small carbon atoms sit in the gaps between iron atoms">
      ${box(4, cells(4, (a, b) => ion(a, b, 11, C, '+', D, 14)) + es(4), 'pure metal', 'ions in an electron sea')}
      ${box(153, cells(153, (a, b, r, k) => ion(a, b, 12.5, (r * 4 + k) % 5 === 2 ? S : C, '')), 'brass', 'some atoms replaced')}
      ${box(302, cells(302, (a, b) => ion(a, b, 14, co, '')) + [[37, 45], [97, 79], [67, 45]].map(([a, b]) => ion(302 + a, b, 5, D, '')).join(''), 'steel', 'small atoms in the gaps')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-06.01 ===================== */
{
  code: `CHEM-06.01`, titleEs: `El calcio es un metal. ¿Por qué no hay metal en la leche?`,
  hook: {
    q: `Calcium is a metal. Why don't you find metal in your milk?`, isNew: true, context: `Food & drinks`, art: `milk`,
    intro: `Pure calcium is a silvery metal that bubbles in water. But a cup of milk lists about 300 mg of calcium on the label, and you've never bitten into a piece of metal.`,
    notice: `Read the label on a milk carton. Write the names of any metals you find.`,
    wonder: `Write one question you have about the calcium in milk.`,
    predictQ: `In what form is the calcium in milk?`,
    options: [`Metal ground into a very fine powder`, `Something else: "calcium" is just a nickname`, `Atoms that lost electrons and became ions`],
    leads: `Ions and the octet rule`
  },
  notes: {
    subtitle: `Ions and the octet rule`,
    idea: `Atoms are most stable with a full outer level, usually 8 electrons. Metals get there by losing electrons; nonmetals, by gaining them.`,
    diagram: { art: `octet` },
    law: { title: `Charge from the group number`, html: `<table style="margin-top:6px"><thead><tr><th>Metals lose</th><th>Ion</th><th>Nonmetals gain</th><th>Ion</th></tr></thead><tbody><tr><td>Group 1</td><td><b>1+</b></td><td>Group 17</td><td><b>1−</b></td></tr><tr><td>Group 2</td><td><b>2+</b></td><td>Group 16</td><td><b>2−</b></td></tr><tr><td>Al, group 13</td><td><b>3+</b></td><td>N, P, group 15</td><td><b>3−</b></td></tr></tbody></table><p class="small" style="margin-top:4px">Nonmetals: charge = group number − 18.</p>` },
    words: [[`ion`, `an atom or group of atoms with a charge`], [`cation`, `positive ion; it lost electrons`], [`anion`, `negative ion; it gained electrons`], [`octet rule`, `atoms tend to end up with 8 outer electrons`]],
    example: {
      q: `What ion does nitrogen (Z = 7) form? Which noble gas does it match?`,
      steps: [`Asked for: the ion of N and the matching noble gas.`, `Nitrogen is a nonmetal in group 15: 5 valence electrons.`, `Nonmetals gain electrons until they have 8.`, `8 − 5 = 3 electrons gained. Charge: 15 − 18 = −3.`, `<b>N³⁻, which matches neon</b>`, `7 + 3 = 10 electrons, the same as neon.`, `Phosphorus, right below, should form P³⁻.`]
    },
    watch: `A plus sign means the atom <b>lost</b> electrons, not that it gained something. <span class="tag c">E02</span> Transition metals don't follow this table: iron can be Fe²⁺ or Fe³⁺. <span class="tag c">E06</span>`,
    say: [`It loses ___ electrons, so its charge is ___.`, `It has the same number of electrons as…`]
  },
  practice: {
    subtitle: `Predicting the charge`,
    p1: { q: `Write the ion each element forms.`, fill: `(a) Potassium (group 1) → ___<br>(b) Sulfur (group 16) → ___<br>(c) Barium (group 2) → ___` },
    p2: { q: `Aluminum forms Al³⁺. How many electrons does the ion have? Which noble gas does it match?`, hint: `a neutral aluminum atom has 13 electrons.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Element`, `Valence electrons`, `Loses or gains?`, `Ion`], rows: [[`Lithium`, ``, ``, ``], [`Phosphorus`, ``, ``, ``], [`Iodine`, ``, ``, ``], [`Strontium`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the sports drink`, q: `A sports drink label says: sodium 270 mg, potassium 75 mg. Pure sodium and pure potassium react violently with water, but the drink is mostly water and it's safe. Explain why.` }
  },
  exit: {
    q1: { q: `Which ion does magnesium (group 2) form?`, opts: [`Mg⁺`, `Mg²⁺`, `Mg²⁻`, `Mg⁶⁻`], inline: true, because: true },
    q2: { q: `Which one has the same number of electrons as neon (10)?`, opts: [`Na`, `Cl⁻`, `F⁻`, `Ca²⁺`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice la carga de los iones a partir del grupo y la explica con la regla del octeto.`,
    antes: [`Tener a la vista una etiqueta de leche o de bebida deportiva.`, `Repasar electrones de valencia (CHEM-04.06) y familias (CHEM-05.02).`, `Preparar tarjetas de iones: se usarán también en CHEM-06.03 y 06.04.`],
    demo: `Pide que busque en la etiqueta de la leche los nombres de metales que reconozca.`,
    errores: [[`«Más significa que ganó electrones.»`, `"What charge does an electron have? What happens if you lose one?"`], [`«El ion es igual que el metal.»`, `"Would you drink something with sodium metal in it?"`], [`«Los átomos quieren tener 8.»`, `"Do atoms want things, or do they end up more stable?"`]],
    A: `Tabla de cargas por grupo a la vista y dibujos de capas hasta Z = 20.`,
    B: `Series isoelectrónicas, configuraciones de iones y excepciones al octeto (H, Li⁺, metales de transición).`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-06.02 en la misma hora.`,
    codes: [[`E02`, `carga positiva = ganó electrones`], [`E06`, `aplicar la tabla a metales de transición`], [`E01`, `no conocer los grupos`]]
  },
  key: {
    hook: `<b>C</b>. The calcium in milk is Ca²⁺: calcium atoms that lost 2 electrons. An ion has different properties from the metal it came from, because reactions depend on the outer electrons.`,
    p1: `(a) K⁺ (b) S²⁻ (c) Ba²⁺`,
    p2: `13 − 3 = 10 electrons, the same as neon.`,
    p3: `Lithium: 1, loses 1, Li⁺ · Phosphorus: 5, gains 3, P³⁻ · Iodine: 7, gains 1, I⁻ · Strontium: 2, loses 2, Sr²⁺.`,
    transfer: `Claim: the drink contains ions, not metals. Evidence: sodium and potassium are in group 1 and form Na⁺ and K⁺; the drink doesn't bubble or burn. Reasoning: the metals react because they lose an outer electron easily. The ions already lost it and have a full outer level, so they're stable in water.`,
    x1: `<b>B</b>, Mg²⁺: it loses its 2 valence electrons.`,
    x2: `<b>C</b>, F⁻: 9 + 1 = 10.`,
    note: `El litio queda con 2 electrones (como el helio), no con 8: es la excepción de los primeros elementos.`
  }
},

/* ===================== CHEM-06.02 ===================== */
{
  code: `CHEM-06.02`, titleEs: `El agua con sal conduce electricidad; el agua pura, casi nada`,
  hook: {
    q: `Why does salt water conduct electricity but pure water barely does?`, isNew: true, context: `Everyday`, art: `saltbulb`,
    intro: `Connect a bulb to two wires dipped in pure water: nothing. Stir in some table salt and the bulb lights up. Dry salt by itself doesn't work either. It takes both.`,
    notice: `Look at the two glasses. Write what's the same and what's different.`,
    wonder: `Write one question you have about electricity and water.`,
    predictQ: `What does the salt do in the water?`,
    options: [`It breaks apart into charged ions that can move`, `It adds loose electrons to the water`, `It makes the water denser`],
    leads: `Ionic bonds and their properties`
  },
  notes: {
    subtitle: `Ionic bonds and ionic compounds`,
    idea: `A metal transfers electrons to a nonmetal. The opposite charges attract in every direction and build a crystal, not separate molecules.`,
    diagram: { art: `lattice` },
    law: { title: `One structure, four properties`, html: `<table style="margin-top:6px"><thead><tr><th>Property</th><th>Why?</th></tr></thead><tbody><tr><td>High melting point</td><td>strong attraction in all directions</td></tr><tr><td>Hard but brittle</td><td>if layers shift, like charges repel</td></tr><tr><td>Conducts if melted or dissolved</td><td>ions can move</td></tr><tr><td>Solid doesn't conduct</td><td>ions are locked in place</td></tr></tbody></table>` },
    words: [[`ionic bond`, `attraction between opposite ions`], [`crystal lattice`, `repeating 3-D pattern of ions`], [`formula unit`, `simplest ratio of ions, like NaCl`], [`lattice energy`, `energy needed to pull the ions apart (honors)`]],
    example: {
      q: `Magnesium reacts with chlorine. Who gives electrons, who takes them and in what ratio?`,
      steps: [`Asked for: giver, taker and ratio.`, `Mg: group 2, 2 valence electrons. Cl: group 17, 7.`, `Metals lose; nonmetals gain until they have 8.`, `Mg gives 2 electrons. Each Cl takes only 1, so it needs two Cl.`, `<b>Mg²⁺ and 2 Cl⁻, so the compound is MgCl₂</b>`, `Charges: (+2) + 2(−1) = 0. It's neutral.`, `Being ionic, it should melt very hot. It does: 714 °C.`]
    },
    watch: `Salt isn't made of NaCl molecules: each ion is surrounded by many neighbors. <span class="tag c">E02</span> In salt water, <b>ions</b> carry the current, not loose electrons. <span class="tag c">E02</span>`,
    say: [`It conducts because its ions are free to move.`, `It breaks because like charges line up and repel.`]
  },
  practice: {
    subtitle: `Ionic compounds and their properties`,
    p1: { q: `Complete the story of table salt.`, fill: `Sodium ___ one electron.<br>Chlorine ___ one electron.<br>The ions attract because their charges are ___.` },
    p2: { q: `Solid salt doesn't conduct electricity, but melted salt does. Why?`, hint: `what can the ions do in a liquid that they can't do in a solid?` },
    p3: { q: `Three white solids:`, tag: `Data`, wide: true, table: { head: [`Solid`, `Melting point`, `Conducts when dissolved?`], rows: [[`A`, `801 °C`, `yes`], [`B`, `186 °C`, `no`], [`C`, `772 °C`, `yes`]] }, parts: [`a) Which ones are probably ionic? Give two reasons.`, `b) What happens if you hit A with a hammer? Why?`] },
    transfer: { title: `the furnace wall`, q: `Table salt (Na⁺ and Cl⁻) melts at 801 °C. Magnesium oxide (Mg²⁺ and O²⁻) melts at about 2,850 °C, so it's used to line furnaces. Both are ionic. Compare their charges to explain the difference.` }
  },
  exit: {
    q1: { q: `Why do ionic compounds conduct electricity when they dissolve?`, opts: [`Their electrons come loose`, `Their ions can move`, `The water turns into a metal`, `Their molecules get bigger`], because: true },
    q2: { q: `An ionic bond is…`, opts: [`An attraction between ions of opposite charge`, `A shared pair of electrons`, `A sea of electrons`, `An attraction between two metals`] }
  },
  guide: {
    objetivo: `El alumno explica cómo se forma el enlace iónico y relaciona la red cristalina con el punto de fusión, la fragilidad y la conductividad.`,
    antes: [`Tener un video de la prueba de conductividad (agua pura, sal sólida, agua con sal). No se hace en casa.`, `Opcional: lupa y sal de mesa para ver los cubos.`, `Repasar cargas de iones (CHEM-06.01).`],
    demo: `Muestra el video del foco con agua pura y con agua salada; detenlo antes de la explicación.`,
    errores: [[`«La sal tiene moléculas de NaCl.»`, `"Which chloride belongs to this sodium? Can you tell?"`], [`«En el agua salada se mueven electrones.»`, `"What pieces does salt break into when it dissolves?"`], [`«Si es duro, no se rompe.»`, `"What happens when + slides next to +?"`]],
    A: `Imanes o fichas + y − para armar la red y deslizar una capa.`,
    B: `Energía reticular cualitativa: comparar carga y tamaño (NaCl, KBr, MgO, CaO).`,
    codes: [[`E02`, `moléculas de NaCl; electrones libres en el agua`], [`E05`, `describir la propiedad sin explicar la causa`]]
  },
  key: {
    hook: `<b>A</b>. When salt dissolves, its Na⁺ and Cl⁻ ions separate and move through the water, and moving charges are an electric current. Pure water has almost no ions. In dry salt there are ions, but they're locked in place.`,
    p1: `Loses (gives); gains (takes); opposite.`,
    p2: `In the liquid, the ions are free to move and carry the current. In the solid, they're locked in the lattice.`,
    p3: `a) A and C: they have high melting points and conduct when dissolved. (A is sodium chloride, C is calcium chloride, B is table sugar.) b) It shatters: the layers shift, ions with the same charge line up and repel.`,
    transfer: `Claim: magnesium oxide melts at a higher temperature because its ions attract each other more strongly. Evidence: its charges are 2+ and 2−; in salt they're 1+ and 1−. Its ions are also smaller. Reasoning: larger charges attract more strongly, so it takes more energy to pull the ions apart.`,
    x1: `<b>B</b>: moving ions carry the current.`,
    x2: `<b>A</b>, an attraction between ions of opposite charge.`
  }
},

/* ===================== CHEM-06.03 ===================== */
{
  code: `CHEM-06.03`, titleEs: `Diez salchichas, ocho panes`,
  hook: {
    q: `Hot dogs come in packs of 10 and buns in packs of 8. How do you make it come out even?`, isNew: true, context: `Food & drinks`, art: `hotdogs`,
    intro: `You're buying food for a cookout, and you don't want a single hot dog or bun left over. Chemists solve the same kind of puzzle every time they write a formula.`,
    notice: `Try it with one pack of each. Write what's left over.`,
    wonder: `Write one question about how atoms might "come out even."`,
    predictQ: `What is the smallest purchase with nothing left over?`,
    options: [`1 pack of each`, `4 packs of hot dogs and 5 packs of buns`, `8 packs of hot dogs and 10 packs of buns`],
    leads: `Balancing charges in a formula`
  },
  notes: {
    subtitle: `Writing ionic formulas`,
    idea: `A compound has no overall charge. Use the smallest number of each ion that makes the positives and negatives add up to zero.`,
    diagram: { art: `cross` },
    law: { title: `Polyatomic ions to know by heart`, html: `<table style="margin-top:6px"><tbody><tr><td><b>NH₄⁺</b> ammonium</td><td><b>CO₃²⁻</b> carbonate</td></tr><tr><td><b>OH⁻</b> hydroxide</td><td><b>SO₄²⁻</b> sulfate</td></tr><tr><td><b>NO₃⁻</b> nitrate</td><td><b>PO₄³⁻</b> phosphate</td></tr><tr><td><b>C₂H₃O₂⁻</b> acetate</td><td><b>HCO₃⁻</b> hydrogen carbonate</td></tr></tbody></table>` },
    words: [[`subscript`, `small number: how many of each ion`], [`polyatomic ion`, `bonded atoms that share one charge`], [`Roman numeral`, `charge of a metal: iron(III) is Fe³⁺`], [`formula unit`, `the simplest ratio of ions`]],
    example: {
      q: `Write the formula of calcium phosphate, the mineral that makes bones hard.`,
      steps: [`Asked for: a neutral formula.`, `Calcium is Ca²⁺; phosphate is PO₄³⁻.`, `Find the smallest numbers that make the charges cancel.`, `3 Ca²⁺ = +6 and 2 PO₄³⁻ = −6.`, `<b>Ca₃(PO₄)₂</b>`, `(+6) + (−6) = 0, and 3 to 2 can't be simplified.`, `The parentheses say "two whole phosphates."`]
    },
    watch: `Simplify: Mg²⁺ and O²⁻ give MgO, not Mg₂O₂. <span class="tag c">E09</span> Use parentheses only for two or more of a polyatomic ion, and never change the numbers inside it. <span class="tag c">E06</span>`,
    say: [`I need ___ of this ion to balance ___ of that one.`, `The charges add up to zero, so the formula is neutral.`]
  },
  practice: {
    subtitle: `From ions to formulas`,
    p1: { q: `Combine K⁺ and S²⁻.`, fill: `K⁺ ions needed: ___<br>S²⁻ ions needed: ___<br>Formula: ___` },
    p2: { q: `Write the formula of calcium hydroxide.`, hint: `the ions are Ca²⁺ and OH⁻. Two of a whole group need parentheses.` },
    p3: { q: `Write the formula for each pair of ions.`, tag: `Table`, table: { head: [`Ion`, `Cl⁻`, `O²⁻`, `NO₃⁻`, `SO₄²⁻`], rows: [[`<b>Na⁺</b>`, ``, ``, ``, ``], [`<b>Mg²⁺</b>`, ``, ``, ``, ``], [`<b>Fe³⁺</b>`, ``, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the antacid aisle`, q: `One antacid is made of calcium carbonate and another of magnesium hydroxide. Write both formulas. Why does one need parentheses?`, cols: [[`Calcium carbonate`, `Ions and formula`], [`Magnesium hydroxide`, `Ions and formula`], [`Parentheses`, `Why does only one need them?`]] }
  },
  exit: {
    q1: { q: `What is the formula of aluminum sulfide (Al³⁺ and S²⁻)?`, opts: [`AlS`, `Al₂S₃`, `Al₃S₂`, `Al₂S`], inline: true, because: true },
    q2: { q: `What is the formula of ammonium sulfate?`, opts: [`NH₄SO₄`, `NH₄(SO₄)₂`, `(NH₄)₂SO₄`, `N₂H₈SO₄`], inline: true }
  },
  guide: {
    objetivo: `El alumno escribe fórmulas de compuestos iónicos, incluidos los que llevan iones poliatómicos, y comprueba que la carga total sea cero.`,
    antes: [`Tema de 1.5 sesiones: iones de un solo átomo en la primera; poliatómicos y paréntesis en la segunda.`, `Preparar tarjetas de iones poliatómicos con fórmula y carga.`, `Ver qué lista de iones pide memorizar su escuela.`],
    demo: `Muestra los dos paquetes y pide que calcule cuántos comprar sin que sobre nada.`,
    errores: [[`«Mg₂O₂ está bien porque crucé las cargas.»`, `"Would you buy 8 and 10 packs if 4 and 5 already work?"`], [`«CaOH₂ es lo mismo que Ca(OH)₂.»`, `"How many oxygens are in each one?"`], [`«Cambio el 4 del sulfato para balancear.»`, `"If you change that number, is it still sulfate?"`]],
    A: `Tarjetas de iones y bloques de carga (+2 mide el doble que +1) antes del cruce de cargas.`,
    B: `Metales con varias cargas, poliatómicos poco comunes y fórmulas a partir de nombres sin tabla.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E09`, `no simplificar subíndices`], [`E01`, `no saber los iones poliatómicos`], [`E06`, `paréntesis mal usados`]]
  },
  key: {
    hook: `<b>B</b>. 4 × 10 = 40 hot dogs and 5 × 8 = 40 buns. Option C also comes out even (80 and 80), but it isn't the smallest: like a formula, it can be simplified.`,
    p1: `2 K⁺; 1 S²⁻; K₂S.`,
    p2: `Ca(OH)₂.`,
    p3: `Na⁺: NaCl, Na₂O, NaNO₃, Na₂SO₄ · Mg²⁺: MgCl₂, MgO, Mg(NO₃)₂, MgSO₄ · Fe³⁺: FeCl₃, Fe₂O₃, Fe(NO₃)₃, Fe₂(SO₄)₃.`,
    transfer: `Calcium carbonate: Ca²⁺ and CO₃²⁻, CaCO₃. Magnesium hydroxide: Mg²⁺ and OH⁻, Mg(OH)₂. In CaCO₃ the charges cancel one to one, so there's a single carbonate. Mg²⁺ needs two hydroxides, and the parentheses show that the 2 applies to the whole OH group.`,
    x1: `<b>B</b>, Al₂S₃: 2(+3) + 3(−2) = 0.`,
    x2: `<b>C</b>, (NH₄)₂SO₄: two 1+ ions balance one 2− ion.`
  }
},

/* ===================== CHEM-06.04 ===================== */
{
  code: `CHEM-06.04`, titleEs: `¿Te comerías el hidrogenocarbonato de sodio?`,
  hook: {
    q: `Would you eat sodium hydrogen carbonate?`, isNew: true, context: `Food & drinks`, art: `jar`,
    intro: `It's a white powder with a name that sounds like it belongs in a locked cabinet. A chemical name can sound scary, but it's really a set of instructions: it tells you exactly which ions are inside.`,
    notice: `Read the ingredients of something in your kitchen. Write two names that sound like chemistry.`,
    wonder: `Write one question you have about chemical names.`,
    predictQ: `What do you think this powder is?`,
    options: [`A poison used in labs`, `A medicine you need a prescription for`, `Something you've probably eaten this month`],
    leads: `Naming ionic compounds`
  },
  notes: {
    subtitle: `Naming ionic compounds`,
    idea: `Every ionic compound has a two-part name: the positive ion first, then the negative ion. The name doesn't mention the subscripts.`,
    diagram: { art: `namemap` },
    law: { title: `Names in action`, html: `<table style="margin-top:6px"><thead><tr><th>Formula</th><th>Name</th></tr></thead><tbody><tr><td><b>NaCl</b></td><td>sodium chloride</td></tr><tr><td><b>CaCO₃</b></td><td>calcium carbonate</td></tr><tr><td><b>FeCl₂</b></td><td>iron(II) chloride</td></tr><tr><td><b>FeCl₃</b></td><td>iron(III) chloride</td></tr></tbody></table>` },
    words: [[`binary compound`, `made of two elements`], [`-ide`, `ending for a single-element anion`], [`Stock system`, `Roman numerals for the metal's charge`], [`fixed-charge metals`, `groups 1 and 2, Al, Zn and Ag`]],
    example: {
      q: `Name Fe₂O₃, the main compound in rust.`,
      steps: [`Asked for: the name of Fe₂O₃.`, `A metal and one nonmetal. Iron can have several charges.`, `Use oxygen, always 2− here, to find iron's charge.`, `3 × (−2) = −6, so 2 Fe = +6 and each Fe is 3+.`, `<b>iron(III) oxide</b>`, `Work backward: Fe³⁺ and O²⁻ give Fe₂O₃. It matches.`, `III is iron's charge. It isn't the subscript, which is 2.`]
    },
    watch: `No Roman numeral for metals with a single charge: CaCl₂ is calcium chloride, not calcium(II) chloride. <span class="tag c">E06</span> And no prefixes: it isn't "calcium dichloride" either. <span class="tag c">E02</span>`,
    say: [`It needs a Roman numeral because this metal can have more than one charge.`, `The ending is -ate because the ion is polyatomic.`]
  },
  practice: {
    subtitle: `Names and formulas`,
    p1: { q: `Name each compound.`, fill: `(a) KBr → <span class="blank" style="min-width:190px"></span><br>(b) MgS → <span class="blank" style="min-width:190px"></span><br>(c) Al₂O₃ → <span class="blank" style="min-width:190px"></span>` },
    p2: { q: `Name CuCl₂. (Copper can be Cu⁺ or Cu²⁺.)`, hint: `each chloride is 1−. What charge does copper need?` },
    p3: { q: `Fill in the missing name or formula.`, tag: `Table`, table: { head: [`Formula`, `Name`], rows: [[`Na₂SO₄`, ``], [``, `lead(II) nitrate`], [`FeO`, ``], [``, `ammonium carbonate`]] }, parts: [] },
    transfer: { title: `read the vitamin label`, q: `A multivitamin label lists magnesium oxide, potassium iodide and iron(II) sulfate. Use the names to write what's inside.`, cols: [[`Magnesium oxide`, `Ions and formula`], [`Potassium iodide`, `Ions and formula`], [`Iron(II) sulfate`, `Ions and formula`]] }
  },
  exit: {
    q1: { q: `What is the name of Cu₂O?`, opts: [`Copper oxide`, `Copper(I) oxide`, `Copper(II) oxide`, `Dicopper oxide`], inline: true, because: true },
    q2: { q: `What is the name of Mg(NO₃)₂?`, opts: [`Magnesium nitride`, `Magnesium(II) nitrate`, `Magnesium dinitrate`, `Magnesium nitrate`], inline: true }
  },
  guide: {
    objetivo: `El alumno nombra compuestos iónicos y escribe sus fórmulas a partir del nombre, con poliatómicos y números romanos cuando hacen falta.`,
    antes: [`Tema de 1.5 sesiones: compuestos binarios en la primera; poliatómicos y números romanos en la segunda.`, `Tener las tarjetas de iones de CHEM-06.03.`, `Pedir que tenga a la mano la etiqueta de un alimento o vitamina.`],
    demo: `Muestra el dibujo del frasco y lee el nombre despacio. No digas que es bicarbonato.`,
    errores: [[`«Calcium(II) chloride.»`, `"Does calcium ever have a different charge?"`], [`«El número romano es el subíndice.»`, `"In Fe₂O₃, where does the III come from?"`], [`«Nitride y nitrate son lo mismo.»`, `"Which one has oxygen in it?"`]],
    A: `Mapa de nombres a la vista; primero clasificar el metal y después el anión, una pregunta a la vez.`,
    B: `Nombres clásicos (ferrous, ferric), series -ate / -ite e hidratos; ida y vuelta sin tabla.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `número romano en metales de una sola carga`], [`E01`, `no saber los iones poliatómicos`], [`E09`, `no comprobar la carga al regresar a la fórmula`]]
  },
  key: {
    hook: `<b>C</b>. Sodium hydrogen carbonate, NaHCO₃, is baking soda: it makes pancakes and cookies rise. (That's not a reason to taste a powder you don't know.)`,
    p1: `(a) potassium bromide (b) magnesium sulfide (c) aluminum oxide`,
    p2: `Copper(II) chloride: two Cl⁻ make −2, so copper is Cu²⁺.`,
    p3: `Na₂SO₄: sodium sulfate · lead(II) nitrate: Pb(NO₃)₂ · FeO: iron(II) oxide · ammonium carbonate: (NH₄)₂CO₃.`,
    transfer: `Magnesium oxide: Mg²⁺ and O²⁻, MgO. Potassium iodide: K⁺ and I⁻, KI. Iron(II) sulfate: Fe²⁺ and SO₄²⁻, FeSO₄. Only iron needs a Roman numeral, because it can be Fe²⁺ or Fe³⁺.`,
    x1: `<b>B</b>, copper(I) oxide: one O²⁻ balances two Cu⁺.`,
    x2: `<b>D</b>, magnesium nitrate: magnesium has only one charge, and NO₃⁻ is nitrate.`,
    note: `En este transfer se califica con un punto por par de iones correcto y uno por la explicación o el formato de las tres fórmulas.`
  }
},

/* ===================== CHEM-06.05 ===================== */
{
  code: `CHEM-06.05`, titleEs: `El clip se dobla y el gis se rompe`,
  hook: {
    q: `Why does a paper clip bend when a piece of chalk snaps?`, isNew: true, context: `Everyday`, art: `clipchalk`,
    intro: `Bend a paper clip and it stays in one piece, with a new shape. Try to bend a stick of chalk and you end up with two pieces and some dust. Both are solids you can hold in your hand.`,
    notice: `Unfold a paper clip slowly. Write two things you notice about how it bends.`,
    wonder: `Write one question you have about what's happening inside the metal.`,
    predictQ: `Why doesn't the paper clip snap?`,
    options: [`Its atoms can slide past each other and stay bonded`, `Metal is softer than chalk`, `It's thinner than the chalk`],
    leads: `Metallic bonding and alloys`
  },
  notes: {
    subtitle: `Metallic bonding and alloys`,
    idea: `In a metal, the valence electrons don't belong to any one atom. They move freely as a "sea" that holds all the positive ions together.`,
    diagram: { art: `sea` },
    law: { title: `What the electron sea explains`, html: `<table style="margin-top:6px"><thead><tr><th>Property</th><th>Why?</th></tr></thead><tbody><tr><td>Conducts electricity and heat</td><td>electrons move freely</td></tr><tr><td>Malleable and ductile</td><td>layers slide; the sea still holds them</td></tr><tr><td>Shiny</td><td>electrons absorb light and send it back</td></tr></tbody></table><p class="small" style="margin-top:4px">Alloys are harder: different atoms get in the way of the sliding layers.</p>` },
    words: [[`delocalized electrons`, `free to move through the metal`], [`malleable / ductile`, `can be flattened / pulled into wire`], [`alloy`, `a metal mixed with other elements`], [`substitutional`, `atoms swapped, like brass (honors)`], [`interstitial`, `atoms in the gaps, like steel (honors)`]],
    example: {
      q: `Steel is iron with a little carbon. Why is steel harder to bend than pure iron?`,
      steps: [`Asked for: how carbon changes iron.`, `Iron atoms are large; carbon atoms are much smaller.`, `Small atoms fit in the gaps: an interstitial alloy.`, `To bend, layers of iron must slide. Carbon atoms get in the way.`, `<b>Carbon blocks the sliding layers, so steel is harder.</b>`, `It fits: pure iron is fairly soft, and tools are made of steel.`, `Too much carbon would make it brittle: no sliding at all.`]
    },
    watch: `In a metal, <b>electrons</b> carry the current; in salt water, ions do. <span class="tag c">E02</span> An alloy is a mixture, not a compound, so it has no fixed formula. <span class="tag c">E02</span>`,
    say: [`It bends because the layers slide without breaking the bond.`, `The added atoms make it harder for the layers to slide.`]
  },
  practice: {
    subtitle: `The electron-sea model`,
    p1: { q: `Use the electron-sea model.`, fill: `Copper wire conducts because its electrons <span class="blank" style="min-width:120px"></span>.<br>Gold can be hammered thin because its layers <span class="blank" style="min-width:120px"></span>.<br>A metal mixed with other elements is an ___.` },
    p2: { q: `Table salt is also made of layers of particles. Why does it shatter when you hit it, while a metal just dents?`, hint: `in salt, which charges line up when a layer shifts?` },
    p3: { q: `Gold for jewelry is mixed with silver and copper:`, tag: `Data`, wide: true, table: { head: [`Type`, `Gold (%)`, `Hardness (approx.)`], rows: [[`24K`, `99.9`, `20`], [`18K`, `75`, `150`], [`14K`, `58`, `190`]] }, parts: [`a) What is the pattern?`, `b) Explain it with layers of atoms.`] },
    transfer: { title: `the trumpet`, q: `Trumpets are made of brass: copper with zinc. Copper alone would dent too easily. Zinc and copper atoms are almost the same size.`, cols: [[`What's inside`, `Which elements?`], [`Type of alloy`, `Swapped or in the gaps? Why?`], [`Why it's harder`, `What happens to the layers?`]] }
  },
  exit: {
    q1: { q: `A metal can be hammered without breaking because…`, opts: [`Its ions repel each other`, `Its layers slide and the electrons still hold them`, `Its atoms are soft`, `It has no electrons`], because: true },
    q2: { q: `In steel, small carbon atoms sit in the gaps between iron atoms. Steel is…`, opts: [`An interstitial alloy`, `A substitutional alloy`, `An ionic compound`, `A pure metal`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica la conductividad, la maleabilidad y la dureza de metales y aleaciones con el modelo del mar de electrones.`,
    antes: [`Pedir que tenga un clip a la mano; el maestro, un gis.`, `Repasar por qué se rompe un cristal iónico (CHEM-06.02).`, `Opcional: PhET o canicas en una caja para mostrar capas que se deslizan.`],
    demo: `Dobla un clip y rompe un gis frente a la cámara, sin explicar.`,
    errores: [[`«El metal se dobla porque es blando.»`, `"Which one can scratch the other, the clip or the chalk?"`], [`«En el cable se mueven iones.»`, `"If the ions moved, what would happen to the wire?"`], [`«Una aleación es un compuesto.»`, `"Does 14K gold have a chemical formula?"`]],
    A: `Tres propiedades con una sola causa: electrones que se mueven. Aleaciones con ejemplos, sin nombres técnicos.`,
    B: `Aleaciones sustitucionales e intersticiales con radios atómicos; comparar enlace iónico, metálico y covalente.`,
    nota: `Tema de 0.5 sesión: se puede cerrar la unidad con un repaso mixto de fórmulas y nombres.`,
    codes: [[`E02`, `iones que se mueven en un cable; aleación como compuesto`], [`E05`, `dar la propiedad sin la causa`]]
  },
  key: {
    hook: `<b>A</b>. The clip is steel, a metal: when its layers slide, the sea of electrons still holds them together. Chalk is an ionic solid, usually a calcium compound: when its layers shift, like charges line up, repel, and it breaks.`,
    p1: `Move freely; slide; alloy.`,
    p2: `In salt, a shift puts ions with the same charge side by side. They repel and the crystal splits. In a metal, the electron sea surrounds every ion, so the bond holds in the new position.`,
    p3: `a) The less gold, the harder the metal. b) Silver and copper atoms are not the same as gold atoms: they interrupt the layers, so it's harder for them to slide. (Approximate values on the Vickers scale.)`,
    transfer: `Inside: copper and zinc. Type: substitutional, because zinc atoms are about the same size as copper atoms and take their places; they wouldn't fit in the gaps. Harder: the zinc atoms make the layers uneven, so they don't slide as easily and the trumpet resists dents.`,
    x1: `<b>B</b>: the layers slide and the electron sea keeps holding the ions.`,
    x2: `<b>A</b>, an interstitial alloy.`
  }
}
);
}
