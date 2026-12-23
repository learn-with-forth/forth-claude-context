/* Forth: kits v1.0, unidad CHEM-09 The Mole. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js).
   Masas atómicas usadas: H 1.01, C 12.01, N 14.01, O 16.00, Na 22.99, Mg 24.31, S 32.07, Cl 35.45, Ca 40.08, Fe 55.85, Cu 63.55, Ba 137.33. */
{
const FO = '#254538', IV = '#EDF0E7';
const LAW = 'font:700 16px/1.45 var(--h);color:var(--forest);margin:8px 0';
const wide = n => `<span class="blank" style="min-width:${n}px"></span>`;
// Caja con renglones centrados
const bx = (T, x, y, w, h, f, ls, t = FO, fs = 13) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}"/>${ls.map((s, i) => T(x + w / 2, y + h / 2 + fs * .36 + (i - (ls.length - 1) / 2) * (fs + 3.5), s, `text-anchor="middle" font-size="${fs}" font-weight="${i ? 500 : 700}" fill="${t}"`)).join('')}`;

window.ART = Object.assign(window.ART || {}, {
  sip: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A tilted glass of water with a drinking straw and a single sip of water in a spoon">
    <path d="M52 22L66 146H142L156 22" fill="${W}" fill-opacity=".5"/><path d="M57 62H151L141 144.500H67.500Z" fill="#7fa9b8" fill-opacity=".75"/><path d="M118 130L176 10h22" fill="none" stroke="${C}" stroke-width="8" stroke-linejoin="round"/><path d="M52 22L66 146H142L156 22" fill="none" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/>
    <path d="M206 112q0 26 34 26t34-26Z" fill="#7fa9b8" fill-opacity=".75" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M198 112H282" stroke="${F}" stroke-width="4" stroke-linecap="round"/>${T(240, 100, 'one sip', 'text-anchor="middle" font-size="15"')}</svg>`,

  molebridge: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 168" role="img" aria-label="One dozen is 12 of anything and one mole is 6.022 times ten to the 23 of anything. Multiply moles by Avogadro's number to get particles; divide to go back">
    ${bx(T, 6, 4, 206, 42, '#e3e8dc', ['1 dozen = 12', 'eggs, bagels, anything'])}${bx(T, 228, 4, 206, 42, '#f3e6db', ['1 mole = 6.022 × 10²³', 'atoms, molecules, ions'])}
    ${bx(T, 6, 84, 116, 50, F, ['MOLES'], IV, 16)}${bx(T, 318, 84, 116, 50, F, ['PARTICLES'], IV, 16)}
    <path d="M132 98H308m-9-6l9 6-9 6M308 122H132m9-6l-9 6 9 6" fill="none" stroke="${C}" stroke-width="2.800"/>${T(220, 90, '× 6.022 × 10²³', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(220, 143, '÷ 6.022 × 10²³', 'text-anchor="middle" font-weight="700" font-size="14"')}</svg>`,

  pennies: ({ T, F, C, S, W }) => {
    const coin = (x, y) => `<ellipse cx="${x}" cy="${y + 6}" rx="26" ry="9" fill="#8a5631"/><rect x="${x - 26}" y="${y}" width="52" height="6" fill="#8a5631"/><ellipse cx="${x}" cy="${y}" rx="26" ry="9" fill="${C}" stroke="${F}" stroke-width="1.600"/>`;
    const st = (x, n) => Array.from({ length: n }, (_, i) => coin(x, 132 - i * 9)).join('');
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Stacks of pennies next to a scale with a question mark on its display">${st(36, 4)}${st(92, 8)}${st(148, 12)}
      <path d="M196 74H288l-8 16H204Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><rect x="234" y="90" width="16" height="14" fill="${F}"/><rect x="198" y="102" width="88" height="42" rx="7" fill="${F}"/><rect x="214" y="110" width="56" height="26" rx="3" fill="#EDF0E7"/>${T(242, 130, '? kg', 'text-anchor="middle" font-size="17" font-weight="800"')}</svg>`;
  },

  molarsum: ({ T, F, C, S, W }) => {
    const row = (y, a, b, c, d, f) => `<rect x="150" y="${y}" width="284" height="30" rx="7" fill="${f}"/>${T(162, y + 20, a, 'font-weight="800" font-size="14"')}${T(286, y + 20, b, 'text-anchor="middle" font-weight="500" font-size="14"')}${T(424, y + 20, c, 'text-anchor="end" font-weight="700" font-size="14"')}`;
    return `<svg viewBox="0 0 440 160" role="img" aria-label="Molar mass of calcium hydroxide: one calcium 40.08, two oxygens 32.00 and two hydrogens 2.02 add up to 74.10 grams per mole">
      <rect x="6" y="6" width="128" height="104" rx="10" fill="${F}"/>${T(70, 64, 'Ca(OH)₂', 'text-anchor="middle" font-size="24" font-weight="800" fill="#EDF0E7"')}${T(70, 92, '1 Ca, 2 O, 2 H', 'text-anchor="middle" font-weight="500" fill="#EDF0E7"')}
      ${row(6, 'Ca', '1 × 40.08', '40.08', '', '#e3e8dc')}${row(43, 'O', '2 × 16.00', '32.00', '', '#e3e8dc')}${row(80, 'H', '2 × 1.01', '2.02', '', '#e3e8dc')}
      <rect x="6" y="122" width="428" height="34" rx="8" fill="#f3e6db"/>${T(20, 144, 'Molar mass', 'font-weight="700" font-size="15"')}${T(424, 144, '74.10 g/mol', 'text-anchor="end" font-weight="800" font-size="16"')}</svg>`;
  },

  jellybeans: ({ T, F, C, S, W }) => {
    const cols = ['#c97f6a', C, '#7fa9b8', '#e3b04f', '#8fa08f', F]; let g = '';
    for (let r = 0; r < 6; r++) for (let k = 0; k < 7; k++) { const x = 84 + k * 18 + (r % 2 ? 8 : 0), y = 54 + r * 16.5; if (x < 206) g += `<ellipse cx="${x}" cy="${y}" rx="9.500" ry="6.500" transform="rotate(${(r * 53 + k * 37) % 120 - 60} ${x} ${y})" fill="${cols[(r * 5 + k * 3) % 6]}" stroke="${F}" stroke-width="1.200"/>`; }
    return `<svg viewBox="0 0 300 160" role="img" aria-label="A glass jar full of jelly beans with a sign that says how many?"><path d="M76 34q-12 6-12 20v80a14 14 0 0 0 14 14H204a14 14 0 0 0 14-14V54q0-14-12-20Z" fill="#dfe8e6"/>${g}<path d="M76 34q-12 6-12 20v80a14 14 0 0 0 14 14H204a14 14 0 0 0 14-14V54q0-14-12-20Z" fill="none" stroke="${F}" stroke-width="3.500"/><rect x="72" y="14" width="138" height="21" rx="6" fill="${F}"/>
      <rect x="230" y="66" width="64" height="48" rx="5" fill="${W}" stroke="${F}" stroke-width="2.500"/>${T(262, 87, 'How', 'text-anchor="middle" font-size="14"')}${T(262, 104, 'many?', 'text-anchor="middle" font-size="14"')}</svg>`;
  },

  molemap: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 194" role="img" aria-label="Mole map: mass, particles and gas volume each connect to moles in the center. Divide by molar mass, by Avogadro's number or by 22.4 liters to get moles; multiply to leave moles">
    ${bx(T, 166, 62, 108, 48, F, ['MOLES'], IV, 17)}${bx(T, 4, 62, 92, 48, '#e3e8dc', ['MASS', 'grams'], FO, 14)}${bx(T, 340, 62, 96, 48, '#e3e8dc', ['PARTICLES', 'number'], FO, 14)}${bx(T, 150, 144, 140, 46, '#f3e6db', ['GAS VOLUME', 'liters, only at STP'], FO, 13)}
    <path d="M102 78H160m-8-5l8 5-8 5M160 96H102m8-5l-8 5 8 5M280 78H334m-8-5l8 5-8 5M334 96H280m8-5l-8 5 8 5M208 138V115m-5 8l5-8 5 8M232 115V138m-5-8l5 8 5-8" fill="none" stroke="${C}" stroke-width="2.400"/>
    ${T(131, 48, '÷ molar mass', 'text-anchor="middle" font-size="12.5" font-weight="700"')}${T(131, 128, '× molar mass', 'text-anchor="middle" font-size="12.5" font-weight="700"')}${T(307, 48, '× 6.022 × 10²³', 'text-anchor="middle" font-size="12.5" font-weight="700"')}${T(307, 128, '÷ 6.022 × 10²³', 'text-anchor="middle" font-size="12.5" font-weight="700"')}
    ${T(142, 172, '÷ 22.4 L/mol ↑', 'text-anchor="end" font-size="12.5" font-weight="700"')}${T(298, 172, '↓ × 22.4 L/mol', 'font-size="12.5" font-weight="700"')}${T(220, 20, 'Every road goes through moles', 'text-anchor="middle" font-size="14" font-weight="700"')}</svg>`,

  calciumpill: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 164" role="img" aria-label="A bottle of calcium tablets; the label says calcium carbonate 1250 milligrams, calcium 500 milligrams">
    <rect x="42" y="6" width="120" height="26" rx="5" fill="${F}"/><path d="M52 32H152q14 6 14 22V144a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12V54q0-16 14-22Z" fill="${W}" stroke="${F}" stroke-width="3"/><rect x="38" y="58" width="128" height="80" fill="#f3e6db" stroke="${F}" stroke-width="2"/>
    ${T(102, 78, 'Calcium carbonate', 'text-anchor="middle" font-size="12" font-weight="600"')}${T(102, 95, '1,250 mg', 'text-anchor="middle" font-size="15" font-weight="800"')}<path d="M52 102H152" stroke="${F}" stroke-width="1.200"/>${T(102, 117, 'Calcium', 'text-anchor="middle" font-size="12" font-weight="600"')}${T(102, 133, '500 mg', 'text-anchor="middle" font-size="15" font-weight="800"')}
    ${[[214, 130], [258, 134], [236, 108]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 7}" rx="24" ry="12" fill="#cfc8bd" stroke="${F}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="24" ry="12" fill="${W}" stroke="${F}" stroke-width="2"/><path d="M${x - 15} ${y}h30" stroke="${F}" stroke-width="1.500"/>`).join('')}</svg>`,

  percentbar: ({ T, F, C, S, W }) => {
    const L = 424, seg = [['Ca', 40.0, C, '#172820'], ['C', 12.0, F, IV], ['O', 48.0, S, '#172820']]; let x = 8, g = '';
    seg.forEach(([s, p, f, t]) => { const w = L * p / 100; g += `<rect x="${x.toFixed(1)}" y="44" width="${w.toFixed(1)}" height="54" fill="${f}" stroke="${F}" stroke-width="1.600"/>${T((x + w / 2).toFixed(1), 68, s, `text-anchor="middle" font-size="17" font-weight="800" fill="${t}"`)}${T((x + w / 2).toFixed(1), 88, p.toFixed(1) + '%', `text-anchor="middle" font-size="13.5" font-weight="700" fill="${t}"`)}`; x += w; });
    return `<svg viewBox="0 0 440 140" role="img" aria-label="Calcium carbonate by mass: 40.0 percent calcium, 12.0 percent carbon and 48.0 percent oxygen">${T(8, 28, 'CaCO₃: 100.09 g in every mole', 'font-size="15" font-weight="700"')}${g}${T(93, 122, '40.08 g', 'text-anchor="middle" font-weight="500"')}${T(203, 122, '12.01 g', 'text-anchor="middle" font-weight="500"')}${T(330, 122, '48.00 g', 'text-anchor="middle" font-weight="500"')}</svg>`;
  },

  vinegargrape: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A bottle of vinegar next to a bunch of grapes">
    <path d="M76 8H100V34q0 8 10 16 10 10 10 26v64a10 10 0 0 1-10 10H66a10 10 0 0 1-10-10V76q0-16 10-26 10-8 10-16Z" fill="#dfe8e6" stroke="${F}" stroke-width="3"/><path d="M57.500 72H118.500V138a10 10 0 0 1-10 10H67.500a10 10 0 0 1-10-10Z" fill="#f2e4c0"/><rect x="74" y="4" width="28" height="14" rx="3" fill="${F}"/><rect x="58" y="86" width="60" height="34" fill="${W}" stroke="${F}" stroke-width="2"/>${T(88, 108, 'vinegar', 'text-anchor="middle" font-size="13.5" font-weight="700"')}
    <path d="M216 34q2-14 14-22" fill="none" stroke="#6b5b45" stroke-width="5" stroke-linecap="round"/><path d="M218 32q22-24 48-10-16 22-48 10Z" fill="#8fa08f" stroke="${F}" stroke-width="2"/>${[[180, 54], [206, 50], [232, 50], [256, 56], [192, 76], [218, 74], [244, 76], [204, 98], [230, 98], [216, 120], [240, 116], [226, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13.500" fill="#7d5a78" stroke="${F}" stroke-width="2"/><circle cx="${x - 4}" cy="${y - 5}" r="3" fill="${W}" fill-opacity=".7"/>`).join('')}</svg>`,

  empsteps: ({ T, F, C, S, W }) => {
    const h = (x, w, n, t) => `<rect x="${x}" y="4" width="${w}" height="42" rx="8" fill="${F}"/>${T(x + w / 2, 21, n, `text-anchor="middle" font-weight="700" font-size="13" fill="${IV}"`)}${T(x + w / 2, 37, t, `text-anchor="middle" font-weight="500" font-size="11.5" fill="${IV}"`)}`;
    const X = [4, 118, 232, 346], c = (i, y, s, b) => T(X[i] + 45, y, s, `text-anchor="middle" font-size="14" font-weight="${b ? 800 : 500}"`);
    const ar = x => `<path d="M${x} 25h16m-6-5l6 5-6 5" fill="none" stroke="${C}" stroke-width="2.600"/>`;
    const row = (y, a) => `<rect x="4" y="${y - 19}" width="432" height="28" rx="6" fill="#e3e8dc"/>${a.map((s, i) => c(i, y, s, i === 3 || i === 0)).join('')}`;
    return `<svg viewBox="0 0 440 178" role="img" aria-label="From percent to formula: 40.0 percent carbon, 6.7 percent hydrogen and 53.3 percent oxygen become grams, then moles, then the ratio 1 to 2 to 1, so the formula is CH2O">
      ${h(X[0], 90, 'percent', '% → g')}${h(X[1], 90, 'moles', '÷ molar mass')}${h(X[2], 90, 'ratio', '÷ smallest')}${h(X[3], 90, 'formula', 'subscripts')}${ar(98)}${ar(212)}${ar(326)}
      ${row(74, ['40.0 g C', '3.33 mol', '1.00', 'C'])}${row(108, ['6.7 g H', '6.6 mol', '1.99', 'H₂'])}${row(142, ['53.3 g O', '3.33 mol', '1.00', 'O'])}${T(220, 172, 'Simplest formula: CH₂O', 'text-anchor="middle" font-weight="800" font-size="15"')}</svg>`;
  },

  drywall: ({ T, F, C, S, W, flame }) => `<svg viewBox="0 -4 300 164" role="img" aria-label="A sheet of white drywall with a flame on one side and a cool room with a chair on the other">
    <path d="M132 10L166 4V146L132 154Z" fill="#cfc8bd" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M112 6L146 0 166 4 132 10Z" fill="${W}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M112 6V150L132 154V10Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    ${flame(40, 40, 150, C)}${flame(78, 62, 150, C)}${flame(40, 92, 146, '#f0c85a')}${flame(78, 104, 146, '#f0c85a')}
    <path d="M206 60V148M206 104H252V148M206 60q0-8 8-8t8 8v44" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 152H294" stroke="${F}" stroke-width="3"/></svg>`,

  hydratedry: ({ T, F, C, S, W, D }) => {
    const cry = (x, f, w) => { let g = ''; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) g += `<rect x="${x + 12 + k * 32}" y="${16 + r * 32}" width="17" height="17" rx="3" fill="${f}" stroke="${F}" stroke-width="1.600"/>${w ? `<circle cx="${x + 36 + k * 32}" cy="${20 + r * 32}" r="5" fill="${W}" stroke="${F}" stroke-width="1.500"/><circle cx="${x + 36 + k * 32}" cy="${32 + r * 32}" r="5" fill="${W}" stroke="${F}" stroke-width="1.500"/>` : ''}`; return g; };
    return `<svg viewBox="0 0 440 166" role="img" aria-label="Blue copper sulfate hydrate is heated: water leaves as steam and white anhydrous copper sulfate stays">
      <rect x="4" y="6" width="146" height="108" rx="8" fill="#e3e8dc"/>${cry(4, '#6f9fc4', true)}<rect x="290" y="6" width="146" height="108" rx="8" fill="#e3e8dc"/>${cry(290, '#ffffff', false)}
      <path d="M164 74H276m-10-7l10 7-10 7" fill="none" stroke="${C}" stroke-width="3.500"/>${T(220, 98, 'heat', 'text-anchor="middle" font-weight="700" font-size="14"')}${[196, 220, 244].map(x => `<path d="M${x} 60c-5-5 5-9 0-14s5-9 0-14" fill="none" stroke="${F}" stroke-width="2.400" stroke-linecap="round"/>`).join('')}${T(220, 22, 'water leaves', 'text-anchor="middle" font-weight="500"')}
      ${T(77, 135, 'hydrate', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(77, 154, 'CuSO₄·5H₂O, blue', 'text-anchor="middle" font-weight="500"')}${T(363, 135, 'anhydrous salt', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(363, 154, 'CuSO₄, white', 'text-anchor="middle" font-weight="500"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-09.01 ===================== */
{
  code: `CHEM-09.01`, titleEs: `¿Cuántas moléculas de agua hay en un trago?`,
  hook: {
    q: `How many molecules of water are in one sip?`, isNew: true, context: `Food & drinks`, art: `sip`,
    intro: `One sip is about 18 milliliters, a little more than a tablespoon. You swallow it in a second. Counting what's inside would take a bit longer.`,
    notice: `Take a sip of water. Write your best guess of how many molecules you just drank.`,
    wonder: `Write one question you have about counting things too small to see.`,
    predictQ: `Which number is closest?`,
    options: [`About a billion, like the people in a huge country`, `About as many as the stars in our galaxy`, `More than the grains of sand on all of Earth's beaches`],
    leads: `The mole, the chemist's dozen`
  },
  notes: {
    subtitle: `The mole and Avogadro's number`,
    idea: `A mole is a counting word, like a dozen, but much bigger: 6.022 × 10²³ of anything. It lets us count atoms in amounts we can see.`,
    diagram: { art: `molebridge` },
    law: { title: `Two directions`, html: `<p style="font-size:14px;margin-top:6px"><b>Moles → particles:</b> multiply by 6.022 × 10²³<br><b>Particles → moles:</b> divide by 6.022 × 10²³</p><p class="small" style="margin-top:6px">Moles are always the smaller, easier number. Particles are always the huge one. If your answer says the opposite, turn it around.</p>` },
    words: [[`mole (mol)`, `6.022 × 10²³ particles`], [`Avogadro's number`, `6.022 × 10²³ per mole`], [`particle`, `atom, molecule, ion or formula unit`], [`formula unit`, `"particle" of an ionic compound`]],
    example: {
      q: `How many water molecules are in 0.250 mol of water?`,
      steps: [`Asked for: a number of molecules.`, `0.250 mol of H₂O; 1 mol = 6.022 × 10²³ molecules.`, `Moles → particles: multiply.`, `0.250 mol × 6.022 × 10²³ molecules/mol`, `<b>1.51 × 10²³ molecules</b>`, `A quarter of a mole is a quarter of 6 × 10²³. It fits.`, `In atoms it would be 3 times as many: H₂O has 3 atoms.`]
    },
    watch: `Say what you're counting: 1 mol of O₂ <b>molecules</b> has 2 mol of O <b>atoms</b>. <span class="tag c">E05</span> On a calculator, type 6.022 EE 23, not 6.022 × 10 ^ 23 without parentheses when you divide. <span class="tag c">E03</span>`,
    say: [`I have moles and need particles, so I multiply.`, `One mole of ___ has 6.022 × 10²³ ___.`]
  },
  practice: {
    subtitle: `Particles and moles`,
    p1: { q: `How many atoms are in 2.00 mol of copper?`, fill: `I have ___ and need ___.<br>2.00 mol × ${wide(130)} atoms/mol<br>= ${wide(130)} atoms` },
    p2: { q: `A small balloon has 3.01 × 10²³ molecules of O₂. How many moles is that?`, hint: `should the answer be bigger or smaller than 1?` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Sample`, `Moles`, `Number of particles`, `Kind of particle`], rows: [[`Fe`, `0.500 mol`, ``, ``], [`CO₂`, ``, `1.81 × 10²⁴`, ``], [`NaCl`, `0.0200 mol`, ``, ``]] }, parts: [] },
    transfer: { title: `counting one mole`, q: `Imagine a machine that counts one billion (1 × 10⁹) atoms every second. How long would it take to count one mole? (One year is about 3.16 × 10⁷ s.)`, cols: [[`Set up`, `What do you divide?`], [`Calculate`, `Seconds, then years`], [`Make sense of it`, `Compare it with something`]] }
  },
  exit: {
    q1: { q: `How many atoms are in 0.50 mol of helium?`, opts: [`6.0 × 10²³`, `3.0 × 10²³`, `1.2 × 10²⁴`, `0.50`], inline: true, because: true },
    q2: { q: `How many oxygen <b>atoms</b> are in 1 mol of O₂ molecules?`, opts: [`2`, `6.022 × 10²³`, `1.204 × 10²⁴`, `3.011 × 10²³`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa el mol como unidad para contar y convierte entre moles y partículas en los dos sentidos.`,
    antes: [`Pedir un vaso con agua y una cuchara.`, `Repasar notación científica (MATH-02.02) y factores de conversión (CHEM-00.03).`, `Comprobar cómo escribe el alumno 6.022 × 10²³ en su calculadora.`],
    demo: `Pide que tome un trago de agua y que escriba un número: cuántas moléculas cree que bebió.`,
    errores: [[`«Un mol es una masa.»`, `"Is a dozen a mass? What does a dozen tell you?"`], [`«Un mol de O₂ tiene un mol de átomos.»`, `"If you buy a dozen pairs of socks, how many socks do you have?"`], [`«Siempre se multiplica.»`, `"Would you expect more moles than molecules?"`]],
    A: `Empezar con docenas (huevos, pares de calcetines) y escribir la misma cuenta con moles.`,
    B: `Átomos de cada elemento dentro de una molécula, iones en un compuesto y estimaciones de orden de magnitud.`,
    codes: [[`E03`, `dividir en lugar de multiplicar`], [`E05`, `contar moléculas cuando piden átomos`], [`E09`, `no ver que el resultado es imposible`]]
  },
  key: {
    hook: `<b>C</b>. A sip of 18 mL has a mass of about 18 g, which is one mole of water: about 6 × 10²³ molecules. Our galaxy has around 10¹¹ stars. Estimates for the sand on all of Earth's beaches go from about 10¹⁹ to 10²² grains.`,
    p1: `I have moles and need atoms; 6.022 × 10²³; 1.20 × 10²⁴ atoms.`,
    p2: `3.01 × 10²³ ÷ 6.022 × 10²³ = 0.500 mol.`,
    p3: `Fe: 3.01 × 10²³ atoms · CO₂: 3.01 mol, molecules · NaCl: 1.20 × 10²² formula units.`,
    transfer: `Set up: 6.022 × 10²³ atoms ÷ 1 × 10⁹ atoms/s. Calculate: 6.022 × 10¹⁴ s ÷ 3.16 × 10⁷ s/year ≈ 1.9 × 10⁷ years, about 19 million years. Compare: much longer than humans have existed. That's why we weigh samples and don't count atoms one by one.`,
    x1: `<b>B</b>: 0.50 × 6.022 × 10²³ = 3.0 × 10²³.`,
    x2: `<b>C</b>: 2 atoms per molecule × 6.022 × 10²³.`
  }
},

