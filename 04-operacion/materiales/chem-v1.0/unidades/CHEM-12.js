/* Forth: kits v1.0, unidad CHEM-12 Stoichiometry. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', OX = '#c97f6a', NI = '#7fa9b8', LT = '#e3e8dc', CR = '#f3e6db';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const wide = n => `<span class="blank" style="min-width:${n}px"></span>`;
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,16vw)">${s}</span>`;
const at = (x, y, r, f, s = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="1.6"/>${s ? `<text x="${x}" y="${(y + r * .36).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${(r * 1.05).toFixed(1)}" font-weight="800" fill="${DK}">${s}</text>` : ''}`;
const N2 = (x, y) => at(x - 7, y, 8.5, NI, 'N') + at(x + 7, y, 8.5, NI, 'N');
const H2 = (x, y) => at(x - 5, y, 6, '#ffffff', 'H') + at(x + 5, y, 6, '#ffffff', 'H');
const NH3 = (x, y) => at(x - 9, y + 6, 5.5, '#ffffff', 'H') + at(x + 9, y + 6, 5.5, '#ffffff', 'H') + at(x, y - 10, 5.5, '#ffffff', 'H') + at(x, y, 8.5, NI, 'N');

window.ART = Object.assign(window.ART || {}, {
  stoveflame: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A pot on a gas stove with a row of small blue flames">
    <path d="M84 24H216V84q0 10-10 10H94q-10 0-10-10Z" fill="${W}" stroke="${F}" stroke-width="3.500"/><path d="M76 24H224" stroke="${F}" stroke-width="6" stroke-linecap="round"/><path d="M84 44H60M216 44h24" stroke="${F}" stroke-width="8" stroke-linecap="round"/><path d="M130 14q20-14 40 0" fill="none" stroke="${F}" stroke-width="4"/>
    ${[96, 114, 132, 150, 168, 186, 204].map(x => `<path d="M${x} 99q9 11 0 21q-9-10 0-21Z" fill="#6f9fc4" stroke="${F}" stroke-width="1.500"/>`).join('')}
    <path d="M70 98h12M218 98h12" stroke="${F}" stroke-width="5"/><rect x="84" y="120" width="132" height="9" rx="3" fill="${F}"/><path d="M20 129H280V156H20Z" fill="#8d9a94" stroke="${F}" stroke-width="3"/>${[60, 100, 200, 240].map(x => `<circle cx="${x}" cy="143" r="7.500" fill="${F}"/><path d="M${x} 143v-6" stroke="${W}" stroke-width="2"/>`).join('')}</svg>`,

  ratioplate: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 176" role="img" aria-label="N2 plus 3 H2 yields 2 NH3, shown with molecules, and the mole ratios 1 to 3 to 2">
    <rect x="4" y="6" width="100" height="92" rx="8" fill="${LT}"/><rect x="134" y="6" width="120" height="92" rx="8" fill="${LT}"/><rect x="316" y="6" width="120" height="92" rx="8" fill="${CR}"/>
    ${N2(54, 40)}${H2(166, 30)}${H2(222, 30)}${H2(194, 52)}${NH3(350, 42)}${NH3(400, 42)}${T(119, 48, '+', 'text-anchor="middle" font-size="20" font-weight="800"')}<path d="M264 42h40m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/>
    ${T(54, 86, '1 N₂', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(194, 86, '3 H₂', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(376, 86, '2 NH₃', 'text-anchor="middle" font-weight="800" font-size="16"')}
    ${[[54, '1 mol'], [194, '3 mol'], [376, '2 mol']].map(([x, t]) => T(x, 122, t, 'text-anchor="middle" font-weight="700" font-size="14.5"')).join('')}${[[54, '5 mol'], [194, '15 mol'], [376, '10 mol']].map(([x, t]) => T(x, 146, t, 'text-anchor="middle" font-weight="700" font-size="14.5"')).join('')}
    <path d="M4 129H436" stroke="${S}" stroke-width="1.500"/>${T(220, 170, 'Multiply everything by the same number: the ratio stays 1 : 3 : 2.', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  gaspump: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A gas pump next to a one gallon can, and a scale with a question mark">
    <path d="M24 14H94V148H24Z" fill="${C}" stroke="${F}" stroke-width="3.500"/><rect x="34" y="24" width="50" height="34" rx="3" fill="${W}" stroke="${F}" stroke-width="2.500"/>${T(59, 46, '1 gal', 'text-anchor="middle" font-weight="800" font-size="14"')}<path d="M14 148H104" stroke="${F}" stroke-width="6" stroke-linecap="round"/><path d="M94 70h12q8 0 8 8v40q0 12 10 12t10-12V54l-12-12" fill="none" stroke="${F}" stroke-width="4.500" stroke-linecap="round"/><path d="M34 72h50M34 82h50" stroke="${F}" stroke-width="2.500"/>
    <path d="M160 62h40l14 14v66h-54Z" fill="#c9594a" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M168 62v-12h22v12M204 66l12-12" fill="none" stroke="${F}" stroke-width="4.500"/><path d="M170 86l34 42M204 86l-34 42" stroke="${F}" stroke-width="2.500"/>
    <path d="M230 92H294L288 104H236Z" fill="${W}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M262 104v8" stroke="${F}" stroke-width="8"/><rect x="232" y="112" width="60" height="34" rx="5" fill="${F}"/>${T(262, 134, '? kg', `text-anchor="middle" font-weight="800" font-size="15" fill="${IV}"`)}${T(262, 80, 'CO₂', 'text-anchor="middle" font-weight="800" font-size="17"')}</svg>`,

  massroad: ({ T, F, C, S, W }) => {
    const b = (x, y, f, t, a, c) => `<rect x="${x}" y="${y}" width="120" height="46" rx="8" fill="${f}"/>${T(x + 60, y + (c ? 21 : 28), a, `text-anchor="middle" font-weight="800" font-size="15" fill="${t}"`)}${T(x + 60, y + 38, c, `text-anchor="middle" font-weight="500" font-size="12.5" fill="${t}"`)}`;
    return `<svg viewBox="0 0 440 172" role="img" aria-label="Grams of A divide by molar mass to get moles of A, use the mole ratio to get moles of B, then multiply by molar mass to get grams of B">
      ${b(8, 112, LT, FO, 'grams of A', 'what you have')}${b(8, 18, FO, IV, 'moles of A', '')}${b(312, 18, FO, IV, 'moles of B', '')}${b(312, 112, CR, FO, 'grams of B', 'what you want')}
      <path d="M68 108V68m-7 10l7-10 7 10M132 41H308m-11-7l11 7-11 7M372 68v40m-7-10l7 10 7-10" fill="none" stroke="${C}" stroke-width="3.500"/>
      ${T(82, 93, '÷ molar mass of A', 'font-weight="600" font-size="13"')}${T(358, 93, '× molar mass of B', 'text-anchor="end" font-weight="600" font-size="13"')}${T(220, 30, '× mole ratio', 'text-anchor="middle" font-weight="700" font-size="14.5"')}${T(220, 62, 'from the balanced equation', 'text-anchor="middle" font-weight="500" font-size="12"')}
      ${T(220, 140, 'No shortcut', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(220, 156, 'from grams to grams', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  },

  bakery: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="Eight eggs in a carton and two bags of flour next to a mixing bowl">
    <path d="M6 132H294" stroke="${F}" stroke-width="4"/><path d="M12 104H124l-7 26H19Z" fill="#8d9a94" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${[0, 1, 2, 3].map(i => `<ellipse cx="${29 + i * 26}" cy="82" rx="10" ry="13" fill="#f2dcc4" stroke="${F}" stroke-width="2.200"/>`).join('')}${[0, 1, 2, 3].map(i => `<ellipse cx="${29 + i * 26}" cy="98" rx="11" ry="14" fill="#f7e8d6" stroke="${F}" stroke-width="2.400"/>`).join('')}<path d="M12 104H124l-3 10H15Z" fill="#a3aea8" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>
    ${[142, 184].map(x => `<path d="M${x} 62q18-8 36 0l3 70h-42Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 1} 62l4-10h26l4 10" fill="#efe9dd" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>${T(x + 18, 98, 'flour', 'text-anchor="middle" font-weight="700" font-size="11.5"')}${T(x + 18, 114, '3 cups', 'text-anchor="middle" font-weight="500" font-size="9.5"')}`).join('')}
    <path d="M232 92H292q0 32-20 40H252q-20-8-20-40Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M268 92L284 44" stroke="${F}" stroke-width="4" stroke-linecap="round"/><path d="M264 92q-6-26 6-32 10 8 4 32" fill="none" stroke="${F}" stroke-width="2"/></svg>`,

  limitbox: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 172" role="img" aria-label="Before: 3 N2 and 6 H2. After: 4 NH3 and 1 N2 left over. The hydrogen runs out first">
    <rect x="4" y="22" width="170" height="106" rx="8" fill="${LT}"/><rect x="266" y="22" width="170" height="106" rx="8" fill="${CR}"/>${T(89, 14, 'before', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(351, 14, 'after', 'text-anchor="middle" font-weight="700" font-size="14"')}
    ${N2(36, 48)}${N2(94, 76)}${N2(40, 106)}${H2(82, 40)}${H2(130, 48)}${H2(48, 76)}${H2(146, 78)}${H2(88, 110)}${H2(136, 110)}
    <path d="M184 76h70m-11-8l11 8-11 8" fill="none" stroke="${F}" stroke-width="3.400"/>${T(219, 58, 'N₂ + 3 H₂', 'text-anchor="middle" font-weight="600" font-size="12.5"')}${T(219, 102, '→ 2 NH₃', 'text-anchor="middle" font-weight="600" font-size="12.5"')}
    ${NH3(298, 52)}${NH3(352, 56)}${NH3(300, 102)}${NH3(356, 106)}${N2(408, 76)}
    ${T(89, 148, '3 N₂ and 6 H₂', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(351, 148, '4 NH₃ and 1 N₂ left', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(220, 168, 'H₂ runs out first: it is the limiting reactant.', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  cookies: ({ T, F, C, S, W }) => {
    const ck = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#d9a566" stroke="${F}" stroke-width="2.300"/>${[[-5, -4], [4, -6], [0, 3], [6, 4], [-6, 6]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2" fill="#5b3a22"/>`).join('')}`;
    let g = ''; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) if (r * 6 + k < 21) g += ck(28 + k * 31, 30 + r * 33);
    return `<svg viewBox="0 0 300 160" role="img" aria-label="A tray with 21 cookies and a recipe card that says makes 24"><rect x="6" y="8" width="198" height="142" rx="8" fill="#8d9a94" stroke="${F}" stroke-width="3.500"/>${g}
      <g transform="rotate(4 254 70)"><rect x="216" y="22" width="76" height="92" rx="5" fill="${W}" stroke="${F}" stroke-width="2.800"/>${T(254, 42, 'Recipe', 'text-anchor="middle" font-weight="800" font-size="13"')}<path d="M226 52h56M226 60h56M226 68h40" stroke="#8d9a94" stroke-width="2.500"/>${T(254, 88, 'Makes', 'text-anchor="middle" font-weight="600" font-size="12"')}${T(254, 106, '24', 'text-anchor="middle" font-weight="800" font-size="17"')}</g></svg>`;
  },

  yieldbars: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 160" role="img" aria-label="Theoretical yield 28.0 grams, from the calculation. Actual yield 25.2 grams, from the balance. Percent yield 90.0 percent">
    ${T(4, 26, 'theoretical', 'font-weight="700" font-size="13.5"')}${T(4, 43, 'from the equation', 'font-weight="500" font-size="11.5"')}<rect x="120" y="10" width="312" height="38" rx="6" fill="${FO}"/>${T(276, 35, '28.0 g', `text-anchor="middle" font-weight="800" font-size="16" fill="${IV}"`)}
    ${T(4, 82, 'actual', 'font-weight="700" font-size="13.5"')}${T(4, 99, 'from the balance', 'font-weight="500" font-size="11.5"')}<rect x="120" y="66" width="312" height="38" rx="6" fill="${W}" stroke="${F}" stroke-width="2" stroke-dasharray="6 5"/><rect x="120" y="66" width="281" height="38" rx="6" fill="${C}"/>${T(260, 91, '25.2 g', 'text-anchor="middle" font-weight="800" font-size="16"')}
    <path d="M416 110v12H340" fill="none" stroke="${F}" stroke-width="1.800"/>${T(334, 127, 'lost along the way', 'text-anchor="end" font-weight="500" font-size="12.5"')}${T(220, 152, '25.2 ÷ 28.0 × 100 = 90.0%', 'text-anchor="middle" font-weight="800" font-size="16"')}</svg>`,

  airbag: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="An inflated airbag in front of a crash test dummy in a car seat, with a stopwatch">
    <path d="M8 146H292" stroke="${F}" stroke-width="4"/><path d="M210 146V64q0-14 14-14t14 14v50h-4v32Z" fill="#8d9a94" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M146 122h66v24h-66Z" fill="#8d9a94" stroke="${F}" stroke-width="3"/>
    <circle cx="186" cy="44" r="16" fill="#eba04a" stroke="${F}" stroke-width="3"/><path d="M186 28v32M170 44h32" stroke="${F}" stroke-width="2"/><path d="M172 66q20-8 34 4l2 52h-38Z" fill="#eba04a" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M174 78L128 92" stroke="${F}" stroke-width="11" stroke-linecap="round"/><path d="M174 78L128 92" stroke="#eba04a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="122" cy="68" rx="38" ry="46" fill="${W}" stroke="${F}" stroke-width="3.500"/><path d="M104 40q-10 26 0 56M122 32v72" fill="none" stroke="${S}" stroke-width="2.500"/><path d="M84 74L56 86M56 66v44" stroke="${F}" stroke-width="7" stroke-linecap="round"/><path d="M8 100h40l10 46" fill="none" stroke="${F}" stroke-width="4"/>
    <circle cx="262" cy="34" r="20" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M262 34V20M262 34l8 5M262 14v-6M255 6h14" stroke="${F}" stroke-width="3" stroke-linecap="round"/></svg>`,

  stoichhub: ({ T, F, C, S, W }) => {
    const b = (x, y, w, f, a, c, t = FO) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="7" fill="${f}"/>${T(x + w / 2, y + 17, a, `text-anchor="middle" font-weight="700" font-size="13" fill="${t}"`)}${T(x + w / 2, y + 33, c, `text-anchor="middle" font-weight="500" font-size="11.5" fill="${t}"`)}`;
    const col = (x, f) => b(x, 6, 112, f, 'mass', 'g and g/mol') + b(x, 64, 112, f, 'solution', 'M × V (liters)') + b(x, 122, 112, f, 'gas at STP', '22.4 L per mole');
    return `<svg viewBox="0 0 440 168" role="img" aria-label="Mass, solution volume or gas volume of A become moles of A; the mole ratio gives moles of B; then moles of B become mass, solution volume or gas volume">
      ${col(2, LT)}${col(326, CR)}<rect x="138" y="58" width="60" height="52" rx="8" fill="${FO}"/><rect x="242" y="58" width="60" height="52" rx="8" fill="${FO}"/>
      ${T(168, 80, 'moles', `text-anchor="middle" font-weight="800" font-size="13.5" fill="${IV}"`)}${T(168, 98, 'of A', `text-anchor="middle" font-weight="700" font-size="13" fill="${IV}"`)}${T(272, 80, 'moles', `text-anchor="middle" font-weight="800" font-size="13.5" fill="${IV}"`)}${T(272, 98, 'of B', `text-anchor="middle" font-weight="700" font-size="13" fill="${IV}"`)}
      <path d="M116 28l24 26M116 84h18M116 140l24-26M202 84h34m-9-6l9 6-9 6M306 54l18-24M306 84h16M306 114l18 24" fill="none" stroke="${C}" stroke-width="3"/>${T(220, 46, 'ratio', 'text-anchor="middle" font-weight="700" font-size="13.5"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-12.01 ===================== */
{
  code: `CHEM-12.01`, titleEs: `¿Cuánto aire necesita la estufa?`,
  hook: {
    q: `How much air does a gas stove need to burn one liter of gas?`, isNew: true, context: `Food & drinks`, art: `stoveflame`,
    intro: `Turn on a gas burner and you see small blue flames. The gas comes through a pipe, but it can't burn alone: it needs something from the air in the kitchen.`,
    notice: `Look at a flame in a video, a candle for example. Write what it needs to keep burning.`,
    wonder: `Write one question you have about fuel and air.`,
    predictQ: `For each liter of gas (methane), about how many liters of air does it use?`,
    options: [`Less than 1 liter`, `About 2 liters`, `About 10 liters`],
    leads: `Mole ratios from an equation`
  },
  notes: {
    subtitle: `Mole ratios`,
    idea: `The coefficients in a balanced equation are a recipe in moles. They tell you how much of one substance goes with another.`,
    diagram: { art: `ratioplate` },
    law: { title: `How to use the ratio`, html: `<p style="${LAW}">have × (want ÷ have)</p><p style="font-size:13.500px">In N₂ + 3 H₂ → 2 NH₃, from H₂ to NH₃:</p><p style="font-size:14px;margin-top:4px"><b>mol H₂ × (2 mol NH₃ ÷ 3 mol H₂)</b></p><p class="small" style="margin-top:6px">What you have goes on the bottom, so it cancels.</p>` },
    words: [[`coefficient`, `number in front of a formula`], [`mole ratio`, `two coefficients compared`], [`reactant`, `what you start with`], [`product`, `what forms`]],
    example: {
      q: `4 Fe + 3 O₂ → 2 Fe₂O₃. How many moles of O₂ react with 6.0 mol of Fe?`,
      steps: [`Asked for: moles of O₂.`, `6.0 mol of Fe. Coefficients: Fe 4, O₂ 3.`, `Have Fe, want O₂: use 3 mol O₂ ÷ 4 mol Fe.`, `6.0 × 3 ÷ 4`, `<b>4.5 mol of O₂</b>`, `Less O₂ than Fe, as in the equation: 3 is less than 4.`, `Upside down it gives 8.0: more O₂ than Fe, so it can't be right.`]
    },
    watch: `The ratio is in <b>moles</b>, not in grams. <span class="tag c">E06</span> Balance first: with wrong coefficients, every ratio is wrong. <span class="tag c">E08</span> Moles don't have to match: 4 can become 2. <span class="tag c">E02</span>`,
    say: [`For every ___ moles of ___, there are ___ moles of…`, `I put ___ on the bottom so it cancels.`]
  },
  practice: {
    subtitle: `Reading the recipe`,
    p1: { q: `2 H₂ + O₂ → 2 H₂O. How much O₂ reacts with 4.0 mol of H₂?`, fill: `Ratio: ___ mol O₂ ÷ ___ mol H₂<br>4.0 × ___ ÷ ___<br>= ___ mol of O₂` },
    p2: { q: `2 Al + 3 Cl₂ → 2 AlCl₃. How many moles of Cl₂ do you need for 5.0 mol of Al?`, hint: `will it be more or less than 5.0?` },
    p3: { q: `C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Complete the table, in moles.`, tag: `Table`, table: { head: [`C₃H₈`, `O₂`, `CO₂`, `H₂O`], rows: [[`1.0`, `___`, `___`, `___`], [`2.0`, `___`, `___`, `___`], [`___`, `2.5`, `___`, `___`]] }, parts: [] },
    transfer: { title: `feeding the plants`, q: `A factory makes ammonia for fertilizer: N₂ + 3 H₂ → 2 NH₃. It receives 900. mol of N₂ every minute. What should the engineers plan for?`, cols: [[`H₂ needed`, `In moles per minute`], [`NH₃ made`, `In moles per minute`], [`If H₂ is cut in half`, `What happens to the NH₃?`]] }
  },
  exit: {
    q1: { q: `2 H₂O₂ → 2 H₂O + O₂. How many moles of O₂ form from 6.0 mol of H₂O₂?`, opts: [`12 mol`, `6.0 mol`, `3.0 mol`, `2.0 mol`], inline: true, because: true },
    q2: { q: `In 4 Fe + 3 O₂ → 2 Fe₂O₃, the ratio of O₂ to Fe₂O₃ is…`, opts: [`3 : 2`, `4 : 3`, `2 : 3`, `4 : 2`], inline: true }
  },
  guide: {
    objetivo: `El alumno obtiene razones molares de una ecuación balanceada y las usa para pasar de moles de una sustancia a moles de otra.`,
    antes: [`Repasar balanceo (CHEM-10.02) y proporciones (MATH-02).`, `Tener un video de una estufa de gas encendida.`, `Preparar fichas o dibujos de moléculas para armar la «receta».`],
    demo: `Muestra el video de la llama azul. Pregunta qué entra a la llama además del gas.`,
    errores: [[`«Si entran 4 moles, salen 4.»`, `"What is conserved: moles or atoms?"`], [`«La razón es en gramos.»`, `"Do one egg and one cup of flour have the same mass?"`], [`«Da igual cuál va arriba.»`, `"Do the units cancel that way?"`]],
    A: `Empezar con recetas de cocina y diagramas de moléculas; después, la razón con unidades de dos colores.`,
    B: `Razones entre dos productos, volúmenes de gases a la misma T y P, y resolver el hook con 21% de oxígeno.`,
    codes: [[`E03`, `invertir la razón molar`], [`E08`, `no balancear antes`], [`E06`, `usar la razón con gramos`]]
  },
  key: {
    hook: `<b>C</b>. CH₄ + 2 O₂ → CO₂ + 2 H₂O: each liter of methane needs 2 liters of oxygen. But only about 21% of air is oxygen, so it takes 2 ÷ 0.21, almost 10 liters of air. That's why kitchens need ventilation.`,
    p1: `1 mol O₂ ÷ 2 mol H₂; 4.0 × 1 ÷ 2 = 2.0 mol of O₂.`,
    p2: `5.0 × 3 ÷ 2 = 7.5 mol of Cl₂.`,
    p3: `1.0, 5.0, 3.0, 4.0 · 2.0, 10., 6.0, 8.0 · 0.50, 2.5, 1.5, 2.0.`,
    transfer: `H₂ needed: 900. × 3 = 2,700 mol per minute. NH₃ made: 900. × 2 = 1,800 mol per minute. If H₂ is cut in half (1,350 mol), only 1,350 × 2 ÷ 3 = 900 mol of NH₃ form, half as much, and N₂ is left over.`,
    x1: `<b>C</b>: 6.0 × 1 ÷ 2 = 3.0 mol.`,
    x2: `<b>A</b>: the coefficients are 3 and 2.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== CHEM-12.02 ===================== */
{
  code: `CHEM-12.02`, titleEs: `¿Cuánto CO₂ sale de un galón de gasolina?`,
  hook: {
    q: `How much CO₂ does a car make from one gallon of gas?`, isNew: true, context: `Everyday`, art: `gaspump`,
    intro: `A gallon of gasoline has a mass of about 3 kilograms. You pour it in, you drive, and the tank ends up empty. The gasoline went somewhere.`,
    notice: `Find out how many gallons fit in a car's tank, yours or someone else's. Write the number.`,
    wonder: `Write one question you have about what comes out of an engine.`,
    predictQ: `What is the mass of the CO₂ from that gallon?`,
    options: [`Almost 9 kilograms`, `About 3 kilograms, like the gasoline`, `Less than 1 kilogram, because gases are light`],
    leads: `Mass-to-mass stoichiometry`
  },
  notes: {
    subtitle: `Mass–mass stoichiometry`,
    idea: `The balanced equation speaks in moles, and the balance speaks in grams. To go from grams to grams, you always pass through moles.`,
    diagram: { art: `massroad` },
    law: { title: `Four steps`, html: `<p style="font-size:14px;margin-top:6px"><b>1.</b> Balance the equation.<br><b>2.</b> Grams of A → moles of A.<br><b>3.</b> Moles of A → moles of B, with the ratio.<br><b>4.</b> Moles of B → grams of B.</p><p class="small" style="margin-top:6px">If the problem gives or asks for moles, skip that step.</p>` },
    words: [[`stoichiometry`, `calculating amounts in a reaction`], [`given`, `the amount you know`], [`molar mass`, `grams in one mole`], [`excess`, `more than enough`]],
    example: {
      q: `2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O. How many grams of CO₂ come from 100. g of octane, C₈H₁₈ (114.26 g/mol)?`,
      steps: [`Asked for: grams of CO₂.`, `100. g of C₈H₁₈; CO₂ is 44.01 g/mol; the ratio is 16 : 2.`, `Grams → moles → moles → grams.`, `100. ÷ 114.26 = 0.8752 mol; × 16 ÷ 2 = 7.002 mol; × 44.01`, `<b>308 g of CO₂</b>`, `More than 100 g: the extra mass is oxygen from the air.`, `That's why a gallon, about 2.8 kg, makes almost 9 kg of CO₂.`]
    },
    watch: `Never multiply grams by the mole ratio. <span class="tag c">E08</span> Use each molar mass without its coefficient: CO₂ is 44.01 g/mol, not 16 × 44.01. <span class="tag c">E06</span> Round only at the end. <span class="tag c">E03</span>`,
    say: [`First I change grams to moles, because the equation…`, `The ratio of ___ to ___ is…`]
  },
  practice: {
    subtitle: `Grams to grams`,
    p1: { q: `2 Mg + O₂ → 2 MgO. How many grams of MgO (40.31 g/mol) form from 4.86 g of Mg (24.31 g/mol)?`, fill: `Moles of Mg: 4.86 ÷ 24.31 = ___<br>Moles of MgO: ___<br>Grams of MgO: ___` },
    p2: { q: `CaCO₃ → CaO + CO₂. How many grams of CaO (56.08 g/mol) come from 50.0 g of CaCO₃ (100.09 g/mol)?`, hint: `the ratio is 1 : 1, but the molar masses are different.` },
    p3: { q: `C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. A grill tank:`, table: { head: [`Data`, `Value`], rows: [[`Propane, C₃H₈`, `9.00 kg`], [`M of C₃H₈`, `44.11 g/mol`], [`M of CO₂`, `44.01 g/mol`]] }, parts: [`a) How many moles of propane are in the tank?`, `b) How many kilograms of CO₂ does a full tank make?`] },
    transfer: { title: `clean air for an astronaut`, q: `One person breathes out about 1.00 kg of CO₂ a day. Some spacecraft remove it with lithium hydroxide: 2 LiOH + CO₂ → Li₂CO₃ + H₂O. How much LiOH (23.95 g/mol) is needed per person per day?`, cols: [[`Moles of CO₂`, `44.01 g/mol`], [`Moles of LiOH`, `Mole ratio`], [`Mass of LiOH`, `In grams, then kg`]] }
  },
  exit: {
    q1: { q: `You know the grams of A and want the grams of B. What do you do first?`, opts: [`Multiply by the mole ratio`, `Divide by the molar mass of A`, `Divide by the molar mass of B`, `Subtract the masses`], because: true },
    q2: { q: `2 H₂ + O₂ → 2 H₂O. How many grams of water form from 4.04 g of H₂ (2.02 g/mol)?`, opts: [`4.04 g`, `18.0 g`, `36.0 g`, `72.1 g`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de gramos a gramos pasando por moles y revisa si el resultado es lógico.`,
    antes: [`Repasar masa molar (CHEM-09.02) y razones molares (CHEM-12.01).`, `Tener la calculadora y la tabla periódica que usa en su escuela.`, `Dejar a la vista el mapa de cuatro pasos.`],
    demo: `Muestra el dibujo de la bomba de gasolina y pide una estimación en kilogramos antes de calcular.`,
    errores: [[`«Un gas no puede pesar tanto.»`, `"Where did the oxygen in CO₂ come from? Was it in the tank?"`], [`«Multiplico los gramos por la razón.»`, `"What unit are the coefficients in?"`], [`«Uso 2 × 24.31 porque hay 2 Mg.»`, `"What does the molar mass of one mole say?"`]],
    A: `Mapa impreso con una casilla por paso. Primero solo mol a masa y masa a mol; al final, el camino completo.`,
    B: `Un solo renglón con factores de conversión, kilogramos y reacciones con impurezas.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E08`, `saltar el paso a moles`], [`E03`, `invertir la razón molar`], [`E06`, `multiplicar la masa molar por el coeficiente`]]
  },
  key: {
    hook: `<b>A</b>. Gasoline is mostly carbon and hydrogen. When it burns, each carbon atom joins two oxygen atoms from the air, and oxygen is heavy. About 2.8 kg of gasoline make almost 9 kg of CO₂.`,
    p1: `0.200 mol; 0.200 mol (ratio 2 : 2); 0.200 × 40.31 = 8.06 g.`,
    p2: `50.0 ÷ 100.09 = 0.4996 mol; × 1; × 56.08 = 28.0 g of CaO.`,
    p3: `a) 9,000 ÷ 44.11 = 204 mol. b) 204.0 × 3 = 612.1 mol of CO₂; × 44.01 = 26,900 g = 26.9 kg.`,
    transfer: `Moles of CO₂: 1,000 ÷ 44.01 = 22.7 mol. Moles of LiOH: 22.72 × 2 = 45.4 mol. Mass: 45.44 × 23.95 = 1,090 g, or 1.09 kg per person per day.`,
    x1: `<b>B</b>: grams to moles comes first, with the molar mass of A.`,
    x2: `<b>C</b>: 2.00 mol of H₂ make 2.00 mol of H₂O; × 18.02 = 36.0 g.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades en todos los pasos.`
  }
},

/* ===================== CHEM-12.03 ===================== */
{
  code: `CHEM-12.03`, titleEs: `¿Qué ingrediente se acaba primero?`,
  hook: {
    q: `How do bakers make sure they never run out of one ingredient?`, isNew: true, context: `Food & drinks`, art: `bakery`,
    intro: `A bakery makes hundreds of cakes a day. Too much flour takes up space, and too few eggs stop everything. Someone has to do the math before the oven is on.`,
    notice: `Look at a recipe with three or more ingredients. Write which one you would run out of first at home.`,
    wonder: `Write one question you have about recipes and reactions.`,
    predictQ: `One cake takes 2 eggs and 3 cups of flour. You have 8 eggs and 6 cups of flour. How many cakes can you make?`,
    options: [`4 cakes: there are enough eggs`, `2 cakes: the flour runs out`, `3 cakes: halfway between the two`],
    leads: `Limiting and excess reactants`
  },
  notes: {
    subtitle: `Limiting and excess reactants`,
    idea: `The reactant that runs out first is the limiting reactant. It decides how much product you get. The other one is in excess: some is left.`,
    diagram: { art: `limitbox` },
    law: { title: `How to find it`, html: `<p style="font-size:14px;margin-top:6px"><b>1.</b> Change each reactant to moles.<br><b>2.</b> Calculate the product each one could make.<br><b>3.</b> The <b>smaller</b> amount is the answer, and it shows which one is limiting.</p><p class="small" style="margin-top:6px">Excess left = what you had − what was used.</p>` },
    words: [[`limiting reactant`, `runs out first`], [`excess reactant`, `some of it is left over`], [`theoretical yield`, `the most product you can get`], [`leftover`, `what didn't react`]],
    example: {
      q: `N₂ + 3 H₂ → 2 NH₃. You have 56.0 g of N₂ (28.02 g/mol) and 10.1 g of H₂ (2.02 g/mol). Which one is limiting?`,
      steps: [`Asked for: the limiting reactant.`, `56.0 ÷ 28.02 = 2.00 mol of N₂; 10.1 ÷ 2.02 = 5.00 mol of H₂.`, `Find the NH₃ that each one could make.`, `N₂: 2.00 × 2 = 4.00 mol. H₂: 5.00 × 2 ÷ 3 = 3.33 mol.`, `<b>H₂ is limiting: 3.33 mol of NH₃ form</b>`, `There are more moles of H₂, but each N₂ needs 3 of them.`, `N₂ used: 5.00 ÷ 3 = 1.67 mol. Left: 0.33 mol.`]
    },
    watch: `The one with fewer grams isn't always limiting, and neither is the one with fewer moles: use the ratio. <span class="tag c">E06</span> Don't add the two amounts of product. <span class="tag c">E05</span>`,
    say: [`___ is limiting because it makes less…`, `There's ___ left over because…`]
  },
  practice: {
    subtitle: `What runs out first?`,
    p1: { q: `2 Al + 3 Cl₂ → 2 AlCl₃. You have 2.0 mol of Al and 2.0 mol of Cl₂.`, fill: `Al could make ___ mol of AlCl₃<br>Cl₂ could make ___ mol of AlCl₃<br>Limiting: ___` },
    p2: { q: `2 H₂ + O₂ → 2 H₂O. You have 10.0 g of H₂ (2.02 g/mol) and 64.0 g of O₂ (32.00 g/mol). Which one is limiting? How many moles of water form?`, hint: `change both to moles before you decide.` },
    p3: { q: `Zn + 2 HCl → ZnCl₂ + H₂. Three trials:`, table: { head: [`Trial`, `Zn (mol)`, `HCl (mol)`], rows: [[`1`, `0.10`, `0.30`], [`2`, `0.20`, `0.30`], [`3`, `0.30`, `0.60`]] }, parts: [`a) Which reactant is limiting in each trial?`, `b) How many moles of H₂ form in each one?`] },
    transfer: { title: `the volcano that stops`, q: `You mix 0.060 mol of baking soda with 0.083 mol of the acid in vinegar. They react 1 : 1 and make CO₂. When the fizz stops, you add more vinegar and nothing happens. Explain why, and say what would bring the fizz back.` }
  },
  exit: {
    q1: { q: `A + 2 B → C. You have 3 mol of A and 4 mol of B. Which one is limiting?`, opts: [`A, because there are fewer moles`, `B, because it runs out first`, `C, because it's the product`, `Neither one`], because: true },
    q2: { q: `At the end of a reaction, the excess reactant…`, opts: [`is all used up`, `turns into energy`, `makes extra product`, `is partly left over`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica el reactivo limitante, calcula el producto que se forma y cuánto sobra del reactivo en exceso.`,
    antes: [`Repasar gramos a moles y razones molares (CHEM-12.01 y 12.02).`, `Preparar una receta de dos ingredientes con números sencillos.`, `Tener fichas de dos colores para representar moléculas.`],
    demo: `Resuelve juntos la predicción del pastel con dibujos. No digas todavía «reactivo limitante».`,
    errores: [[`«Limita el que tiene menos gramos.»`, `"Does a small mass always mean few particles?"`], [`«Limita el que tiene menos moles.»`, `"How many does the recipe ask for?"`], [`«Sumo los dos productos.»`, `"Can you bake with eggs alone?"`]],
    A: `Diagramas de partículas: encerrar grupos completos hasta que uno se acabe. Después, dos cálculos en columnas.`,
    B: `Masa del exceso que sobra, tabla antes-cambio-después y problemas que empiezan en gramos.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `comparar gramos en lugar de moles`], [`E08`, `calcular con un solo reactivo`], [`E05`, `elegir el resultado mayor`]]
  },
  key: {
    hook: `<b>B</b>. The eggs are enough for 4 cakes, but the flour is enough for only 2. When the flour runs out, you stop, and 4 eggs are left. Flour is the limiting ingredient.`,
    p1: `2.0 mol; 1.3 mol (2.0 × 2 ÷ 3); Cl₂.`,
    p2: `H₂: 4.95 mol, enough for 4.95 mol of water. O₂: 2.00 mol, enough for 4.00 mol. O₂ is limiting and 4.00 mol of water form, even though there are more grams of O₂.`,
    p3: `a) 1: Zn. 2: HCl. 3: neither, both run out at the same time. b) 0.10 mol; 0.15 mol; 0.30 mol.`,
    transfer: `Claim: the fizz stops because the baking soda ran out. Evidence: they react 1 : 1, and there's less baking soda (0.060 mol) than acid (0.083 mol). Reasoning: baking soda is limiting and 0.023 mol of acid is left. More vinegar only adds to the excess. Adding baking soda brings the fizz back.`,
    x1: `<b>B</b>: 3 mol of A would need 6 mol of B, and there are only 4.`,
    x2: `<b>D</b>: part of it is left over.`
  }
},

