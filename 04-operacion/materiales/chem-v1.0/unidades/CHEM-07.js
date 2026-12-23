/* Forth: kits v1.0, unidad CHEM-07 Covalent Bonding and Molecular Structure. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', CL = '#BB8055', DK = '#172820', OX = '#c97f6a', NI = '#7fa9b8', CA = '#8d9a94';
/* Estructura de Lewis. a: [símbolo, x, y, ángulos de sus pares solitarios]; b: [átomo, átomo, orden del enlace]
   Ángulos en grados: 0 derecha, 90 abajo, 180 izquierda, 270 arriba. */
const lew = (a, b, fs = 20) => b.map(([i, j, n]) => {
  const [, x1, y1] = a[i], [, x2, y2] = a[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, g = fs * .62;
  return (n === 1 ? [0] : n === 2 ? [-3, 3] : [-5, 0, 5]).map(o => `<path d="M${(x1 + ux * g - uy * o).toFixed(1)} ${(y1 + uy * g + ux * o).toFixed(1)}L${(x2 - ux * g - uy * o).toFixed(1)} ${(y2 - uy * g + ux * o).toFixed(1)}" stroke="${FO}" stroke-width="2.2"/>`).join('');
}).join('') + a.map(([s, x, y, lp = []]) => `<text x="${x}" y="${(y + fs * .36).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${fs}" font-weight="800" fill="${FO}">${s}</text>` + lp.map(d => { const r = d * Math.PI / 180, R = fs * .82, cx = x + R * Math.cos(r), cy = y + R * Math.sin(r), o = fs * .2; return [-o, o].map(k => `<circle cx="${(cx - k * Math.sin(r)).toFixed(1)}" cy="${(cy + k * Math.cos(r)).toFixed(1)}" r="${(fs * .125).toFixed(1)}" fill="${CL}"/>`).join(''); }).join('')).join('');
const lsvg = (w, h, a, b, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:inline-block;vertical-align:middle" role="img" aria-label="${label}">${lew(a, b, 15)}</svg>`;
// Esfera de un modelo molecular
const ball = (x, y, r, f, s = '', t = DK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="2"/>${s ? `<text x="${x}" y="${(y + r * .33).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${(r * .95).toFixed(1)}" font-weight="800" fill="${t}">${s}</text>` : ''}`;
const stick = (x1, y1, x2, y2, w = 5) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${FO}" stroke-width="${w}" stroke-linecap="round"/>`;
const wedge = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * 5, ny = (x2 - x1) / L * 5; return `<path d="M${x1} ${y1}L${(x2 + nx).toFixed(1)} ${(y2 + ny).toFixed(1)}L${(x2 - nx).toFixed(1)} ${(y2 - ny).toFixed(1)}Z" fill="${FO}"/>`; };
const dash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${FO}" stroke-width="5" stroke-dasharray="2.500 3.500"/>`;

window.ART = Object.assign(window.ART || {}, {
  chips: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A puffed-up bag of potato chips and a few chips next to it">
    <path d="M52 14H170Q160 26 168 44Q186 86 168 124Q160 138 170 150H52Q62 138 54 124Q36 86 54 44Q62 26 52 14Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M56 24H166M56 140H166" stroke="${F}" stroke-width="2" stroke-dasharray="4 3"/>
    <ellipse cx="111" cy="82" rx="46" ry="30" fill="${W}" stroke="${F}" stroke-width="2.500"/>${T(111, 89, 'CHIPS', 'text-anchor="middle" font-size="20" font-weight="800"')}
    <path d="M206 116q6-26 34-22 28 2 26 24-8 18-32 16-26-2-28-18Z" fill="#e8c46a" stroke="${F}" stroke-width="2.500"/><path d="M218 114q18-12 38 0" fill="none" stroke="#b98a2e" stroke-width="2.500"/>
    <path d="M214 66q10-18 32-12 24 6 18 24-10 12-30 8-20-4-20-20Z" fill="#e8c46a" stroke="${F}" stroke-width="2.500"/><path d="M226 66q14-8 28 4" fill="none" stroke="#b98a2e" stroke-width="2.500"/></svg>`,

  sharing: ({ T, F, C, S, D }) => {
    const mol = (cx, s, n, lone, name, sub) => {
      const y = 60, d = 27, dots = (arr, f) => arr.map(([x, z]) => `<circle cx="${x}" cy="${z}" r="3.600" fill="${f}"/>`).join('');
      const sh = Array.from({ length: n }, (_, i) => { const yy = y + (i - (n - 1) / 2) * 15; return [[cx - 5.500, yy], [cx + 5.500, yy]]; }).flat();
      const L = lone.map(a => { const r = a * Math.PI / 180; return [[-1, 1].map(k => { const q = r + k * .13; return [cx - d + 38 * Math.cos(q), y + 38 * Math.sin(q)]; }), [-1, 1].map(k => { const q = Math.PI - r + k * .13; return [cx + d + 38 * Math.cos(q), y + 38 * Math.sin(q)]; })].flat(); }).flat().map(([a, b]) => [a.toFixed(1), b.toFixed(1)]);
      return `<circle cx="${cx - d}" cy="${y}" r="45" fill="${S}" fill-opacity=".45" stroke="${F}" stroke-width="1.600"/><circle cx="${cx + d}" cy="${y}" r="45" fill="${S}" fill-opacity=".45" stroke="${F}" stroke-width="1.600"/>${dots(sh, C)}${dots(L, F)}${T(cx - d - 12, y + 7, s, 'text-anchor="middle" font-size="19" font-weight="800"')}${T(cx + d + 12, y + 7, s, 'text-anchor="middle" font-size="19" font-weight="800"')}${T(cx, 126, name, 'text-anchor="middle" font-weight="700"')}${T(cx, 143, sub, 'text-anchor="middle" font-weight="400" font-size="12.5"')}`;
    };
    return `<svg viewBox="0 0 456 150" role="img" aria-label="Fluorine shares one pair of electrons, a single bond; oxygen shares two pairs, a double bond; nitrogen shares three pairs, a triple bond">
      ${mol(78, 'F', 1, [100, 180, 260], 'F₂: single bond', '1 shared pair')}${mol(228, 'O', 2, [125, 235], 'O₂: double bond', '2 shared pairs')}${mol(378, 'N', 3, [180], 'N₂: triple bond', '3 shared pairs')}</svg>`;
  },

  coalarm: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A carbon monoxide alarm on a wall and a glass of soda with carbon dioxide bubbles">
    <rect x="16" y="22" width="130" height="92" rx="14" fill="${W}" stroke="${F}" stroke-width="3"/><rect x="30" y="36" width="60" height="30" rx="4" fill="${D}"/>${T(60, 58, '0', 'text-anchor="middle" font-size="20" font-weight="800" fill="#8fd19e"')}<circle cx="120" cy="51" r="12" fill="${C}" stroke="${F}" stroke-width="2.500"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${34 + i * 15} 80V100" stroke="${F}" stroke-width="4" stroke-linecap="round"/>`).join('')}${T(81, 138, 'carbon', 'text-anchor="middle" font-size="14"')}${T(81, 154, 'monoxide alarm', 'text-anchor="middle" font-size="14"')}
    <path d="M196 20L206 116H266L276 20" fill="${W}" fill-opacity=".5" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M199 38H273L265 114.500H207Z" fill="${C}" fill-opacity=".75"/>${[[216, 100], [230, 84], [246, 98], [256, 74], [222, 62], [240, 52], [258, 48], [212, 46]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="${W}" fill-opacity=".8" stroke="${F}" stroke-width="1"/>`).join('')}
    ${T(236, 138, 'carbon dioxide', 'text-anchor="middle" font-size="14"')}${T(236, 154, 'in soda', 'text-anchor="middle" font-size="14"')}</svg>`,

  acidmap: ({ T, F, C, S, D }) => {
    const row = (y, ion, nm, e1, e2, ac, an) => `<rect x="6" y="${y}" width="150" height="44" rx="8" fill="#e3e8dc"/>${T(81, y + 18, `${ion}`, 'text-anchor="middle" font-weight="800"')}${T(81, y + 35, `${nm}<tspan font-weight="800" fill="#8a5631">${e1}</tspan>`, 'text-anchor="middle" font-weight="500" font-size="13"')}
      <path d="M164 ${y + 22}h34m-8-6l8 6-8 6" fill="none" stroke="${C}" stroke-width="2.600"/>
      <rect x="206" y="${y}" width="218" height="44" rx="8" fill="#f3e6db"/>${T(315, y + 18, ac, 'text-anchor="middle" font-weight="800"')}${T(315, y + 35, an.replace('*', `<tspan font-weight="800" fill="#8a5631">${e2}</tspan>`).replace('^', '<tspan font-weight="800" fill="#8a5631">hydro</tspan>'), 'text-anchor="middle" font-weight="500" font-size="13"')}`;
    return `<svg viewBox="0 0 430 176" role="img" aria-label="Naming acids: chloride, ending in ide, becomes hydrochloric acid; nitrate, ending in ate, becomes nitric acid; nitrite, ending in ite, becomes nitrous acid">
      ${T(81, 14, 'ending of the ion', 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(315, 14, 'name of the acid', 'text-anchor="middle" font-weight="700" font-size="12.5"')}
      ${row(22, 'Cl⁻', 'chlor', 'ide', 'ic', 'HCl(aq)', '^chlor* acid')}${row(74, 'NO₃⁻', 'nitr', 'ate', 'ic', 'HNO₃(aq)', 'nitr* acid')}${row(126, 'NO₂⁻', 'nitr', 'ite', 'ous', 'HNO₂(aq)', 'nitr* acid')}</svg>`;
  },

  sameformula: ({ T, F, C, S, W, D }) => `<svg viewBox="22 0 270 164" role="img" aria-label="A bottle of hand sanitizer and a spray can for warts, both with the formula C2H6O">
    <path d="M62 52h44q18 6 18 26V138a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10V78q0-20 18-26Z" fill="#dfe8e6" stroke="${F}" stroke-width="3"/><rect x="72" y="34" width="24" height="18" fill="${F}"/><path d="M84 34V20M84 20H52v8" fill="none" stroke="${F}" stroke-width="7" stroke-linejoin="round"/><rect x="50" y="82" width="68" height="50" rx="4" fill="${W}" stroke="${F}" stroke-width="2"/>${T(84, 103, 'hand', 'text-anchor="middle" font-size="12.5"')}${T(84, 119, 'sanitizer', 'text-anchor="middle" font-size="12.5"')}
    <g transform="translate(24 0)">    <path d="M190 58q0-14 14-14h32q14 0 14 14V148H190Z" fill="${C}" stroke="${F}" stroke-width="3"/><rect x="206" y="24" width="28" height="20" rx="4" fill="${W}" stroke="${F}" stroke-width="3"/><circle cx="212" cy="34" r="2.500" fill="${F}"/><path d="M200 30l-16-7M199 35H181M200 40l-16 7" stroke="${F}" stroke-width="2.500" stroke-linecap="round"/><rect x="190" y="82" width="60" height="50" fill="${W}" stroke="${F}" stroke-width="2"/>${T(220, 103, 'wart', 'text-anchor="middle" font-size="12.5"')}${T(220, 119, 'spray', 'text-anchor="middle" font-size="12.5"')}</g>
    ${T(163, 74, 'C₂H₆O', 'text-anchor="middle" font-size="16" font-weight="800"')}</svg>`,

  lewsteps: ({ T, F, C, S }) => {
    const h = (x, n, s) => `<circle cx="${x}" cy="16" r="11" fill="${F}"/>${T(x, 20.500, n, 'text-anchor="middle" font-weight="800" fill="#EDF0E7"')}${T(x + 17, 20.500, s, 'font-weight="700"')}`;
    return `<svg viewBox="0 0 450 164" role="img" aria-label="Lewis structure of carbon dioxide in three steps: connect the atoms with single bonds, fill the oxygens with lone pairs, then turn two lone pairs into double bonds">
      ${h(16, 1, 'connect')}${h(166, 2, 'fill the outside')}${h(322, 3, 'fix the center')}
      ${lew([['O', 28, 70], ['C', 70, 70], ['O', 112, 70]], [[0, 1, 1], [1, 2, 1]])}
      ${lew([['O', 178, 70, [90, 180, 270]], ['C', 222, 70], ['O', 266, 70, [0, 90, 270]]], [[0, 1, 1], [1, 2, 1]])}
      ${lew([['O', 334, 70, [120, 240]], ['C', 380, 70], ['O', 426, 70, [60, 300]]], [[0, 1, 2], [1, 2, 2]])}
      ${T(70, 116, '2 bonds: 4 e⁻', 'text-anchor="middle" font-weight="500"')}${T(222, 116, '4 + 12 = 16 e⁻', 'text-anchor="middle" font-weight="500"')}${T(380, 116, 'C now has 8', 'text-anchor="middle" font-weight="500"')}
      ${T(70, 134, '12 left', 'text-anchor="middle" font-weight="500"')}${T(222, 134, 'C has only 4', 'text-anchor="middle" font-weight="500"')}${T(380, 134, 'still 16 e⁻', 'text-anchor="middle" font-weight="500"')}
      ${T(225, 158, 'CO₂: 4 + 2 × 6 = 16 valence electrons', 'text-anchor="middle" font-weight="700" font-size="13.5"')}</svg>`;
  },

  bentstraight: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 310 160" role="img" aria-label="Ball models of a carbon dioxide molecule, straight, and a water molecule, bent">
    ${ball(36, 66, 21, OX, 'O')}${ball(114, 66, 21, OX, 'O')}${ball(75, 66, 23, CA, 'C')}${T(75, 130, 'carbon dioxide', 'text-anchor="middle" font-size="14"')}${T(75, 148, 'CO₂', 'text-anchor="middle" font-size="14" font-weight="800"')}
    ${ball(196, 86, 16, W, 'H')}${ball(270, 86, 16, W, 'H')}${ball(233, 57, 26, OX, 'O')}${T(233, 130, 'water', 'text-anchor="middle" font-size="14"')}${T(233, 148, 'H₂O', 'text-anchor="middle" font-size="14" font-weight="800"')}</svg>`,

  shapes: ({ T, F, C, S, W, D }) => {
    const r = 9.500, c = (x, y) => ball(x, y, 12, C), o = (x, y) => ball(x, y, r, W);
    const lp = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C-14-10-12-31 0-31S14-10 0 0Z" fill="${S}" stroke="${F}" stroke-width="1.400"/><circle cx="-4" cy="-21" r="2.300" fill="${F}"/><circle cx="4" cy="-21" r="2.300" fill="${F}"/></g>`;
    const t = (x, a, b, d) => T(x, 118, a, 'text-anchor="middle" font-weight="700" font-size="12.5"') + T(x, 135, b, 'text-anchor="middle" font-weight="700" font-size="13" fill="#8a5631"') + T(x, 151, d, 'text-anchor="middle" font-weight="400" font-size="11.5"');
    return `<svg viewBox="0 0 474 158" role="img" aria-label="Five molecular shapes: linear, 180 degrees; trigonal planar, 120; tetrahedral, 109.5; trigonal pyramidal, about 107, with one lone pair; bent, about 104.5, with two lone pairs">
      ${stick(16, 60, 76, 60)}${o(14, 60)}${o(78, 60)}${c(46, 60)}${t(46, 'linear', '180°', '2 domains')}
      ${stick(140, 62, 140, 28)}${stick(140, 62, 111, 79)}${stick(140, 62, 169, 79)}${o(140, 26)}${o(109, 80)}${o(171, 80)}${c(140, 62)}${t(140, 'trigonal planar', '120°', '3 domains')}
      ${stick(236, 54, 236, 20)}${stick(236, 54, 205, 68)}${dash(236, 54, 263, 62)}${wedge(236, 54, 247, 87)}${o(236, 18)}${o(203, 69)}${o(268, 63)}${o(249, 90)}${c(236, 54)}${t(236, 'tetrahedral', '109.5°', '4 domains')}
      ${lp(332, 52, 0)}${stick(332, 56, 301, 70)}${dash(332, 56, 359, 64)}${wedge(332, 56, 343, 87)}${o(299, 71)}${o(364, 65)}${o(345, 90)}${c(332, 56)}${t(332, 'trig. pyramidal', '107°', '3 + 1 lone pair')}
      ${lp(428, 50, -38)}${lp(428, 50, 38)}${stick(428, 54, 402, 76)}${stick(428, 54, 454, 76)}${o(400, 78)}${o(456, 78)}${c(428, 54)}${t(428, 'bent', '104.5°', '2 + 2 lone pairs')}</svg>`;
  },

  greasypan: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A greasy frying pan, a bottle of dish soap and a faucet dripping water">
    <path d="M110 108H188" stroke="${F}" stroke-width="11" stroke-linecap="round"/><ellipse cx="70" cy="104" rx="60" ry="32" fill="${F}"/><ellipse cx="70" cy="100" rx="50" ry="25" fill="#4d5a54"/>${[[48, 94, 14, 7], [80, 106, 17, 8], [94, 90, 8, 4], [58, 112, 7, 3.5]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#e3b04f" fill-opacity=".9"/><ellipse cx="${x - a * .3}" cy="${y - b * .3}" rx="${a * .3}" ry="${b * .25}" fill="${W}"/>`).join('')}
    <path d="M40 8H76q12 0 12 12v14H74V24H40Z" fill="#a9b0ad" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M81 42q-6 9 0 12 6-3 0-12ZM81 60q-6 9 0 12 6-3 0-12Z" fill="#7fa9b8" stroke="${F}" stroke-width="1.500"/>
    <path d="M222 60q-6 6-6 18v58a12 12 0 0 0 12 12h40a12 12 0 0 0 12-12V78q0-12-6-18Z" fill="${C}" stroke="${F}" stroke-width="3"/><path d="M234 60V40H262V60Z" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M242 40V28H254V40" fill="${W}" stroke="${F}" stroke-width="3"/><rect x="226" y="82" width="44" height="42" rx="4" fill="${W}"/>${T(248, 101, 'dish', 'text-anchor="middle"')}${T(248, 117, 'soap', 'text-anchor="middle"')}</svg>`,

  dipoles: ({ T, F, C, S, W, D }) => {
    const pull = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; return `<path d="M${x1} ${y1}L${x2} ${y2}M${(x2 - u * 8 - v * 6).toFixed(1)} ${(y2 - v * 8 + u * 6).toFixed(1)}L${x2} ${y2}L${(x2 - u * 8 + v * 6).toFixed(1)} ${(y2 - v * 8 - u * 6).toFixed(1)}" fill="none" stroke="${C}" stroke-width="3"/><path d="M${(x1 + u * 5 - v * 5).toFixed(1)} ${(y1 + v * 5 + u * 5).toFixed(1)}L${(x1 + u * 5 + v * 5).toFixed(1)} ${(y1 + v * 5 - u * 5).toFixed(1)}" stroke="${C}" stroke-width="3"/>`; };
    const d = (x, y, s) => T(x, y, s, 'text-anchor="middle" font-size="13" font-weight="700" fill="#8a5631"');
    return `<svg viewBox="0 0 440 172" role="img" aria-label="In carbon dioxide the two pulls are equal and opposite, so they cancel and the molecule is nonpolar; in water both pulls point toward oxygen, so the molecule is polar">
      ${stick(54, 74, 158, 74)}${ball(46, 74, 18, OX, 'O')}${ball(166, 74, 18, OX, 'O')}${ball(106, 74, 19, CA, 'C')}${pull(96, 40, 48, 40)}${pull(116, 40, 164, 40)}${d(46, 112, 'δ−')}${d(106, 113, 'δ+')}${d(166, 112, 'δ−')}
      ${T(106, 142, 'pulls cancel', 'text-anchor="middle" font-weight="500"')}${T(106, 161, 'CO₂: nonpolar molecule', 'text-anchor="middle" font-weight="700"')}
      ${stick(330, 50, 286, 88)}${stick(330, 50, 374, 88)}${ball(330, 48, 22, OX, 'O')}${ball(284, 90, 14, W, 'H')}${ball(376, 90, 14, W, 'H')}${pull(262, 78, 298, 46)}${pull(398, 78, 362, 46)}${d(330, 18, 'δ−')}${d(284, 121, 'δ+')}${d(376, 121, 'δ+')}
      ${T(330, 142, 'pulls add up', 'text-anchor="middle" font-weight="500"')}${T(330, 161, 'H₂O: polar molecule', 'text-anchor="middle" font-weight="700"')}<path d="M220 16V160" stroke="${S}" stroke-width="1.500"/></svg>`;
  },

  pencildiamond: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A pencil drawing a line, next to a diamond">
    <g transform="rotate(-38 82 82)"><rect x="54" y="70" width="104" height="24" fill="${C}" stroke="${F}" stroke-width="2.500"/><path d="M54 78H158M54 86H158" stroke="${F}" stroke-width="1.200"/><rect x="146" y="70" width="12" height="24" fill="#a9b0ad" stroke="${F}" stroke-width="2.500"/><rect x="158" y="70" width="14" height="24" rx="4" fill="#d99a8b" stroke="${F}" stroke-width="2.500"/><path d="M54 70L18 82 54 94Z" fill="#ecd6b4" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M29 78L16 82 29 86Z" fill="${D}"/></g>
    <path d="M30 124q18 12 36 2t38 6 44-4" fill="none" stroke="#5a6660" stroke-width="4" stroke-linecap="round"/>
    <path d="M196 52L214 30H262L280 52L238 116Z" fill="#e6f0f2" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M196 52H280M214 30L222 52 238 30 254 52 262 30M222 52L238 116 254 52" fill="none" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>
    ${T(84, 154, 'graphite', 'text-anchor="middle" font-size="14"')}${T(238, 154, 'diamond', 'text-anchor="middle" font-size="14"')}</svg>`,

  sigmapi: ({ T, F, C, S, W, D }) => {
    const lobe = (x, y, s) => `<path d="M${x} ${y}C${x - 19} ${y - 12 * s} ${x - 17} ${y - 40 * s} ${x} ${y - 40 * s}S${x + 19} ${y - 12 * s} ${x} ${y}Z" fill="${C}" fill-opacity=".55" stroke="${F}" stroke-width="1.600"/>`;
    return `<svg viewBox="0 0 440 178" role="img" aria-label="Ethylene: one sigma bond lies directly between the two carbons and one pi bond has two regions, above and below the sigma bond">
      <path d="M96 40C124 18 158 18 186 40M96 116C124 138 158 138 186 116" fill="none" stroke="${C}" stroke-width="7" stroke-opacity=".55"/>
      ${lobe(96, 78, 1)}${lobe(96, 78, -1)}${lobe(186, 78, 1)}${lobe(186, 78, -1)}
      <ellipse cx="141" cy="78" rx="37" ry="11" fill="${S}" stroke="${F}" stroke-width="1.800"/>
      ${stick(96, 78, 44, 52, 3)}${stick(96, 78, 44, 104, 3)}${stick(186, 78, 238, 52, 3)}${stick(186, 78, 238, 104, 3)}
      ${ball(40, 50, 12, W, 'H')}${ball(40, 106, 12, W, 'H')}${ball(242, 50, 12, W, 'H')}${ball(242, 106, 12, W, 'H')}${ball(96, 78, 13, CA, 'C')}${ball(186, 78, 13, CA, 'C')}
      ${T(141, 167, 'C₂H₄: C=C is 1 σ + 1 π', 'text-anchor="middle" font-weight="700"')}
      ${T(141, 83, 'σ', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(141, 20, 'π', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(280, 36, 'π bond', 'font-weight="800" font-size="15"')}${T(280, 53, 'p orbitals overlap', 'font-weight="400"')}${T(280, 69, 'above and below', 'font-weight="400"')}
      ${T(280, 118, 'σ bond', 'font-weight="800" font-size="15"')}${T(280, 135, 'hybrid orbitals overlap', 'font-weight="400"')}${T(280, 151, 'between the two atoms', 'font-weight="400"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-07.01 ===================== */
{
  code: `CHEM-07.01`, titleEs: `¿Por qué las bolsas de papas llevan nitrógeno?`,
  hook: {
    q: `Why are chip bags filled with nitrogen and not regular air?`, isNew: true, context: `Food & drinks`, art: `chips`,
    intro: `That puffy bag isn't half empty by accident. Before sealing it, the factory pushes out the air and fills the bag with nitrogen gas. The chips stay fresh for months. In open air, they go stale in days.`,
    notice: `Look at the next bag of chips you open. Write two things you notice about the bag and the chips.`,
    wonder: `Write one question you have about the gas inside.`,
    predictQ: `Why does nitrogen keep chips fresh?`,
    options: [`Nitrogen is colder than air`, `Nitrogen's atoms hold each other so tightly that it hardly reacts`, `Nitrogen makes the chips crunchier`],
    leads: `Single, double and triple bonds`
  },
  notes: {
    subtitle: `Covalent bonds`,
    idea: `Nonmetal atoms share pairs of electrons so that each one ends up with a full outer level. Shared pairs count for both atoms.`,
    diagram: { art: `sharing` },
    law: { title: `More sharing: shorter and stronger`, html: `<table style="margin-top:6px"><thead><tr><th>Bond</th><th>Length</th><th>Energy to break</th></tr></thead><tbody><tr><td><b>C–C</b> single</td><td>154 pm</td><td>347 kJ/mol</td></tr><tr><td><b>C=C</b> double</td><td>134 pm</td><td>614 kJ/mol</td></tr><tr><td><b>C≡C</b> triple</td><td>120 pm</td><td>839 kJ/mol</td></tr></tbody></table>` },
    words: [[`covalent bond`, `a shared pair of electrons`], [`molecule`, `atoms joined by covalent bonds`], [`lone pair`, `a pair that isn't shared`], [`bond energy`, `energy needed to break a bond`]],
    example: {
      q: `How many electrons do two oxygen atoms share in O₂? What kind of bond is it?`,
      steps: [`Asked for: shared electrons and type of bond.`, `Oxygen is in group 16: 6 valence electrons.`, `Atoms share until each one has 8.`, `Each O needs 2 more, so each one shares 2: 4 shared electrons.`, `<b>4 shared electrons (2 pairs): a double bond, O=O</b>`, `Each O: 4 unshared + 4 shared = 8.`, `Nitrogen needs 3 more, so N₂ has a triple bond.`]
    },
    watch: `Covalent means <b>sharing</b>; ionic means transferring. <span class="tag c">E02</span> A double bond is stronger than a single bond, but not twice as strong: 614 is less than 2 × 347. <span class="tag c">E05</span>`,
    say: [`Each atom needs ___ more electrons, so they share…`, `A triple bond is harder to break because three pairs are shared.`]
  },
  practice: {
    subtitle: `Sharing electrons`,
    p1: { q: `Build a fluorine molecule, F₂.`, fill: `Each F has ___ valence electrons.<br>Each F needs ___ more.<br>They share ___ pair: a ___ bond.` },
    p2: { q: `It takes 941 kJ/mol to break N≡N and 495 kJ/mol to break O=O. Which gas reacts more easily? Why?`, hint: `before atoms can react, their old bonds have to break.` },
    p3: { q: `Three bonds between carbon and oxygen:`, tag: `Data`, wide: true, table: { head: [`Bond`, `Length (pm)`, `Energy (kJ/mol)`], rows: [[`C–O`, `143`, `358`], [`C=O`, `123`, `745`], [`C≡O`, `113`, `1,072`]] }, parts: [`a) Which one is the hardest to break?`, `b) What happens to the length as more pairs are shared? Why?`] },
    transfer: { title: `surrounded by nitrogen`, q: `About 78% of the air is nitrogen gas, N₂, and plants need nitrogen to grow. But most plants can't use the nitrogen in the air, so farmers add fertilizer. Use bonds to explain why.` }
  },
  exit: {
    q1: { q: `A covalent bond forms when two atoms…`, opts: [`Share electrons`, `Transfer electrons`, `Share protons`, `Have opposite charges`], inline: true, because: true },
    q2: { q: `Which bond is the shortest?`, opts: [`C–C`, `C=C`, `C≡C`, `They're all the same`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el enlace covalente como electrones compartidos y compara enlaces simples, dobles y triples en longitud y energía.`,
    antes: [`Tener una bolsa de papas sin abrir para el hook.`, `Repasar símbolos de Lewis (CHEM-04.06).`, `Tener una tabla de energías de enlace (varían un poco según el libro).`],
    demo: `Muestra una bolsa de papas cerrada, apriétala y pregunta qué hay adentro además de papas.`,
    errores: [[`«Compartir es lo mismo que dar.»`, `"Who has the electrons after they bond?"`], [`«Un triple enlace es el triple de fuerte.»`, `"Look at the numbers. Is 839 three times 347?"`], [`«Más enlaces, átomos más separados.»`, `"If more electrons hold them together, do they get closer or farther?"`]],
    A: `Dibujar puntos y encerrar en un círculo los pares compartidos de H₂, F₂, O₂ y N₂.`,
    B: `Curva de energía contra distancia, y comparar energía y longitud entre pares de átomos distintos.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-07.02 en la misma hora.`,
    codes: [[`E02`, `compartir = transferir`], [`E07`, `leer mal la tabla de enlaces`]]
  },
  key: {
    hook: `<b>B</b>. N₂ has a triple bond, one of the strongest there is (941 kJ/mol), so it hardly reacts. The oxygen in air reacts with the oil in the chips and makes them taste stale.`,
    p1: `7; 1; 1 pair, a single bond.`,
    p2: `Oxygen: its bond takes about half the energy to break, so its atoms are available to react more easily.`,
    p3: `a) C≡O (1,072 kJ/mol). b) It gets shorter, from 143 to 113 pm: more shared electrons pull the two nuclei closer together.`,
    transfer: `Claim: plants can't break the N₂ molecule. Evidence: its atoms share three pairs of electrons and it takes 941 kJ/mol to separate them. Reasoning: to build other molecules, plants would first need to break that bond. Fertilizer contains nitrogen that's already in compounds they can use. (Some bacteria can break N₂.)`,
    x1: `<b>A</b>, share electrons.`,
    x2: `<b>C</b>, C≡C: three shared pairs pull the nuclei closest.`
  }
},

/* ===================== CHEM-07.02 ===================== */
{
  code: `CHEM-07.02`, titleEs: `Monóxido o dióxido: unas letras cambian todo`,
  hook: {
    q: `Why do homes have alarms for carbon monoxide but not for the carbon dioxide in soda?`, isNew: true, context: `Health`, art: `coalarm`,
    intro: `You breathe out carbon dioxide all day long, and it puts the bubbles in soda. Carbon monoxide has no smell and can be deadly, so many homes have an alarm for it. The names are almost the same.`,
    notice: `Look for a carbon monoxide alarm at home or online. Write what the label says.`,
    wonder: `Write one question you have about these two gases.`,
    predictQ: `What do "mon-" and "di-" tell you?`,
    options: [`How dangerous the gas is`, `Whether the gas is hot or cold`, `How many oxygen atoms are in each molecule`],
    leads: `Naming molecules and acids`
  },
  notes: {
    subtitle: `Naming molecular compounds and acids`,
    idea: `When two nonmetals bond, there are many possible combinations. The name uses prefixes to count the atoms of each one.`,
    diagram: { art: `acidmap` },
    law: { title: `Prefixes count atoms`, html: `<table style="margin-top:6px"><tbody><tr><td><b>1</b> mono-</td><td><b>6</b> hexa-</td></tr><tr><td><b>2</b> di-</td><td><b>7</b> hepta-</td></tr><tr><td><b>3</b> tri-</td><td><b>8</b> octa-</td></tr><tr><td><b>4</b> tetra-</td><td><b>9</b> nona-</td></tr><tr><td><b>5</b> penta-</td><td><b>10</b> deca-</td></tr></tbody></table><p class="small" style="margin-top:4px">Second element ends in -ide. The first never takes mono-.</p>` },
    words: [[`molecular compound`, `made of nonmetals`], [`acid (for now)`, `starts with H, dissolved in water (aq)`], [`binary acid`, `H + one element: hydro-…-ic`], [`oxyacid`, `H + a polyatomic ion with oxygen`]],
    example: {
      q: `Name P₂O₅ and H₂SO₄(aq).`,
      steps: [`Asked for: two names.`, `P₂O₅: two nonmetals. H₂SO₄(aq): starts with H, so it's an acid.`, `Molecular: count with prefixes. Acid: change the ion's ending.`, `2 = di, 5 = penta. SO₄²⁻ is sulf<b>ate</b>, so it becomes sulfur<b>ic</b>.`, `<b>diphosphorus pentoxide; sulfuric acid</b>`, `Work backward: 2 P and 5 O. It matches.`, `"Pentaoxide" loses its a before a vowel: pentoxide.`]
    },
    watch: `Prefixes are only for two nonmetals: Na₂O is sodium oxide, not disodium oxide. <span class="tag c">E06</span> Hydro- is only for acids <b>without</b> oxygen: HNO₃ is nitric acid, not hydronitric. <span class="tag c">E06</span>`,
    say: [`It's two nonmetals, so I use prefixes.`, `The ion ends in -ate, so the acid ends in -ic.`]
  },
  practice: {
    subtitle: `Names of molecules and acids`,
    p1: { q: `Name each molecule.`, fill: `(a) CO₂ → <span class="blank" style="min-width:190px"></span><br>(b) SF₆ → <span class="blank" style="min-width:190px"></span><br>(c) N₂O → <span class="blank" style="min-width:190px"></span>` },
    p2: { q: `Name H₂CO₃(aq), the acid that makes soda a little sour.`, hint: `the ion is carbonate, CO₃²⁻. What does -ate become?` },
    p3: { q: `Fill in the missing name or formula.`, tag: `Table`, table: { head: [`Formula`, `Name`], rows: [[`PCl₃`, ``], [``, `carbon tetrachloride`], [`HBr(aq)`, ``], [``, `phosphoric acid`]] }, parts: [] },
    transfer: { title: `at the dentist`, q: `N₂O is the "laughing gas" some dentists use. NO₂ is a brown, toxic gas found in smog. A student says, "Same elements, so it's the same gas."`, cols: [[`N₂O`, `Name and atoms`], [`NO₂`, `Name and atoms`], [`Your answer`, `Why is the student wrong?`]] }
  },
  exit: {
    q1: { q: `What is the name of PCl₅?`, opts: [`Phosphorus chloride`, `Phosphorus pentachloride`, `Pentaphosphorus chloride`, `Monophosphorus pentachloride`], because: true },
    q2: { q: `SO₃²⁻ is the sulfite ion. What is the name of H₂SO₃(aq)?`, opts: [`Sulfuric acid`, `Hydrosulfuric acid`, `Sulfur acid`, `Sulfurous acid`], inline: true }
  },
  guide: {
    objetivo: `El alumno nombra compuestos moleculares con prefijos y ácidos binarios y oxácidos según la terminación del ion.`,
    antes: [`Repasar iones poliatómicos (CHEM-06.03): nitrate, nitrite, sulfate, sulfite, carbonate, phosphate.`, `Tener dos pilas de tarjetas: compuestos iónicos y moleculares.`, `Tratar el monóxido de carbono con datos, sin asustar.`],
    demo: `Muestra la foto de una alarma de monóxido y una lata de soda; pide que lea los dos nombres.`,
    errores: [[`«MgCl₂ es magnesium dichloride.»`, `"Is magnesium a metal or a nonmetal?"`], [`«Mono- va siempre.»`, `"Do we say monocarbon dioxide?"`], [`«Todos los ácidos empiezan con hydro-.»`, `"Does sulfuric acid have oxygen in it?"`]],
    A: `Primero clasificar (¿iónico, molecular o ácido?) con un mapa de tres ramas; luego nombrar.`,
    B: `Series per-…-ate / hypo-…-ite del cloro y nombres mezclados sin avisar el tipo.`,
    codes: [[`E06`, `prefijos en compuestos iónicos; hydro- en oxácidos`], [`E01`, `no saber los prefijos o los iones`], [`E05`, `no ver el (aq) o el metal`]]
  },
  key: {
    hook: `<b>C</b>. CO has one oxygen atom and CO₂ has two. That small difference makes two different substances: CO sticks to the hemoglobin in your blood and takes oxygen's place, and CO₂ doesn't do that.`,
    p1: `(a) carbon dioxide (b) sulfur hexafluoride (c) dinitrogen monoxide`,
    p2: `Carbonic acid: carbonate → carbonic.`,
    p3: `PCl₃: phosphorus trichloride · carbon tetrachloride: CCl₄ · HBr(aq): hydrobromic acid · phosphoric acid: H₃PO₄.`,
    transfer: `N₂O: dinitrogen monoxide, 2 nitrogen atoms and 1 oxygen. NO₂: nitrogen dioxide, 1 nitrogen and 2 oxygen. The student is wrong because a substance depends on how many atoms of each element are in the molecule, not just which elements. Different molecules have different properties.`,
    x1: `<b>B</b>, phosphorus pentachloride: 5 chlorine atoms, and the first element doesn't take mono-.`,
    x2: `<b>D</b>, sulfurous acid: -ite becomes -ous.`
  }
},

/* ===================== CHEM-07.03 ===================== */
{
  code: `CHEM-07.03`, titleEs: `Misma fórmula, dos sustancias muy distintas`,
  hook: {
    q: `How can hand sanitizer and wart spray have the same formula?`, isNew: true, context: `Health`, art: `sameformula`,
    intro: `The alcohol in hand sanitizer is C₂H₆O. So is a gas used in sprays that freeze off warts. One is a liquid at room temperature; the other boils at −24 °C. A formula clearly doesn't tell the whole story.`,
    notice: `Compare the two products in the picture. Write what's the same and what's different.`,
    wonder: `Write one question you have about molecules with the same formula.`,
    predictQ: `What is different about the two molecules?`,
    options: [`The same atoms are connected in a different order`, `One has more atoms than the other`, `One is just a colder version of the other`],
    leads: `Drawing Lewis structures`
  },
  notes: {
    subtitle: `Lewis structures`,
    idea: `A Lewis structure is a map of the valence electrons. It shows which atoms are connected, how many pairs they share and which pairs are left over.`,
    diagram: { art: `lewsteps` },
    law: { title: `Five steps`, html: `<ol class="ul" style="font-size:13.5px"><li><b>Count</b> valence electrons (anion: add; cation: subtract).</li><li><b>Connect</b> with single bonds. Least electronegative in the center, never H.</li><li><b>Fill</b> the outer atoms up to 8 (H: 2).</li><li><b>Leftovers</b> go on the central atom.</li><li><b>Center short of 8?</b> Turn lone pairs into double or triple bonds.</li></ol>` },
    words: [[`bonding pair`, `shared pair, drawn as a line`], [`lone pair`, `unshared pair, drawn as two dots`], [`resonance`, `more than one valid structure (honors)`], [`formal charge`, `valence e⁻ − dots − lines (honors)`]],
    example: {
      q: `Draw the Lewis structure of formaldehyde, CH₂O.`,
      steps: [`Asked for: the Lewis structure of CH₂O.`, `Valence electrons: C 4 + H 2 × 1 + O 6 = 12.`, `C goes in the center. H is always on the outside.`, `3 bonds use 6; the other 6 go on O. C has only 6, so make C=O.`, `${lsvg(92, 58, [['H', 14, 12], ['H', 14, 46], ['C', 40, 29], ['O', 74, 29, [300, 60]]], [[0, 2, 1], [1, 2, 1], [2, 3, 2]], 'Lewis structure of formaldehyde: carbon with two single bonds to hydrogen and a double bond to oxygen, which has two lone pairs')}`, `4 lines (8) + 2 lone pairs (4) = 12 electrons. It matches.`, `C has 8, O has 8 and each H has 2.`]
    },
    watch: `Count the electrons <b>before</b> you draw, and count again at the end: the totals must match. <span class="tag c">E08</span> Lone pairs are part of the structure. Don't leave them out. <span class="tag c">E01</span>`,
    say: [`It has ___ valence electrons in total.`, `The center has only 6, so I need a double bond.`]
  },
  practice: {
    subtitle: `Drawing molecules`,
    p1: { q: `Plan the Lewis structure of water, H₂O. Then draw it on the back and count again.`, fill: `Total valence electrons: ___<br>Bonds: ___<br>Lone pairs on O: ___` },
    p2: { q: `Draw the Lewis structure of ammonia, NH₃.`, hint: `it has 8 valence electrons. Three bonds use 6 of them.` },
    p3: { q: `Count, then draw. Use brackets and a charge for the ion.`, tag: `Draw`, table: { head: [`Molecule or ion`, `Valence electrons`, `Lewis structure`], rows: [[`N₂`, ``, ``], [`HCN`, ``, ``], [`NH₄⁺`, ``, ``]].map(r => [`<span style="display:inline-block;height:36px">${r[0]}</span>`, r[1], r[2]]) }, parts: [] },
    transfer: { title: `back to C₂H₆O`, q: `In ethanol (sanitizer), the atoms go C–C–O. In dimethyl ether (wart spray), they go C–O–C. Add the hydrogens and lone pairs.`, cols: [[`Ethanol`, `C–C–O`], [`Dimethyl ether`, `C–O–C`], [`Same or different?`, `What does the drawing show that C₂H₆O doesn't?`]] }
  },
  exit: {
    q1: { q: `How many valence electrons go in the Lewis structure of SO₂?`, opts: [`12`, `16`, `18`, `24`], inline: true, because: true },
    q2: { q: `In the Lewis structure of PCl₃, the phosphorus atom has…`, opts: [`No lone pairs`, `1 lone pair`, `2 lone pairs`, `3 lone pairs`], inline: true }
  },
  guide: {
    objetivo: `El alumno dibuja estructuras de Lewis de moléculas e iones poliatómicos con un método de cinco pasos y comprueba el total de electrones.`,
    antes: [`Tema de 2 sesiones: enlaces simples y dobles en la primera; iones, resonancia y casos honors en la segunda.`, `Preparar una pizarra compartida donde el alumno pueda dibujar.`, `Ver si su curso pide carga formal y excepciones al octeto.`],
    demo: `Muestra los dos productos con la misma fórmula y deja la pregunta abierta.`,
    errores: [[`«Dibujo primero y cuento después.»`, `"How will you know when to stop adding dots?"`], [`«El hidrógeno puede ir en el centro.»`, `"How many bonds can hydrogen make?"`], [`«Ya puse los enlaces, terminé.»`, `"You counted 8 electrons. How many are in your drawing?"`]],
    A: `Moléculas de 8 electrones primero (H₂O, NH₃, CH₄); plantilla con los cinco pasos y casillas para contar.`,
    B: `Resonancia (O₃, NO₃⁻), carga formal y excepciones: BF₃ (6), PCl₅ (10) y SF₆ (12).`,
    nota: `Tema de 2 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E08`, `no contar antes de dibujar`], [`E01`, `olvidar pares solitarios`], [`E09`, `no comprobar el total al final`]]
  },
  key: {
    hook: `<b>A</b>. Both molecules have 2 C, 6 H and 1 O, but in a different order: C–C–O in ethanol and C–O–C in dimethyl ether. A different structure means a different substance.`,
    p1: `8 electrons; 2 bonds and 2 lone pairs (4 + 4 = 8). &nbsp; ${lsvg(104, 34, [['H', 14, 20], ['O', 50, 20, [250, 290].map(a => a === 250 ? 235 : 305)], ['H', 86, 20]], [[0, 1, 1], [1, 2, 1]], 'Lewis structure of water with two lone pairs on oxygen')}`,
    p2: `3 bonds and 1 lone pair on N: 8 electrons. &nbsp; ${lsvg(104, 62, [['H', 14, 22], ['N', 50, 22, [270]], ['H', 86, 22], ['H', 50, 52]], [[0, 1, 1], [1, 2, 1], [1, 3, 1]], 'Lewis structure of ammonia with one lone pair on nitrogen')}`,
    p3: `N₂: 10 ${lsvg(92, 26, [['N', 28, 13, [180]], ['N', 62, 13, [0]]], [[0, 1, 3]], 'Nitrogen: triple bond and one lone pair on each atom')} · HCN: 10 ${lsvg(112, 26, [['H', 12, 13], ['C', 44, 13], ['N', 80, 13, [0]]], [[0, 1, 1], [1, 2, 3]], 'HCN: single bond H to C, triple bond C to N, one lone pair on nitrogen')} · NH₄⁺: 5 + 4 − 1 = 8, four N–H bonds, no lone pairs, in brackets with a + charge.`,
    transfer: `Ethanol: CH₃–CH₂–O–H. Dimethyl ether: CH₃–O–CH₃. In both, O has 2 lone pairs and there are 20 valence electrons (8 bonds and 2 lone pairs). The drawing shows the order of the atoms: only ethanol has an O–H bond.`,
    x1: `<b>C</b>, 18: 6 + 2 × 6.`,
    x2: `<b>B</b>, 1 lone pair: 5 valence electrons, 3 of them in bonds.`,
    note: `Transfer: un punto por cada estructura correcta, uno por los pares solitarios y uno por la explicación.`
  }
},

/* ===================== CHEM-07.04 ===================== */
{
  code: `CHEM-07.04`, titleEs: `¿Por qué la molécula de agua está doblada?`,
  hook: {
    q: `Why is water bent and not straight?`, isNew: true, context: `Everyday`, art: `bentstraight`,
    intro: `Carbon dioxide and water both have three atoms. Every CO₂ molecule is straight, and every water molecule is bent at the same angle. Without that bend, ice wouldn't float and rain wouldn't form drops.`,
    notice: `Compare the two models. Write two things that are the same and one that's different.`,
    wonder: `Write one question you have about the shapes of molecules.`,
    predictQ: `What bends the water molecule?`,
    options: [`The two hydrogen atoms attract each other`, `Pairs of electrons on the oxygen push the bonds`, `Moving water bends its molecules`],
    leads: `VSEPR and molecular shape`
  },
  notes: {
    subtitle: `VSEPR and molecular shape`,
    idea: `Electron pairs repel each other, so they spread out as far as possible around the central atom. That decides the shape of the molecule.`,
    diagram: { art: `shapes` },
    law: { title: `From Lewis to shape`, html: `<ol class="ul" style="font-size:13.5px"><li><b>Draw</b> the Lewis structure.</li><li><b>Count domains</b> on the central atom: each lone pair is 1, and each bond is 1 (single, double or triple).</li><li><b>Spread them out:</b> 2, 3 or 4 domains.</li><li><b>Name the shape</b> by looking only at the atoms.</li></ol>` },
    words: [[`VSEPR`, `electron pairs repel, so they spread out`], [`electron domain`, `a lone pair or a bond of any kind`], [`electron geometry`, `arrangement of all the domains`], [`molecular shape`, `arrangement of the atoms only`]],
    example: {
      q: `Predict the shape and bond angle of ammonia, NH₃.`,
      steps: [`Asked for: shape and angle.`, `Lewis structure: N with 3 single bonds and 1 lone pair.`, `3 bonds + 1 lone pair = 4 domains, so start from a tetrahedron.`, `Look only at the atoms: N on top of three H atoms.`, `<b>Trigonal pyramidal, about 107°</b>`, `A lone pair pushes harder than a bond, so it's less than 109.5°.`, `CH₄ also has 4 domains, but no lone pair: tetrahedral, 109.5°.`]
    },
    watch: `A double bond counts as <b>one</b> domain. <span class="tag c">E06</span> Don't mix up the two names: water's domains form a tetrahedron, but its molecular shape is bent. <span class="tag c">E06</span>`,
    say: [`It has ___ domains, so they spread out at about ___.`, `The lone pairs push the bonds closer together.`]
  },
  practice: {
    subtitle: `Predicting shapes`,
    p1: { q: `Carbon tetrachloride, CCl₄.`, fill: `Domains: ___ &nbsp; Lone pairs on C: ___<br>Shape: ___<br>Bond angle: ___` },
    p2: { q: `CO₂ has two double bonds and no lone pairs on C. What is its shape and its angle?`, hint: `each double bond counts as one domain.` },
    p3: { q: `Draw each Lewis structure on the back, then complete the table.`, tag: `Table`, table: { head: [`Molecule`, `Domains`, `Lone pairs (center)`, `Shape`, `Angle (approx.)`], rows: [[`BF₃`, ``, ``, ``, ``], [`PCl₃`, ``, ``, ``, ``], [`OF₂`, ``, ``, ``, ``], [`CH₂O`, ``, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the balloon model`, q: `Tie four balloons together by their knots. They push each other apart and make a tetrahedron, even if you try to lay them flat. How is that like VSEPR?`, cols: [[`With balloons`, `What do they do, and why?`], [`In a molecule`, `What plays the same role?`], [`Where it breaks down`, `What doesn't the model show?`]] }
  },
  exit: {
    q1: { q: `What is the shape of methane, CH₄?`, opts: [`Square`, `Tetrahedral`, `Trigonal pyramidal`, `Bent`], inline: true, because: true },
    q2: { q: `Why is the angle in water smaller than the angle in methane?`, opts: [`Oxygen is heavier than carbon`, `The hydrogen atoms attract each other`, `Lone pairs push harder than bonds`, `Water is a liquid`] }
  },
  guide: {
    objetivo: `El alumno predice la forma y el ángulo de enlace de una molécula a partir de su estructura de Lewis y los dominios electrónicos.`,
    antes: [`Tema de 1.5 sesiones: 2, 3 y 4 dominios sin pares solitarios primero; pares solitarios después.`, `Tener abierto PhET Molecule Shapes o globos inflados.`, `Repasar la estructura de Lewis de H₂O, NH₃, CH₄ y CO₂.`],
    demo: `Muestra los dos modelos y pregunta por qué uno está derecho y el otro no. Guarda los globos para la explicación.`,
    errores: [[`«Un doble enlace cuenta como dos.»`, `"Do the two pairs of a double bond point in different directions?"`], [`«El agua es tetraédrica.»`, `"If you could only see the atoms, what shape would you see?"`], [`«CH₄ es una cruz plana con 90°.»`, `"Can the four bonds get farther apart if you leave the paper?"`]],
    A: `Las cinco formas básicas con modelo 3D o globos; tabla de dominios a la vista.`,
    B: `Geometrías de 5 y 6 dominios (PCl₅, SF₄, XeF₄) y moléculas con más de un átomo central.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `contar el doble enlace como dos; confundir forma y geometría`], [`E01`, `olvidar los pares solitarios`], [`E08`, `no dibujar Lewis primero`]]
  },
  key: {
    hook: `<b>B</b>. Oxygen in water has 2 lone pairs besides its 2 bonds. The four domains spread out, and the lone pairs push the bonds together until the angle is about 104.5°. The carbon in CO₂ has no lone pairs, so its two bonds point in opposite directions.`,
    p1: `4 domains, 0 lone pairs; tetrahedral; 109.5°.`,
    p2: `2 domains: linear, 180°.`,
    p3: `BF₃: 3, 0, trigonal planar, 120° · PCl₃: 4, 1, trigonal pyramidal, less than 109.5° (about 100°) · OF₂: 4, 2, bent, less than 109.5° (about 103°) · CH₂O: 3, 0, trigonal planar, about 120°.`,
    transfer: `Balloons: each one takes up space and pushes the others, so they end up as far apart as possible. Molecule: the four electron domains repel each other because they're all negative. It breaks down because balloons push by touching, not by charge, and they don't show that lone pairs push harder than bonds.`,
    x1: `<b>B</b>, tetrahedral: 4 domains and no lone pairs.`,
    x2: `<b>C</b>: water has 2 lone pairs on oxygen; methane has none.`
  }
},

/* ===================== CHEM-07.05 ===================== */
{
  code: `CHEM-07.05`, titleEs: `¿Por qué el jabón quita la grasa?`,
  hook: {
    q: `Why does soap remove grease?`, isNew: false, context: `Everyday`, art: `greasypan`,
    intro: `Rinse a greasy pan with plain water and the grease just sits there. Add a few drops of dish soap, and it washes right off. Water and grease don't mix, so the soap has to do something special.`,
    notice: `Put a drop of oil in a glass of water. Then add a drop of dish soap and stir. Write what you see.`,
    wonder: `Write one question you have about oil, water and soap.`,
    predictQ: `What does the soap do?`,
    options: [`It melts the grease`, `It makes the water heavier than the grease`, `One end of it goes with water and the other with grease`],
    leads: `Polar and nonpolar molecules`
  },
  notes: {
    subtitle: `Bond polarity and molecular polarity`,
    idea: `When atoms share electrons unequally, the bond is polar. Whether the whole molecule is polar depends on its shape, too.`,
    diagram: { art: `dipoles` },
    law: { title: `Is the bond polar?`, html: `<table style="margin-top:6px"><thead><tr><th>EN difference</th><th>Bond</th></tr></thead><tbody><tr><td>less than 0.5</td><td>nonpolar covalent</td></tr><tr><td>0.5 to 1.7</td><td>polar covalent</td></tr><tr><td>more than 1.7</td><td>mostly ionic</td></tr></tbody></table><p class="small" style="margin-top:4px"><b>EN:</b> F 4.0 · O 3.4 · Cl 3.2 · N 3.0 · C 2.6 · S 2.6 · H 2.2 · Na 0.9<br>Cutoffs vary a little by textbook.</p>` },
    words: [[`polar bond`, `electrons shared unequally`], [`dipole`, `one end slightly +, the other slightly −`], [`δ+ and δ−`, `partial charges, smaller than 1+ or 1−`], [`nonpolar molecule`, `no polar bonds, or the pulls cancel`]],
    example: {
      q: `Is ammonia, NH₃, a polar molecule?`,
      steps: [`Asked for: the polarity of the whole molecule.`, `EN: N 3.0 and H 2.2. Shape: trigonal pyramidal.`, `First the bonds, then the shape: do the pulls cancel?`, `3.0 − 2.2 = 0.8, so each bond is polar. All pulls point up to N.`, `<b>NH₃ is polar.</b>`, `The N end is δ− and the H end is δ+. Two different ends.`, `If it were flat and symmetrical, the pulls would cancel.`]
    },
    watch: `Polar bonds don't always make a polar molecule: in CO₂ the pulls cancel. <span class="tag c">E02</span> Always check two things, in order: the bonds, then the shape. <span class="tag c">E08</span>`,
    say: [`The bond is polar because ___ pulls the electrons harder.`, `The molecule is nonpolar because the pulls cancel.`]
  },
  practice: {
    subtitle: `Polar or nonpolar?`,
    p1: { q: `Use the EN values in your notes. Write the difference and the type of bond.`, fill: `C–O: ___ , ___<br>Cl–Cl: ___ , ___<br>Na–Cl: ___ , ___` },
    p2: { q: `CF₄ has four polar bonds. Is the molecule polar? Explain.`, hint: `it's tetrahedral, and all four corners are the same.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Molecule`, `Polar bonds?`, `Shape`, `Polar molecule?`], rows: [[`HCl`, ``, ``, ``], [`O₂`, ``, ``, ``], [`CCl₄`, ``, ``, ``], [`NF₃`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the microwave`, q: `A microwave oven heats food by making polar molecules turn back and forth. A bowl of soup gets very hot, but a dry paper plate stays almost cool. Explain the difference.` }
  },
  exit: {
    q1: { q: `Which molecule is nonpolar even though its bonds are polar?`, opts: [`H₂O`, `NH₃`, `CO₂`, `HCl`], inline: true, because: true },
    q2: { q: `In a polar bond, the shared electrons spend more time…`, opts: [`Near the more electronegative atom`, `Exactly in the middle`, `Near the less electronegative atom`, `Outside the molecule`] }
  },
  guide: {
    objetivo: `El alumno decide si un enlace es polar con la diferencia de electronegatividad y si la molécula lo es con su forma.`,
    antes: [`Tener agua, aceite y jabón de trastes para la demostración (segura en casa).`, `Repasar electronegatividad (CHEM-05.04) y formas (CHEM-07.04).`, `Ver qué límites usa su libro: 0.4 o 0.5, y 1.7 o 2.0.`],
    demo: `Pon una gota de aceite en agua, agrega jabón y revuelve frente a la cámara.`,
    errores: [[`«Si los enlaces son polares, la molécula es polar.»`, `"In a tug-of-war with equal teams, who moves?"`], [`«δ− es lo mismo que 1−.»`, `"Did the atom gain a whole electron?"`], [`«El jabón derrite la grasa.»`, `"Does cold water with soap work too?"`]],
    A: `Flechas de jalón sobre moléculas ya dibujadas; decidir solo «se cancelan» o «no se cancelan».`,
    B: `Moléculas con átomos distintos (CHCl₃), momentos dipolares y adelantar fuerzas intermoleculares (CHEM-08).`,
    codes: [[`E02`, `enlaces polares = molécula polar`], [`E08`, `no revisar la forma`], [`E03`, `restar mal las electronegatividades`]]
  },
  key: {
    hook: `<b>C</b>. A soap particle has a charged end that goes with water (polar) and a long tail that goes with grease (nonpolar). It surrounds tiny drops of grease, and the water carries them away.`,
    p1: `C–O: 0.8, polar covalent · Cl–Cl: 0, nonpolar covalent · Na–Cl: 2.3, mostly ionic.`,
    p2: `No. Each C–F bond is polar (4.0 − 2.6 = 1.4), but the molecule is a symmetrical tetrahedron, so the four pulls cancel.`,
    p3: `HCl: yes (1.0), linear, polar · O₂: no (0), linear, nonpolar · CCl₄: yes (0.6), tetrahedral, nonpolar · NF₃: yes (1.0), trigonal pyramidal, polar.`,
    transfer: `Claim: soup heats up because it's full of water, a polar molecule. Evidence: water is bent and its O–H bonds are polar, so it has a δ− end and a δ+ end; a dry plate has very little water. Reasoning: microwaves make polar molecules turn, and as they turn they push their neighbors and heat the food.`,
    x1: `<b>C</b>, CO₂: it's linear, so its two equal pulls cancel.`,
    x2: `<b>A</b>, near the more electronegative atom.`
  }
},

/* ===================== CHEM-07.06 ===================== */
{
  code: `CHEM-07.06`, titleEs: `El lápiz y el diamante: el mismo elemento`,
  hook: {
    q: `How can pencil graphite and diamond be the same element?`, isNew: true, context: `Everyday`, art: `pencildiamond`,
    intro: `The graphite in a pencil is so soft that it rubs off on paper. Diamond is so hard that it cuts glass and stone. Both are made of carbon atoms and nothing else.`,
    notice: `Rub a pencil on paper and then touch the mark. Write two things you notice.`,
    wonder: `Write one question you have about carbon.`,
    predictQ: `What makes diamond and graphite so different?`,
    options: [`Each carbon bonds to a different number of neighbors`, `Diamond has a hidden metal inside`, `Diamond is made of harder atoms`],
    leads: `Hybrid orbitals, σ and π bonds`
  },
  notes: {
    subtitle: `Hybridization (honors)`,
    idea: `When atoms bond, their s and p orbitals mix into new, equal ones called hybrid orbitals. The number of domains tells you how many get mixed.`,
    diagram: { art: `sigmapi` },
    law: { title: `Domains tell you the hybrid`, html: `<table style="margin-top:6px"><thead><tr><th>Domains</th><th>Hybrid</th><th>Angle</th><th>Example</th></tr></thead><tbody><tr><td>4</td><td><b>sp³</b></td><td>109.5°</td><td>CH₄</td></tr><tr><td>3</td><td><b>sp²</b></td><td>120°</td><td>C₂H₄</td></tr><tr><td>2</td><td><b>sp</b></td><td>180°</td><td>CO₂</td></tr></tbody></table><p class="small" style="margin-top:4px">Single = 1 σ · Double = 1 σ + 1 π · Triple = 1 σ + 2 π</p>` },
    words: [[`hybrid orbital`, `a mix of s and p orbitals`], [`sigma (σ) bond`, `overlap directly between the atoms`], [`pi (π) bond`, `overlap above and below the σ bond`], [`electron domain`, `a lone pair or a bond of any kind`]],
    example: {
      q: `Find the hybridization of each carbon in C₂H₄ and count its σ and π bonds.`,
      steps: [`Asked for: hybridization, σ bonds and π bonds.`, `Lewis structure: H₂C=CH₂.`, `Domains give the hybrid; lines give σ and π.`, `Each C has 3 domains. Bonds: 4 C–H and 1 C=C.`, `<b>sp²; 5 σ bonds and 1 π bond</b>`, `5 + 1 = 6 pairs = 12 electrons, the same as 2(4) + 4(1).`, `sp² means 120° angles: the molecule is flat.`]
    },
    watch: `Count <b>domains</b>, not lines: a double bond is one domain. <span class="tag c">E06</span> Lone pairs count too: the oxygen in water has 4 domains, so it's sp³. <span class="tag c">E08</span>`,
    say: [`It has ___ domains, so it's ___ hybridized.`, `A double bond has one sigma and one pi bond.`]
  },
  practice: {
    subtitle: `Hybridization, σ and π`,
    p1: { q: `Count the domains and write the hybridization.`, fill: `C in CH₄: ___ → ___<br>B in BF₃: ___ → ___<br>C in CO₂: ___ → ___` },
    p2: { q: `How many σ and π bonds does N₂ (N≡N) have?`, hint: `the first bond between two atoms is always σ.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Molecule`, `Domains (center)`, `Hybridization`, `σ bonds`, `π bonds`], rows: [[`NH₃`, ``, ``, ``, ``], [`CH₂O`, ``, ``, ``, ``], [`HCN`, ``, ``, ``, ``], [`H₂O`, ``, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the pencil and the ring`, q: `In diamond, each carbon bonds to 4 others in all directions. In graphite, each carbon bonds to 3 others in flat sheets. Only graphite conducts electricity.`, cols: [[`Diamond`, `Hybridization, and why it's hard`], [`Graphite`, `Hybridization, and why it writes`], [`Electricity`, `Why does only graphite conduct?`]] }
  },
  exit: {
    q1: { q: `What is the hybridization of the carbon in CO₂?`, opts: [`sp`, `sp²`, `sp³`, `s`], inline: true, because: true },
    q2: { q: `A triple bond is made of…`, opts: [`3 σ bonds`, `2 σ and 1 π`, `1 σ and 2 π`, `3 π bonds`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica la hibridación del átomo central con sus dominios electrónicos y cuenta enlaces sigma y pi.`,
    antes: [`Tema honors: confirmar que su curso lo pide antes de dedicarle una sesión.`, `Repasar dominios (CHEM-07.04) y formas de los orbitales s y p (CHEM-04.03).`, `Tener un visor 3D o globos para mostrar sp, sp² y sp³.`],
    demo: `Raya una hoja con un lápiz y muestra la foto de un diamante; di que los dos son carbono.`,
    errores: [[`«El doble enlace es dos enlaces sigma.»`, `"Can two bonds fit in the same space between the atoms?"`], [`«sp³ significa tres dominios.»`, `"How many orbitals do you get if you mix one s and three p?"`], [`«Los pares solitarios no cuentan.»`, `"How many domains does the oxygen in water have?"`]],
    A: `Tema opcional en el programa A: basta con contar dominios y reconocer enlaces sencillos, dobles y triples.`,
    B: `Diagramas de energía de la hibridación, moléculas con varios centros y por qué un doble enlace no gira.`,
    codes: [[`E06`, `contar líneas y no dominios`], [`E08`, `olvidar los pares solitarios`], [`E02`, `sp³ = tres dominios`]]
  },
  key: {
    hook: `<b>A</b>. In diamond, each carbon has 4 neighbors (sp³) in a rigid 3-D network. In graphite, each carbon has 3 neighbors (sp²) in flat sheets that slide over each other. (Pencil "lead" is graphite with some clay.)`,
    p1: `CH₄: 4 → sp³ · BF₃: 3 → sp² · CO₂: 2 → sp.`,
    p2: `1 σ and 2 π.`,
    p3: `NH₃: 4, sp³, 3, 0 · CH₂O: 3, sp², 3, 1 · HCN: 2, sp, 2, 2 · H₂O: 4, sp³, 2, 0.`,
    transfer: `Diamond: sp³; strong bonds in every direction hold each atom in place, so it's very hard. Graphite: sp²; the sheets are strong, but the attraction between sheets is weak, so they slide off onto the paper. Electricity: each carbon in graphite has one electron left in a p orbital that can move along the sheet. In diamond, all four electrons are locked in bonds.`,
    x1: `<b>A</b>, sp: 2 domains (each double bond counts as one).`,
    x2: `<b>C</b>, 1 σ and 2 π.`
  }
}
);
}