/* ===================== CHEM-09.02 ===================== */
{
  code: `CHEM-09.02`, titleEs: `¿Cuánto pesa un mol de centavos?`,
  hook: {
    q: `How much would one mole of pennies weigh?`, isNew: true, context: `Everyday`, art: `pennies`,
    intro: `A mole of water fits in a big spoon. But a mole is just a number, so you could have a mole of anything, even pennies. One penny has a mass of 2.50 g.`,
    notice: `Hold a few coins in your hand. Write how many you'd need to feel a real weight.`,
    wonder: `Write one question you have about a mole of something big.`,
    predictQ: `A mole of pennies would have about the same mass as…`,
    options: [`A loaded truck`, `2% of the Moon`, `Mount Everest`],
    leads: `Molar mass`
  },
  notes: {
    subtitle: `Molar mass`,
    idea: `Molar mass is the mass of one mole. It's the same number as on the periodic table, but in grams per mole instead of atomic mass units.`,
    diagram: { art: `molarsum` },
    law: { title: `How to find it`, html: `<p style="font-size:14px;margin-top:6px"><b>1.</b> Count the atoms of each element.<br><b>2.</b> Multiply each count by its molar mass.<br><b>3.</b> Add everything up.</p><p class="small" style="margin-top:6px">Used here: H 1.01, C 12.01, N 14.01, O 16.00, S 32.07 g/mol. Follow the decimals your school's table uses.</p>` },
    words: [[`molar mass`, `mass of one mole, in g/mol`], [`atomic mass`, `mass of one atom, in u`], [`subscript`, `how many atoms of that element`], [`parentheses`, `the number outside multiplies it all`]],
    example: {
      q: `Find the molar mass of aspirin, C₉H₈O₄.`,
      steps: [`Asked for: molar mass, in g/mol.`, `9 C, 8 H and 4 O.`, `Atoms × molar mass, then add.`, `108.09 + 8.08 + 64.00`, `<b>180.17 g/mol</b>`, `Carbon is most of it: 9 × 12 = 108. It makes sense.`, `One mole is 180 g: over 500 tablets of 325 mg each.`]
    },
    watch: `In Mg(NO₃)₂, the 2 outside multiplies <b>everything</b> inside: 2 N and 6 O. <span class="tag c">E06</span> For oxygen gas, use O₂: 32.00 g/mol, not 16.00. <span class="tag c">E01</span>`,
    say: [`One mole of ___ has a mass of ___ grams.`, `The subscript tells me to multiply by…`]
  },
  practice: {
    subtitle: `Adding up a formula`,
    p1: { q: `Find the molar mass of CO₂.`, fill: `C: 1 × 12.01 = ___<br>O: ___ × 16.00 = ___<br>Total: ___ g/mol` },
    p2: { q: `Find the molar mass of magnesium nitrate, Mg(NO₃)₂. (Mg: 24.31 g/mol)`, hint: `count the atoms first: 1 Mg, ? N, ? O.` },
    p3: { q: `Complete the table. (Na 22.99, Cl 35.45, S 32.07 g/mol)`, tag: `Table`, table: { head: [`Compound`, `Atoms of each element`, `Molar mass (g/mol)`], rows: [[`NaCl, table salt`, ``, ``], [`C₆H₁₂O₆, glucose`, ``, ``], [`(NH₄)₂SO₄, fertilizer`, ``, ``]] }, parts: [] },
    transfer: { title: `which balloon rises?`, q: `One mole of any gas fills a balloon of the same size. The average molar mass of air is about 29 g/mol. Find each molar mass and decide if the balloon would rise or sink.`, cols: [[`Helium, He`, `Molar mass: rise or sink?`], [`Carbon dioxide, CO₂`, `Molar mass: rise or sink?`], [`Methane, CH₄`, `Molar mass: rise or sink?`]] }
  },
  exit: {
    q1: { q: `What is the molar mass of H₂SO₄? (S: 32.07 g/mol)`, opts: [`49.08 g/mol`, `97.08 g/mol`, `98.09 g/mol`, `196.18 g/mol`], inline: true, because: true },
    q2: { q: `Which one has the greatest mass? (Fe: 55.85 g/mol)`, opts: [`1 mol of O₂`, `1 mol of H₂O`, `1 mol of He`, `1 mol of Fe`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la masa molar de elementos y compuestos, incluidos los que llevan paréntesis.`,
    antes: [`Tener la tabla periódica que usa su escuela: los decimales cambian entre tablas.`, `Repasar subíndices y paréntesis (CHEM-06.03).`, `Tener unas monedas para el hook.`],
    demo: `Muestra una moneda de un centavo: 2.50 g. Pregunta cuánto pesaría un mol de ellas.`,
    errores: [[`«El 2 de afuera solo multiplica al oxígeno.»`, `"How many nitrates are there? What's in each one?"`], [`«Un mol siempre pesa lo mismo.»`, `"Does a dozen eggs weigh the same as a dozen watermelons?"`], [`«g/mol y u son lo mismo.»`, `"Which one is for a single atom?"`]],
    A: `Tabla de tres columnas (elemento, cuántos, total) para todos los compuestos.`,
    B: `Hidratos, compuestos orgánicos largos e identificar un elemento X a partir de la masa molar.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-09.03 en la misma hora.`,
    codes: [[`E06`, `paréntesis mal distribuidos`], [`E03`, `error al sumar`], [`E01`, `olvidar los diatómicos`]]
  },
  key: {
    hook: `<b>B</b>. 2.50 g × 6.022 × 10²³ = 1.51 × 10²⁴ g = 1.51 × 10²¹ kg. The Moon's mass is about 7.35 × 10²² kg, so it's about 2% of the Moon. Mount Everest is far lighter than that.`,
    p1: `12.01; 2 × 16.00 = 32.00; 44.01 g/mol.`,
    p2: `1 Mg, 2 N, 6 O: 24.31 + 28.02 + 96.00 = 148.33 g/mol.`,
    p3: `NaCl: 1 Na, 1 Cl; 58.44 · C₆H₁₂O₆: 6 C, 12 H, 6 O; 180.18 · (NH₄)₂SO₄: 2 N, 8 H, 1 S, 4 O; 132.17.`,
    transfer: `Helium: 4.00 g/mol, rises. Carbon dioxide: 44.01 g/mol, sinks. Methane: 12.01 + 4.04 = 16.05 g/mol, rises. The volume and the number of moles are the same, so the balloon with less mass than air is less dense and rises (if the balloon itself is light enough).`,
    x1: `<b>C</b>: 2.02 + 32.07 + 64.00 = 98.09 g/mol.`,
    x2: `<b>D</b>: 55.85 g, against 32.00, 18.02 and 4.00 g.`,
    note: `Con otra tabla periódica el último decimal puede cambiar (por ejemplo, 180.16 en lugar de 180.17). En este transfer se califica un punto por gas y uno por la explicación.`
  }
},

/* ===================== CHEM-09.03 ===================== */
{
  code: `CHEM-09.03`, titleEs: `Contar gomitas sin contarlas`,
  hook: {
    q: `How could you count a jar of jelly beans without counting them?`, isNew: true, context: `Food & drinks`, art: `jellybeans`,
    intro: `The person who gets closest wins the whole jar. You can use a kitchen scale, but you can't touch the beans one by one. Chemists face this problem every day, with atoms.`,
    notice: `Find something small at home, like rice or beans. Write how you'd estimate how many there are.`,
    wonder: `Write one question you have about counting by weighing.`,
    predictQ: `What's the best strategy?`,
    options: [`Weigh all the beans and divide by the mass of one`, `Count the top layer and guess the rest`, `Fill another jar and compare the heights`],
    leads: `From grams to moles to particles`
  },
  notes: {
    subtitle: `Mole conversions`,
    idea: `You can't count atoms, but you can weigh them. Divide the mass by the molar mass to get moles, and from there you can go anywhere.`,
    diagram: { art: `molemap`, mh: 200 },
    law: { title: `The key equation`, html: `<p style="${LAW}">n = m ÷ M</p><p style="font-size:13.500px">n: moles (mol) · m: mass (g) · M: molar mass (g/mol)</p><p class="small" style="margin-top:6px">22.4 L/mol works only for <b>gases at STP</b>: 0 °C and 1 atm. (Some courses use 1 bar and 22.7 L/mol.)</p>` },
    words: [[`conversion factor`, `a fraction equal to 1, to change units`], [`STP`, `0 °C and 1 atm, for gases`], [`molar volume`, `22.4 L per mole of gas at STP`], [`two-step problem`, `one that passes through moles`]],
    example: {
      q: `How many molecules are in 11.0 g of CO₂?`,
      steps: [`Asked for: a number of molecules.`, `11.0 g of CO₂. M = 44.01 g/mol.`, `Two steps: grams → moles → molecules.`, `11.0 ÷ 44.01 = 0.250 mol; 0.250 × 6.022 × 10²³`, `<b>1.51 × 10²³ molecules</b>`, `11 g is a quarter of 44 g, so a quarter of a mole. OK.`, `Grams cancel first, then moles: only molecules are left.`]
    },
    watch: `Grams to moles: <b>divide</b>. Moles to grams: multiply. <span class="tag c">E03</span> Write the units and cross them out: if they don't cancel, flip the fraction. <span class="tag c">E04</span> Don't use 22.4 for liquids or solids. <span class="tag c">E06</span>`,
    say: [`I have ___ and need ___, so I go through moles.`, `The grams cancel because…`]
  },
  practice: {
    subtitle: `Traveling on the mole map`,
    p1: { q: `How many moles are in 36.0 g of water?`, fill: `Molar mass of H₂O: ___ g/mol<br>36.0 g ÷ ___ g/mol = ___ mol` },
    p2: { q: `What volume does 16.0 g of oxygen gas (O₂) fill at STP?`, hint: `two steps: grams → moles → liters. Remember, it's O₂.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Substance`, `Mass`, `Moles`, `Particles`], rows: [[`NaCl (58.44 g/mol)`, `29.2 g`, ``, ``], [`Fe (55.85 g/mol)`, ``, `1.50 mol`, ``], [`CH₄ (16.05 g/mol)`, ``, ``, `1.20 × 10²⁴`]] }, parts: [] },
    transfer: { title: `the sugar in a soda`, q: `The label on a can of soda says 39 g of sugar. Treat it as sucrose, C₁₂H₂₂O₁₁. How many sugar molecules are in the can?`, cols: [[`Molar mass`, `Add up the formula`], [`Moles`, `From grams`], [`Molecules`, `From moles`]] }
  },
  exit: {
    q1: { q: `How many moles are in 88.0 g of CO₂ (44.01 g/mol)?`, opts: [`0.500 mol`, `2.00 mol`, `132 mol`, `3,870 mol`], inline: true, because: true },
    q2: { q: `When can you use 22.4 L/mol?`, opts: [`For any liquid`, `For any gas at any temperature`, `For a gas at STP`, `For a solid at STP`], inline: true }
  },
  guide: {
    objetivo: `El alumno convierte entre masa, moles, partículas y volumen de gas a STP, en uno y dos pasos, y cancela unidades.`,
    antes: [`Kit prioritario: es la base de disoluciones, estequiometría y gases.`, `Tema de 1.5 sesiones: un paso en la primera; dos pasos y gases en la segunda.`, `Confirmar qué valor de STP usa su escuela (22.4 o 22.7 L/mol).`],
    demo: `Muestra un frasco con dulces o frijoles y una báscula de cocina. Pregunta cómo contarlos sin tocarlos.`,
    errores: [[`«Multiplico por la masa molar para sacar moles.»`, `"Should 36 g of water be 2 moles or 650 moles?"`], [`«22.4 sirve para el agua líquida.»`, `"Is a mole of liquid water 22 liters? You drank one in a sip."`], [`«Puedo ir de gramos a moléculas directo.»`, `"Which box on the map do all the roads cross?"`]],
    A: `Mapa del mol a la vista; una sola conversión por problema hasta lograr cinco seguidas sin ayuda.`,
    B: `Problemas de dos y tres pasos sin mapa, densidad de gases a STP y mezclas de unidades (mg, kg, mL).`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E03`, `multiplicar en lugar de dividir`], [`E04`, `unidades sin cancelar`], [`E06`, `22.4 L/mol fuera de STP`]]
  },
  key: {
    hook: `<b>A</b>. If one bean is about 1.1 g and all the beans weigh 1,100 g, there are about 1,000. (Weigh 20 beans to get a better average.) With atoms, the "mass of one mole" does the same job.`,
    p1: `18.02 g/mol; 36.0 ÷ 18.02 = 2.00 mol.`,
    p2: `16.0 g ÷ 32.00 g/mol = 0.500 mol; 0.500 mol × 22.4 L/mol = 11.2 L.`,
    p3: `NaCl: 0.500 mol, 3.01 × 10²³ formula units · Fe: 83.8 g, 9.03 × 10²³ atoms · CH₄: 1.99 mol, 32.0 g.`,
    transfer: `Molar mass: 12(12.01) + 22(1.01) + 11(16.00) = 342.34 g/mol. Moles: 39 ÷ 342.34 = 0.11 mol. Molecules: 0.114 × 6.022 × 10²³ = 6.9 × 10²² (keep the extra digit until the end).`,
    x1: `<b>B</b>: 88.0 ÷ 44.01 = 2.00 mol.`,
    x2: `<b>C</b>: only for gases, and only at STP.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades en todos los pasos.`
  }
},

/* ===================== CHEM-09.04 ===================== */
{
  code: `CHEM-09.04`, titleEs: `¿Dónde están los otros 750 mg?`,
  hook: {
    q: `The tablet says 1,250 mg, but only 500 mg of calcium. Where's the rest?`, isNew: true, context: `Health`, art: `calciumpill`,
    intro: `A bottle of supplements lists two numbers for the same tablet: 1,250 mg of calcium carbonate and 500 mg of calcium. It looks like 750 mg went missing.`,
    notice: `Look for two different amounts like these on a vitamin or food label. Write what you find.`,
    wonder: `Write one question you have about the numbers on the label.`,
    predictQ: `Where are the other 750 mg?`,
    options: [`The label has a mistake`, `They're the other elements in the compound`, `They get lost when you digest the tablet`],
    leads: `Percent composition by mass`
  },
  notes: {
    subtitle: `Percent composition`,
    idea: `Every sample of a compound has the same percent of each element by mass. It's always part over whole, times 100.`,
    diagram: { art: `percentbar` },
    law: { title: `Part over whole`, html: `<p style="${LAW}">% = mass of the element ÷ total mass × 100</p><p style="font-size:13.500px"><b>From a formula:</b> use one mole. The total is the molar mass.<br><b>From an experiment:</b> use the grams measured.</p>` },
    words: [[`percent composition`, `percent by mass of each element`], [`part`, `atoms × molar mass of that element`], [`whole`, `the molar mass of the compound`]],
    example: {
      q: `Urea, CO(NH₂)₂, is a common fertilizer. What percent of it is nitrogen?`,
      steps: [`Asked for: % of N by mass.`, `1 C, 1 O, 2 N and 4 H. M = 60.07 g/mol.`, `% = part ÷ whole × 100`, `Part: 2 × 14.01 = 28.02 g. 28.02 ÷ 60.07 × 100`, `<b>46.6% nitrogen</b>`, `Less than 100%, and N is almost half of 60. OK.`, `That's why bags of urea are labeled 46-0-0.`]
    },
    watch: `Count <b>mass</b>, not atoms: water is 2/3 hydrogen by atoms, but only 11% by mass. <span class="tag c">E02</span> Multiply by the subscript before you divide. <span class="tag c">E08</span> The percents should add up to about 100. <span class="tag c">E09</span>`,
    say: [`___ percent of the mass comes from…`, `The percents add up to 100, so…`]
  },
  practice: {
    subtitle: `What a compound is made of`,
    p1: { q: `Find the percent composition of water (18.02 g/mol).`, fill: `H: ___ g ÷ 18.02 g × 100 = ___%<br>O: ___ g ÷ 18.02 g × 100 = ___%` },
    p2: { q: `A 5.00 g sample made only of copper and sulfur contains 3.99 g of copper. Find the percent of each element.`, hint: `everything that isn't copper is sulfur.` },
    p3: { q: `Three compounds used in iron supplements (Fe: 55.85 g/mol):`, tag: `Data`, wide: true, table: { head: [`Compound`, `Formula`, `g/mol`], rows: [[`Iron(II) sulfate`, `FeSO₄`, `151.92`], [`Iron(II) fumarate`, `FeC₄H₂O₄`, `169.91`], [`Iron(II) carbonate`, `FeCO₃`, `115.86`]] }, parts: [`a) Find the percent of iron in each one.`, `b) Which one has the most iron per gram? What makes the difference?`] },
    transfer: { title: `a teaspoon of salt`, q: `A teaspoon of table salt is about 6.0 g of NaCl (58.44 g/mol). U.S. guidelines suggest less than 2,300 mg of sodium per day for most teens and adults. How does the teaspoon compare?`, cols: [[`Percent sodium`, `Na: 22.99 g/mol`], [`Sodium in 6.0 g`, `In g and in mg`], [`Compare`, `With 2,300 mg`]] }
  },
  exit: {
    q1: { q: `What percent of the mass of CH₄ (16.05 g/mol) is carbon?`, opts: [`20.0%`, `25.2%`, `74.8%`, `80.0%`], inline: true, because: true },
    q2: { q: `A 10.0 g sample has 4.0 g of sulfur. What percent is sulfur?`, opts: [`40%`, `4.0%`, `60%`, `2.5%`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la composición porcentual a partir de una fórmula y de datos experimentales, y revisa que sume 100 %.`,
    antes: [`Pedir la etiqueta de un suplemento, una sal o un fertilizante.`, `Repasar porcentajes (MATH-04.01) y masa molar (CHEM-09.02).`, `Aclarar que no se dan consejos de salud: si hay dudas sobre suplementos, se pregunta al médico.`],
    demo: `Muestra el dibujo de la etiqueta y pregunta dónde quedaron los 750 mg.`,
    errores: [[`«En CH₄ hay 20 % de carbono porque es 1 de 5 átomos.»`, `"Does a carbon atom have the same mass as a hydrogen atom?"`], [`«Olvidé el subíndice.»`, `"How many nitrogens are in one molecule of urea?"`], [`«Me dio 130 %.»`, `"Can a part be bigger than the whole?"`]],
    A: `Barra de 100 % para colorear antes de calcular; siempre sumar los porcentajes al final.`,
    B: `Porcentaje en mezclas y minerales, pureza de una muestra y error porcentual contra el valor teórico.`,
    nota: `Tema de 0.5 sesión: enlaza directo con CHEM-09.05, que usa el camino inverso.`,
    codes: [[`E02`, `porcentaje de átomos en vez de masa`], [`E08`, `no multiplicar por el subíndice`], [`E09`, `no revisar que sume 100`]]
  },
  key: {
    hook: `<b>B</b>. Calcium carbonate, CaCO₃, is 40.0% calcium by mass: 0.400 × 1,250 mg = 500 mg. The other 750 mg are carbon and oxygen.`,
    p1: `H: 2.02 g, 11.2%; O: 16.00 g, 88.8%.`,
    p2: `Cu: 3.99 ÷ 5.00 × 100 = 79.8%. S: 100 − 79.8 = 20.2%.`,
    p3: `a) FeSO₄: 36.8%; FeC₄H₂O₄: 32.9%; FeCO₃: 48.2%. b) Iron(II) carbonate: each formula has one Fe, and its other atoms have the least mass.`,
    transfer: `Percent: 22.99 ÷ 58.44 × 100 = 39.3%. Sodium: 0.393 × 6.0 g = 2.4 g = 2,400 mg. Compare: a single teaspoon has a little more than the limit for the whole day, counting the salt already in food.`,
    x1: `<b>C</b>: 12.01 ÷ 16.05 × 100 = 74.8%.`,
    x2: `<b>A</b>: 4.0 ÷ 10.0 × 100 = 40%.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== CHEM-09.05 ===================== */
{
  code: `CHEM-09.05`, titleEs: `El vinagre y las uvas, con los mismos porcentajes`,
  hook: {
    q: `Vinegar's acid and grape sugar have the same percent of each element. Why aren't they the same thing?`, isNew: true, context: `Food & drinks`, art: `vinegargrape`,
    intro: `Send both to a lab and the reports match: 40.0% carbon, 6.7% hydrogen and 53.3% oxygen. One is sour and stings your nose. The other is sweet.`,
    notice: `Compare vinegar with something sweet in your kitchen. Write two differences.`,
    wonder: `Write one question you have about substances with matching reports.`,
    predictQ: `What makes them different?`,
    options: [`Vinegar is sugar that went bad`, `One is a liquid and the other is a solid`, `Their molecules have different numbers of atoms`],
    leads: `Empirical and molecular formulas`
  },
  notes: {
    subtitle: `Empirical and molecular formulas`,
    idea: `Percents give the simplest ratio of atoms: the empirical formula. To get the real formula of the molecule, you also need its molar mass.`,
    diagram: { art: `empsteps`, mh: 185 },
    law: { title: `From empirical to molecular`, html: `<p style="${LAW}">k = molar mass ÷ empirical mass</p><p style="font-size:13.500px">Multiply every subscript by k. Example: CH₂O has 30.03 g/mol.<br>If M = 60.06, k = 2: <b>C₂H₄O₂</b> (the acid in vinegar).<br>If M = 180.18, k = 6: <b>C₆H₁₂O₆</b> (glucose).</p>` },
    words: [[`empirical formula`, `simplest whole-number ratio`], [`molecular formula`, `actual atoms in one molecule`], [`mole ratio`, `moles compared, like 1 : 2 : 1`]],
    example: {
      q: `Rust: a sample has 6.98 g of iron and 3.00 g of oxygen. Find its empirical formula.`,
      steps: [`Asked for: the simplest ratio of Fe to O.`, `6.98 g Fe (55.85 g/mol); 3.00 g O (16.00 g/mol).`, `Mass → moles → divide by the smallest → whole numbers.`, `0.125 mol Fe and 0.188 mol O. Ratio: 1 : 1.50. Multiply by 2.`, `<b>Fe₂O₃</b>`, `2 : 3 is a whole-number ratio, and Fe³⁺ with O²⁻ is neutral.`, `If I had rounded 1.50 to 2, I'd have the wrong formula.`]
    },
    watch: `Don't round 1.5, 1.33 or 1.25 to the nearest whole number: multiply all by 2, 3 or 4. <span class="tag c">E08</span> Divide by molar mass, not by atomic number, and use O (16.00), not O₂, for atoms in a compound. <span class="tag c">E06</span>`,
    say: [`The ratio isn't whole yet, so I multiply by…`, `The empirical formula fits ___ times.`]
  },
  practice: {
    subtitle: `From data to formula`,
    p1: { q: `A sample has 0.50 mol of N and 1.25 mol of O.`, fill: `Divide by the smallest: N ${wide(34)}, O ${wide(34)}<br>Multiply both by ${wide(34)}: N ${wide(34)}, O ${wide(34)}<br>Empirical formula: ___` },
    p2: { q: `A gas has the empirical formula CH₂ (14.03 g/mol) and a molar mass of 42.09 g/mol. What is its molecular formula?`, hint: `how many times does 14.03 fit into 42.09?` },
    p3: { q: `A brown gas and a colorless one give the same analysis:`, tag: `Data`, table: { head: [`Element`, `Percent`], rows: [[`N`, `30.4%`], [`O`, `69.6%`]] }, parts: [`a) Find the empirical formula.`, `b) The colorless gas has a molar mass of 92.02 g/mol. What is its molecular formula?`] },
    transfer: { title: `what's in the coffee?`, q: `A lab isolates a white powder from coffee: 49.5% C, 5.2% H, 28.9% N and 16.5% O. Its molar mass is 194.2 g/mol. Find its formula.`, cols: [[`Moles in 100 g`, `C, H, N and O`], [`Empirical formula`, `Divide by the smallest`], [`Molecular formula`, `Compare the masses`]] }
  },
  exit: {
    q1: { q: `What is the empirical formula of C₆H₁₂O₆?`, opts: [`CH₂O`, `C₂H₄O₂`, `C₃H₆O₃`, `CHO`], inline: true, because: true },
    q2: { q: `A compound has 1 mol of Al for every 1.5 mol of O. What is its formula?`, opts: [`AlO`, `AlO₂`, `Al₂O₃`, `Al₃O₂`], inline: true }
  },
  guide: {
    objetivo: `El alumno obtiene la fórmula empírica a partir de porcentajes o masas, y la molecular con la masa molar.`,
    antes: [`Tema de 1.5 sesiones: empírica en la primera; molecular en la segunda.`, `Repasar masa a moles (CHEM-09.03) y composición porcentual (CHEM-09.04).`, `Tener una tabla de decimales comunes: 0.5, 0.33, 0.25.`],
    demo: `Muestra el dibujo y los tres porcentajes iguales. Pregunta qué falta saber para distinguirlos.`,
    errores: [[`«1.5 se redondea a 2.»`, `"What whole numbers have the ratio 1 to 1.5?"`], [`«Con los porcentajes ya sé la fórmula.»`, `"Do 1:2:1 and 2:4:2 give different percents?"`], [`«Uso O₂ porque el oxígeno es diatómico.»`, `"Inside the compound, are the oxygens paired up as O₂?"`]],
    A: `Rima clásica: «percent to mass, mass to mole, divide by small, multiply till whole», con tabla fija.`,
    B: `Análisis por combustión, datos con error experimental y decidir si 2.96 es 3.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E08`, `redondear antes de tiempo`], [`E06`, `usar O₂ o el número atómico`], [`E03`, `multiplicar por la masa molar`]]
  },
  key: {
    hook: `<b>C</b>. Both have the ratio C₁H₂O₁, so the percents match. But acetic acid is C₂H₄O₂ and glucose is C₆H₁₂O₆: different molecules, different properties.`,
    p1: `N 1, O 2.5; multiply by 2: N 2, O 5; N₂O₅.`,
    p2: `42.09 ÷ 14.03 = 3, so C₃H₆.`,
    p3: `a) N: 30.4 ÷ 14.01 = 2.17; O: 69.6 ÷ 16.00 = 4.35; ratio 1 : 2.00, NO₂. b) NO₂ is 46.01 g/mol; 92.02 ÷ 46.01 = 2, so N₂O₄.`,
    transfer: `Moles: C 4.12, H 5.1, N 2.06, O 1.03. Divide by 1.03: 4 : 5 : 2 : 1, so C₄H₅N₂O (97.11 g/mol). 194.2 ÷ 97.11 = 2, so C₈H₁₀N₄O₂. It's caffeine.`,
    x1: `<b>A</b>: divide every subscript by 6.`,
    x2: `<b>C</b>: 1 : 1.5 is the same as 2 : 3.`,
    note: `En este transfer se califica un punto por columna correcta y uno por mostrar las razones sin redondear antes de tiempo.`
  }
},

