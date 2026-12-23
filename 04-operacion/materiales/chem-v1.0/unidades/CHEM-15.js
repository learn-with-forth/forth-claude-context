/* Forth: kits v1.0, unidad CHEM-15 Reaction Rates and Equilibrium. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', RD = '#c9594a', BL = '#7fa9b8', YE = '#f0c85a';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const dot = (x, y, r, f, w = 1.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="${w}"/>`;
const vArrow = (x, y1, y2, c = CL, w = 3.2) => { const d = y2 > y1 ? -1 : 1; return `<path d="M${x} ${y1}V${y2}m-6 ${d * 9}l6 ${-d * 9} 6 ${d * 9}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
const EQ = (x, y, w = 30) => `<path d="M${x} ${y - 4}h${w}l-8-6M${x + w} ${y + 4}h-${w}l8 6" fill="none" stroke="${FO}" stroke-width="2.600" stroke-linejoin="round"/>`;

window.ART = Object.assign(window.ART || {}, {
  matchbox: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="An open box of matches surrounded by air, with none of them lit">
    <path d="M52 96L212 96 244 62H84Z" fill="${W}" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${72 + i * 24} 92l28-28" stroke="#e2c48f" stroke-width="7"/><path d="M${72 + i * 24} 92l28-28" stroke="${F}" stroke-width="1"/><ellipse cx="${102 + i * 24}" cy="62" rx="7" ry="6" transform="rotate(-45 ${102 + i * 24} 62)" fill="${RD}" stroke="${F}" stroke-width="2.200"/>`).join('')}
    <path d="M52 96H212V136H52Z" fill="${C}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M212 96L244 62V102L212 136Z" fill="#5d5049" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/>${T(132, 122, 'MATCHES', 'text-anchor="middle" font-weight="800" font-size="16" fill="#ffffff"')}
    ${[[26, 34], [78, 22], [140, 26], [204, 18], [272, 40], [280, 112], [24, 98]].map(([x, y]) => dot(x - 6, y, 7, '#e8b3a4') + dot(x + 6, y, 7, '#e8b3a4')).join('')}${T(272, 20, 'O₂', 'text-anchor="middle" font-weight="700" font-size="13"')}</svg>`,

  eacurve: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 190" role="img" aria-label="Energy diagram: reactants at 50 kilojoules, the peak at 130 and products at 20; the activation energy is 80 and delta H is minus 30">
    <path d="M50 8V166H432" fill="none" stroke="${F}" stroke-width="3"/>${T(14, 90, 'energy (kJ)', 'text-anchor="middle" font-weight="600" font-size="12.5" transform="rotate(-90 14 90)"')}
    ${[[130, 28], [50, 112], [20, 143]].map(([v, y]) => `<path d="M46 ${y}h8" stroke="${F}" stroke-width="2.500"/>${T(43, y + 4.500, v, 'text-anchor="end" font-weight="700" font-size="12.5"')}`).join('')}
    <path d="M56 112H130C176 112 172 28 218 28S262 143 310 143H420" fill="none" stroke="${C}" stroke-width="4"/><path d="M130 112H400M218 28H330" stroke="${F}" stroke-width="1.400" stroke-dasharray="4 4"/>
    ${T(94, 104, 'reactants', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(366, 160, 'products', 'text-anchor="middle" font-weight="700" font-size="13"')}
    ${vArrow(218, 111, 34, F, 3.2)}${T(225, 74, 'Eₐ', 'font-weight="800" font-size="14"')}${T(225, 91, '= 80', 'font-weight="800" font-size="13"')}${vArrow(386, 113, 140, F, 3.2)}${T(378, 131, 'ΔH = −30', 'text-anchor="end" font-weight="800" font-size="13.5"')}
    ${T(338, 26, 'transition state:', 'font-weight="700" font-size="12.5"')}${T(338, 42, 'the hardest point', 'font-weight="500" font-size="12"')}${T(242, 184, 'progress of the reaction', 'text-anchor="middle" font-weight="600" font-size="12.5"')}</svg>`,

  fridgecounter: ({ T, F, C, S, W }) => {
    const berry = (x, y, m) => `<path d="M${x} ${y + 16}q-15-9-12-22 12-9 24 0 3 13-12 22Z" fill="${RD}" stroke="${F}" stroke-width="2"/><path d="M${x - 8} ${y - 8}l8 5 8-5-4-5h-8Z" fill="#7c9a5c" stroke="${F}" stroke-width="1.500"/>${m ? `<path d="M${x - 8} ${y + 2}q4-8 9-3t5 7q-4 5-8 3-6 0-6-7Z" fill="#dfe6da" stroke="${F}" stroke-width="1.300"/>` : `<path d="M${x - 5} ${y + 1}v3M${x + 1} ${y + 6}v3M${x + 6} ${y}v3" stroke="${W}" stroke-width="1.600"/>`}`;
    const bowl = (x, y, m) => berry(x - 22, y - 14, m) + berry(x + 2, y - 18, 0) + berry(x + 24, y - 13, m) + `<path d="M${x - 44} ${y}h88q-4 28-28 30h-32q-24-2-28-30Z" fill="${W}" stroke="${F}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Strawberries in the fridge look fresh after five days; strawberries on the counter have mold after five days">
      <rect x="10" y="4" width="118" height="130" rx="8" fill="#a9c6cf" stroke="${F}" stroke-width="3.500"/><rect x="20" y="14" width="98" height="110" rx="4" fill="#e6f0f2" stroke="${F}" stroke-width="2"/><path d="M20 104h98" stroke="${F}" stroke-width="3"/>${bowl(69, 72, 0)}${T(69, 30, '4 °C', 'text-anchor="middle" font-weight="800" font-size="14"')}
      <path d="M158 104H294" stroke="${F}" stroke-width="7" stroke-linecap="round"/><path d="M176 108v26M276 108v26" stroke="${F}" stroke-width="5"/>${bowl(226, 71, 1)}${T(226, 26, '22 °C', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(150, 154, 'after 5 days', 'text-anchor="middle" font-weight="700" font-size="14"')}</svg>`;
  },

  ratefactors: ({ T, F, C, S, W }) => {
    const b = (x, p, t, s) => `<rect x="${x}" y="6" width="100" height="84" fill="${WA}" stroke="${F}" stroke-width="2.800"/>${p}${T(x + 50, 110, t, 'text-anchor="middle" font-weight="800" font-size="13"')}${T(x + 50, 127, s[0], 'text-anchor="middle" font-weight="500" font-size="11.5"')}${T(x + 50, 142, s[1], 'text-anchor="middle" font-weight="500" font-size="11.5"')}`;
    const conc = [[16, 22], [38, 16], [62, 24], [84, 18], [24, 44], [50, 42], [76, 46], [16, 68], [40, 72], [64, 66], [86, 72]].map(([x, y], i) => dot(4 + x, y + 4, 6, i % 2 ? CL : W)).join('');
    const hot = [[24, 28, 40], [68, 24, 150], [44, 56, 300], [80, 62, 200], [20, 72, 330]].map(([x, y, a], i) => { const t = a * Math.PI / 180; return `<path d="M${116 + x} ${y + 4}l${(Math.cos(t) * 20).toFixed(1)} ${(Math.sin(t) * 20).toFixed(1)}" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>${dot(116 + x, y + 4, 6, i % 2 ? CL : W)}`; }).join('');
    const surf = [0, 1, 2, 3].flatMap(i => [0, 1, 2].map(j => `<rect x="${236 + i * 21}" y="${20 + j * 21}" width="13" height="13" fill="${CL}" stroke="${FO}" stroke-width="1.600"/>`)).join('');
    const cat = `<path d="M346 60C362 60 364 20 384 20S404 74 432 74" fill="none" stroke="${FO}" stroke-width="2.600"/><path d="M346 60C362 60 366 42 384 42S406 74 432 74" fill="none" stroke="${CL}" stroke-width="3" stroke-dasharray="5 4"/>`;
    return `<svg viewBox="0 0 444 150" role="img" aria-label="Four ways to speed up a reaction: more concentration, higher temperature, more surface area and a catalyst">
      ${b(4, conc, 'concentration', ['more collisions', 'each second'])}${b(116, hot, 'temperature', ['faster and', 'harder hits'])}${b(228, surf, 'surface area', ['more particles', 'exposed'])}${b(340, cat, 'catalyst', ['a path with', 'lower Eₐ'])}</svg>`;
  },

  sealedbottle: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A sealed bottle half full of water on a shelf next to a calendar that shows it has been there for one year">
    <path d="M10 142H290" stroke="${F}" stroke-width="7" stroke-linecap="round"/><path d="M92 28v14q0 8-10 14-12 8-12 22v54q0 8 8 8h50q8 0 8-8V78q0-14-12-22-10-6-10-14V28Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M73 92h61v40q0 5-5 5H78q-5 0-5-5Z" fill="#a9c6cf"/><path d="M73 92h61" stroke="${F}" stroke-width="2"/><rect x="87" y="12" width="32" height="17" rx="3" fill="${C}" stroke="${F}" stroke-width="3"/>
    ${[[82, 70], [96, 62], [118, 66], [126, 80], [84, 84], [106, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#a9c6cf" stroke="${F}" stroke-width="1"/>`).join('')}
    <rect x="182" y="34" width="86" height="86" rx="5" fill="${W}" stroke="${F}" stroke-width="3.200"/><path d="M182 58h86" stroke="${F}" stroke-width="3"/><path d="M184 36h82v21h-82Z" fill="${RD}"/><path d="M202 28v14M248 28v14" stroke="${F}" stroke-width="4" stroke-linecap="round"/>${T(225, 88, '1 year', 'text-anchor="middle" font-weight="800" font-size="18"')}${T(225, 108, 'later', 'text-anchor="middle" font-weight="600" font-size="14"')}</svg>`,

  eqgraphs: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 178" role="img" aria-label="Two graphs: the forward and reverse rates become equal, and the concentrations become constant but not equal">
    <path d="M26 12V132H206M248 12V132H428" fill="none" stroke="${F}" stroke-width="2.800"/>
    <path d="M28 26C60 74 84 80 120 80H204" fill="none" stroke="${C}" stroke-width="3.600"/><path d="M28 130C54 92 84 82 120 82H204" fill="none" stroke="${F}" stroke-width="3.600"/>${T(52, 34, 'forward', 'font-weight="700" font-size="12.5" fill="#8a5631"')}${T(74, 116, 'reverse', 'font-weight="700" font-size="12.5"')}${T(162, 70, 'same rate', 'text-anchor="middle" font-weight="800" font-size="12.5"')}
    <path d="M250 38C282 94 306 104 342 104H426" fill="none" stroke="${C}" stroke-width="3.600"/><path d="M250 130C282 54 306 44 342 44H426" fill="none" stroke="${F}" stroke-width="3.600"/>${T(386, 36, 'products', 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(386, 122, 'reactants', 'text-anchor="middle" font-weight="700" font-size="12.5" fill="#8a5631"')}${T(386, 78, 'constant', 'text-anchor="middle" font-weight="800" font-size="12.5"')}
    ${T(116, 150, 'rates', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(338, 150, 'concentrations', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(116, 168, 'become equal', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(338, 168, 'stop changing; not equal', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  summerhen: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A hen on a hot sunny day next to an egg with a cracked, thin shell">
    <circle cx="258" cy="32" r="17" fill="${YE}" stroke="${F}" stroke-width="3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180; return `<path d="M${(258 + 23 * Math.cos(t)).toFixed(1)} ${(32 + 23 * Math.sin(t)).toFixed(1)}L${(258 + 30 * Math.cos(t)).toFixed(1)} ${(32 + 30 * Math.sin(t)).toFixed(1)}" stroke="#d0912a" stroke-width="3.500" stroke-linecap="round"/>`; }).join('')}
    <path d="M6 142H294" stroke="${F}" stroke-width="4"/><path d="M92 128l-4 14m0 0l-10 0m10 0l8 0M118 128l2 14m0 0l-8 0m8 0l10 0" stroke="#d0912a" stroke-width="4" stroke-linecap="round"/>
    <path d="M34 60q8 14 24 18 24-2 44 2 10-8 12-26 2-20 20-20t18 20q0 22-6 40-8 36-44 36-46 0-60-34-8-18-8-36Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M72 88q14 26 44 14-6 18-24 16-16-4-20-30Z" fill="#e6dccf" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M122 36q-2-12 8-10 2-10 9-3 8-4 7 8" fill="${RD}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="138" cy="50" r="3.200" fill="${F}"/><path d="M151 50l16 4-15 8Z" fill="#e9a23b" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M150 64q6 6 0 14-8-4-6-13Z" fill="${RD}" stroke="${F}" stroke-width="2"/>
    <path d="M218 92q18 0 24 26 0 24-24 24t-24-24q6-26 24-26Z" fill="#f4e2cf" stroke="${F}" stroke-width="3.200"/><path d="M206 104l8 10-6 8 12 8M214 114l12-4" fill="none" stroke="${F}" stroke-width="2.200"/></svg>`,

  haber: ({ T, F, C, S, W }) => {
    const row = (y, c, a, d, right) => `<rect x="6" y="${y}" width="468" height="28" rx="6" fill="${right ? LT : CR}"/>${T(18, y + 19, a, 'font-weight="700" font-size="13.5"')}<path d="${right ? `M262 ${y + 14}h44m-11-7l11 7-11 7` : `M306 ${y + 14}h-44m11-7l-11 7 11 7`}" fill="none" stroke="${right ? FO : CL}" stroke-width="4"/>${T(464, y + 19, d, 'text-anchor="end" font-weight="800" font-size="13.5"')}`;
    return `<svg viewBox="0 0 480 180" role="img" aria-label="Nitrogen plus hydrogen in equilibrium with ammonia plus heat. Adding nitrogen, removing ammonia or making the container smaller shifts it to the right; heating shifts it to the left">
      ${T(150, 26, 'N₂ + 3 H₂', 'text-anchor="end" font-weight="800" font-size="19"')}${EQ(166, 20, 44)}${T(226, 26, '2 NH₃ + heat', 'font-weight="800" font-size="19"')}${T(92, 44, '4 mol of gas', 'text-anchor="middle" font-weight="500" font-size="12"')}${T(262, 44, '2 mol of gas', 'text-anchor="middle" font-weight="500" font-size="12"')}
      ${row(54, 0, 'add N₂ or H₂', 'more NH₃', 1)}${row(86, 0, 'take NH₃ out', 'more NH₃', 1)}${row(118, 0, 'make the container smaller', 'more NH₃', 1)}${row(150, 0, 'heat it up', 'less NH₃', 0)}</svg>`;
  },

  airroom: ({ T, F, C, S, W }) => {
    const pair = (x, y, f, a) => `<g transform="rotate(${a} ${x} ${y})">${dot(x - 6, y, 7.500, f, 1.800)}${dot(x + 6, y, 7.500, f, 1.800)}</g>`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="A person reading on a sofa, surrounded by nitrogen and oxygen molecules">
      <path d="M4 146H296" stroke="${F}" stroke-width="4"/><path d="M78 92q0-12 12-12h112q12 0 12 12v32H78Z" fill="${C}" stroke="${F}" stroke-width="3.500"/><path d="M64 108q0-10 10-10t10 10v14h124v-14q0-10 10-10t10 10v34H64Z" fill="#a8683c" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M74 142v6M218 142v6" stroke="${F}" stroke-width="5"/>
      <circle cx="142" cy="60" r="12" fill="#b98560" stroke="${F}" stroke-width="2.800"/><path d="M122 122l4-38q4-10 16-10t16 10l4 38Z" fill="#6f8fa0" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/><path d="M128 122h44v22M120 122h36v22" fill="none" stroke="${F}" stroke-width="8" stroke-linejoin="round"/><path d="M130 98l12 8 12-8v-12l-12 6-12-6Z" fill="${W}" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/>
      ${[[26, 26, 20], [66, 48, 80], [104, 22, 150], [186, 24, 30], [232, 40, 110], [276, 74, 60], [30, 92, 130], [248, 92, 10]].map(([x, y, a]) => pair(x, y, BL, a)).join('')}${[[54, 116, 40], [150, 22, 100], [270, 22, 20]].map(([x, y, a]) => pair(x, y === 116 ? 74 : y, '#e08f7c', a)).join('')}
      ${T(28, 52, 'N₂', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(270, 48, 'O₂', 'text-anchor="middle" font-weight="700" font-size="13"')}</svg>`;
  },

  kscale: ({ T, F, C, S, W }) => {
    const mix = (x, n) => { let s = `<rect x="${x}" y="6" width="112" height="66" fill="${WA}" stroke="${F}" stroke-width="2.800"/>`; [[16, 18], [38, 14], [60, 22], [84, 14], [100, 30], [20, 40], [44, 36], [72, 42], [92, 54], [28, 56], [52, 56]].forEach(([a, b], i) => { s += dot(x + a, b + 2, 6, i % 11 < n ? CL : W); }); return s; };
    return `<svg viewBox="0 0 440 172" role="img" aria-label="A scale of K: when K is much less than 1 there are mostly reactants, when K is close to 1 there are both, and when K is much greater than 1 there are mostly products">
      ${mix(10, 1)}${mix(164, 5)}${mix(318, 10)}<path d="M20 92H420m-10-6l10 6-10 6M30 86l-10 6 10 6" fill="none" stroke="${F}" stroke-width="3"/><path d="M220 84v16" stroke="${F}" stroke-width="3"/>
      ${T(66, 118, 'K ≪ 1', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(220, 118, 'K ≈ 1', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(374, 118, 'K ≫ 1', 'text-anchor="middle" font-weight="800" font-size="15"')}
      ${T(66, 136, 'mostly reactants', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(220, 136, 'plenty of both', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(374, 136, 'mostly products', 'text-anchor="middle" font-weight="500" font-size="12.5"')}
      ${dot(166, 158, 6, W)}${T(178, 163, 'reactant', 'font-weight="500" font-size="12.5"')}${dot(246, 158, 6, CL)}${T(258, 163, 'product', 'font-weight="500" font-size="12.5"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-15.01 ===================== */
{
  code: `CHEM-15.01`, titleEs: `¿Por qué un cerillo no se enciende solo?`,
  hook: {
    q: `A match is surrounded by oxygen for years. Why doesn't it light until you strike it?`, isNew: true, context: `Everyday`, art: `matchbox`,
    intro: `The match has fuel, and the air has oxygen. They touch each other all day and all night, and nothing happens. Then one quick scratch, and it burns.`,
    notice: `Think of something that needs a "push" to get started. Write what it is and what the push is.`,
    wonder: `Write one question you have about how fires start.`,
    predictQ: `What does the scratch do?`,
    options: [`It lets the oxygen in`, `It wakes up the atoms, which were still`, `It gives the first particles enough energy`],
    leads: `Collision theory and activation energy`
  },
  notes: {
    subtitle: `Collision theory`,
    idea: `Particles react only if they collide with enough energy and in the right position. Most collisions just bounce.`,
    diagram: { art: `eacurve` },
    law: { title: `An effective collision needs…`, html: `<p style="font-size:14px;margin-top:6px"><b>1.</b> <b>Enough energy:</b> at least the activation energy, E<sub>a</sub>.</p><p style="font-size:14px;margin-top:6px"><b>2.</b> <b>The right position:</b> the atoms that will bond have to touch.</p><p style="font-size:14px;margin-top:8px;color:var(--forest);font-weight:700">Higher E<sub>a</sub> → slower reaction</p>` },
    words: [[`activation energy, Eₐ`, `minimum energy to react`], [`effective collision`, `one that makes products`], [`transition state`, `the highest point of the path`], [`reaction rate`, `how fast it happens`]],
    example: {
      q: `In the diagram, find E<sub>a</sub> and ΔH. Is the reaction exothermic?`,
      steps: [`Asked for: E<sub>a</sub>, ΔH, and exothermic or not.`, `Reactants 50 kJ; peak 130 kJ; products 20 kJ.`, `E<sub>a</sub> = peak − reactants. ΔH = products − reactants.`, `130 − 50 = 80; 20 − 50 = −30`, `<b>E<sub>a</sub> = 80 kJ; ΔH = −30 kJ; exothermic</b>`, `E<sub>a</sub> is always positive, and the curve ends lower. OK.`, `It releases heat, but it still needs a push of 80 kJ.`]
    },
    watch: `Exothermic doesn't mean "it starts by itself". E<sub>a</sub> and ΔH are two different things. <span class="tag c">E02</span> Measure E<sub>a</sub> from the reactants, not from zero. <span class="tag c">E07</span>`,
    say: [`The collision isn't effective because…`, `The activation energy goes from ___ to ___.`]
  },
  practice: {
    subtitle: `Collisions that count`,
    p1: { q: `Complete the sentences.`, fill: `A collision needs enough ___<br>and the right ___<br>If not, the particles ___` },
    p2: { q: `Read the diagram in your notes from right to left. What are E<sub>a</sub> and ΔH of the reverse reaction?`, hint: `now you start at 20 kJ.` },
    p3: { q: `Three reactions at the same temperature:`, table: { head: [`Reaction`, `E<sub>a</sub> (kJ)`, `ΔH (kJ)`], rows: [[`1`, `40`, `−20`], [`2`, `90`, `−150`], [`3`, `60`, `+30`]] }, parts: [`a) Which is probably the fastest? Which is the slowest?`, `b) Does the one that releases the most heat go the fastest?`] },
    transfer: { title: `the click of the stove`, q: `On a gas stove, gas and air mix, but there's no flame until you hear a click and see a spark. After that, it keeps burning with no more sparks. Explain both parts.` }
  },
  exit: {
    q1: { q: `Two molecules collide in the right position but don't react. Why?`, opts: [`They didn't have enough energy`, `They were too small`, `Molecules never react when they collide`, `They had too much energy`], because: true },
    q2: { q: `In an energy diagram, E<sub>a</sub> goes from…`, opts: [`the reactants to the products`, `zero to the peak`, `the products to the reactants`, `the reactants to the peak`] }
  },
  guide: {
    objetivo: `El alumno explica por qué no todos los choques producen una reacción y lee energía de activación y ΔH en un diagrama.`,
    antes: [`Repasar ΔH y diagramas de energía (CHEM-14.04).`, `Tener una simulación de choques entre partículas o un video en cámara lenta de un cerillo. Nada de fuego durante la sesión.`, `Preparar dos clips o ligas para mostrar la orientación.`],
    demo: `Muestra el dibujo de la caja. Pregunta qué hace falta si ya hay combustible y oxígeno.`,
    errores: [[`«Todo choque reacciona.»`, `"Then why is the match still in one piece?"`], [`«Si libera calor, empieza sola.»`, `"Does wood release heat? Does it light by itself?"`], [`«Eₐ es la altura total.»`, `"Where do the reactants start on the graph?"`]],
    A: `Analogía de la pelota que debe pasar una loma; medir alturas en el diagrama con una regla.`,
    B: `Reacción inversa, comparar dos curvas y relacionar Eₐ con la fracción de choques efectivos.`,
    codes: [[`E02`, `confundir Eₐ con ΔH`], [`E07`, `leer mal el diagrama`], [`E03`, `signo de ΔH`]]
  },
  key: {
    hook: `<b>C</b>. Oxygen hits the match all the time, but at room temperature almost no collision has enough energy. Friction from the scratch heats the tip a little. The first particles react and release heat, and that heat gets the next ones over the hill.`,
    p1: `energy; position (orientation); bounce off (don't react).`,
    p2: `E<sub>a</sub> = 130 − 20 = 110 kJ. ΔH = 50 − 20 = +30 kJ.`,
    p3: `a) Reaction 1 is the fastest (lowest E<sub>a</sub>); reaction 2 is the slowest. b) No. Reaction 2 releases the most heat and is the slowest: E<sub>a</sub> decides the rate, not ΔH.`,
    transfer: `Claim: the spark gives the activation energy, and then the reaction feeds itself. Evidence: gas and air together don't burn until the spark; later, no spark is needed. Reasoning: at room temperature the collisions don't have enough energy. The spark starts a few reactions, and the heat they release is more than the E<sub>a</sub> that the next molecules need.`,
    x1: `<b>A</b>: the position was right, so the energy was missing.`,
    x2: `<b>D</b>: from the reactants to the peak.`
  }
},