/* ===================== CHEM-12.04 ===================== */
{
  code: `CHEM-12.04`, titleEs: `La receta dice 24 galletas y salen 21`,
  hook: {
    q: `The recipe says it makes 24 cookies. Why do you get 21?`, isNew: true, context: `Food & drinks`, art: `cookies`,
    intro: `You measured everything. You followed every step. The recipe promises 24 cookies, and there are 21 on the tray. It happens almost every time.`,
    notice: `Think of something you cooked or built. Write what was left on the tools, the bowl or the table.`,
    wonder: `Write one question you have about recipes that don't come out exact.`,
    predictQ: `What's the best explanation?`,
    options: [`Baking destroys some of the matter`, `The recipe has to be wrong`, `Some of the dough never became cookies`],
    leads: `Theoretical, actual and percent yield`
  },
  notes: {
    subtitle: `Percent yield`,
    idea: `The equation gives the most product you could get. In a real lab you almost always get less. Percent yield compares the two.`,
    diagram: { art: `yieldbars` },
    law: { title: `Percent yield`, html: `<p style="${LAW}">% yield = actual ÷ theoretical × 100</p><p style="font-size:13.500px"><b>Theoretical:</b> calculated with stoichiometry.<br><b>Actual:</b> measured on the balance.</p><p style="font-size:13px;margin-top:6px"><b>Why less?</b> Product stuck to the glass, side reactions, or a reaction that didn't finish.</p>` },
    words: [[`theoretical yield`, `the most you could get`], [`actual yield`, `what you really got`], [`percent yield`, `actual compared with theoretical`], [`side reaction`, `another reaction that uses reactants`]],
    example: {
      q: `CaCO₃ → CaO + CO₂. Heating 50.0 g of CaCO₃ gave 25.2 g of CaO. What is the percent yield?`,
      steps: [`Asked for: percent yield of CaO.`, `50.0 g of CaCO₃ (100.09 g/mol); actual: 25.2 g; CaO: 56.08 g/mol.`, `First the theoretical yield, then the percent.`, `50.0 ÷ 100.09 × 56.08 = 28.0 g; 25.2 ÷ 28.0 × 100`, `<b>90.0%</b>`, `The actual is less than the theoretical, so it's below 100%. OK.`, `Maybe part of the CaCO₃ didn't get hot enough to react.`]
    },
    watch: `Theoretical goes on the <b>bottom</b>. <span class="tag c">E03</span> The mass you started with isn't the theoretical yield: calculate it from the equation. <span class="tag c">E08</span> Over 100% isn't "great": the product is probably wet or impure. <span class="tag c">E05</span>`,
    say: [`The percent yield is below 100% because…`, `The theoretical yield comes from ___, and the actual…`]
  },
  practice: {
    subtitle: `Expected and real`,
    p1: { q: `A reaction should give 40.0 g of product, and you collect 32.0 g.`, fill: `Theoretical: ___ g<br>Actual: ___ g<br>Percent yield: ___ %` },
    p2: { q: `2 Mg + O₂ → 2 MgO. You burn 4.86 g of Mg (24.31 g/mol) and get 7.25 g of MgO (40.31 g/mol). What is the percent yield?`, hint: `calculate the grams of MgO you should get first.` },
    p3: { q: `Three students expect 5.00 g of the same product:`, table: { head: [`Student`, `Got (g)`], rows: [[`Ana`, `4.60`], [`Ben`, `4.10`], [`Cam`, `5.40`]] }, parts: [`a) Find each percent yield.`, `b) What probably happened to Cam's product?`] },
    transfer: { title: `making aspirin`, q: `A plant starts with 1,000. kg of salicylic acid (138.13 g/mol). Each mole can make one mole of aspirin (180.17 g/mol). They get 1,150 kg of aspirin.`, cols: [[`Theoretical yield`, `In kg`], [`Percent yield`, `Actual ÷ theoretical`], [`The rest`, `Two places it could go`]] }
  },
  exit: {
    q1: { q: `The theoretical yield is 20.0 g, and the actual yield is 15.0 g. The percent yield is…`, opts: [`75.0%`, `133%`, `5.00%`, `25.0%`], inline: true, because: true },
    q2: { q: `A student gets a percent yield of 112%. What is the most likely reason?`, opts: [`The reaction created matter`, `The product was still wet`, `Some product was spilled`, `The reaction didn't finish`] }
  },
  guide: {
    objetivo: `El alumno calcula el rendimiento porcentual a partir del rendimiento teórico y explica por qué casi siempre es menor de 100%.`,
    antes: [`Repasar problemas de masa a masa (CHEM-12.02).`, `Tener un ejemplo real de su laboratorio, si ya hizo una práctica.`, `Preparar una lista corta de causas de pérdida.`],
    demo: `Muestra el dibujo de la charola. Pide tres lugares donde pudo quedarse la masa.`,
    errores: [[`«Se destruyó materia.»`, `"If you weigh everything, even the bowl, is anything missing?"`], [`«Más de 100% es mejor.»`, `"Where would the extra mass come from?"`], [`«El teórico es la masa inicial.»`, `"Did you start with product or with reactant?"`]],
    A: `Empezar con galletas y puntos de un juego; después, problemas que ya dan el rendimiento teórico.`,
    B: `Combinar con reactivo limitante y calcular cuánto reactivo hace falta para obtener cierta masa real.`,
    codes: [[`E03`, `invertir la división`], [`E08`, `usar la masa inicial como teórico`], [`E05`, `aceptar más de 100% sin dudar`]]
  },
  key: {
    hook: `<b>C</b>. Some dough stays in the bowl and on the spoon, some gets eaten, and some cookies come out bigger. No matter was destroyed: it just didn't end up as cookies. 21 out of 24 is a yield of 87.5%.`,
    p1: `40.0 g; 32.0 g; 80.0%.`,
    p2: `Theoretical: 0.200 mol × 40.31 = 8.06 g. 7.25 ÷ 8.06 × 100 = 90.0%.`,
    p3: `a) Ana 92.0%, Ben 82.0%, Cam 108%. b) It was probably still wet, or it had something else mixed in. The reaction can't make more than the theoretical yield.`,
    transfer: `Theoretical yield: 1,000. × 180.17 ÷ 138.13 = 1,304 kg. Percent yield: 1,150 ÷ 1,304 × 100 = 88.2%. The rest: some acid didn't react, some became other products, and some aspirin stayed dissolved or was lost when it was filtered.`,
    x1: `<b>A</b>: 15.0 ÷ 20.0 × 100 = 75.0%.`,
    x2: `<b>B</b>: water adds mass that isn't product.`,
    note: `En este transfer se califica un punto por columna correcta y uno por no redondear antes de tiempo.`
  }
},