/* ===================== CHEM-09.06 ===================== */
{
  code: `CHEM-09.06`, titleEs: `¿Cómo una pared seca ayuda a detener el fuego?`,
  hook: {
    q: `How can a dry wall help slow down a fire?`, isNew: true, context: `Everyday`, art: `drywall`,
    intro: `The walls of most homes are covered with drywall, a white board made of a mineral called gypsum. It's dry to the touch, and firefighters are glad it's there.`,
    notice: `Touch a wall at home. Write three words that describe it.`,
    wonder: `Write one question you have about what's inside a wall.`,
    predictQ: `Why does this wall slow down a fire?`,
    options: [`Its crystals have water locked inside`, `It's made of metal`, `It's painted with a special paint`],
    leads: `Hydrates: crystals with water inside`
  },
  notes: {
    subtitle: `Hydrates`,
    idea: `A hydrate is a solid with a fixed number of water molecules in its crystals. Heat drives the water out, and the lost mass tells you how much there was.`,
    diagram: { art: `hydratedry` },
    law: { title: `Find x in salt·xH₂O`, html: `<p style="font-size:14px;margin-top:6px"><b>1.</b> Water lost = mass before − mass after.<br><b>2.</b> Turn both masses into moles.<br><b>3.</b> x = moles of water ÷ moles of dry salt.</p><p class="small" style="margin-top:6px">x should be close to a whole number.</p>` },
    words: [[`hydrate`, `a solid with water in its crystals`], [`anhydrous`, `without water`], [`the dot (·)`, `"with"; it doesn't mean multiply`]],
    example: {
      q: `You heat 4.99 g of blue copper(II) sulfate and 3.19 g of white solid is left. Find x in CuSO₄·xH₂O.`,
      steps: [`Asked for: x, the moles of water per mole of salt.`, `Before 4.99 g, after 3.19 g. M: CuSO₄ 159.62; H₂O 18.02.`, `Water lost, then moles, then the ratio.`, `1.80 g ÷ 18.02 = 0.0999 mol; 3.19 g ÷ 159.62 = 0.0200 mol`, `<b>x = 5: CuSO₄·5H₂O</b>`, `0.0999 ÷ 0.0200 = 5.00, very close to a whole number.`, `Its name: copper(II) sulfate pentahydrate.`]
    },
    watch: `Use the mass of the <b>dry</b> salt for its moles, not the mass before heating. <span class="tag c">E05</span> When you find the molar mass, add the water: don't multiply by it. <span class="tag c">E06</span>`,
    say: [`The mass that disappeared was water.`, `There are ___ moles of water for each mole of salt.`]
  },
  practice: {
    subtitle: `Water in crystals`,
    p1: { q: `Find the molar mass of BaCl₂·2H₂O. (Ba 137.33, Cl 35.45)`, fill: `BaCl₂: ___ g/mol<br>2 H₂O: 2 × ___ = ___ g/mol<br>Total: ___ g/mol` },
    p2: { q: `Gypsum, the mineral in drywall, is CaSO₄·2H₂O (172.19 g/mol). What percent of its mass is water?`, hint: `part ÷ whole. The part is two moles of water.` },
    p3: { q: `Lab data for Epsom salt, MgSO₄·xH₂O (MgSO₄: 120.38 g/mol):`, tag: `Data`, wide: true, table: { head: [`Measurement`, `Mass`], rows: [[`Hydrate, before heating`, `5.00 g`], [`Solid, after heating`, `2.44 g`]] }, parts: [`a) How many moles of water left? How many moles of MgSO₄ stayed?`, `b) Find x and write the formula.`] },
    transfer: { title: `the rushed lab`, q: `A student was in a hurry and stopped heating a hydrate too soon, while it was still losing water. Will the value of x be too high, too low or correct? Explain.` }
  },
  exit: {
    q1: { q: `A 10.0 g hydrate becomes 6.4 g after heating. What percent of it was water?`, opts: [`64%`, `36%`, `3.6%`, `56%`], inline: true, because: true },
    q2: { q: `What does the dot mean in CoCl₂·6H₂O?`, opts: [`Multiply everything by 6`, `The water is a liquid`, `It's a decimal point`, `There are 6 H₂O for each CoCl₂`] }
  },
  guide: {
    objetivo: `El alumno determina la fórmula de un hidrato con datos de calentamiento y analiza el error más común del experimento.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Tener un video del sulfato de cobre que cambia de azul a blanco. No se hace en casa.`, `Repasar fórmulas empíricas (CHEM-09.05): es el mismo método.`],
    demo: `Pide que toque una pared de su casa y la describa. No digas que contiene agua.`,
    errores: [[`«El hidrato está mojado.»`, `"Did the wall feel wet?"`], [`«Uso la masa inicial para los moles de sal.»`, `"Which part of the 4.99 g is really CuSO₄?"`], [`«El punto es multiplicar.»`, `"Does the molar mass of water multiply the salt or add to it?"`]],
    A: `Tabla de cuatro renglones: antes, después, agua, moles. Un solo cálculo por renglón.`,
    B: `Análisis de error (calentar poco o de más), porcentaje de error y nombres con prefijos griegos.`,
    nota: `Tema de 0.5 sesión: cierra la unidad; se puede sumar un repaso mixto del mapa del mol.`,
    codes: [[`E05`, `usar la masa antes de calentar`], [`E06`, `multiplicar por el agua`], [`E08`, `saltarse el paso a moles`]]
  },
  key: {
    hook: `<b>A</b>. Gypsum is CaSO₄·2H₂O. In a fire, the heat goes into releasing that water as steam, and the board stays near 100 °C until the water is gone. It gives people time to get out.`,
    p1: `208.23; 2 × 18.02 = 36.04; 244.27 g/mol.`,
    p2: `36.04 ÷ 172.19 × 100 = 20.9%: about a fifth of the board is water.`,
    p3: `a) Water: 5.00 − 2.44 = 2.56 g; ÷ 18.02 = 0.142 mol. MgSO₄: 2.44 ÷ 120.38 = 0.0203 mol. b) 0.142 ÷ 0.0203 = 7.0, so MgSO₄·7H₂O.`,
    transfer: `Claim: x will be too low. Evidence: some water is still in the solid, so the "after" mass is too high and the water lost looks smaller. Reasoning: x is moles of water divided by moles of dry salt. The top number gets smaller and the bottom one gets bigger, so the ratio drops. To fix it: heat and weigh again until the mass stops changing.`,
    x1: `<b>B</b>: (10.0 − 6.4) ÷ 10.0 × 100 = 36%.`,
    x2: `<b>D</b>: six water molecules for each CoCl₂ in the crystal.`
  }
}
);
}