/* ===================== CHEM-15.02 ===================== */
{
  code: `CHEM-15.02`, titleEs: `¿Por qué la comida dura más en el refrigerador?`,
  hook: {
    q: `Why does food last longer in the fridge?`, isNew: true, context: `Food & drinks`, art: `fridgecounter`,
    intro: `You buy two boxes of strawberries. One goes in the fridge, and the other stays on the counter. Five days later, one of them still looks good.`,
    notice: `Find a food that goes in the fridge and one that doesn't. Write what you think would happen if you switched them.`,
    wonder: `Write one question you have about how food goes bad.`,
    predictQ: `What does the fridge do?`,
    options: [`It slows down the reactions that spoil the food`, `It kills all the bacteria`, `It keeps the oxygen away from the food`],
    leads: `Factors that affect the rate of a reaction`
  },
  notes: {
    subtitle: `What changes the rate`,
    idea: `Anything that makes effective collisions more frequent speeds up a reaction. There are four main ways to do it.`,
    diagram: { art: `ratefactors` },
    law: { title: `Average rate`, html: `<p style="${LAW}">rate = amount ÷ time</p><p style="font-size:13.500px">The amount can be what is made or what is used up: mL of gas, grams, mol/L.</p><p style="font-size:13.500px;margin-top:8px"><b>A catalyst</b> gives another path with a lower E<sub>a</sub>. It isn't used up, and it doesn't change ΔH.</p>` },
    words: [[`concentration`, `how much there is per liter`], [`surface area`, `the part that is exposed`], [`catalyst`, `speeds it up; isn't used up`], [`enzyme`, `a catalyst in living things`]],
    example: {
      q: `A whole tablet makes 48 mL of gas in 60. s. The same tablet, crushed, makes 48 mL in 20. s. Compare the average rates.`,
      steps: [`Asked for: both rates, and how they compare.`, `48 mL in 60. s; 48 mL in 20. s. Same mass, same water.`, `rate = amount ÷ time`, `48 ÷ 60. = 0.80 mL/s; 48 ÷ 20. = 2.4 mL/s`, `<b>Crushed: 2.4 mL/s, 3.0 times as fast</b>`, `Less time for the same gas means a higher rate. OK.`, `Powder has more surface, but it doesn't make more gas.`]
    },
    watch: `Faster doesn't mean <b>more</b> product: the amount depends on the reactants. <span class="tag c">E02</span> A shorter time is a <b>higher</b> rate. <span class="tag c">E07</span> Change one thing at a time, or you won't know what caused the effect. <span class="tag c">E08</span>`,
    say: [`The rate goes up because there are more…`, `The data show that when ___ increases, the rate…`]
  },
  practice: {
    subtitle: `Faster or slower?`,
    p1: { q: `A tablet is fizzing in water. Write <i>faster</i> or <i>slower</i>.`, fill: `Colder water: ___<br>Crushed tablet: ___<br>Half of a big tablet, in one piece: ___` },
    p2: { q: `Magnesium and an acid make 36 mL of gas in 45 s. With warmer acid, they make 36 mL in 15 s. Find both rates. How many times faster is it?`, hint: `rate = amount ÷ time, for each one.` },
    p3: { q: `A student tests how temperature affects a reaction:`, table: { head: [`T (°C)`, `Rate (units/s)`], rows: [[`20`, `2`], [`30`, `4`], [`40`, `8`], [`50`, `16`], [`60`, `32`]] }, parts: [`a) What pattern do you see?`, `b) Predict the rate at 10 °C. Can you be sure about 200 °C?`] },
    transfer: { title: `cleaner exhaust`, q: `A car's catalytic converter has a thin layer of platinum and other metals over a honeycomb with thousands of tiny channels. It turns toxic CO and NO into CO₂ and N₂ for years. Explain why it's a honeycomb and why the metal doesn't run out.` }
  },
  exit: {
    q1: { q: `Why does a catalyst speed up a reaction?`, opts: [`It adds heat`, `It lowers the activation energy`, `It makes more product`, `It makes ΔH more negative`], because: true },
    q2: { q: `Which one burns the fastest?`, opts: [`A log`, `A thick branch`, `Thin wood shavings`, `A wooden board`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice y explica con choques cómo cambian la rapidez la concentración, la temperatura, el área superficial y un catalizador, e interpreta datos.`,
    antes: [`Repasar teoría de colisiones (CHEM-15.01).`, `Opcional: media tableta efervescente entera y media molida, en dos vasos con agua del alumno.`, `Tener a la mano el ejemplo del punto 2.9.6 del documento maestro: es la tabla de Practice 3.`],
    demo: `Si hay tabletas, que las suelte a la vez y tome el tiempo. Si no, usa el dibujo de las fresas.`,
    errores: [[`«Molida produce más gas.»`, `"Is there more tablet, or only more surface?"`], [`«El frío mata las bacterias.»`, `"Then why does milk go bad in the fridge after two weeks?"`], [`«Siempre se duplica cada 10 °C.»`, `"What range did the student test? Is it one reaction or all of them?"`]],
    A: `Predecir con caritas o flechas (más rápido / más lento) y completar «porque hay más choques…».`,
    B: `Diseñar un experimento con una sola variable y calcular rapideces a partir de una gráfica.`,
    codes: [[`E02`, `creer que más rápido es más producto`], [`E07`, `leer mal tiempo contra rapidez`], [`E08`, `cambiar dos variables a la vez`]]
  },
  key: {
    hook: `<b>A</b>. Mold, bacteria and the fruit itself all live from chemical reactions. In the cold, particles move more slowly, fewer collisions have enough energy, and everything takes longer. It slows down, but it doesn't stop: food goes bad in the fridge too.`,
    p1: `Slower; faster; slower (half has less surface).`,
    p2: `36 ÷ 45 = 0.80 mL/s; 36 ÷ 15 = 2.4 mL/s. It's 3.0 times as fast.`,
    p3: `a) The rate doubles with every 10 °C. b) About 1 unit/s at 10 °C. Not at 200 °C: it's far from the data, and not every reaction follows this pattern.`,
    transfer: `Claim: the honeycomb gives a lot of surface, and the metal is a catalyst. Evidence: thousands of channels, a thin layer of metal, and it works for years. Reasoning: the gases react on the surface, so more surface means more collisions each second. The metal lowers E<sub>a</sub> and is free again at the end, so it isn't used up.`,
    x1: `<b>B</b>: it gives a path with a lower E<sub>a</sub>.`,
    x2: `<b>C</b>: they have the most surface for their mass.`,
    note: `Los datos de Practice 3 son simulados. La respuesta «se duplica cada 10 °C» vale solo para el intervalo medido.`
  }
},

/* ===================== CHEM-15.03 ===================== */
{
  code: `CHEM-15.03`, titleEs: `¿Pasa algo dentro de una botella cerrada?`,
  hook: {
    q: `A sealed bottle has been half full of water for a year. Is anything happening inside?`, isNew: true, context: `Everyday`, art: `sealedbottle`,
    intro: `Someone closed the bottle tightly and forgot it on a shelf. The water level is exactly the same as the first day. It looks like the most boring object in the house.`,
    notice: `Look inside a closed bottle or jar with some water. Write what you see on the walls.`,
    wonder: `Write one question you have about closed containers.`,
    predictQ: `What are the water molecules doing?`,
    options: [`Nothing: everything stopped long ago`, `They leave the liquid and come back at the same rate`, `They're slowly turning into air`],
    leads: `Reversible reactions and dynamic equilibrium`
  },
  notes: {
    subtitle: `Dynamic equilibrium`,
    idea: `Many reactions go both ways. At equilibrium, the two directions have the same rate, so nothing seems to change, but nothing stops.`,
    diagram: { art: `eqgraphs` },
    law: { title: `At equilibrium…`, html: `<table style="margin-top:6px"><thead><tr><th>Equal</th><th>Constant</th></tr></thead><tbody><tr><td>the <b>rate</b> forward and the <b>rate</b> backward</td><td>the <b>concentrations</b> (usually not equal)</td></tr></tbody></table><p style="font-size:13.500px;margin-top:8px">It needs a <b>closed</b> system. The symbol is <b>⇌</b>.</p>` },
    words: [[`reversible`, `can go in both directions`], [`dynamic`, `still moving`], [`forward / reverse`, `to the right / to the left`], [`closed system`, `nothing gets in or out`]],
    example: {
      q: `N₂O₄ ⇌ 2 NO₂ in a sealed tube at 100 °C. In mol/L, at 0, 10, 20 and 30 s: N₂O₄ is 0.100, 0.060, 0.040, 0.040. NO₂ is 0, 0.080, 0.120, 0.120. When is it at equilibrium?`,
      steps: [`Asked for: the time when equilibrium is reached.`, `Two sets of concentrations, at four times.`, `At equilibrium, the concentrations stop changing.`, `From 20 s to 30 s, both stay the same.`, `<b>By 20 s</b>`, `0.040 and 0.120 aren't equal, and they don't need to be.`, `The tube stays brown, but molecules keep reacting both ways.`]
    },
    watch: `Equilibrium does <b>not</b> mean equal amounts, and it doesn't mean "stopped". <span class="tag c">E02</span> On the graph, look for the place where the lines become flat, not where they cross. <span class="tag c">E07</span>`,
    say: [`The concentrations are constant because the two rates…`, `It's still reacting, but…`]
  },
  practice: {
    subtitle: `Constant, not stopped`,
    p1: { q: `Complete the sentences about a reaction at equilibrium.`, fill: `The two rates are ___<br>The concentrations are ___<br>The particles ___ reacting` },
    p2: { q: `Now the same tube starts with only NO₂, 0.200 mol/L, and no N₂O₄. It reaches equilibrium at 100 °C. What will the final concentrations be?`, hint: `0.200 mol of NO₂ can make 0.100 mol of N₂O₄. Compare that with the example.` },
    p3: { q: `H₂ + I₂ ⇌ 2 HI, in mol/L:`, table: { head: [`Time (min)`, `H₂`, `I₂`, `HI`], rows: [[`0`, `1.00`, `1.00`, `0`], [`10`, `0.40`, `0.40`, `1.20`], [`20`, `0.22`, `0.22`, `1.56`], [`30`, `0.22`, `0.22`, `1.56`]] }, parts: [`a) When does it reach equilibrium? How do you know?`, `b) What is equal at that moment, and what isn't?`] },
    transfer: { title: `the gym at 6 p.m.`, q: `At 6 p.m., there are always about 80 people in the gym, but they aren't the same 80 people. Use it as a model of equilibrium.`, cols: [[`What stays constant`, `Write it for the gym`], [`What is equal`, `Which two rates?`], [`Where the model fails`, `Think: closed system`]] }
  },
  exit: {
    q1: { q: `At equilibrium, a reaction…`, opts: [`has stopped`, `has equal amounts of everything`, `goes both ways at the same rate`, `has used up its reactants`], because: true },
    q2: { q: `Which one can reach equilibrium?`, opts: [`A puddle in the sun`, `A closed jar with some water`, `A burning candle`, `An open can of soda`] }
  },
  guide: {
    objetivo: `El alumno describe el equilibrio dinámico con partículas y lo reconoce en datos y gráficas.`,
    antes: [`Repasar rapidez de reacción (CHEM-15.02) y evaporación (CHEM-08.05).`, `Tener una botella cerrada con agua o la foto de una.`, `Opcional: simulación de una reacción reversible con partículas.`],
    demo: `Muestra una botella cerrada. Pregunta de dónde salieron las gotas de la pared.`,
    errores: [[`«Ya se detuvo.»`, `"Where do the drops on the wall come from?"`], [`«En equilibrio hay lo mismo de cada uno.»`, `"Look at the table: are 0.22 and 1.56 equal?"`], [`«El equilibrio está donde se cruzan las líneas.»`, `"After they cross, do the lines still change?"`]],
    A: `Juego de fichas entre dos platos: pasar cada turno la mitad de un lado y un cuarto del otro, hasta que no cambie.`,
    B: `Partir del equilibrio desde los dos lados y anticipar que la razón de concentraciones se repite (K).`,
    codes: [[`E02`, `equilibrio como «igual» o «detenido»`], [`E07`, `leer mal la gráfica`], [`E01`, `no ver si el sistema es cerrado`]]
  },
  key: {
    hook: `<b>B</b>. Water molecules leave the liquid all the time, and others come back from the vapor. Soon the two rates become equal, and the level stays the same. If you open the bottle, the vapor escapes and the water slowly disappears.`,
    p1: `equal; constant; keep.`,
    p2: `The same as in the example: N₂O₄ 0.040 and NO₂ 0.120 mol/L. All the NO₂ would make 0.100 mol/L of N₂O₄, which is where the example started. Equilibrium is the same from both sides.`,
    p3: `a) By 20 min: after that, nothing changes. b) The forward and reverse rates are equal. The concentrations aren't: 0.22, 0.22 and 1.56.`,
    transfer: `Constant: the number of people inside, about 80. Equal: the people who come in each minute and the people who leave. Where it fails: the gym isn't closed. In a chemical equilibrium, the same atoms go back and forth between reactants and products.`,
    x1: `<b>C</b>: same rate in both directions.`,
    x2: `<b>B</b>: it's the only closed system.`,
    note: `En este transfer se califica un punto por columna correcta y uno por usar bien «constant» y «equal».`
  }
},

/* ===================== CHEM-15.04 ===================== */
{
  code: `CHEM-15.04`, titleEs: `¿Por qué los huevos salen con cáscara delgada en verano?`,
  hook: {
    q: `Why do hens lay eggs with thinner shells in the summer?`, isNew: true, context: `Nature`, art: `summerhen`,
    intro: `The hens eat well and look healthy. But when a heat wave comes, farmers find more broken eggs. The shells are thin. Shells are made of calcium carbonate, CaCO₃.`,
    notice: `A hen can't sweat. Write what you think it does to cool down.`,
    wonder: `Write one question you have about eggs or eggshells.`,
    predictQ: `What does the heat change?`,
    options: [`The heat softens the shell`, `The hens drink too much water`, `The hens pant and lose CO₂`],
    leads: `Le Châtelier's principle`
  },
  notes: {
    subtitle: `Le Châtelier's principle`,
    idea: `If you change a system at equilibrium, it shifts in the direction that partly undoes the change.`,
    diagram: { art: `haber` },
    law: { title: `Which way does it shift?`, html: `<table style="margin-top:6px"><thead><tr><th>If you…</th><th>it shifts…</th></tr></thead><tbody><tr><td>add a substance</td><td>away from it</td></tr><tr><td>remove a substance</td><td>toward it</td></tr><tr><td>heat it up</td><td>the endothermic way</td></tr><tr><td>make it smaller</td><td>to fewer moles of gas</td></tr><tr><td>add a catalyst</td><td>no shift</td></tr></tbody></table>` },
    words: [[`shift`, `make more of one side`], [`stress`, `a change to the system`], [`to the right`, `more products`], [`yield`, `how much product you get`]],
    example: {
      q: `N₂ + 3 H₂ ⇌ 2 NH₃ + heat. The container is made smaller. What happens to the amount of NH₃?`,
      steps: [`Asked for: does NH₃ go up or down?`, `All are gases. Left: 1 + 3 = 4 mol. Right: 2 mol.`, `Smaller volume, higher pressure: it shifts to fewer moles.`, `2 is less than 4, so it shifts to the right.`, `<b>There is more NH₃</b>`, `Fewer particles bring the pressure back down a bit. OK.`, `That's why ammonia factories use very high pressures.`]
    },
    watch: `The shift undoes only <b>part</b> of the change. <span class="tag c">E02</span> Count only the moles of <b>gas</b>. <span class="tag c">E08</span> Decide first if the heat is a reactant or a product. <span class="tag c">E06</span>`,
    say: [`It shifts to the ___ to use up the extra…`, `Heat is a ___, so if the temperature goes up…`]
  },
  practice: {
    subtitle: `Push and predict`,
    p1: { q: `CO + 2 H₂ ⇌ CH₃OH + heat (all gases). Write <i>left</i> or <i>right</i>.`, fill: `Add CO: ___<br>Heat it up: ___<br>Make the container smaller: ___` },
    p2: { q: `2 SO₂ + O₂ ⇌ 2 SO₃&nbsp; ΔH = −198 kJ. To get more SO₃, is it better to use a high or a low temperature?`, hint: `first write the heat on the correct side.` },
    p3: { q: `Percent of NH₃ at equilibrium (approximate):`, table: { head: [`T (°C)`, `100 atm`, `300 atm`], rows: [[`400`, `25%`, `47%`], [`500`, `11%`, `26%`]] }, parts: [`a) Which conditions give the most NH₃? Does it fit the principle?`, `b) Factories don't go below about 400 °C. Why not use 25 °C?`] },
    transfer: { title: `sparkling water for hens`, q: `Inside a hen: CO₂ + H₂O + Ca²⁺ ⇌ CaCO₃ + 2 H⁺. In one study, hens that drank carbonated water in very hot weather kept better shells than hens with plain water. Explain why it could help.` }
  },
  exit: {
    q1: { q: `N₂O₄ (colorless) + heat ⇌ 2 NO₂ (brown). You heat the tube. It gets…`, opts: [`darker brown`, `colorless`, `no change`, `solid`], inline: true, because: true },
    q2: { q: `You add a catalyst to a system at equilibrium. It…`, opts: [`shifts to the right`, `shifts to the left`, `makes more product`, `doesn't shift`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice hacia dónde se desplaza un equilibrio cuando cambian la concentración, la temperatura o la presión, y lo aplica al proceso Haber.`,
    antes: [`Repasar equilibrio dinámico (CHEM-15.03) y signo de ΔH (CHEM-14.04).`, `Tener un video de los tubos de NO₂ en agua fría y caliente. El gas es tóxico: solo en video.`, `Preparar flechas de papel para izquierda y derecha.`],
    demo: `Muestra el dibujo. Pregunta cómo se refresca un perro y qué sale en su aliento.`,
    errores: [[`«El calor ablanda la cáscara.»`, `"At what temperature does CaCO₃ melt? Is a hen that hot?"`], [`«Se desplaza hasta borrar el cambio.»`, `"Does it undo all of it or part of it?"`], [`«Más presión siempre da más producto.»`, `"Count the moles of gas on each side."`]],
    A: `Un cambio por vez, con balanza o sube y baja: ¿qué lado se cargó? ¿Hacia dónde se nivela?`,
    B: `Justificar cada desplazamiento con Q y K, y discutir rendimiento contra rapidez en el proceso Haber.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `poner el calor del lado equivocado`], [`E08`, `contar moles que no son de gas`], [`E02`, `creer que un catalizador desplaza`]]
  },
  key: {
    hook: `<b>C</b>. Hens pant to cool down, and they breathe out a lot of CO₂. With less CO₂ in the blood, the equilibrium that makes CaCO₃ shifts away from the shell, so the shell comes out thin.`,
    p1: `Right; left; right (3 mol of gas become 1).`,
    p2: `Low. ΔH is negative, so heat is a product. Taking heat away shifts it to the right.`,
    p3: `a) 400 °C and 300 atm. Yes: heat is a product, so a lower T shifts it to the right, and more pressure favors fewer moles of gas. b) At 25 °C there would be more NH₃ at equilibrium, but the reaction would be far too slow. Factories choose a compromise and add a catalyst.`,
    transfer: `Claim: the extra CO₂ shifts the equilibrium toward the shell. Evidence: in the heat, the shells held up better with carbonated water than with plain water. Reasoning: CO₂ is a reactant. Adding it shifts the system to the right, to use up part of it, and that makes more CaCO₃. It replaces the CO₂ that the hen loses by panting.`,
    x1: `<b>A</b>: heat is a reactant, so it makes more NO₂.`,
    x2: `<b>D</b>: both directions get faster by the same factor.`,
    note: `La ecuación resume varios equilibrios (CO₂, HCO₃⁻ y CO₃²⁻). También influye que las gallinas comen menos con calor. No todos los estudios encontraron el beneficio del agua carbonatada.`
  }
},

/* ===================== CHEM-15.05 ===================== */
{
  code: `CHEM-15.05`, titleEs: `¿Por qué el aire no se vuelve tóxico solo?`,
  hook: {
    q: `The nitrogen and oxygen in the air can form a toxic gas. Why is your room safe?`, isNew: true, context: `Everyday`, art: `airroom`,
    intro: `N₂ and O₂ make up 99% of the air, and they collide billions of times each second. They can react to form NO, a toxic gas. Even so, you've been breathing next to them all your life.`,
    notice: `Take a breath. Write which gases you think just went into your lungs.`,
    wonder: `Write one question you have about the air.`,
    predictQ: `Why isn't the room full of NO?`,
    options: [`At this temperature, almost none forms`, `Plants take it out of the air`, `N₂ and O₂ never touch each other`],
    leads: `The equilibrium constant, K`
  },
  notes: {
    subtitle: `The equilibrium constant`,
    idea: `K compares products with reactants at equilibrium. A huge K means mostly products. A tiny K means that almost nothing reacts.`,
    diagram: { art: `kscale` },
    law: { title: `For aA + bB ⇌ cC + dD`, html: `<p style="${LAW}">K = [C]<sup>c</sup>[D]<sup>d</sup> ÷ ([A]<sup>a</sup>[B]<sup>b</sup>)</p><p style="font-size:13px">[ ] is mol/L at equilibrium. Leave out solids and pure liquids.</p><table style="margin-top:6px"><thead><tr><th>Q, with any amounts</th><th>Shifts</th></tr></thead><tbody><tr><td>Q &lt; K</td><td>right</td></tr><tr><td>Q &gt; K</td><td>left</td></tr></tbody></table>` },
    words: [[`K`, `ratio at equilibrium, for one T`], [`Q`, `same ratio, at any moment`], [`[A]`, `concentration of A, in mol/L`], [`magnitude`, `how big or small it is`]],
    example: {
      q: `N₂O₄ ⇌ 2 NO₂ at 100 °C. At equilibrium, [N₂O₄] = 0.040 and [NO₂] = 0.120. Find K.`,
      steps: [`Asked for: K at 100 °C.`, `[N₂O₄] = 0.040; [NO₂] = 0.120, both at equilibrium.`, `K = [NO₂]² ÷ [N₂O₄]`, `(0.120)² ÷ 0.040 = 0.0144 ÷ 0.040`, `<b>K = 0.36</b>`, `The coefficient 2 is an exponent, not a factor. OK.`, `K isn't tiny or huge: there's plenty of both gases.`]
    },
    watch: `Products on top, and coefficients become <b>exponents</b>. <span class="tag c">E06</span> Solids and pure liquids don't appear. <span class="tag c">E08</span> K tells how <b>far</b> it goes, not how fast. <span class="tag c">E02</span>`,
    say: [`K is much smaller than 1, so at equilibrium…`, `Q is greater than K, so it shifts…`]
  },
  practice: {
    subtitle: `Write it, find it, use it`,
    p1: { q: `H₂ + I₂ ⇌ 2 HI. At equilibrium, [H₂] = [I₂] = 0.22 and [HI] = 1.56.`, fill: `K = [___]² ÷ ([___][___])<br>K = ___ ÷ ___<br>K = ___` },
    p2: { q: `Write the K expression for CaCO₃(s) ⇌ CaO(s) + CO₂(g).`, hint: `which ones are solids?` },
    p3: { q: `H₂ + I₂ ⇌ 2 HI, with K = 50. Three mixtures, in mol/L:`, table: { head: [`Mix`, `H₂`, `I₂`, `HI`], rows: [[`1`, `0.10`, `0.10`, `0.10`], [`2`, `0.10`, `0.10`, `1.0`], [`3`, `0.20`, `0.20`, `1.41`]] }, parts: [`a) Find Q for each one.`, `b) Which way does each one shift?`] },
    transfer: { title: `inside a hot engine`, q: `N₂ + O₂ ⇌ 2 NO has K = 5 × 10⁻³¹ at 25 °C and K = 4 × 10⁻⁴ at about 1,700 °C.`, cols: [[`In your room`, `What does 10⁻³¹ tell you?`], [`In the engine`, `How many times bigger is K?`], [`For the city`, `Why do cars need a converter?`]] }
  },
  exit: {
    q1: { q: `A reaction has K = 2 × 10⁻⁹. At equilibrium there are…`, opts: [`mostly products`, `mostly reactants`, `equal amounts`, `only products`], inline: true, because: true },
    q2: { q: `K for N₂ + 3 H₂ ⇌ 2 NH₃ is…`, opts: [`2[NH₃] ÷ ([N₂] × 3[H₂])`, `[N₂][H₂]³ ÷ [NH₃]²`, `[NH₃]² ÷ ([N₂][H₂]³)`, `[NH₃] ÷ ([N₂][H₂])`] }
  },
  guide: {
    objetivo: `El alumno escribe la expresión de K, la calcula con datos de equilibrio, interpreta su magnitud y compara Q con K.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar exponentes y notación científica (MATH-01 y MATH-05).`, `Tener a la vista los datos de CHEM-15.03: aquí se usan otra vez.`],
    demo: `Muestra el dibujo. Pregunta qué gases hay en el cuarto y si pueden reaccionar.`,
    errores: [[`«El 2 multiplica a [NO₂].»`, `"In K, is the coefficient a factor or an exponent?"`], [`«K grande es reacción rápida.»`, `"What tells you about speed: K or Eₐ?"`], [`«Pongo el sólido también.»`, `"Can the concentration of a solid change?"`]],
    A: `Escribir expresiones con tarjetas: productos arriba, reactivos abajo, coeficiente como exponente.`,
    B: `Tablas ICE sencillas y relación de K con la ecuación invertida (1/K). Puente a APCHEM-7.`,
    codes: [[`E06`, `invertir K o usar factores`], [`E08`, `incluir sólidos o líquidos puros`], [`E02`, `confundir K con rapidez`]]
  },
  key: {
    hook: `<b>A</b>. At room temperature, K for this reaction is about 5 × 10⁻³¹: at equilibrium, practically everything is still N₂ and O₂. It's also extremely slow, because the triple bond in N₂ is very strong.`,
    p1: `HI, H₂, I₂; 2.43 ÷ 0.0484; 50.`,
    p2: `K = [CO₂]. CaCO₃ and CaO are solids, so they're left out.`,
    p3: `a) 1: 0.010 ÷ 0.010 = 1.0. 2: 1.0 ÷ 0.010 = 100. 3: 1.99 ÷ 0.040 = 50. b) 1: Q &lt; K, right. 2: Q &gt; K, left. 3: Q = K, it's already at equilibrium.`,
    transfer: `In your room: K is almost zero, so practically no NO forms. In the engine: 4 × 10⁻⁴ ÷ 5 × 10⁻³¹ is about 10²⁷ times bigger, so some NO does form, and fast. For the city: NO pollutes the air and helps to form smog; the converter turns it back into N₂ before it leaves the car.`,
    x1: `<b>B</b>: K is much smaller than 1.`,
    x2: `<b>C</b>: products on top, coefficients as exponents.`,
    note: `En este transfer se califica un punto por columna correcta y uno por usar bien la notación científica.`
  }
}
);
}
