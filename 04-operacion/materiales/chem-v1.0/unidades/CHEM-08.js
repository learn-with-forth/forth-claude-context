/* Forth: kits v1.0, unidad CHEM-08 Intermolecular Forces and States of Matter. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', CL = '#BB8055', DK = '#172820', OX = '#c97f6a', CA = '#8d9a94', BL = '#7fa9b8';
// Átomo con símbolo o signo
const ball = (x, y, r, f, s = '', t = DK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="1.8"/>${s ? `<text x="${x}" y="${(y + r * .36).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${(r * 1.05).toFixed(1)}" font-weight="800" fill="${t}">${s}</text>` : ''}`;
// Molécula de agua girada; a = ángulo en grados, r = radio del oxígeno
const wat = (x, y, a, r = 10) => { const h = k => { const q = (a + k) * Math.PI / 180; return ball((x + r * 1.25 * Math.cos(q)).toFixed(1), (y + r * 1.25 * Math.sin(q)).toFixed(1), (r * .56).toFixed(1), '#ffffff'); }; return h(-52) + h(52) + ball(x, y, r, OX); };
const dots = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${CL}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`;

window.ART = Object.assign(window.ART || {}, {
  gecko: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 300 170" role="img" aria-label="A gecko walking straight up a window">
    <rect x="60" y="6" width="180" height="158" rx="6" fill="#dfe8e6" stroke="${F}" stroke-width="5"/><path d="M78 60L118 20M84 84L142 26M182 150L222 110" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
    <path d="M148 100Q138 128 152 142Q166 152 176 140" fill="none" stroke="${C}" stroke-width="9" stroke-linecap="round"/>
    ${[[138, 66, 112, 52], [160, 66, 188, 50], [140, 100, 112, 116], [158, 100, 188, 112]].map(([a, b, x, y]) => `<path d="M${a} ${b}L${x} ${y}" stroke="${C}" stroke-width="8" stroke-linecap="round"/>${[-50, -18, 18, 50].map(k => { const q = Math.atan2(y - b, x - a) + k * Math.PI / 180; return `<path d="M${x} ${y}L${(x + 11 * Math.cos(q)).toFixed(1)} ${(y + 11 * Math.sin(q)).toFixed(1)}" stroke="${C}" stroke-width="4" stroke-linecap="round"/><circle cx="${(x + 12 * Math.cos(q)).toFixed(1)}" cy="${(y + 12 * Math.sin(q)).toFixed(1)}" r="3.4" fill="${C}"/>`; }).join('')}`).join('')}
    <ellipse cx="149" cy="82" rx="16" ry="28" fill="${C}"/><path d="M149 22q17 6 15 24-4 14-15 14t-15-14q-2-18 15-24Z" fill="${C}"/><circle cx="138" cy="38" r="4" fill="${D}"/><circle cx="160" cy="38" r="4" fill="${D}"/>
    ${[[149, 70], [142, 84], [156, 88], [149, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#8a5631"/>`).join('')}</svg>`,

  forces: ({ T, F, C, S, W, D }) => {
    const t = (x, a, b, c) => T(x, 114, a, 'text-anchor="middle" font-weight="700" font-size="12.5"') + T(x, 131, b, 'text-anchor="middle" font-weight="400" font-size="12"') + T(x, 146, c, 'text-anchor="middle" font-weight="400" font-size="12"');
    const di = (x, y) => `<rect x="${x - 20}" y="${y - 12}" width="40" height="24" rx="12" fill="${W}" stroke="${F}" stroke-width="1.800"/><path d="M${x} ${y - 12}h8a12 12 0 0 1 0 24h-8Z" fill="${OX}" stroke="${F}" stroke-width="1.800"/>${T(x - 10, y + 5, 'δ+', 'text-anchor="middle" font-size="11" font-weight="800"')}${T(x + 10, y + 5, 'δ−', 'text-anchor="middle" font-size="11" font-weight="800"')}`;
    return `<svg viewBox="0 0 460 180" role="img" aria-label="Four attractions from weakest to strongest: dispersion, dipole-dipole, hydrogen bond and ion-dipole">
      ${ball(32, 48, 18, S)}${ball(84, 48, 18, S)}${dots(53, 48, 64, 48)}${t(58, 'dispersion', 'all particles', 'O₂, CH₄')}
      ${di(142, 48)}${di(200, 48)}${dots(166, 48, 177, 48)}${t(171, 'dipole–dipole', 'polar molecules', 'HCl, SO₂')}
      ${wat(260, 30, 89, 13)}${wat(306, 65, 37, 13)}${dots(282, 47, 291, 54)}${t(286, 'hydrogen bond', 'H on N, O or F', 'H₂O, NH₃')}
      ${ball(400, 48, 15, C, '+')}${wat(400, 16, 270, 9)}${wat(400, 80, 90, 9)}${wat(366, 48, 180, 9)}${wat(434, 48, 0, 9)}${t(400, 'ion–dipole', 'ion + polar', 'Na⁺ in water')}
      <path d="M20 164H440m-10-6l10 6-10 6" fill="none" stroke="${F}" stroke-width="2.600"/><rect x="164" y="155" width="132" height="18" fill="${W}"/>${T(230, 169, 'usually stronger', 'text-anchor="middle" font-weight="700"')}</svg>`;
  },

  strider: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A water strider standing on the surface of a pond; the water dips under each foot">
    <path d="M0 98H34q12 0 18 9 6-9 18-9H112q12 0 18 9 6-9 18-9H176q12 0 18 9 6-9 18-9H246q12 0 18 9 6-9 18-9H310V160H0Z" fill="${BL}" stroke="${F}" stroke-width="2.500"/><path d="M20 128h46M120 138h60M226 126h54" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-opacity=".7"/>
    ${[[134, 60, 92, 34, 52, 104], [146, 62, 122, 40, 130, 104], [172, 62, 194, 40, 194, 104], [184, 60, 226, 34, 264, 104]].map(([a, b, c, d, e, f]) => `<path d="M${a} ${b}L${c} ${d}L${e} ${f}" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <ellipse cx="156" cy="62" rx="44" ry="8" fill="#6b5b45" stroke="${D}" stroke-width="2"/><circle cx="204" cy="60" r="7" fill="#6b5b45" stroke="${D}" stroke-width="2"/><path d="M209 55l12-10M210 58l15-4" stroke="${D}" stroke-width="2" stroke-linecap="round"/></svg>`,

  boilchart: ({ T, F, C, S, W }) => {
    const y = t => 112 - t * .9, z = y(0);
    const b = (x, t, n, f, k, col) => `<rect x="${x}" y="${Math.min(z, y(t)).toFixed(1)}" width="62" height="${Math.abs(y(t) - z).toFixed(1)}" fill="${col}" stroke="${F}" stroke-width="1.600"/>${T(x + 31, t > 0 ? y(t) - 6 : y(t) + 15, `${String(t).replace('-', '−')} °C`, 'text-anchor="middle" font-weight="800"')}${T(x + 31, 184, n, 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(x + 31, 200, f, 'text-anchor="middle" font-weight="500" font-size="12"')}${T(x + 31, 216, k, 'text-anchor="middle" font-weight="400" font-size="12"')}`;
    return `<svg viewBox="0 0 440 222" role="img" aria-label="Boiling points of three substances with almost the same mass: propane minus 42, dimethyl ether minus 24 and ethanol 78 degrees Celsius">
      <path d="M40 ${z}H430M40 20V158" stroke="${F}" stroke-width="1.600"/>${[-40, 0, 40, 80].map(v => `<path d="M35 ${y(v)}h5" stroke="${F}" stroke-width="1.600"/>${T(31, y(v) + 4, String(v).replace('-', '−'), 'text-anchor="end" font-size="11.5" font-weight="500"')}`).join('')}
      ${b(76, -42, 'propane', '44 g/mol', 'dispersion only', S)}${b(202, -24, 'dimethyl ether', '46 g/mol', '+ dipole–dipole', '#dcb67c')}${b(328, 78, 'ethanol', '46 g/mol', '+ hydrogen bonds', C)}</svg>`;
  },

  icefloat: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A glass of water with ice cubes floating at the top">
    <path d="M90 12L102 150H198L210 12" fill="${W}" fill-opacity=".5"/><path d="M95.200 50H204.800L197 148.500H103Z" fill="${BL}" fill-opacity=".7"/>
    ${[[108, 36, -8], [146, 32, 6], [176, 40, 14], [126, 62, 10], [160, 64, -6]].map(([x, y, a]) => `<rect x="${x}" y="${y}" width="28" height="28" rx="5" transform="rotate(${a} ${x + 14} ${y + 14})" fill="#f4faf9" stroke="${F}" stroke-width="2"/><path d="M${x + 7} ${y + 8}h8" stroke="${BL}" stroke-width="2.500" stroke-linecap="round" transform="rotate(${a} ${x + 14} ${y + 14})"/>`).join('')}
    <path d="M90 12L102 150H198L210 12" fill="none" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/></svg>`,

  icelattice: ({ T, F, C, S, W }) => {
    const P = []; // hexágonos: vértices de una red de panal
    const R = 25, hex = (cx, cy) => [0, 1, 2, 3, 4, 5].map(i => { const q = (30 + 60 * i) * Math.PI / 180; return [cx + R * Math.cos(q), cy + R * Math.sin(q)]; });
    const cs = [[60, 42], [60 + R * Math.sqrt(3), 42], [60 + R * Math.sqrt(3) / 2, 42 + R * 1.5], [60 + R * Math.sqrt(3) * 1.5, 42 + R * 1.5]];
    let e = '';
    cs.forEach(([a, b]) => { const h = hex(a, b); h.forEach(([x, y], i) => { const [u, v] = h[(i + 1) % 6]; e += dots((x + (u - x) * .3).toFixed(1), (y + (v - y) * .3).toFixed(1), (x + (u - x) * .72).toFixed(1), (y + (v - y) * .72).toFixed(1)); if (!P.some(p => Math.hypot(p[0] - x, p[1] - y) < 3)) P.push([x, y]); }); });
    const ice = P.map(([x, y], i) => wat(+x.toFixed(1), +y.toFixed(1), (i * 67) % 360, 7)).join('');
    const liq = [[262, 22, 20], [288, 30, 140], [316, 20, 250], [344, 30, 60], [372, 22, 190], [398, 34, 320], [270, 50, 200], [298, 58, 40], [326, 48, 110], [354, 58, 280], [382, 54, 10], [258, 78, 90], [286, 84, 300], [312, 78, 180], [340, 84, 70], [368, 80, 230], [396, 78, 150], [272, 106, 30], [300, 106, 260], [328, 108, 130], [356, 108, 350], [384, 104, 80]].map(([x, y, a]) => wat(x, y, a, 7)).join('');
    return `<svg viewBox="0 0 430 166" role="img" aria-label="In ice, water molecules form an open pattern of hexagons with empty space; in liquid water the molecules are packed closer together">
      ${e}${ice}${liq}${T(92, 144, 'ice: 0.917 g/mL', 'text-anchor="middle" font-weight="700"')}${T(92, 160, 'open pattern, empty space', 'text-anchor="middle" font-weight="400" font-size="12.5"')}
      ${T(328, 144, 'liquid water: 1.00 g/mL', 'text-anchor="middle" font-weight="700"')}${T(328, 160, 'packed closer together', 'text-anchor="middle" font-weight="400" font-size="12.5"')}<path d="M212 10V158" stroke="${S}" stroke-width="1.500"/></svg>`;
  },

  butterpan: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A hot pan with a stick of butter half melted and grains of salt">
    <path d="M196 84H296" stroke="${F}" stroke-width="13" stroke-linecap="round"/><ellipse cx="108" cy="88" rx="100" ry="42" fill="${F}"/><ellipse cx="108" cy="82" rx="88" ry="33" fill="#4d5a54"/>
    <path d="M38 86q4-18 34-16 40-6 44 12 2 18-26 20-52 4-52-16Z" fill="#f0c85a"/><path d="M54 66l12-10h34l-10 10Z" fill="#fbe9ae" stroke="${F}" stroke-width="2" stroke-linejoin="round"/><path d="M54 66h36v20H54Z" fill="#f6da83" stroke="${F}" stroke-width="2"/><path d="M90 66l10-10v20l-10 10Z" fill="#e3b04f" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>
    ${[[136, 70], [146, 78], [158, 72], [168, 82], [142, 90], [154, 94], [166, 96], [176, 90], [150, 64], [132, 98], [178, 76]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="6" fill="${W}" stroke="${F}" stroke-width="1"/>`).join('')}
    ${[60, 100, 140].map(x => `<path d="M${x} 40c-6-6 6-11 0-17s6-11 0-17" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`).join('')}${T(76, 150, 'butter', 'text-anchor="middle" font-size="14"')}${T(156, 150, 'salt', 'text-anchor="middle" font-size="14"')}</svg>`,

  solids4: ({ T, F, C, S, W, D }) => {
    const box = (x, g, a, b, c) => `<rect x="${x}" y="4" width="104" height="96" rx="8" fill="#e3e8dc"/>${g}${T(x + 52, 119, a, 'text-anchor="middle" font-weight="700"')}${T(x + 52, 136, b, 'text-anchor="middle" font-weight="400" font-size="12"')}${T(x + 52, 152, c, 'text-anchor="middle" font-weight="500" font-size="12"')}`;
    let io = '', me = '', ne = '', mo = '';
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) io += ball(20 + k * 23.5, 28 + r * 24, 11, (r + k) % 2 ? S : C, (r + k) % 2 ? '−' : '+');
    [[136, 26], [176, 24], [202, 50], [150, 54], [186, 80], [140, 82]].forEach(([x, y], i) => { mo += wat(x, y, i * 71, 9); });
    const N = [[249, 26], [279, 26], [309, 26], [249, 54], [279, 54], [309, 54], [249, 82], [279, 82], [309, 82]];
    N.forEach(([x, y]) => { if (x < 309) ne += `<path d="M${x} ${y}h30" stroke="${F}" stroke-width="4"/>`; if (y < 82) ne += `<path d="M${x} ${y}v28" stroke="${F}" stroke-width="4"/>`; });
    ne += N.map(([x, y]) => ball(x, y, 9, CA)).join('');
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) me += ball(362 + k * 29, 26 + r * 27, 9.5, C, '+');
    me += [[376.5, 39], [405.5, 39], [376.5, 66], [405.5, 66], [347, 40], [347, 66], [435, 40], [435, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="${F}"/>`).join('');
    return `<svg viewBox="0 0 450 160" role="img" aria-label="Four types of solids: ionic, made of ions; molecular, made of separate molecules; network covalent, atoms bonded in every direction; and metallic, positive ions in a sea of electrons">
      ${box(3, io, 'ionic', 'ions', 'NaCl')}${box(115, mo, 'molecular', 'molecules + IMFs', 'ice, wax')}${box(227, ne, 'network', 'bonds everywhere', 'diamond, SiO₂')}${box(339, me, 'metallic', 'electron sea', 'Cu, Fe')}</svg>`;
  },

  denver: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 164" role="img" aria-label="Two pots of boiling water: one at the beach in Miami at 100 degrees Celsius and one in Denver, in the mountains, at 95 degrees Celsius">
    <path d="M154 122L196 44 214 70 240 22 304 122Z" fill="#8fa08f"/><path d="M225.500 48L240 22 257 48.500 247 43 239 50 233 42Z" fill="${W}"/><path d="M0 122H310" stroke="${F}" stroke-width="3"/><path d="M0 112q12-8 24 0t24 0 24 0 24 0 24 0 24 0V122H0Z" fill="${BL}"/>
    ${[[72, 100], [234, 95]].map(([x, t]) => `<rect x="${x - 30}" y="82" width="60" height="38" rx="5" fill="${F}"/><path d="M${x - 40} 92h10M${x + 30} 92h10" stroke="${F}" stroke-width="6" stroke-linecap="round"/><ellipse cx="${x}" cy="82" rx="30" ry="6" fill="#dfe8e6" stroke="${F}" stroke-width="2.500"/>${[-12, 0, 12].map(d => `<circle cx="${x + d}" cy="${82 - Math.abs(d) / 12}" r="3" fill="${W}" stroke="${F}" stroke-width="1.200"/>`).join('')}${T(x, 108, t + ' °C', 'text-anchor="middle" font-size="15" font-weight="800" fill="#EDF0E7"')}`).join('')}
    ${T(72, 142, 'Miami', 'text-anchor="middle" font-size="15"')}${T(72, 158, 'sea level', 'text-anchor="middle" font-weight="400" font-size="12.5"')}${T(234, 142, 'Denver', 'text-anchor="middle" font-size="15"')}${T(234, 158, '1,600 m up', 'text-anchor="middle" font-weight="400" font-size="12.5"')}</svg>`,

  phasediag: ({ T, F, C, S, W, D }) => {
    const d = (x, y) => `<circle cx="${x}" cy="${y}" r="4.500" fill="${C}" stroke="${F}" stroke-width="1.600"/>`;
    return `<svg viewBox="0 0 430 214" role="img" aria-label="Phase diagram of water: solid at low temperature, liquid at higher pressure, gas at low pressure; triple point at 0.01 degrees and 0.006 atmospheres; critical point at 374 degrees and 218 atmospheres; at 1 atmosphere it melts at 0 and boils at 100 degrees">
      <path d="M52 176Q120 168 150 142L132 14H52Z" fill="#e3e8dc"/><path d="M150 142Q262 122 338 34V14H132Z" fill="${BL}" fill-opacity=".4"/><path d="M52 176Q120 168 150 142Q262 122 338 34V14H420V180H52Z" fill="#f3e6db"/>
      <path d="M52 176Q120 168 150 142L132 14M150 142Q262 122 338 34" fill="none" stroke="${F}" stroke-width="2.800"/><path d="M52 88H420" stroke="${D}" stroke-width="1.500" stroke-dasharray="5 4"/>
      <path d="M52 10V180H424" fill="none" stroke="${F}" stroke-width="2.400"/>
      ${d(150, 142)}${d(338, 34)}${d(142.400, 88)}${d(276, 88)}
      ${T(88, 56, 'SOLID', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(208, 56, 'LIQUID', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(364, 136, 'GAS', 'text-anchor="middle" font-weight="800" font-size="14"')}
      ${T(160, 160, 'triple point', 'font-weight="700" font-size="12"')}${T(348, 32, 'critical', 'font-weight="700" font-size="12"')}${T(348, 47, 'point', 'font-weight="700" font-size="12"')}${T(138, 82, 'melts', 'text-anchor="end" font-weight="500" font-size="12"')}${T(284, 104, 'boils', 'font-weight="500" font-size="12"')}
      ${T(47, 92, '1 atm', 'text-anchor="end" font-size="11.5"')}${T(142, 194, '0 °C', 'text-anchor="middle" font-size="11.5"')}${T(276, 194, '100 °C', 'text-anchor="middle" font-size="11.5"')}<path d="M142.400 92V180M276 92V180" stroke="${D}" stroke-width="1.200" stroke-dasharray="3 4"/>
      ${T(236, 210, 'temperature → (not to scale)', 'text-anchor="middle" font-weight="700" font-size="12"')}<text x="14" y="100" transform="rotate(-90 14 100)" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="${F}">pressure →</text></svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-08.01 ===================== */
{
  code: `CHEM-08.01`, titleEs: `¿Cómo camina un geco por una ventana?`,
  hook: {
    q: `How can a gecko walk straight up a window?`, isNew: true, context: `Nature`, art: `gecko`,
    intro: `Glass is smooth, so there's nothing to grab. A gecko still runs up a window, lets go with every step and leaves no mark behind.`,
    notice: `Look at a gecko's toes in the picture or in a video. Write two things you notice.`,
    wonder: `Write one question you have about how it sticks and unsticks.`,
    predictQ: `What holds the gecko to the glass?`,
    options: [`A sticky liquid on its feet`, `Suction cups on its toes`, `Tiny attractions between its feet and the glass`],
    leads: `Intermolecular forces`
  },
  notes: {
    subtitle: `Types of intermolecular forces`,
    idea: `Intermolecular forces are attractions between particles that are next to each other. They're much weaker than the bonds inside a molecule.`,
    diagram: { art: `forces` },
    law: { title: `Which one is it?`, html: `<table style="margin-top:6px"><thead><tr><th>Ask</th><th>If yes, add</th></tr></thead><tbody><tr><td>Is it a particle?</td><td>dispersion (always)</td></tr><tr><td>Is the molecule polar?</td><td>dipole–dipole</td></tr><tr><td>Is H bonded to N, O or F?</td><td>hydrogen bonds</td></tr><tr><td>Are there ions in it?</td><td>ion–dipole</td></tr></tbody></table>` },
    words: [[`intermolecular force (IMF)`, `attraction between molecules`], [`dispersion`, `from brief, uneven electron clouds`], [`hydrogen bond`, `H on N, O or F attracts another N, O or F`], [`polarizable`, `electrons shift easily (honors)`]],
    example: {
      q: `What forces act between molecules of ammonia, NH₃?`,
      steps: [`Asked for: all the IMFs, and the strongest one.`, `NH₃ is trigonal pyramidal and has 3 N–H bonds.`, `Go down the list: always, polar, H on N/O/F, ions.`, `Dispersion: yes. Polar: yes. H on N: yes. Ions: none.`, `<b>Dispersion, dipole–dipole and hydrogen bonds (strongest)</b>`, `N has a lone pair to attract the H of a neighbor. It works.`, `With strong IMFs, ammonia should be easy to turn into a liquid.`]
    },
    watch: `A hydrogen bond is <b>between</b> molecules. The O–H bond inside water is covalent. <span class="tag c">E02</span> Having H isn't enough: in CH₄, H is bonded to C, so there are no hydrogen bonds. <span class="tag c">E06</span>`,
    say: [`The strongest force here is ___ because…`, `This attraction is between molecules, not inside them.`]
  },
  practice: {
    subtitle: `Finding the forces`,
    p1: { q: `Write the strongest force between molecules of each one.`, fill: `(a) CH₄ → <span class="blank" style="min-width:170px"></span><br>(b) HCl → <span class="blank" style="min-width:170px"></span><br>(c) H₂O → <span class="blank" style="min-width:170px"></span>` },
    p2: { q: `CH₃F has both H and F. Can its molecules form hydrogen bonds with each other?`, hint: `draw the molecule. Which atom is each H bonded to?` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Substance`, `Polar?`, `H on N, O or F?`, `Strongest force`], rows: [[`CO₂`, ``, ``, ``], [`CH₃OH`, ``, ``, ``], [`SO₂`, ``, ``, ``], [`HF`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the waxed car`, q: `Rain on a freshly waxed car pulls itself into round beads. On a car without wax it spreads out. Wax molecules are nonpolar. Explain why the water beads up.` }
  },
  exit: {
    q1: { q: `Which one can form hydrogen bonds with its own molecules?`, opts: [`CH₄`, `HCl`, `CH₃OH`, `CO₂`], inline: true, because: true },
    q2: { q: `Which force is present between all molecules?`, opts: [`Dispersion`, `Dipole–dipole`, `Hydrogen bonds`, `Ion–dipole`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica las fuerzas intermoleculares de una sustancia y las distingue de los enlaces dentro de la molécula.`,
    antes: [`Tener un video corto de un geco subiendo por un vidrio.`, `Repasar forma y polaridad (CHEM-07.04 y 07.05): sin eso no se puede avanzar.`, `Preparar tarjetas de moléculas para clasificar.`],
    demo: `Muestra el video del geco y deténlo cuando se vean los dedos.`,
    errores: [[`«El puente de hidrógeno es el enlace O–H.»`, `"Is that bond inside one molecule or between two?"`], [`«Si tiene H, hay puentes de hidrógeno.»`, `"In CH₄, what is the hydrogen bonded to?"`], [`«Las moléculas no polares no se atraen.»`, `"Then how can nitrogen gas become a liquid?"`]],
    A: `Cuatro preguntas en orden, con una molécula dibujada cada vez. Primero la fuerza dominante; después la lista completa.`,
    B: `Polarizabilidad y masa molar; casos con varias fuerzas a la vez; ion–dipolo en disoluciones.`,
    codes: [[`E02`, `confundir puente de hidrógeno con enlace covalente`], [`E06`, `puentes de hidrógeno con H unido a C`], [`E08`, `no revisar antes la forma y la polaridad`]]
  },
  key: {
    hook: `<b>C</b>. A gecko's feet have hundreds of thousands of tiny hairs that get extremely close to the glass. Each attraction (mostly dispersion) is very weak, but there are so many that they hold the whole animal.`,
    p1: `(a) dispersion (b) dipole–dipole (c) hydrogen bonds`,
    p2: `No. All three H atoms are bonded to C, not to F. CH₃F has dispersion and dipole–dipole forces.`,
    p3: `CO₂: not polar, no, dispersion · CH₃OH: polar, yes, hydrogen bonds · SO₂: polar, no, dipole–dipole · HF: polar, yes, hydrogen bonds.`,
    transfer: `Claim: water beads up because its molecules attract each other much more than they attract wax. Evidence: water forms hydrogen bonds; wax is nonpolar and offers only dispersion. Reasoning: each molecule is pulled toward the other water molecules, so the drop takes the shape with the least surface, a rounded one.`,
    x1: `<b>C</b>, CH₃OH: it has H bonded to O.`,
    x2: `<b>A</b>, dispersion: every particle has electrons.`
  }
},

/* ===================== CHEM-08.02 ===================== */
{
  code: `CHEM-08.02`, titleEs: `¿Cómo caminan los insectos sobre el agua?`,
  hook: {
    q: `How can insects walk on water?`, isNew: true, context: `Nature`, art: `strider`,
    intro: `A water strider stands on a pond without getting its body wet. Look closely and you'll see a small dent under each foot, as if the water were a trampoline.`,
    notice: `Look at the water under the insect's feet. Write what you notice.`,
    wonder: `Write one question you have about the surface of water.`,
    predictQ: `What keeps the insect on top?`,
    options: [`The surface of the water acts like a stretched skin`, `Its feet float like little boats`, `It moves too fast to sink`],
    leads: `Surface tension and other properties`
  },
  notes: {
    subtitle: `IMFs and physical properties`,
    idea: `The stronger the attractions, the harder it is to pull molecules apart. So the boiling point goes up, and the liquid evaporates more slowly.`,
    diagram: { art: `boilchart`, mh: 215, below: `Almost the same mass; different forces.` },
    law: { title: `Stronger IMFs mean…`, html: `<table style="margin-top:6px"><tbody><tr><td>Boiling and melting point</td><td><b>higher</b></td></tr><tr><td>Viscosity (thickness)</td><td><b>higher</b></td></tr><tr><td>Surface tension</td><td><b>higher</b></td></tr><tr><td>Vapor pressure</td><td><b>lower</b></td></tr></tbody></table>` },
    words: [[`surface tension`, `the surface resists being stretched`], [`viscosity`, `resistance to flow, like honey`], [`volatile`, `evaporates easily`], [`vapor pressure`, `push of the vapor above its liquid`]],
    example: {
      q: `Butane (C₄H₁₀) is a gas at room temperature. Octane (C₈H₁₈) is a liquid. Both are nonpolar. Why the difference?`,
      steps: [`Asked for: why octane has the higher boiling point.`, `Both nonpolar: only dispersion. Octane is the bigger one.`, `More electrons and more surface → stronger dispersion.`, `C₈H₁₈ has 66 electrons; C₄H₁₀ has 34.`, `<b>Octane has stronger dispersion, so it boils higher.</b>`, `Data: butane boils near 0 °C; octane, near 126 °C. It fits.`, `Bigger still: candle wax, C₂₅ and up, is a solid.`]
    },
    watch: `When water boils, molecules separate from each other. The O–H bonds <b>don't</b> break: steam is still H₂O. <span class="tag c">E02</span> Compare the type of force first, and size when the type is the same. <span class="tag c">E06</span>`,
    say: [`It boils higher because its molecules attract each other more.`, `More energy is needed to separate the molecules.`]
  },
  practice: {
    subtitle: `Comparing properties`,
    p1: { q: `Liquid X has stronger IMFs than liquid Y. Write <b>higher</b> or <b>lower</b> for X.`, fill: `Boiling point: ___<br>Vapor pressure: ___<br>Viscosity: ___` },
    p2: { q: `Nail polish remover (acetone, C₃H₆O) dries on your hand much faster than water does. Why?`, hint: `in acetone, every H is bonded to C.` },
    p3: { q: `The halogens are all nonpolar:`, tag: `Data`, wide: true, table: { head: [`Halogen`, `Electrons`, `Boiling point`], rows: [[`F₂`, `18`, `−188 °C`], [`Cl₂`, `34`, `−34 °C`], [`Br₂`, `70`, `59 °C`], [`I₂`, `106`, `184 °C`]] }, parts: [`a) What's the pattern? Which ones are gases at 25 °C?`, `b) Explain the pattern with IMFs.`] },
    transfer: { title: `the maple syrup`, q: `Syrup from the fridge pours very slowly. Warm it up and it runs like water. Syrup is mostly sugar and water, and both have many O–H groups. Explain why heating changes how it pours.` }
  },
  exit: {
    q1: { q: `Which one has the highest boiling point?`, opts: [`CH₄`, `CH₃OH`, `C₂H₆`, `CH₃F`], inline: true, because: true },
    q2: { q: `A liquid evaporates very quickly. It probably has…`, opts: [`strong IMFs and low vapor pressure`, `strong IMFs and high vapor pressure`, `weak IMFs and low vapor pressure`, `weak IMFs and high vapor pressure`] }
  },
  guide: {
    objetivo: `El alumno usa las fuerzas intermoleculares para comparar puntos de ebullición, viscosidad, tensión superficial y volatilidad.`,
    antes: [`Pedir al alumno un vaso con agua, un clip y un tenedor.`, `Repasar los tipos de fuerzas (CHEM-08.01).`, `Tener a la vista la tabla de los halógenos.`],
    demo: `Pide que coloque un clip acostado sobre el agua con ayuda del tenedor y que mire la superficie de lado.`,
    errores: [[`«Al hervir se rompen los enlaces O–H.»`, `"If they broke, what gases would be in the steam?"`], [`«El clip flota como un barco.»`, `"What happens if you push it just below the surface?"`], [`«Más pesada siempre hierve más alto.»`, `"Propane and ethanol weigh almost the same. What's different?"`]],
    A: `Una comparación a la vez: primero tipo de fuerza, luego tamaño. Frase modelo: «stronger force, harder to separate».`,
    B: `Ordenar series mixtas con datos, forma de la molécula (pentano y neopentano) y argumentos con evidencia.`,
    codes: [[`E02`, `al hervir se rompen enlaces covalentes`], [`E06`, `comparar solo la masa`], [`E07`, `leer −188 como mayor que −34`]]
  },
  key: {
    hook: `<b>A</b>. Molecules at the surface are pulled by the ones beside and below them, so the surface resists being stretched. Water's hydrogen bonds make this surface tension strong. The insect is light and its legs repel water, so it only dents the surface.`,
    p1: `Higher; lower; higher.`,
    p2: `Acetone can't form hydrogen bonds with itself, so its IMFs are weaker than water's. Its molecules escape more easily and it evaporates faster.`,
    p3: `a) More electrons, higher boiling point. F₂ and Cl₂ are gases at 25 °C. b) All have only dispersion. With more electrons, the cloud is larger and shifts more easily, so dispersion is stronger and more energy is needed to separate the molecules.`,
    transfer: `Claim: warm syrup flows better because its molecules can slip past each other more easily. Evidence: sugar and water form many hydrogen bonds; heating makes the syrup runny without changing what it's made of. Reasoning: at a higher temperature the molecules move faster and have enough energy to overcome the attractions for a moment, so the viscosity drops.`,
    x1: `<b>B</b>, CH₃OH: it's the only one with hydrogen bonds.`,
    x2: `<b>D</b>: weak attractions let many molecules escape, so the vapor pressure is high.`
  }
},

/* ===================== CHEM-08.03 ===================== */
{
  code: `CHEM-08.03`, titleEs: `¿Por qué flota el hielo?`,
  hook: {
    q: `Why does ice float in water?`, isNew: false, context: `Food & drinks`, art: `icefloat`,
    intro: `Drop a solid piece of almost anything into its own liquid and it sinks. Solid wax sinks in melted wax. Ice does the opposite, and it's lucky for every fish in a frozen lake.`,
    notice: `Put an ice cube in a glass of water. Write how much of it stays above the surface.`,
    wonder: `Write one question you have about ice and water.`,
    predictQ: `Why is ice lighter than the same volume of water?`,
    options: [`Its molecules shrink when they get cold`, `Its molecules lock into a pattern with more space`, `It always has air bubbles inside`],
    leads: `Hydrogen bonds in water`
  },
  notes: {
    subtitle: `Properties of water`,
    idea: `Each water molecule can form up to four hydrogen bonds. That explains why ice floats, why water warms up slowly and why it dissolves so much.`,
    diagram: { art: `icelattice` },
    law: { title: `One cause, many effects`, html: `<table style="margin-top:6px"><thead><tr><th>Property</th><th>Why?</th></tr></thead><tbody><tr><td>Ice floats</td><td>bonds hold an open pattern</td></tr><tr><td>Warms up slowly</td><td>energy goes into loosening H bonds</td></tr><tr><td>Dissolves salt and sugar</td><td>its polar ends pull on them</td></tr></tbody></table>` },
    words: [[`specific heat`, `energy to warm 1 g by 1 °C`], [`cohesion`, `water sticks to water`], [`adhesion`, `water sticks to other materials`], [`solvent`, `what does the dissolving`]],
    example: {
      q: `You freeze 500. g of water. What volume of ice do you get? (Ice: 0.917 g/mL)`,
      steps: [`Asked for: the volume of the ice, in mL.`, `m = 500. g, before and after. Ice: 0.917 g/mL.`, `V = m ÷ d`, `500. g ÷ 0.917 g/mL = 545 mL`, `<b>545 mL of ice</b>`, `As water it filled 500 mL. Ice is less dense, so more volume. OK.`, `About 9% bigger: never freeze a bottle filled to the top.`]
    },
    watch: `The molecules don't get bigger or smaller: the <b>space between them</b> changes. <span class="tag c">E02</span> Ice melts because hydrogen bonds loosen, not because O–H bonds break. <span class="tag c">E02</span>`,
    say: [`Ice is less dense because its molecules are held farther apart.`, `Water heats up slowly because it has a high specific heat.`]
  },
  practice: {
    subtitle: `Water is unusual`,
    p1: { q: `Complete the sentences.`, fill: `In ice, each molecule forms up to ___ hydrogen bonds.<br>Ice is ___ dense than liquid water.<br>That's why a lake freezes from the ___ down.` },
    p2: { q: `At noon the sand burns your feet, but the ocean is cool. Both got the same sunlight. Why?`, hint: `specific heat: water 4.18 J/(g·°C); sand, about 0.8.` },
    p3: { q: `Density of water near its freezing point:`, tag: `Data`, wide: true, table: { head: [`Sample`, `Density (g/mL)`], rows: [[`Ice, 0 °C`, `0.917`], [`Liquid, 0 °C`, `0.9998`], [`Liquid, 4 °C`, `1.0000`], [`Liquid, 20 °C`, `0.9982`]] }, parts: [`a) At what temperature is water densest? Where does that water go in a lake?`, `b) How does this help fish survive the winter?`] },
    transfer: { title: `the burst pipe`, q: `During a hard freeze in Texas, water pipes can crack even though nobody touched them. Explain what happens inside the pipe.` }
  },
  exit: {
    q1: { q: `Ice floats because…`, opts: [`its molecules are smaller`, `cold things always rise`, `hydrogen bonds hold its molecules farther apart`, `it has fewer molecules in total`], because: true },
    q2: { q: `Coastal cities have milder summers than deserts because water has…`, opts: [`a high specific heat`, `a low boiling point`, `a low density`, `no hydrogen bonds`] }
  },
  guide: {
    objetivo: `El alumno explica propiedades poco comunes del agua (densidad del hielo, calor específico, poder disolvente) a partir de los puentes de hidrógeno.`,
    antes: [`Pedir un vaso con agua y un cubo de hielo.`, `Repasar densidad (CHEM-00.05) y puentes de hidrógeno (CHEM-08.01).`, `Opcional: video de una botella llena que se deforma en el congelador (plástico, no vidrio).`],
    demo: `Pide que ponga el hielo en el agua y describa qué parte queda afuera. Compara con una vela: la cera sólida se hunde en la cera líquida.`,
    errores: [[`«Las moléculas se encogen con el frío.»`, `"Then would ice take up more space or less?"`], [`«El hielo flota porque tiene aire.»`, `"Clear ice has no bubbles. Does it sink?"`], [`«Lo sólido siempre es más denso.»`, `"What did you just see in your glass?"`]],
    A: `Comparar los dos dibujos y contar moléculas en el mismo espacio antes de hablar de densidad.`,
    B: `Densidad máxima a 4 °C, capilaridad y cálculo del porcentaje del hielo que queda sumergido (0.917).`,
    nota: `Tema de 0.5 sesión: Practice 3 o el transfer pueden quedar de tarea.`,
    codes: [[`E02`, `las moléculas cambian de tamaño`], [`E03`, `multiplicar por la densidad en vez de dividir`], [`E05`, `describir sin explicar la causa`]]
  },
  key: {
    hook: `<b>B</b>. When water freezes, hydrogen bonds hold the molecules in an open pattern with empty space. The same mass takes up more volume, so ice is less dense (0.917 g/mL) and floats.`,
    p1: `Four; less; top.`,
    p2: `Water's specific heat is about 5 times that of sand. With the same energy, water warms up much less. (Water also mixes and evaporates.)`,
    p3: `a) At 4 °C. That water sinks to the bottom. b) Ice floats and covers the lake, and the water at the bottom stays near 4 °C, so it doesn't freeze.`,
    transfer: `Claim: the pipe cracks because water expands when it freezes. Evidence: ice has a density of 0.917 g/mL, so it takes up about 9% more volume than the water. Reasoning: hydrogen bonds hold the molecules in an open pattern. In a closed pipe there's no extra room, so the pressure rises until the pipe breaks.`,
    x1: `<b>C</b>: the open pattern makes ice less dense.`,
    x2: `<b>A</b>: water absorbs a lot of energy with a small temperature change.`,
    note: `El ejemplo usa 500. g (tres cifras significativas); el punto indica que los ceros cuentan.`
  }
},

/* ===================== CHEM-08.04 ===================== */
{
  code: `CHEM-08.04`, titleEs: `La mantequilla se derrite y la sal no`,
  hook: {
    q: `Butter melts in a hot pan. Why don't the salt and the pan melt too?`, isNew: true, context: `Food & drinks`, art: `butterpan`,
    intro: `Three solids share the same heat. In less than a minute the butter is a puddle. The salt stays in tiny crystals, and the pan will be ready for tomorrow's breakfast.`,
    notice: `Look at three solids in your kitchen. Write which ones would melt in a hot pan.`,
    wonder: `Write one question you have about why solids melt.`,
    predictQ: `Why does the butter melt first?`,
    options: [`Heat can't get inside hard things like salt`, `There's more butter than salt`, `Its molecules attract each other only weakly`],
    leads: `Four types of solids`
  },
  notes: {
    subtitle: `Types of solids`,
    idea: `What holds a solid together decides how it behaves. Weak attractions give soft solids that melt easily; bonds in every direction give hard ones.`,
    diagram: { art: `solids4` },
    law: { title: `Know them by their properties`, html: `<table style="margin-top:6px"><thead><tr><th>Type</th><th>Melts</th><th>Conducts?</th></tr></thead><tbody><tr><td>Ionic</td><td>high; brittle</td><td>only if melted</td></tr><tr><td>Molecular</td><td>low; soft</td><td>no</td></tr><tr><td>Network</td><td>very high; hard</td><td>no (graphite does)</td></tr><tr><td>Metallic</td><td>varies; bends</td><td>yes</td></tr></tbody></table>` },
    words: [[`network covalent`, `covalent bonds in every direction`], [`molecular solid`, `molecules held by IMFs`], [`crystalline`, `ordered, repeating pattern`], [`amorphous`, `no long-range order, like glass`]],
    example: {
      q: `A white solid melts at 80 °C, smells strong and doesn't conduct electricity, even when melted. What type of solid is it?`,
      steps: [`Asked for: the type of solid.`, `Melts low, evaporates (it smells), never conducts.`, `Compare each clue with the table of types.`, `Low melting point → not ionic or network. No current → not a metal.`, `<b>It's a molecular solid.</b>`, `The smell fits: weak IMFs let molecules escape into the air.`, `It could be naphthalene, used in old-style mothballs.`]
    },
    watch: `Melting a molecular solid breaks IMFs, <b>not</b> the bonds inside its molecules. <span class="tag c">E02</span> Ice has covalent bonds too, but only inside each molecule: it isn't a network.`,
    say: [`It's a ___ solid because it…`, `To melt it, you have to overcome…`]
  },
  practice: {
    subtitle: `Classifying solids`,
    p1: { q: `What type of solid is each one?`, fill: `(a) Iron, Fe → <span class="blank" style="min-width:160px"></span><br>(b) Dry ice, CO₂ → <span class="blank" style="min-width:160px"></span><br>(c) KCl → <span class="blank" style="min-width:140px"></span>` },
    p2: { q: `Diamond stays solid above 3,000 °C. Dry ice turns into gas at −78 °C. Both have carbon and covalent bonds. Why are they so different?`, hint: `what do you have to pull apart in each one?` },
    p3: { q: `Four unknown solids:`, tag: `Data`, wide: true, table: { head: [`Solid`, `Melts at`, `Conducts solid?`, `Conducts melted?`], rows: [[`A`, `1,085 °C`, `yes`, `yes`], [`B`, `1,710 °C`, `no`, `no`], [`C`, `801 °C`, `no`, `yes`], [`D`, `64 °C`, `no`, `no`]] }, parts: [`a) What type of solid is each one?`, `b) B and D never conduct. How do you tell them apart?`] },
    transfer: { title: `inside your backpack`, q: `A backpack has a brass key, a lip balm made of wax and a salt packet from lunch. Name the type of each solid and one property that shows it.`, cols: [[`The key`, `Type and property`], [`The lip balm`, `Type and property`], [`The salt`, `Type and property`]] }
  },
  exit: {
    q1: { q: `Which solid is held together by covalent bonds in every direction?`, opts: [`NaCl`, `SiO₂ (quartz)`, `H₂O (ice)`, `Cu`], inline: true, because: true },
    q2: { q: `A soft solid melts at 55 °C and never conducts electricity. It's probably…`, opts: [`metallic`, `ionic`, `network covalent`, `molecular`], inline: true }
  },
  guide: {
    objetivo: `El alumno clasifica sólidos en iónicos, moleculares, covalentes en red y metálicos, y explica sus propiedades según lo que los mantiene unidos.`,
    antes: [`Tener a la mano sal, una llave y una vela o bálsamo labial.`, `Repasar enlaces iónico y metálico (CHEM-06.02 y 06.05) y covalente (CHEM-07.01).`, `Preparar tarjetas con propiedades para emparejar.`],
    demo: `Muestra un video de mantequilla en un sartén con sal. Pide que prediga qué más se podría derretir.`,
    errores: [[`«Al derretirse la mantequilla se rompen sus enlaces.»`, `"When it cools down, is it still butter?"`], [`«Si tiene enlaces covalentes, es muy duro.»`, `"Ice has covalent bonds. Is it as hard as diamond?"`], [`«La sal no se derrite nunca.»`, `"What happens at 801 °C?"`]],
    A: `Árbol de decisión: ¿conduce sólido? ¿conduce fundido? ¿funde bajo? Una pregunta por vez.`,
    B: `Casos frontera: grafito, vidrio (amorfo), comparación MgO–NaCl y justificar con energía de lo que se rompe.`,
    codes: [[`E02`, `confundir enlaces internos con fuerzas entre moléculas`], [`E07`, `leer mal la tabla de propiedades`], [`E05`, `clasificar sin dar evidencia`]]
  },
  key: {
    hook: `<b>C</b>. Butter is made of molecules held together by weak intermolecular forces, so a little heat separates them. Salt is held by strong ionic attractions (it melts at 801 °C), and the pan by metallic bonds.`,
    p1: `(a) metallic (b) molecular (c) ionic`,
    p2: `In diamond you'd have to break covalent bonds, which go in every direction. In dry ice you only separate CO₂ molecules, held by weak dispersion forces; the bonds inside each molecule stay whole.`,
    p3: `a) A metallic (copper), B network covalent (quartz), C ionic (sodium chloride), D molecular (a wax). b) By the melting point: B's is very high and D's is low.`,
    transfer: `Key: metallic; it conducts and is shiny, and it bends instead of shattering. Lip balm: molecular; it's soft and melts close to body temperature. Salt: ionic; its crystals are brittle and it conducts when dissolved.`,
    x1: `<b>B</b>, SiO₂: a network of Si–O bonds.`,
    x2: `<b>D</b>, molecular: weak IMFs mean soft and easy to melt.`,
    note: `En este transfer se califica un punto por sólido con tipo y propiedad correctos, y uno por el vocabulario.`
  }
},

/* ===================== CHEM-08.05 ===================== */
{
  code: `CHEM-08.05`, titleEs: `¿Por qué el agua hierve a menos temperatura en Denver?`,
  hook: {
    q: `Why does water boil at a lower temperature in Denver?`, isNew: true, context: `Food & drinks`, art: `denver`,
    intro: `In Miami, water boils at 100 °C. In Denver, a mile above sea level, it boils at about 95 °C, and pasta takes longer to cook. Same water, same stove.`,
    notice: `Look at the package of a cake mix or pasta. Write any high-altitude directions you find.`,
    wonder: `Write one question you have about cooking in the mountains.`,
    predictQ: `Why does it boil sooner in Denver?`,
    options: [`The weather is colder there`, `There's less air pushing down on the water`, `The water has fewer minerals`],
    leads: `Vapor pressure and phase diagrams`
  },
  notes: {
    subtitle: `Phase diagrams and vapor pressure`,
    idea: `A liquid boils when its vapor pressure equals the pressure around it. With less outside pressure, it boils at a lower temperature.`,
    diagram: { art: `phasediag`, mh: 215 },
    law: { title: `How to read the diagram`, html: `<p style="font-size:13.5px;margin-top:6px"><b>1.</b> Find the temperature across and the pressure up.<br><b>2.</b> The region tells you the phase.<br><b>3.</b> On a line, two phases exist together.<br><b>4.</b> Crossing a line is a phase change.<br><b>5.</b> At the triple point, all three phases exist together.</p>` },
    words: [[`vapor pressure`, `push of the vapor above its liquid`], [`normal boiling point`, `boiling point at 1 atm`], [`triple point`, `solid, liquid and gas together`], [`critical point`, `beyond it, liquid and gas are alike`]],
    example: {
      q: `The triple point of CO₂ is at −57 °C and 5.1 atm. Can dry ice melt into a liquid on your kitchen counter?`,
      steps: [`Asked for: can liquid CO₂ exist at 1 atm?`, `Triple point: 5.1 atm. The kitchen: 1 atm.`, `Below the triple point's pressure there's no liquid region.`, `1 atm < 5.1 atm, so heating it goes straight from solid to gas.`, `<b>No. It sublimates (at −78 °C).</b>`, `It fits: dry ice never leaves a puddle.`, `Water is different: its triple point is at only 0.006 atm.`]
    },
    watch: `Read the axes first: temperature goes across and pressure goes up. <span class="tag c">E07</span> The bubbles in boiling water are water vapor, not air or separate H₂ and O₂. <span class="tag c">E02</span>`,
    say: [`It boils when its vapor pressure equals…`, `Crossing this line means the substance changes from ___ to ___.`]
  },
  practice: {
    subtitle: `Pressure and boiling`,
    p1: { q: `Use the phase diagram of water in your notes.`, fill: `At 1 atm and 50 °C, water is a ___.<br>At 1 atm and 120 °C, it's a ___.<br>On the line between liquid and gas there are ___ phases.` },
    p2: { q: `A pressure cooker keeps the steam in, at about 2 atm. Why does food cook faster inside?`, hint: `at 2 atm, water boils at about 120 °C.` },
    p3: { q: `Boiling water around the world (approximate):`, tag: `Data`, wide: true, table: { head: [`Place`, `Height`, `Air pressure`, `Boils at`], rows: [[`Miami`, `0 m`, `1.00 atm`, `100 °C`], [`Denver`, `1,600 m`, `0.83 atm`, `95 °C`], [`Mexico City`, `2,240 m`, `0.77 atm`, `93 °C`], [`Mt. Everest`, `8,850 m`, `0.33 atm`, `71 °C`]] }, parts: [`a) What is water's vapor pressure at 93 °C? How do you know?`, `b) Why does an egg take longer to boil on a mountain?`] },
    transfer: { title: `freeze-dried strawberries`, q: `To make them, strawberries are frozen and put in a chamber with a pressure below 0.006 atm, then warmed gently. The ice disappears without ever getting the fruit wet. Use the phase diagram of water to explain it.` }
  },
  exit: {
    q1: { q: `A liquid boils when its vapor pressure is…`, opts: [`equal to the outside pressure`, `zero`, `exactly 1 atm, always`, `lower than the outside pressure`], because: true },
    q2: { q: `What is special about the triple point?`, opts: [`Three substances mix there`, `The liquid boils three times faster`, `Solid, liquid and gas exist together`, `Nothing can exist above it`] }
  },
  guide: {
    objetivo: `El alumno lee un diagrama de fases y explica la ebullición como la igualdad entre presión de vapor y presión externa.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar cambios de fase (CHEM-01.04) y volatilidad (CHEM-08.02).`, `Tener un video de agua que hierve a temperatura ambiente en una cámara de vacío. No se hace en casa.`],
    demo: `Muestra el dibujo de las dos ollas. Pregunta en cuál se cuece antes la pasta.`,
    errores: [[`«Si hierve antes, cocina más rápido.»`, `"Which water is hotter, at 95 °C or at 100 °C?"`], [`«Todo hierve a 100 °C.»`, `"What would you change to make water boil at 80 °C?"`], [`«Las burbujas son aire.»`, `"The water has been boiling for ten minutes. Where would the air come from?"`]],
    A: `Recorrer el diagrama con el dedo: primero una línea horizontal a 1 atm, nombrando cada fase.`,
    B: `Pendiente negativa de la línea sólido–líquido del agua, fluidos supercríticos y curvas de presión de vapor.`,
    codes: [[`E07`, `confundir los ejes del diagrama`], [`E02`, `hervir antes = cocinar más rápido`], [`E05`, `no decir a qué presión`]]
  },
  key: {
    hook: `<b>B</b>. At a higher altitude there's less air above, so the air pressure is lower (about 0.83 atm in Denver). The vapor pressure of the water reaches that value at about 95 °C, and the water boils.`,
    p1: `Liquid; gas; two.`,
    p2: `At a higher pressure, water boils at a higher temperature. The food is surrounded by water and steam at about 120 °C instead of 100 °C, so it cooks faster.`,
    p3: `a) 0.77 atm, because at 93 °C water boils in Mexico City: its vapor pressure equals the air pressure there. b) The water boils at a lower temperature and doesn't get hotter while it boils, so the egg cooks in cooler water.`,
    transfer: `Claim: the ice turns straight into vapor (it sublimates). Evidence: the pressure is below 0.006 atm, the pressure of water's triple point. Reasoning: at that pressure the diagram has no liquid region, so warming the ice crosses only the line between solid and gas. The water leaves without melting.`,
    x1: `<b>A</b>: vapor pressure = outside pressure.`,
    x2: `<b>C</b>: the three phases exist together.`,
    note: `Las presiones y temperaturas de la tabla son aproximadas; cambian un poco con el clima.`
  }
}
);
}