/* ===================== CHEM-12.05 ===================== */
{
  code: `CHEM-12.05`, titleEs: `¿Cómo se infla tan rápido una bolsa de aire?`,
  hook: {
    q: `How does an airbag fill up faster than you can blink?`, isNew: true, context: `Technology`, art: `airbag`,
    intro: `In a crash, an airbag has to be full in about 40 thousandths of a second. A blink takes at least twice as long. It would take you several minutes to blow it up.`,
    notice: `Watch a slow-motion video of an airbag test. Write two things that happen after it fills.`,
    wonder: `Write one question you have about how an airbag works.`,
    predictQ: `Where does the gas come from?`,
    options: [`A small pump pushes air in`, `A very fast reaction makes the gas`, `Air from inside the car rushes in`],
    leads: `Stoichiometry with solutions and gases`
  },
  notes: {
    subtitle: `Solution and gas stoichiometry`,
    idea: `Moles are the center of every problem. For a solution, moles come from M × V. For a gas at STP, from liters ÷ 22.4.`,
    diagram: { art: `stoichhub` },
    law: { title: `New ways to get moles`, html: `<p style="font-size:14px;margin-top:6px"><b>Solution:</b> n = M × V, with V in liters<br><b>Gas at STP:</b> n = V ÷ 22.4 L/mol</p><p style="font-size:13.500px;margin-top:8px"><b>Titration:</b> add a solution of known concentration until the reaction is just complete. Its moles tell you the moles of the other one.</p>` },
    words: [[`titration`, `finding a concentration by reaction`], [`equivalence point`, `reactants match exactly`], [`buret`, `glass tube that measures volume added`], [`STP`, `0 °C and 1 atm`]],
    example: {
      q: `HCl + NaOH → NaCl + H₂O. It takes 20.0 mL of 0.150 M NaOH to neutralize 25.0 mL of HCl. What is the molarity of the HCl?`,
      steps: [`Asked for: molarity of HCl.`, `NaOH: 0.150 M, 0.0200 L. HCl: 0.0250 L. Ratio 1 : 1.`, `M × V → moles → ratio → M = n ÷ V`, `0.150 × 0.0200 = 0.00300 mol; 0.00300 ÷ 0.0250`, `<b>0.120 M HCl</b>`, `More mL of HCl than of NaOH, so HCl is less concentrated. OK.`, `With H₂SO₄ the ratio would be 1 : 2, and the answer would change.`]
    },
    watch: `Change mL to L before M × V. <span class="tag c">E04</span> Don't use M₁V₁ = M₂V₂ in a reaction: it skips the mole ratio. <span class="tag c">E06</span> 22.4 L/mol works only for gases at STP. <span class="tag c">E06</span>`,
    say: [`I get moles from ___, because it's a…`, `At the equivalence point, the moles of ___ and ___…`]
  },
  practice: {
    subtitle: `Every road starts with moles`,
    p1: { q: `Zn + 2 HCl → ZnCl₂ + H₂. How many moles of Zn react with 0.50 L of 2.0 M HCl?`, fill: `HCl: ___ × ___ = ___<br>Ratio: 1 mol Zn ÷ ___ mol HCl<br>Moles of Zn: ___` },
    p2: { q: `Zn + 2 HCl → ZnCl₂ + H₂. How many liters of H₂ at STP come from 6.54 g of Zn (65.38 g/mol)?`, hint: `grams → moles → moles → liters.` },
    p3: { q: `5.00 mL of vinegar, titrated with 0.100 M NaOH (1 : 1):`, table: { head: [`Trial`, `NaOH (mL)`], rows: [[`1`, `41.8`], [`2`, `41.6`], [`3`, `41.7`]] }, parts: [`a) Find the average volume and the moles of NaOH.`, `b) What is the molarity of the acid in the vinegar?`] },
    transfer: { title: `inside the airbag`, q: `The first airbags used sodium azide: 2 NaN₃ → 2 Na + 3 N₂. One bag had about 130. g of NaN₃ (65.02 g/mol). How much gas did it make, measured at STP?`, cols: [[`Moles of NaN₃`, `From grams`], [`Moles of N₂`, `Mole ratio`], [`Liters of N₂`, `At STP`]] }
  },
  exit: {
    q1: { q: `How many moles are in 250. mL of 0.400 M solution?`, opts: [`100. mol`, `1.60 mol`, `0.625 mol`, `0.100 mol`], inline: true, because: true },
    q2: { q: `CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. How many liters of CO₂ at STP come from 0.50 mol of CaCO₃?`, opts: [`11 L`, `22 L`, `45 L`, `0.50 L`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve estequiometría con molaridad y con volumen de gas a STP, e interpreta una titulación sencilla.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar molaridad (CHEM-11.04) y volumen molar (CHEM-09.03).`, `Tener un video de una bolsa de aire en cámara lenta y otro de una titulación.`],
    demo: `Muestra el video de la bolsa de aire en cámara lenta. Pregunta de dónde sale tanto gas en tan poco tiempo.`,
    errores: [[`«Uso M₁V₁ = M₂V₂.»`, `"Did you add water, or is there a reaction?"`], [`«250 mL × 0.400 = 100 mol.»`, `"How many liters do you have? Is 100 moles reasonable?"`], [`«Siempre uso 22.4.»`, `"Is it a gas? Is it at STP?"`]],
    A: `El mapa con tres entradas: marcar primero cuál dato hay y solo después calcular.`,
    B: `Titulación con ácidos dipróticos y gases fuera de STP, como adelanto de CHEM-13.04.`,
    codes: [[`E04`, `mL sin pasar a litros`], [`E06`, `usar la ecuación de dilución en una reacción`], [`E08`, `olvidar la razón molar`]]
  },
  key: {
    hook: `<b>B</b>. A sensor sets off a very fast reaction inside the airbag. A small amount of solid turns into a large volume of gas, mostly nitrogen. The bag then lets the gas out through small holes, so it feels soft.`,
    p1: `2.0 × 0.50 = 1.0 mol; 2; 0.50 mol of Zn.`,
    p2: `6.54 ÷ 65.38 = 0.100 mol of Zn; 0.100 mol of H₂; × 22.4 = 2.24 L.`,
    p3: `a) 41.7 mL; 0.100 × 0.0417 = 0.00417 mol. b) 0.00417 ÷ 0.00500 = 0.834 M.`,
    transfer: `Moles of NaN₃: 130. ÷ 65.02 = 2.00 mol. Moles of N₂: 2.00 × 3 ÷ 2 = 3.00 mol. Liters: 3.00 × 22.4 = 67.2 L.`,
    x1: `<b>D</b>: 0.250 L × 0.400 M = 0.100 mol.`,
    x2: `<b>A</b>: 0.50 mol of CO₂ × 22.4 = 11 L.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Las bolsas actuales usan otros compuestos; la azida de sodio es tóxica y se menciona solo como dato histórico.`
  }
}
);
}
