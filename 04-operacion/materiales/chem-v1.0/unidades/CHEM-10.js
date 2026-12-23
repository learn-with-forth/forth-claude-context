/* Forth: kits v1.0, unidad CHEM-10 Chemical Reactions. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', OX = '#c97f6a', CA = '#8d9a94', BL = '#7fa9b8', LT = '#e3e8dc', CR = '#f3e6db';
// Encabezado con ancho mínimo, para dejar espacio de escritura en la tabla
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,36vw)">${s}</span>`;
const wide = n => `<span class="blank" style="min-width:${n}px"></span>`;
// Espacio corto para coeficientes
const co = `<span class="blank" style="min-width:26px"></span>`;
const ball = (x, y, r, f, s = '', t = DK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="1.8"/>${s ? `<text x="${x}" y="${(y + r * .36).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${(r * 1.05).toFixed(1)}" font-weight="800" fill="${t}">${s}</text>` : ''}`;
// Moléculas: agua, O₂, CO₂, CH₄
const mH2O = (x, y) => ball(x - 10, y + 8, 6, '#ffffff', 'H') + ball(x + 10, y + 8, 6, '#ffffff', 'H') + ball(x, y, 10, OX, 'O');
const mO2 = (x, y) => ball(x - 9, y, 10, OX, 'O') + ball(x + 9, y, 10, OX, 'O');
const mCO2 = (x, y) => ball(x - 17, y, 10, OX, 'O') + ball(x + 17, y, 10, OX, 'O') + ball(x, y, 10, CA, 'C');
const mCH4 = (x, y) => [[-12, -10], [12, -10], [-12, 10], [12, 10]].map(([a, b]) => ball(x + a, y + b, 6, '#ffffff', 'H')).join('') + ball(x, y, 11, CA, 'C');

window.ART = Object.assign(window.ART || {}, {
  onion: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="An onion cut in half with a knife on a cutting board, and an eye with a tear">
    <rect x="10" y="118" width="196" height="24" rx="8" fill="${C}" stroke="${F}" stroke-width="3"/>
    <path d="M22 116q-4-52 46-58 50 6 46 58Z" fill="#f4ecd8" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${[34, 23, 12].map(r => `<path d="M${68 - r} 115q-2-${r * 1.2} ${r}-${r * 1.32} ${r + 2} ${r * .12} ${r} ${r * 1.32}" fill="none" stroke="#a98bb0" stroke-width="2.600"/>`).join('')}<path d="M62 58q2-12-4-22M68 57q0-12 4-24M74 58q0-8 10-16" fill="none" stroke="${F}" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M128 112L196 60q14 8 4 24L160 112Z" fill="#dfe8e6" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M196 62L222 40" stroke="${F}" stroke-width="12" stroke-linecap="round"/>
    <path d="M224 98q32-34 66 0-34 30-66 0Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><circle cx="257" cy="96" r="12" fill="#7a5c3e"/><circle cx="257" cy="96" r="5.500" fill="${F}"/><path d="M280 114q-9 14 0 20 9-6 0-20Z" fill="${BL}" stroke="${F}" stroke-width="2"/></svg>`,

  eqparts: ({ T, F, C, S, W }) => {
    const big = (x, s) => T(x, 74, s, 'text-anchor="middle" font-size="27" font-weight="800"'), st = (x, s) => T(x, 76, s, 'text-anchor="middle" font-size="15" font-weight="700" fill="#8a5631"');
    return `<svg viewBox="0 0 440 134" role="img" aria-label="Parts of an equation: 2 H2 gas plus O2 gas yields 2 H2O liquid. Reactants on the left, products on the right, coefficients in front and states in parentheses">
      <rect x="4" y="38" width="238" height="56" rx="9" fill="${LT}"/><rect x="298" y="38" width="138" height="56" rx="9" fill="${CR}"/>
      ${big(24, '2')}${big(60, 'H₂')}${st(94, '(g)')}${big(130, '+')}${big(168, 'O₂')}${st(202, '(g)')}<path d="M252 66h34m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3.200"/>${big(316, '2')}${big(362, 'H₂O')}${st(410, '(l)')}
      ${T(123, 24, 'reactants', 'text-anchor="middle" font-weight="700" font-size="14.5"')}${T(367, 24, 'products', 'text-anchor="middle" font-weight="700" font-size="14.5"')}${T(269, 48, 'yields', 'text-anchor="middle" font-weight="500" font-size="12"')}
      <path d="M24 82V112M94 82V112M184 86V112M410 82V112" stroke="${C}" stroke-width="1.800"/>${T(6, 126, 'coefficient', 'font-weight="500" font-size="12.5"')}${T(184, 126, 'subscript', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(84, 126, 'state: gas', 'font-weight="500" font-size="12"')}${T(432, 126, 'state: liquid', 'text-anchor="end" font-weight="500" font-size="12.5"')}</svg>`;
  },

  campfire: ({ T, F, C, S, W, flame }) => {
    const log = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><rect x="${x - 48}" y="${y - 9}" width="96" height="18" rx="8" fill="#8a5631" stroke="${F}" stroke-width="2.500"/><ellipse cx="${x + 45}" cy="${y}" rx="6" ry="9" fill="#dcb67c" stroke="${F}" stroke-width="2"/></g>`;
    return `<svg viewBox="0 0 310 160" role="img" aria-label="A big campfire at night and, the next morning, a small pile of ash">
      ${flame(76, 14, 118, C)}${flame(50, 42, 118, C)}${flame(102, 42, 118, C)}${flame(76, 58, 118, '#f0c85a')}${log(76, 122, 14)}${log(76, 122, -14)}
      <path d="M150 84H190m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3.500"/><path d="M206 132q14-18 34-16 26-4 40 16Z" fill="#a9b0ad" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>${[[228, 126], [244, 122], [258, 127]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="${F}"/>`).join('')}
      ${T(76, 156, 'at night', 'text-anchor="middle" font-size="14"')}${T(243, 156, 'in the morning', 'text-anchor="middle" font-size="14"')}</svg>`;
  },

  balanced: ({ T, F, C, S, W }) => {
    const t = (x, y, s, a = 'middle', w = 700) => T(x, y, s, `text-anchor="${a}" font-weight="${w}"`);
    return `<svg viewBox="0 0 450 176" role="img" aria-label="One methane and two oxygen molecules become one carbon dioxide and two water molecules: 1 carbon, 4 hydrogens and 4 oxygens on each side">
      <rect x="4" y="4" width="196" height="92" rx="9" fill="${LT}"/><rect x="250" y="4" width="196" height="92" rx="9" fill="${CR}"/><path d="M208 50h34m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3.200"/>
      ${mCH4(46, 46)}${mO2(142, 28)}${mO2(142, 66)}${T(92, 52, '+', 'text-anchor="middle" font-size="20" font-weight="800"')}${mCO2(296, 46)}${mH2O(396, 24)}${mH2O(396, 66)}${T(350, 52, '+', 'text-anchor="middle" font-size="20" font-weight="800"')}
      ${T(102, 118, 'CH₄ + 2 O₂', 'text-anchor="middle" font-size="16" font-weight="800"')}${T(348, 118, 'CO₂ + 2 H₂O', 'text-anchor="middle" font-size="16" font-weight="800"')}
      <rect x="4" y="132" width="442" height="38" rx="8" fill="${F}"/>${T(102, 156, 'C 1 · H 4 · O 4', `text-anchor="middle" font-size="15" font-weight="700" fill="${IV}"`)}${T(225, 157, '=', `text-anchor="middle" font-size="20" font-weight="800" fill="${IV}"`)}${T(348, 156, 'C 1 · H 4 · O 4', `text-anchor="middle" font-size="15" font-weight="700" fill="${IV}"`)}</svg>`;
  },

  tailpipe: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="The back of a car with drops of water falling from the tailpipe onto a dry street">
    <path d="M0 18H96q34 0 46 26l12 26q10 4 10 16v26H0Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M0 30H92q22 0 32 18l10 20H0Z" fill="#dfe8e6" stroke="${F}" stroke-width="2.500"/><rect x="136" y="78" width="22" height="13" rx="4" fill="#a5432f" stroke="${F}" stroke-width="2"/><rect x="104" y="100" width="64" height="13" rx="5" fill="#a9b0ad" stroke="${F}" stroke-width="2.500"/>
    <circle cx="46" cy="114" r="28" fill="${F}"/><circle cx="46" cy="114" r="12" fill="#a9b0ad"/><path d="M110 122H186" stroke="${F}" stroke-width="13" stroke-linecap="round"/><path d="M112 122H184" stroke="#a9b0ad" stroke-width="7" stroke-linecap="round"/><ellipse cx="190" cy="122" rx="4" ry="6.500" fill="${F}"/>
    ${[[199, 128], [206, 138]].map(([x, y]) => `<path d="M${x} ${y}q-6 9 0 12 6-3 0-12Z" fill="${BL}" stroke="${F}" stroke-width="1.500"/>`).join('')}<ellipse cx="206" cy="153" rx="24" ry="4" fill="${BL}"/><path d="M0 144H176M236 144H300" stroke="${F}" stroke-width="3"/>
    <circle cx="260" cy="36" r="17" fill="#f0c85a" stroke="${F}" stroke-width="2.500"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const q = a * Math.PI / 180; return `<path d="M${(260 + 22 * Math.cos(q)).toFixed(1)} ${(36 + 22 * Math.sin(q)).toFixed(1)}L${(260 + 29 * Math.cos(q)).toFixed(1)} ${(36 + 29 * Math.sin(q)).toFixed(1)}" stroke="#c98f2f" stroke-width="3" stroke-linecap="round"/>`; }).join('')}</svg>`,

  fivetypes: ({ T, F, C, S, W }) => {
    const A = (x, y) => ball(x, y, 8, C, 'A'), B = (x, y) => ball(x, y, 8, S, 'B'), Q = (x, y) => ball(x, y, 8, BL, 'C'), D4 = (x, y) => ball(x, y, 8, '#ffffff', 'D');
    const pl = (x, y) => T(x, y + 5, '+', 'text-anchor="middle" font-size="15" font-weight="800"'), ar = (x, y) => `<path d="M${x} ${y}h20m-6-5l6 5-6 5" fill="none" stroke="${F}" stroke-width="2.200"/>`;
    const row = (i, n, g, e) => { const y = 18 + i * 34; return `<rect x="2" y="${y - 15}" width="446" height="30" rx="7" fill="${i % 2 ? CR : LT}"/>${n.split(' ').map((s, j, a) => T(10, y + 4.5 + (a.length > 1 ? j * 12.5 - 6 : 0), s, `font-weight="700" font-size="${a.length > 1 ? 11.5 : 12.5}"`)).join('')}<g transform="translate(-34 0)">${g(y)}</g>${T(260, y + 4.5, e, 'font-weight="500" font-size="12"')}`; };
    return `<svg viewBox="0 0 450 172" role="img" aria-label="Five types of reactions with models: synthesis, decomposition, single replacement, double replacement and combustion">
      ${row(0, 'Synthesis', y => A(152, y) + pl(170, y) + B(188, y) + ar(204, y) + A(240, y) + B(255, y), '2 Na + Cl₂ → 2 NaCl')}
      ${row(1, 'Decomposition', y => A(152, y) + B(167, y) + ar(184, y) + A(222, y) + pl(240, y) + B(258, y), '2 H₂O → 2 H₂ + O₂')}
      ${row(2, 'Single replacement', y => A(140, y) + pl(154, y) + B(168, y) + Q(183, y) + ar(196, y) + B(228, y) + pl(242, y) + A(256, y) + Q(271, y), 'Zn + CuCl₂ → ZnCl₂ + Cu')}
      ${row(3, 'Double replacement', y => A(140, y) + B(155, y) + pl(168, y) + Q(181, y) + D4(196, y) + '' + `<path d="M207 ${y}h12m-5-4l5 4-5 4" fill="none" stroke="${F}" stroke-width="2"/>` + A(230, y) + D4(245, y) + pl(257, y) + Q(268, y) + B(283, y), 'AgNO₃ + KCl → AgCl + KNO₃')}
      ${row(4, 'Combustion', y => T(136, y + 4.5, 'fuel + O₂ → CO₂ + H₂O', 'font-weight="700" font-size="12"'), 'CH₄ + 2 O₂ → CO₂ + 2 H₂O')}</svg>`;
  },

  silverfoil: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A dark, tarnished silver spoon next to a bowl lined with aluminum foil and hot water, with a shiny spoon inside">
    <g transform="rotate(24 48 74)"><path d="M48 66V140" stroke="#4a4038" stroke-width="8" stroke-linecap="round"/><ellipse cx="48" cy="42" rx="16" ry="25" fill="#4a4038" stroke="${F}" stroke-width="2"/><ellipse cx="44" cy="38" rx="6" ry="12" fill="#7a6a58"/></g>
    <path d="M118 62q4 78 88 78t88-78Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M112 62l10-12 12 9 12-11 14 10 13-10 14 9 14-9 13 10 14-10 14 11 13-9 13 9 12-9 10 11Z" fill="#dfe3e2" stroke="${F}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="206" cy="68" rx="76" ry="12" fill="${BL}" stroke="${F}" stroke-width="2"/>
    <path d="M212 66L272 20" stroke="${F}" stroke-width="10" stroke-linecap="round"/><path d="M212 66L272 20" stroke="#eef1f0" stroke-width="6" stroke-linecap="round"/><ellipse cx="200" cy="69" rx="20" ry="7" fill="#eef1f0" stroke="${F}" stroke-width="2"/>${[156, 178].map(x => `<path d="M${x} 42c-5-5 5-9 0-14s5-9 0-14" fill="none" stroke="${F}" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
    ${T(50, 156, 'before', 'text-anchor="middle" font-size="14"')}${T(206, 156, 'foil, hot water, baking soda', 'text-anchor="middle" font-size="13.5"')}</svg>`,

  ladder: ({ T, F, C, S, W }) => {
    const m = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'], mix = i => { const a = [187, 128, 85], b = [237, 240, 231], k = i / 11; return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`; };
    const h = ['F₂', 'Cl₂', 'Br₂', 'I₂'];
    return `<svg viewBox="0 0 446 166" role="img" aria-label="Activity series of metals from most to least active: K, Na, Ca, Mg, Al, Zn, Fe, Pb, hydrogen, Cu, Ag, Au. Halogens: F2, Cl2, Br2, I2">
      ${T(4, 14, 'Metals', 'font-weight="700"')}${m.map((s, i) => `<rect x="${4 + i * 36.6}" y="22" width="33" height="36" rx="6" fill="${s === 'H' ? '#ffffff' : mix(i)}" stroke="${F}" stroke-width="${s === 'H' ? 2.4 : 1.2}" ${s === 'H' ? 'stroke-dasharray="4 3"' : ''}/>${T(20.5 + i * 36.6, 45, s, 'text-anchor="middle" font-size="14.5" font-weight="800"')}`).join('')}
      <path d="M8 76H438m-10-6l10 6-10 6" fill="none" stroke="${F}" stroke-width="2.400"/>${T(8, 95, 'most active', 'font-weight="700" font-size="12.5"')}${T(438, 95, 'least active', 'text-anchor="end" font-weight="700" font-size="12.5"')}
      ${T(4, 122, 'Halogens', 'font-weight="700"')}${h.map((s, i) => `<rect x="${80 + i * 46}" y="106" width="42" height="28" rx="6" fill="${mix(i * 3)}" stroke="${F}" stroke-width="1.200"/>${T(101 + i * 46, 125, s, 'text-anchor="middle" font-size="14" font-weight="800"')}`).join('')}${T(272, 118, 'An element replaces', 'font-weight="500" font-size="12.5"')}${T(272, 134, 'the ones to its right.', 'font-weight="500" font-size="12.5"')}
      ${T(4, 159, 'H is a reference: metals to its left react with acids.', 'font-weight="500" font-size="12.5"')}</svg>`;
  },

  kettle: ({ T, F, C, S, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A shower head with a white crust around its holes and a few drops of water">
    <path d="M20 10V36q0 18 18 18H70" fill="none" stroke="${F}" stroke-width="17"/><path d="M20 8V36q0 18 18 18H72" fill="none" stroke="#a9b0ad" stroke-width="11"/><path d="M70 40l26 6v18l-26 4Z" fill="#a9b0ad" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="190" cy="74" r="66" fill="#a9b0ad" stroke="${F}" stroke-width="3.500"/><circle cx="190" cy="74" r="54" fill="#c9cfcc" stroke="${F}" stroke-width="1.800"/><path d="M96 48L128 56V72L96 62Z" fill="#a9b0ad" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    ${[[190, 74], [190, 46], [214, 60], [214, 88], [190, 102], [166, 88], [166, 60], [190, 28], [223, 41], [236, 74], [223, 107], [157, 107], [144, 74], [157, 41]].map(([x, y], i) => `${i % 5 === 1 ? '' : `<path d="M${x - 11} ${y}q-1-9 6-10 6-5 11 1 7 3 4 10 1 8-7 9-6 4-10-2-5-2-4-8Z" fill="${W}" stroke="#8d9a94" stroke-width="1.200"/>`}<circle cx="${x}" cy="${y}" r="3.600" fill="${F}"/>`).join('')}
    ${[[272, 62], [286, 92], [270, 118]].map(([x, y]) => `<path d="M${x} ${y}q-8 12 0 17 8-5 0-17Z" fill="${BL}" stroke="${F}" stroke-width="1.800"/>`).join('')}</svg>`,

  precip: ({ T, F, C, S, W, D }) => {
    const bk = (x, w, f, g) => `<path d="M${x + 2} 34H${x + w - 2}V112H${x + 2}Z" fill="${f}" fill-opacity=".45"/>${g}<path d="M${x} 10V114H${x + w}V10" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>`;
    const i = (x, y, s, f, r = 12.500) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${F}" stroke-width="1.500"/>${T(x, y + 3.6, s, 'text-anchor="middle" font-size="9.5" font-weight="800"')}`;
    const N = '#e7cfa6';
    return `<svg viewBox="0 0 450 158" role="img" aria-label="Silver nitrate solution plus sodium chloride solution: silver and chloride ions join as a solid at the bottom while sodium and nitrate ions stay dissolved">
      ${bk(6, 104, BL, i(30, 52, 'Ag⁺', C) + i(80, 56, 'NO₃⁻', S, 14) + i(40, 92, 'NO₃⁻', S, 14) + i(84, 94, 'Ag⁺', C))}${T(126, 70, '+', 'text-anchor="middle" font-size="22" font-weight="800"')}
      ${bk(142, 104, BL, i(166, 52, 'Na⁺', N) + i(218, 54, 'Cl⁻', '#ffffff') + i(174, 92, 'Cl⁻', '#ffffff') + i(220, 94, 'Na⁺', N))}<path d="M256 66h34m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3"/>
      ${bk(300, 144, BL, i(324, 50, 'Na⁺', N) + i(362, 58, 'NO₃⁻', S, 14) + i(400, 48, 'Na⁺', N) + i(426, 68, 'NO₃⁻', S, 14) + i(346, 99, 'Ag⁺', C) + i(369, 99, 'Cl⁻', '#ffffff') + i(392, 99, 'Ag⁺', C) + i(415, 99, 'Cl⁻', '#ffffff'))}
      ${T(58, 134, 'AgNO₃(aq)', 'text-anchor="middle" font-weight="700"')}${T(194, 134, 'NaCl(aq)', 'text-anchor="middle" font-weight="700"')}${T(372, 134, 'AgCl(s) + NaNO₃(aq)', 'text-anchor="middle" font-weight="700"')}${T(372, 151, 'solid at the bottom', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  },

  arena: ({ T, F, C, S, W }) => {
    let g = ''; const co = [C, '#8fa08f', '#7fa9b8', '#e3b04f', '#c97f6a', '#dcb67c'];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 18; k++) { const x = 18 + k * 16 + (r % 2 ? 8 : 0) - 4, y = 16 + r * 15; g += `<circle cx="${x}" cy="${y}" r="5" fill="${['#e9cfae', '#b98a5e', '#7a5c3e'][(k * 7 + r * 5) % 3]}"/><path d="M${x - 7} ${y + 13}q0-8 7-8t7 8Z" fill="${co[(k * 5 + r * 3) % 6]}"/>`; }
    return `<svg viewBox="0 0 310 160" role="img" aria-label="A crowded basketball arena: hundreds of fans in the stands and two players on the court"><rect x="2" y="4" width="306" height="74" rx="6" fill="${F}" fill-opacity=".9"/>${g}
      <path d="M22 86H288L308 156H2Z" fill="#dcb67c" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M155 86V156" stroke="${W}" stroke-width="3"/><ellipse cx="155" cy="120" rx="34" ry="15" fill="none" stroke="${W}" stroke-width="3"/>
      ${[[112, 92, '#c97f6a'], [200, 96, '#7fa9b8']].map(([x, y, f], i) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a5c3e" stroke="${F}" stroke-width="1.500"/><path d="M${x - 8} ${y + 8}h16v18h-16Z" fill="${f}" stroke="${F}" stroke-width="1.800"/><path d="M${x - 5} ${y + 26}l-4 20M${x + 5} ${y + 26}l5 20M${x - 8} ${y + 10}l-10 9M${x + 8} ${y + 10}l10 ${i ? 8 : -10}" stroke="${F}" stroke-width="3.500" stroke-linecap="round"/>`).join('')}<circle cx="136" cy="92" r="6.500" fill="${C}" stroke="${F}" stroke-width="1.800"/></svg>`;
  },

  netionic: ({ T, F, C, S, W }) => {
    const l = (y, h, n, f) => `<rect x="4" y="${y}" width="442" height="${h}" rx="8" fill="${f}"/>${T(14, y + 17, n, 'font-weight="700" font-size="12" fill="#8a5631"')}`;
    const s = (x1, x2, y) => `<path d="M${x1} ${y + 4}L${x2} ${y - 12}" stroke="${C}" stroke-width="2.800"/>`, t = (x, y, a) => T(x, y, a, 'text-anchor="middle" font-size="14.5" font-weight="700"');
    return `<svg viewBox="0 0 450 164" role="img" aria-label="Three ways to write one reaction. Molecular: AgNO3 plus NaCl gives AgCl solid plus NaNO3. Complete ionic: sodium and nitrate ions appear on both sides and are crossed out. Net ionic: silver ion plus chloride ion gives solid silver chloride">
      ${l(2, 46, 'Molecular', LT)}${t(225, 38, 'AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)')}
      ${l(54, 50, 'Complete ionic', LT)}${t(34, 92, 'Ag⁺')}${t(60, 92, '+')}${t(92, 92, 'NO₃⁻')}${t(124, 92, '+')}${t(152, 92, 'Na⁺')}${t(180, 92, '+')}${t(204, 92, 'Cl⁻')}${t(234, 92, '→')}${t(281, 92, 'AgCl(s)')}${t(323, 92, '+')}${t(351, 92, 'Na⁺')}${t(379, 92, '+')}${t(411, 92, 'NO₃⁻')}${s(74, 110, 92)}${s(138, 166, 92)}${s(337, 365, 92)}${s(393, 429, 92)}
      ${l(110, 50, 'Net ionic', CR)}${T(225, 146, 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)', 'text-anchor="middle" font-size="17" font-weight="800"')}</svg>`;
  },

  handwarmer: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="Two gloved hands holding a small warm packet while snow falls">
    ${[[24, 22], [70, 12], [106, 20], [176, 14], [228, 26], [276, 16], [40, 60], [262, 62], [14, 100], [288, 104]].map(([x, y]) => `<path d="M${x - 6} ${y}h12M${x - 3} ${y - 5}l6 10M${x + 3} ${y - 5}l-6 10" stroke="${BL}" stroke-width="2.200" stroke-linecap="round"/>`).join('')}
    <rect x="102" y="56" width="96" height="68" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/>${T(150, 86, 'HAND', 'text-anchor="middle" font-size="15" font-weight="800"')}${T(150, 104, 'WARMER', 'text-anchor="middle" font-size="15" font-weight="800"')}${[126, 150, 174].map(x => `<path d="M${x} 50c-5-4 5-8 0-12s5-8 0-12" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <path d="M22 158V122q0-18 18-26l44-22q14-6 20 4t-6 16l-16 10q34-4 36 8 0 10-14 12l-30 6v28Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M278 158V122q0-18-18-26l-44-22q-14-6-20 4t6 16l16 10q-34-4-36 8 0 10 14 12l30 6v28Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><rect x="16" y="142" width="64" height="16" rx="5" fill="${F}"/><rect x="220" y="142" width="64" height="16" rx="5" fill="${F}"/></svg>`,

  energybars: ({ T, F, C, S, W }) => {
    const g = (x, a, b, n, s, f) => { const top = 26; return `<path d="M${x} 12V124H${x + 200}" fill="none" stroke="${F}" stroke-width="2"/><path d="M${x + 12} ${a}h46C${x + 76} ${a} ${x + 80} ${top} ${x + 100} ${top}S${x + 124} ${b} ${x + 142} ${b}h46" fill="none" stroke="${F}" stroke-width="3"/>
      ${T(x + 35, a + 17, 'reactants', 'text-anchor="middle" font-size="12" font-weight="500"')}${T(x + 165, b > a ? b + 17 : b - 8, 'products', 'text-anchor="middle" font-size="12" font-weight="500"')}<path d="M${x + 165} ${a}V${b + (b > a ? -3 : 3)}m-5 ${b > a ? -8 : 8}l5 ${b > a ? 8 : -8} 5 ${b > a ? -8 : 8}" fill="none" stroke="${C}" stroke-width="3"/><path d="M${x + 60} ${a}h118" stroke="${F}" stroke-width="1.200" stroke-dasharray="4 4"/>
      ${T(x + 100, 144, n, 'text-anchor="middle" font-size="14.5" font-weight="800"')}${T(x + 100, 161, s, 'text-anchor="middle" font-size="12.5" font-weight="500"')}`; };
    return `<svg viewBox="-10 0 460 168" role="img" aria-label="Energy diagrams: in an exothermic reaction the products have less energy than the reactants, and energy is released; in an endothermic reaction the products have more energy, and energy is absorbed">
      ${g(18, 58, 102, 'exothermic', 'energy is released', 0)}${g(240, 100, 54, 'endothermic', 'energy is absorbed', 0)}<text x="10" y="70" transform="rotate(-90 10 70)" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="${F}">energy</text></svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-10.01 ===================== */
{
  code: `CHEM-10.01`, titleEs: `¿Por qué la cebolla te hace llorar?`,
  hook: {
    q: `Why do onions make you cry?`, isNew: false, context: `Food & drinks`, art: `onion`,
    intro: `A whole onion can sit on the counter for weeks and nobody cries. Cut it, and half a minute later your eyes are watering, even if you never touched them.`,
    notice: `Smell a whole onion, then a freshly cut one (ask an adult to cut it). Write the difference.`,
    wonder: `Write one question you have about what changes when you cut it.`,
    predictQ: `What makes your eyes water?`,
    options: [`Tiny drops of juice jump into your eyes`, `Cutting starts a reaction that makes a new gas`, `The smell was always there, but it was weak`],
    leads: `Reactants, products and equations`
  },
  notes: {
    subtitle: `Writing chemical equations`,
    idea: `An equation tells the story of a reaction: what you start with, what you end with, and the state of each substance.`,
    diagram: { art: `eqparts` },
    law: { title: `Symbols you need`, html: `<table style="margin-top:6px"><tbody><tr><td><b>(s)</b> solid</td><td><b>(l)</b> liquid</td></tr><tr><td><b>(g)</b> gas</td><td><b>(aq)</b> dissolved in water</td></tr><tr><td><b>→</b> yields, forms</td><td><b>Δ</b> heat is added</td></tr></tbody></table><p class="small" style="margin-top:5px"><b>Seven elements travel in pairs:</b> H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.</p>` },
    words: [[`reactant`, `what you start with (left side)`], [`product`, `what forms (right side)`], [`diatomic`, `two atoms per molecule, like O₂`], [`aqueous (aq)`, `dissolved in water`]],
    example: {
      q: `Solid zinc reacts with hydrochloric acid. Hydrogen gas and dissolved zinc chloride form. Write the equation.`,
      steps: [`Asked for: formulas and states, in the right order.`, `Start: zinc, hydrochloric acid. End: hydrogen, zinc chloride.`, `Translate each name; watch for diatomics and charges.`, `Zn(s); HCl(aq); H₂(g); Zn²⁺ with Cl⁻ gives ZnCl₂(aq)`, `<b>Zn(s) + HCl(aq) → ZnCl₂(aq) + H₂(g)</b>`, `Every substance has a formula and a state. Hydrogen is H₂.`, `The atoms don't match yet: that's called balancing, and it's next.`]
    },
    watch: `As free elements, hydrogen and oxygen are H₂ and O₂, never H or O. <span class="tag c">E01</span> Get every formula right <b>before</b> you worry about the numbers in front. <span class="tag c">E08</span>`,
    say: [`___ reacts with ___ to form ___.`, `It's a product because it wasn't there before.`]
  },
  practice: {
    subtitle: `From words to equations`,
    p1: { q: `Sodium metal reacts with chlorine gas and forms solid sodium chloride.`, fill: `Chlorine gas: ___<br>Solid sodium chloride: ___<br>Equation (not balanced): ${wide(180)}` },
    p2: { q: `Methane gas, CH₄, burns in oxygen gas. Carbon dioxide gas and water vapor form. Write the equation (not balanced).`, hint: `water <i>vapor</i> isn't (l). How does oxygen travel?` },
    p3: { q: `Go from words to symbols, or the other way around (no need to balance).`, tag: `Table`, table: { head: [`In words`, hw(`In symbols`, 330)], rows: [[`Magnesium burns in oxygen gas and forms solid magnesium oxide.`, ``], [`Solid calcium carbonate breaks down into solid calcium oxide and carbon dioxide gas.`, ``], [``, `Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)`]] }, parts: [] },
    transfer: { title: `the upset stomach`, q: `Baking soda (sodium hydrogen carbonate, solid) reacts with hydrochloric acid in the stomach. Sodium chloride, water and carbon dioxide form. Write the story as an equation.`, cols: [[`Reactants`, `Formulas and states`], [`Products`, `Formulas and states`], [`Equation`, `Why does it make you burp?`]] }
  },
  exit: {
    q1: { q: `Which one shows oxygen gas from the air?`, opts: [`O(g)`, `O₂(g)`, `O₂(aq)`, `2 O(g)`], inline: true, because: true },
    q2: { q: `What does (aq) mean in NaCl(aq)?`, opts: [`It's a liquid`, `It's melted`, `It's dissolved in water`, `It's a gas`], inline: true }
  },
  guide: {
    objetivo: `El alumno traduce una descripción en palabras a una ecuación con fórmulas y estados, y reconoce los elementos diatómicos.`,
    antes: [`Tener una cebolla a la mano (la corta el maestro, no el alumno).`, `Repasar fórmulas y nombres (CHEM-06.03, 06.04 y 07.02): es el tropiezo más común.`, `Tener la lista de los siete diatómicos.`],
    demo: `Corta una cebolla frente a la cámara, sin explicar. Pregunta qué hay ahora que antes no había.`,
    errores: [[`«Oxígeno se escribe O.»`, `"If you catch one molecule of oxygen from the air, how many atoms does it have?"`], [`«(l) y (aq) son lo mismo.»`, `"Is salt water the same as melted salt?"`], [`«El gas ya estaba en la cebolla.»`, `"Then why doesn't a whole onion make you cry?"`]],
    A: `Tarjetas con nombre, fórmula y estado: primero ordenar en reactivos y productos, después escribir.`,
    B: `Describir en palabras un video y escribir la ecuación completa; catalizadores y condiciones sobre la flecha.`,
    codes: [[`E01`, `olvidar los diatómicos`], [`E06`, `fórmula iónica mal escrita`], [`E05`, `omitir los estados`]]
  },
  key: {
    hook: `<b>B</b>. Cutting breaks the onion's cells. Substances that were kept apart mix and react, and one of the products is a gas that irritates your eyes. That gas wasn't in the whole onion.`,
    p1: `Cl₂(g); NaCl(s); Na(s) + Cl₂(g) → NaCl(s).`,
    p2: `CH₄(g) + O₂(g) → CO₂(g) + H₂O(g).`,
    p3: `Mg(s) + O₂(g) → MgO(s) · CaCO₃(s) → CaO(s) + CO₂(g) · Solid iron reacts with dissolved copper(II) sulfate and forms dissolved iron(II) sulfate and solid copper.`,
    transfer: `Reactants: NaHCO₃(s), HCl(aq). Products: NaCl(aq), H₂O(l), CO₂(g). Equation: NaHCO₃(s) + HCl(aq) → NaCl(aq) + H₂O(l) + CO₂(g). You burp because carbon dioxide is a gas. (It happens to be balanced already.)`,
    x1: `<b>B</b>, O₂(g): oxygen is diatomic.`,
    x2: `<b>C</b>: aqueous means dissolved in water.`,
    note: `En este transfer se califica un punto por columna correcta y uno por los estados.`
  }
},

/* ===================== CHEM-10.02 ===================== */
{
  code: `CHEM-10.02`, titleEs: `¿A dónde se fue la leña de la fogata?`,
  hook: {
    q: `Why does a campfire leave so little ash compared with the wood you burned?`, isNew: true, context: `Outdoors`, art: `campfire`,
    intro: `You carried heavy logs all afternoon. In the morning, what's left of them fits in a small bucket.`,
    notice: `Watch a video of a log burning. Write everything you see leaving the log.`,
    wonder: `Write one question you have about where the wood went.`,
    predictQ: `Where is most of the wood now?`,
    options: [`The fire destroyed it`, `It's in the ash, packed tighter`, `It's in the air, as part of gases`],
    leads: `Conservation of mass and balancing`
  },
  notes: {
    subtitle: `Balancing equations`,
    idea: `Atoms aren't created or destroyed in a reaction. They only change partners, so each side needs the same number of each kind of atom.`,
    diagram: { art: `balanced` },
    law: { title: `A plan that works`, html: `<p style="font-size:13.500px;margin-top:6px"><b>1.</b> Write correct formulas. Then leave them alone.<br><b>2.</b> Count each atom on both sides.<br><b>3.</b> Add coefficients: start with elements that are in one place on each side; leave O₂ and other free elements for last.<br><b>4.</b> Recount and simplify.</p>` },
    words: [[`coefficient`, `number in front: how many units`], [`subscript`, `small number: part of the formula`], [`conservation of mass`, `mass before = mass after`]],
    example: {
      q: `Balance the reaction in a propane grill: C₃H₈ + O₂ → CO₂ + H₂O`,
      steps: [`Asked for: the smallest whole-number coefficients.`, `Left: 3 C, 8 H, 2 O. Right: 1 C, 2 H, 3 O.`, `Order: C, then H, and O last because O₂ is alone.`, `3 CO₂ fixes C; 4 H₂O fixes H; the right side has 6 + 4 = 10 O → 5 O₂.`, `<b>C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O</b>`, `C 3 = 3, H 8 = 8, O 10 = 10.`, `5 molecules of O₂ per propane: that's why a grill needs fresh air.`]
    },
    watch: `Never change a subscript to balance: H₂O₂ isn't "water with more oxygen," it's hydrogen peroxide. <span class="tag c">E02</span> Always recount at the end. <span class="tag c">E09</span>`,
    say: [`I need ___ on this side, so I put a ___ in front of…`, `It's balanced because each side has…`]
  },
  practice: {
    subtitle: `Same atoms, new partners`,
    p1: { q: `Balance: N₂ + H₂ → NH₃`, fill: `2 N on the left, so put ${co} in front of NH₃.<br>Now there are 6 H, so put ${co} in front of H₂.<br>${co} N₂ + ${co} H₂ → ${co} NH₃` },
    p2: { q: `Balance: Al + O₂ → Al₂O₃`, hint: `oxygen comes in 2s and in 3s. What's the smallest number that works for both?` },
    p3: { q: `Balance each equation.`, tag: `Table`, table: { head: [`Equation`, hw(`Balanced`, 380)], rows: [[`Fe + Cl₂ → FeCl₃`, ``], [`KClO₃ → KCl + O₂`, ``], [`C₂H₆ + O₂ → CO₂ + H₂O`, ``], [`Na₃PO₄ + CaCl₂ → Ca₃(PO₄)₂ + NaCl`, ``]] }, parts: [] },
    transfer: { title: `the steel wool surprise`, q: `In a video, a ball of steel wool (iron) burns on a balance and the mass goes <b>up</b>. When a log burns, the mass of what's left goes down. Explain both with the same law.` }
  },
  exit: {
    q1: { q: `Which equation is balanced?`, opts: [`H₂ + O₂ → H₂O`, `2 H₂ + O₂ → H₂O`, `2 H₂ + O₂ → 2 H₂O`, `H₂ + 2 O₂ → 2 H₂O`], because: true },
    q2: { q: `Why can't you change H₂O to H₂O₂ to balance an equation?`, opts: [`It would be a different substance`, `Oxygen can't have a subscript`, `It would have no mass`, `Subscripts have to be even`] }
  },
  guide: {
    objetivo: `El alumno balancea ecuaciones cambiando solo los coeficientes y lo explica con la conservación de la masa.`,
    antes: [`Kit prioritario. Tema de 1.5 sesiones: ecuaciones cortas en la primera; combustiones y poliatómicos en la segunda.`, `Tener el video de la lana de acero que se quema sobre una balanza. No se hace en casa.`, `Preparar fichas o clips de colores para armar moléculas.`],
    demo: `Muestra el dibujo de la fogata y de la ceniza. Pregunta dónde quedó la leña.`,
    errores: [[`«Cambio el subíndice y ya queda.»`, `"Is H₂O₂ still water? Would you drink it?"`], [`«El fuego destruye la materia.»`, `"If you trapped all the smoke and gases, what would the balance say?"`], [`«Balancear es que haya el mismo número de moléculas.»`, `"Count the molecules in the diagram. Now count the atoms."`]],
    A: `Tabla de conteo de átomos en cada problema y fichas de colores; ecuaciones de dos o tres coeficientes.`,
    B: `Poliatómicos como un solo bloque, coeficientes fraccionarios y ecuaciones a partir de palabras.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E02`, `cambiar subíndices`], [`E09`, `no recontar al final`], [`E03`, `error al contar átomos con paréntesis`]]
  },
  key: {
    hook: `<b>C</b>. Wood is mostly carbon, hydrogen and oxygen. When it burns, those atoms join with oxygen from the air and leave as carbon dioxide and water vapor. The ash is the small part made of minerals that don't burn.`,
    p1: `2; 3; 1 N₂ + 3 H₂ → 2 NH₃.`,
    p2: `6 oxygen atoms on each side: 4 Al + 3 O₂ → 2 Al₂O₃.`,
    p3: `2 Fe + 3 Cl₂ → 2 FeCl₃ · 2 KClO₃ → 2 KCl + 3 O₂ · 2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O · 2 Na₃PO₄ + 3 CaCl₂ → Ca₃(PO₄)₂ + 6 NaCl.`,
    transfer: `Claim: mass is conserved in both. Evidence: iron joins oxygen from the air and stays as solid iron oxide, so the balance shows more; the log turns into gases that leave, so what remains weighs less. Reasoning: no atoms are created or destroyed. If you weighed all the reactants (with the oxygen) and all the products (with the gases), the totals would match.`,
    x1: `<b>C</b>: 4 H and 2 O on each side.`,
    x2: `<b>A</b>: H₂O₂ is hydrogen peroxide.`
  }
},

/* ===================== CHEM-10.03 ===================== */
{
  code: `CHEM-10.03`, titleEs: `¿Por qué gotea agua del escape de un auto?`,
  hook: {
    q: `Why does water drip from a car's tailpipe?`, isNew: true, context: `Everyday`, art: `tailpipe`,
    intro: `It's a sunny morning and the street is dry. A car starts up, and a few drops of water fall from its tailpipe. Nobody put water in the gas tank.`,
    notice: `Look at cars starting up on a cool day, from a distance. Write what you see near the tailpipe.`,
    wonder: `Write one question you have about what comes out of an engine.`,
    predictQ: `Where does the water come from?`,
    options: [`Burning the fuel makes it`, `It leaks from the engine's cooling system`, `Rain gets into the pipe`],
    leads: `Types of reactions`
  },
  notes: {
    subtitle: `Types of reactions`,
    idea: `Most reactions follow one of five patterns. If you recognize the pattern from the reactants, you can predict the products.`,
    diagram: { art: `fivetypes`, mh: 185 },
    law: { title: `Look at the reactants`, html: `<table style="margin-top:6px"><tbody><tr><td>Two elements</td><td><b>synthesis</b></td></tr><tr><td>Only one compound</td><td><b>decomposition</b></td></tr><tr><td>Element + compound</td><td><b>single replacement</b></td></tr><tr><td>Two ionic compounds</td><td><b>double replacement</b></td></tr><tr><td>C and H fuel + O₂</td><td><b>combustion</b></td></tr></tbody></table>` },
    words: [[`synthesis`, `many → one`], [`decomposition`, `one → many`], [`replacement`, `one or two partners are swapped`], [`hydrocarbon`, `a compound of only C and H`]],
    example: {
      q: `Classify the reaction and predict its products: Al(s) + CuCl₂(aq) → ?`,
      steps: [`Asked for: the type, the products and a balanced equation.`, `An element (Al) and an ionic compound (CuCl₂).`, `Single replacement: the metal takes the other metal's place.`, `Al takes the place of Cu. Al³⁺ with Cl⁻ gives AlCl₃; Cu is left alone.`, `<b>2 Al(s) + 3 CuCl₂(aq) → 2 AlCl₃(aq) + 3 Cu(s)</b>`, `Al 2 = 2, Cu 3 = 3, Cl 6 = 6.`, `You'd see a reddish solid: copper metal.`]
    },
    watch: `When you predict a product, write its formula from the charges: don't copy the old subscript. <span class="tag c">E06</span> Metals replace metals, and nonmetals replace nonmetals. <span class="tag c">E02</span> Balance at the end. <span class="tag c">E08</span>`,
    say: [`It's a ___ reaction because the reactants are…`, `The new partners are ___ and ___.`]
  },
  practice: {
    subtitle: `Patterns and predictions`,
    p1: { q: `Name the type of reaction.`, fill: `2 H₂O₂ → 2 H₂O + O₂: ${wide(150)}<br>2 K + Br₂ → 2 KBr: ${wide(150)}<br>CH₄ + 2 O₂ → CO₂ + 2 H₂O: ___` },
    p2: { q: `Finish and balance: C₂H₄ + O₂ → ?`, hint: `burning a fuel made of C and H always gives the same two products.` },
    p3: { q: `Predict the products and balance.`, tag: `Table`, table: { head: [`Reactants`, `<span style="display:inline-block;min-width:min(130px,18vw)">Type</span>`, hw(`Balanced equation`, 290)], rows: [[`K + Cl₂`, ``, ``], [`Zn + CuSO₄`, ``, ``], [`HCl + NaOH`, ``, ``], [`CaCO₃ (heated; CO₂ forms)`, ``, ``]] }, parts: [] },
    transfer: { title: `air and power in space`, q: `On a space station, electricity splits water to make oxygen for the crew. In some spacecraft, fuel cells join hydrogen and oxygen to make electricity and drinking water.`, cols: [[`Splitting water`, `Balanced equation and type`], [`Joining H₂ and O₂`, `Balanced equation and type`], [`Compare`, `What do you notice?`]] }
  },
  exit: {
    q1: { q: `What type of reaction is Zn + 2 HCl → ZnCl₂ + H₂?`, opts: [`Synthesis`, `Decomposition`, `Double replacement`, `Single replacement`], inline: true, because: true },
    q2: { q: `What are the products when propane, C₃H₈, burns completely?`, opts: [`C and H₂`, `CO₂ and H₂O`, `CO₂ and H₂`, `C₃H₈O₂`], inline: true }
  },
  guide: {
    objetivo: `El alumno clasifica reacciones en cinco tipos a partir de los reactivos y predice productos con fórmulas correctas.`,
    antes: [`Tema de 1.5 sesiones: clasificar en la primera; predecir productos en la segunda.`, `Repasar cargas y fórmulas iónicas (CHEM-06.03) y balanceo (CHEM-10.02).`, `Aclarar por seguridad: los gases del escape son tóxicos; se observan de lejos y al aire libre.`],
    demo: `Muestra un video corto de un escape que gotea en un día seco. Pregunta de dónde sale el agua.`,
    errores: [[`«El agua del escape es del radiador.»`, `"Gasoline has carbon and hydrogen. Where could the hydrogen go?"`], [`«AlCl₂, porque venía de CuCl₂.»`, `"What's the charge of aluminum?"`], [`«En la sustitución cambia cualquier parte.»`, `"Which ion is positive in each compound? Who can take its place?"`]],
    A: `Plantillas de colores (A + BC → B + AC) y clasificar diez ecuaciones antes de predecir una.`,
    B: `Predicción sin plantilla, reacciones que caben en dos tipos y combustión incompleta (CO).`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `copiar el subíndice viejo`], [`E02`, `intercambiar el ion equivocado`], [`E08`, `no balancear al final`]]
  },
  key: {
    hook: `<b>A</b>. Gasoline is made of carbon and hydrogen. When it burns, the hydrogen joins oxygen from the air and forms water. While the pipe is cold, the water vapor condenses and drips.`,
    p1: `Decomposition; synthesis; combustion.`,
    p2: `C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O.`,
    p3: `Synthesis: 2 K + Cl₂ → 2 KCl · Single replacement: Zn + CuSO₄ → ZnSO₄ + Cu · Double replacement: HCl + NaOH → NaCl + H₂O · Decomposition: CaCO₃ → CaO + CO₂.`,
    transfer: `Splitting: 2 H₂O → 2 H₂ + O₂, decomposition. Joining: 2 H₂ + O₂ → 2 H₂O, synthesis (it can also be called combustion). Compare: one is the reverse of the other. Splitting needs energy (electricity) and joining gives energy back.`,
    x1: `<b>D</b>: zinc, an element, takes the place of hydrogen.`,
    x2: `<b>B</b>: complete combustion gives CO₂ and H₂O.`,
    note: `En este transfer se califica un punto por ecuación balanceada, uno por los tipos y uno por la comparación.`
  }
},

/* ===================== CHEM-10.04 ===================== */
{
  code: `CHEM-10.04`, titleEs: `Papel aluminio para limpiar plata`,
  hook: {
    q: `How can aluminum foil clean tarnished silver without scrubbing?`, isNew: true, context: `Everyday`, art: `silverfoil`,
    intro: `An old silver spoon turns dark. Lay it on aluminum foil in hot water with baking soda, wait a few minutes, and it comes out shiny. The foil is the one that ends up dull.`,
    notice: `Look at the two spoons. Write what changed and what you think was on the dark one.`,
    wonder: `Write one question you have about the foil's job.`,
    predictQ: `What does the foil do?`,
    options: [`It scratches the dark layer off`, `It reflects heat onto the spoon`, `It takes sulfur away from the silver`],
    leads: `The activity series`
  },
  notes: {
    subtitle: `The activity series`,
    idea: `Metals compete. A more active metal pushes a less active one out of its compound. If the lone metal is less active, nothing happens.`,
    diagram: { art: `ladder` },
    law: { title: `Will it react?`, html: `<table style="margin-top:6px"><thead><tr><th>Mix</th><th>Compare</th><th>Result</th></tr></thead><tbody><tr><td>Zn + CuSO₄</td><td>Zn beats Cu</td><td>ZnSO₄ + Cu</td></tr><tr><td>Cu + ZnSO₄</td><td>Cu loses to Zn</td><td>no reaction</td></tr><tr><td>Cl₂ + 2 KI</td><td>Cl₂ beats I₂</td><td>2 KCl + I₂</td></tr></tbody></table>` },
    words: [[`activity series`, `elements ranked by how easily they react`], [`replace`, `take another element's place`], [`NR`, `"no reaction"`]],
    example: {
      q: `You put an iron nail in a blue solution of copper(II) sulfate. Does a reaction occur?`,
      steps: [`Asked for: yes or no, and the equation if yes.`, `Lone metal: Fe. Metal in the compound: Cu.`, `The lone metal must be more active (farther left).`, `Fe is to the left of Cu, so Fe takes its place, as Fe²⁺.`, `<b>Yes: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</b>`, `1 Fe, 1 Cu and 1 SO₄ on each side.`, `The nail gets a copper coat, and the blue color fades.`]
    },
    watch: `Compare the <b>lone</b> element with the one it wants to replace, not with the anion. <span class="tag c">E05</span> "No reaction" is a complete answer: don't invent products. <span class="tag c">E02</span>`,
    say: [`It reacts because ___ is more active than ___.`, `There's no reaction, because…`]
  },
  practice: {
    subtitle: `Who takes whose place?`,
    p1: { q: `Will it react? Write yes or no.`, fill: `(a) Mg + ZnCl₂ → ___<br>(b) Ag + Cu(NO₃)₂ → ___<br>(c) Zn + HCl → ___` },
    p2: { q: `Finish the equation or write NR: Cl₂ + NaBr → ?`, hint: `use the halogen list. Then balance.` },
    p3: { q: `A student tests three unknown metals, X, Y and Z:`, tag: `Data`, wide: true, table: { head: [`Metal`, `In a solution of…`, `Reaction?`], rows: [[`X`, `Y nitrate`, `yes`], [`X`, `Z nitrate`, `yes`], [`Y`, `Z nitrate`, `no`]] }, parts: [`a) Rank the metals from most to least active.`, `b) One of them is silver. Which one? How do you know?`] },
    transfer: { title: `the scratched fence`, q: `A chain-link fence is steel (iron) coated with zinc. Even where the coating is scratched and rain touches the steel, it doesn't rust for years. Use the activity series to explain it.` }
  },
  exit: {
    q1: { q: `Which metal will react with a solution of FeCl₂?`, opts: [`Cu`, `Ag`, `Zn`, `Pb`], inline: true, because: true },
    q2: { q: `Gold doesn't react with hydrochloric acid because…`, opts: [`it's less active than hydrogen`, `it's heavier than hydrogen`, `it's more active than hydrogen`, `it isn't really a metal`] }
  },
  guide: {
    objetivo: `El alumno usa la serie de actividad para predecir si ocurre una sustitución simple y escribe la ecuación o «NR».`,
    antes: [`Tener la serie de actividad que usa su escuela: algunas incluyen más metales.`, `Repasar sustitución simple (CHEM-10.03).`, `Tener un video del clavo en sulfato de cobre o de la cuchara de plata.`],
    demo: `Muestra el video de la cuchara oscura sobre el papel aluminio y detenlo antes de la explicación.`,
    errores: [[`«Siempre que hay metal y compuesto, reacciona.»`, `"Would a copper pipe dissolve in a zinc solution?"`], [`«El cobre desplaza al zinc.»`, `"Which one is farther to the left?"`], [`«El aluminio raspa la plata.»`, `"What if the spoon only touches the foil and never moves?"`]],
    A: `Escalera impresa y dos fichas: colocar el metal solo y el del compuesto, y ver quién está más arriba.`,
    B: `Construir una serie con datos de laboratorio y relacionarla con energía de ionización y oxidación (CHEM-17).`,
    nota: `Tema de 0.5 sesión: se puede unir con el cierre de CHEM-10.03.`,
    codes: [[`E05`, `comparar con el anión`], [`E02`, `inventar productos cuando no hay reacción`], [`E01`, `no conocer la serie`]]
  },
  key: {
    hook: `<b>C</b>. Tarnish is silver sulfide, Ag₂S. Aluminum is more active than silver, so it takes the sulfur: 2 Al + 3 Ag₂S → Al₂S₃ + 6 Ag. The silver goes back to being shiny metal. (The hot water with baking soda helps the reaction happen.)`,
    p1: `(a) yes (b) no (c) yes`,
    p2: `Cl₂ + 2 NaBr → 2 NaCl + Br₂: chlorine is more active than bromine.`,
    p3: `a) X, Z, Y. X replaces both. Y can't replace Z, so Z is more active than Y. b) Probably Y: it's the least active, and silver is near the end of the series.`,
    transfer: `Claim: the zinc reacts in place of the iron. Evidence: zinc is more active than iron in the series. Reasoning: a more active metal loses electrons more easily. As long as there's zinc touching the steel, the zinc is the one that reacts with water and air, and the iron stays as a metal.`,
    x1: `<b>C</b>, Zn: it's the only one more active than iron.`,
    x2: `<b>A</b>: gold is to the right of hydrogen.`
  }
},

/* ===================== CHEM-10.05 ===================== */
{
  code: `CHEM-10.05`, titleEs: `La costra blanca de la regadera`,
  hook: {
    q: `Where does the white crust on a shower head come from?`, isNew: true, context: `Everyday`, art: `kettle`,
    intro: `The water looks perfectly clear. Still, after a few months, a hard white crust grows around the holes, and it can even block them.`,
    notice: `Look at a shower head, a faucet or a kettle at home. Write what you see around the edges.`,
    wonder: `Write one question you have about what's in tap water.`,
    predictQ: `What is the crust made of?`,
    options: [`Minerals that were dissolved in the water`, `Soap that dried up`, `Rust from the metal`],
    leads: `Solubility and precipitates`
  },
  notes: {
    subtitle: `Solubility rules and precipitation`,
    idea: `When two solutions mix, the ions can swap partners. If a new pair is insoluble, it leaves the water as a solid: a precipitate.`,
    diagram: { art: `precip` },
    law: { title: `Solubility rules`, html: `<table style="margin-top:6px"><thead><tr><th>Compounds with</th><th>In water</th></tr></thead><tbody><tr><td>Na⁺, K⁺, NH₄⁺, NO₃⁻</td><td>always soluble</td></tr><tr><td>Cl⁻, Br⁻, I⁻</td><td>soluble, except with Ag⁺, Pb²⁺</td></tr><tr><td>SO₄²⁻</td><td>soluble, except with Ba²⁺, Pb²⁺, Ca²⁺</td></tr><tr><td>CO₃²⁻, PO₄³⁻, OH⁻</td><td>insoluble, except with the first row</td></tr></tbody></table>` },
    words: [[`precipitate`, `solid that forms from two solutions`], [`soluble`, `dissolves in water: (aq)`], [`insoluble`, `doesn't dissolve: (s)`]],
    example: {
      q: `Solutions of Na₂CO₃ and CaCl₂ are mixed. Does a precipitate form?`,
      steps: [`Asked for: yes or no, which solid, and the equation.`, `Ions: Na⁺, CO₃²⁻, Ca²⁺, Cl⁻.`, `Swap partners, then check each new pair in the rules.`, `NaCl: soluble. CaCO₃: carbonates are insoluble.`, `<b>Yes: Na₂CO₃(aq) + CaCl₂(aq) → CaCO₃(s) + 2 NaCl(aq)</b>`, `Na 2 = 2, Ca 1 = 1, Cl 2 = 2, CO₃ 1 = 1.`, `CaCO₃ is the same compound found in chalk and seashells.`]
    },
    watch: `Check the <b>products</b>: both reactants were already dissolved. <span class="tag c">E05</span> If both new pairs are soluble, nothing happens: all the ions just stay in the water. <span class="tag c">E02</span>`,
    say: [`A precipitate forms because ___ is insoluble.`, `Both possible products are soluble, so…`]
  },
  practice: {
    subtitle: `Will a solid form?`,
    p1: { q: `Write (aq) if it's soluble or (s) if it isn't.`, fill: `(a) KNO₃ ___<br>(b) AgCl ___<br>(c) Fe(OH)₃ ___` },
    p2: { q: `Solutions of Pb(NO₃)₂ and KI are mixed, and a bright yellow solid appears. Which solid is it? Write the balanced equation.`, hint: `swap partners. Which pair breaks the "always soluble" rule?` },
    p3: { q: `Each solution in the column is mixed with each one in the row. Write the formula of the precipitate, or "none."`, tag: `Table`, table: { head: [`Mixed with…`, `NaCl`, `Na₂SO₄`, `Na₂CO₃`], rows: [[`<b>Pb(NO₃)₂</b>`, ``, ``, ``], [`<b>BaCl₂</b>`, ``, ``, ``], [`<b>KNO₃</b>`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `softer laundry water`, q: `"Hard" water has dissolved Ca²⁺, which makes soap work badly. Some people add washing soda, Na₂CO₃, to the laundry. How does it help?`, cols: [[`Claim`, `What happens to the Ca²⁺?`], [`Evidence`, `Which rule and which equation?`], [`Reasoning`, `Why does the soap work better?`]] }
  },
  exit: {
    q1: { q: `Which pair of solutions forms a precipitate?`, opts: [`NaCl and KNO₃`, `BaCl₂ and Na₂SO₄`, `NH₄Cl and NaNO₃`, `KOH and NaCl`], because: true },
    q2: { q: `Which compound is soluble in water?`, opts: [`CaCO₃`, `AgBr`, `Pb(NO₃)₂`, `Mg(OH)₂`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa las reglas de solubilidad para predecir si se forma un precipitado y escribe la ecuación con estados.`,
    antes: [`Tener la tabla de solubilidad de su escuela: las excepciones pueden variar un poco.`, `Repasar doble sustitución (CHEM-10.03) e iones poliatómicos.`, `Tener un video de la «lluvia dorada» (yoduro de plomo). Es tóxico: solo en video.`],
    demo: `Pide que revise una regadera, llave o tetera y describa la orilla. No digas de qué es la costra.`,
    errores: [[`«Siempre que mezclas dos soluciones hay reacción.»`, `"Which of these ions would leave the water?"`], [`«El sólido aparece de la nada.»`, `"Where were those atoms before the mix?"`], [`«Reviso los reactivos en la tabla.»`, `"They were already dissolved. Which pairs are new?"`]],
    A: `Tarjetas de iones: intercambiar parejas con las manos y buscar una regla a la vez.`,
    B: `Predecir sin tabla las reglas principales y elegir un reactivo para separar dos iones.`,
    codes: [[`E05`, `revisar los reactivos en vez de los productos`], [`E01`, `no saber los iones poliatómicos`], [`E06`, `aplicar mal una excepción`]]
  },
  key: {
    hook: `<b>A</b>. Tap water carries dissolved ions such as Ca²⁺ and HCO₃⁻. When the water is heated or dries, they form calcium carbonate, CaCO₃, which is insoluble and stays behind as a white solid.`,
    p1: `(a) (aq) (b) (s) (c) (s)`,
    p2: `Lead(II) iodide: Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq).`,
    p3: `Pb(NO₃)₂: PbCl₂, PbSO₄, PbCO₃ · BaCl₂: none, BaSO₄, BaCO₃ · KNO₃: none, none, none.`,
    transfer: `Claim: washing soda removes the Ca²⁺ from the water as a solid. Evidence: carbonates are insoluble: Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s). Reasoning: the calcium ions are no longer dissolved, so they can't react with the soap, and more soap is free to clean.`,
    x1: `<b>B</b>: BaSO₄ is insoluble.`,
    x2: `<b>C</b>: nitrates are always soluble.`
  }
},

/* ===================== CHEM-10.06 ===================== */
{
  code: `CHEM-10.06`, titleEs: `¿Quién juega y quién solo mira?`,
  hook: {
    q: `What do 20,000 basketball fans and a sodium ion have in common?`, isNew: true, context: `Sports`, art: `arena`,
    intro: `On game night the arena is full, but only ten people are on the court. When two solutions react, something similar happens: many ions are there, and only a few change.`,
    notice: `Think of a game you've been to. Write who was there and who changed the score.`,
    wonder: `Write one question you have about ions that "only watch."`,
    predictQ: `What might a "spectator ion" do in a reaction?`,
    options: [`It slows the reaction down`, `It's there the whole time, but doesn't change`, `It leaves the solution as a gas`],
    leads: `Net ionic equations`
  },
  notes: {
    subtitle: `Net ionic equations`,
    idea: `In solution, ionic compounds are separate ions. The net ionic equation keeps only the ones that change and leaves out the spectators.`,
    diagram: { art: `netionic` },
    law: { title: `Four steps`, html: `<p style="font-size:13.500px;margin-top:6px"><b>1.</b> Write the balanced equation with states.<br><b>2.</b> Split only what is <b>(aq)</b>: soluble ionic compounds and strong acids.<br><b>3.</b> Cross out ions that are the same on both sides.<br><b>4.</b> Check the atoms <b>and</b> the total charge.</p>` },
    words: [[`spectator ion`, `the same before and after`], [`complete ionic`, `shows every ion in solution`], [`net ionic`, `shows only what changes`], [`strong acid`, `splits completely: HCl, HNO₃, H₂SO₄…`]],
    example: {
      q: `Write the net ionic equation for BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2 NaCl(aq)`,
      steps: [`Asked for: the net ionic equation.`, `(aq): BaCl₂, Na₂SO₄ and NaCl. (s): BaSO₄.`, `Split the (aq), keep the solid whole, cross out twins.`, `Ba²⁺ + <s>2 Cl⁻</s> + <s>2 Na⁺</s> + SO₄²⁻ → BaSO₄(s) + <s>2 Na⁺</s> + <s>2 Cl⁻</s>`, `<b>Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)</b>`, `Charge: +2 − 2 = 0 on the left and 0 on the right.`, `Any soluble barium salt with any soluble sulfate gives the same one.`]
    },
    watch: `Don't split solids, liquids or gases: AgCl(s) and H₂O(l) stay whole. <span class="tag c">E02</span> The coefficients follow the ions: CaCl₂ gives Ca²⁺ + <b>2</b> Cl⁻, not Cl₂. <span class="tag c">E06</span>`,
    say: [`___ is a spectator because it's the same on both sides.`, `I didn't split ___ because it's a…`]
  },
  practice: {
    subtitle: `Only the players`,
    p1: { q: `Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)`, fill: `Spectators: ___ and ___<br>Net ionic: Pb²⁺(aq) + ${co} I⁻(aq) → ___` },
    p2: { q: `Write the net ionic equation: HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)`, hint: `HCl is a strong acid, so it splits. Water is a liquid.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Reaction`, `Spectators`, hw(`Net ionic equation`, 260)], rows: [[`CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq)`, ``, ``], [`FeCl₃(aq) + 3 NaOH(aq) → Fe(OH)₃(s) + 3 NaCl(aq)`, ``, ``], [`Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)`, ``, ``]] }, parts: [] },
    transfer: { title: `the X-ray drink`, q: `Dissolved Ba²⁺ ions are toxic. Even so, doctors give patients a drink with solid barium sulfate, BaSO₄, so the stomach shows up on an X-ray, and it passes through the body safely. Explain why it's safe.` }
  },
  exit: {
    q1: { q: `AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq). Which ions are the spectators?`, opts: [`Ag⁺ and Cl⁻`, `Ag⁺ and NO₃⁻`, `Na⁺ and Cl⁻`, `Na⁺ and NO₃⁻`], inline: true, because: true },
    q2: { q: `Which one do you NOT split into ions?`, opts: [`NaCl(aq)`, `AgCl(s)`, `HNO₃(aq)`, `KOH(aq)`], inline: true }
  },
  guide: {
    objetivo: `El alumno escribe ecuaciones iónicas completas y netas, identifica los iones espectadores y revisa átomos y carga.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar reglas de solubilidad (CHEM-10.05) e iones poliatómicos.`, `Tener la lista de ácidos fuertes de su escuela.`],
    demo: `Muestra el dibujo de la arena. Pregunta cuántas personas cambian el marcador.`,
    errores: [[`«Separo todo, también el sólido.»`, `"If AgCl is at the bottom of the glass, are its ions swimming?"`], [`«CaCl₂ se separa en Ca²⁺ y Cl₂.»`, `"Is that chlorine gas in the solution?"`], [`«Los espectadores no sirven, no están.»`, `"If they weren't there, would the solution be neutral?"`]],
    A: `Tres renglones con colores: mismo color para el mismo ion a ambos lados, y tachar pares.`,
    B: `Ácidos débiles que no se separan, reacciones que producen gas y sustituciones simples.`,
    codes: [[`E02`, `separar sólidos o agua`], [`E06`, `Cl₂ en lugar de 2 Cl⁻`], [`E09`, `no revisar la carga total`]]
  },
  key: {
    hook: `<b>B</b>. A spectator ion is in the solution before and after, and nothing happens to it. Fans matter too: without the spectator ions, the solution wouldn't be neutral.`,
    p1: `K⁺ and NO₃⁻; Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s).`,
    p2: `H⁺(aq) + OH⁻(aq) → H₂O(l). Na⁺ and Cl⁻ are spectators.`,
    p3: `Na⁺ and Cl⁻; Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s) · Na⁺ and Cl⁻; Fe³⁺(aq) + 3 OH⁻(aq) → Fe(OH)₃(s) · SO₄²⁻; Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).`,
    transfer: `Claim: it's safe because the barium stays inside the solid. Evidence: sulfates of barium are insoluble, so BaSO₄(s) doesn't split into ions. Reasoning: the harm comes from dissolved Ba²⁺. If almost none dissolves, the body can't absorb it, and the solid leaves unchanged.`,
    x1: `<b>D</b>: Na⁺ and NO₃⁻ are the same on both sides.`,
    x2: `<b>B</b>, AgCl(s): it's a solid.`
  }
},

/* ===================== CHEM-10.07 ===================== */
{
  code: `CHEM-10.07`, titleEs: `¿Cómo se calienta un calentador de manos?`,
  hook: {
    q: `How does a hand warmer get hot with no battery and no flame?`, isNew: true, context: `Outdoors`, art: `handwarmer`,
    intro: `It's a small sealed packet, and it's cool in the store. Open the wrapper, shake it, and in a few minutes it's warm. It stays that way for hours.`,
    notice: `Look at a hand warmer or a picture of its label. Write the first ingredient on the list.`,
    wonder: `Write one question you have about where the heat comes from.`,
    predictQ: `Where does the heat come from?`,
    options: [`A reaction with oxygen from the air`, `Heat that was stored at the factory`, `Friction from shaking it`],
    leads: `Energy, bonds broken and bonds formed`
  },
  notes: {
    subtitle: `Energy in reactions`,
    idea: `Breaking bonds takes energy. Forming bonds releases energy. The difference decides if a reaction heats or cools its surroundings.`,
    diagram: { art: `energybars` },
    law: { title: `Compare the two`, html: `<table style="margin-top:6px"><thead><tr><th>If…</th><th>The reaction is</th></tr></thead><tbody><tr><td>more energy is released than absorbed</td><td><b>exothermic</b>: surroundings warm up</td></tr><tr><td>more energy is absorbed than released</td><td><b>endothermic</b>: surroundings cool down</td></tr></tbody></table>` },
    words: [[`exothermic`, `releases energy; feels warm`], [`endothermic`, `absorbs energy; feels cold`], [`bond energy`, `energy needed to break a bond`], [`surroundings`, `everything around the reaction`]],
    example: {
      q: `H₂ + Cl₂ → 2 HCl. Is it exothermic? Bond energies in kJ/mol: H–H 436, Cl–Cl 243, H–Cl 432.`,
      steps: [`Asked for: exothermic or endothermic, and by how much.`, `Break 1 H–H and 1 Cl–Cl. Form 2 H–Cl.`, `Energy in (break) against energy out (form).`, `In: 436 + 243 = 679 kJ. Out: 2 × 432 = 864 kJ`, `<b>Exothermic: 185 kJ released</b>`, `Out is greater than in, so energy is left over. It fits.`, `The bonds in HCl are stronger than the ones that were broken.`]
    },
    watch: `Breaking a bond <b>never</b> releases energy: it always costs energy. <span class="tag c">E02</span> A cold pack isn't "making cold": it's absorbing heat from your hand. <span class="tag c">E02</span>`,
    say: [`It feels warm because more energy is…`, `Energy goes in to break ___ and comes out when ___ form.`]
  },
  practice: {
    subtitle: `Bonds and energy`,
    p1: { q: `Complete the sentences.`, fill: `Breaking bonds ___ energy.<br>Forming bonds ___ energy.<br>If more is released than absorbed, it's ___.` },
    p2: { q: `You mix two substances in a cup and the cup feels cold. Is the process exothermic or endothermic? Where does the energy go?`, hint: `your hand is part of the surroundings.` },
    p3: { q: `Three reactions, with the energy of their bonds:`, tag: `Data`, wide: true, table: { head: [`Reaction`, `To break (kJ)`, `From forming (kJ)`], rows: [[`CH₄ + 2 O₂ → CO₂ + 2 H₂O`, `2,642`, `3,466`], [`2 H₂O → 2 H₂ + O₂`, `1,868`, `1,367`], [`N₂ + 3 H₂ → 2 NH₃`, `2,249`, `2,346`]] }, parts: [`a) Which ones are exothermic? How much energy does each release?`, `b) Why does splitting water need electricity?`] },
    transfer: { title: `the self-heating meal`, q: `Some meals for hikers heat themselves. You add water to a pouch of calcium oxide, and CaO + H₂O → Ca(OH)₂ makes it hot enough to warm the food. Explain where the heat comes from.` }
  },
  exit: {
    q1: { q: `Breaking a chemical bond…`, opts: [`releases energy`, `absorbs energy`, `needs no energy`, `destroys the atoms`], inline: true, because: true },
    q2: { q: `A reaction absorbs 500 kJ to break bonds and releases 800 kJ when new ones form. It is…`, opts: [`endothermic: absorbs 300 kJ`, `endothermic: absorbs 1,300 kJ`, `exothermic: releases 300 kJ`, `exothermic: releases 1,300 kJ`] }
  },
  guide: {
    objetivo: `El alumno explica por qué una reacción libera o absorbe energía comparando los enlaces que se rompen con los que se forman.`,
    antes: [`Tener un calentador de manos o la foto de su etiqueta.`, `Repasar enlaces covalentes y su energía (CHEM-07.01).`, `Avisar que CHEM-14 retoma el tema con cálculos completos.`],
    demo: `Abre un calentador de manos frente a la cámara y pide una predicción mientras se calienta.`,
    errores: [[`«Al romper enlaces se libera energía.»`, `"Pulling two magnets apart: do you give energy or get it?"`], [`«Lo frío entra en la mano.»`, `"What leaves your hand when it gets cold?"`], [`«El calor estaba guardado en el paquete.»`, `"Then why isn't it warm in the store?"`]],
    A: `Imanes o clips: separar cuesta, unir devuelve. Solo dos preguntas: ¿cuánto entra?, ¿cuánto sale?`,
    B: `Cálculo completo con energías de enlace, energía de activación y signo de ΔH como adelanto de CHEM-14.`,
    nota: `Tema de 0.5 sesión: cierra la unidad; se puede sumar un repaso mixto de balanceo.`,
    codes: [[`E02`, `romper enlaces libera energía`], [`E03`, `sumar en lugar de restar`], [`E07`, `leer mal el diagrama de energía`]]
  },
  key: {
    hook: `<b>A</b>. The packet has iron powder. When you open it, the iron reacts with oxygen from the air (it rusts, but fast), and the new bonds release more energy than it took to break the old ones. Without air, nothing happens: that's why it's sealed.`,
    p1: `Absorbs (takes); releases; exothermic.`,
    p2: `Endothermic. The energy goes from your hand and the cup into the mixture, so they cool down.`,
    p3: `a) Burning methane: 3,466 − 2,642 = 824 kJ. Making ammonia: 2,346 − 2,249 = 97 kJ. b) Breaking the bonds takes 1,868 kJ and only 1,367 kJ come back: the missing 501 kJ have to come from outside.`,
    transfer: `Claim: the reaction is exothermic, and its energy heats the food. Evidence: the pouch gets hot when water touches the calcium oxide, with no flame or battery. Reasoning: forming the bonds in Ca(OH)₂ releases more energy than breaking the ones in the reactants needs, and the extra energy goes to the surroundings, the food.`,
    x1: `<b>B</b>: breaking a bond always absorbs energy.`,
    x2: `<b>C</b>: 800 − 500 = 300 kJ released.`,
    note: `Las energías de enlace son promedios; por eso los resultados se acercan a los valores medidos, sin ser iguales.`
  }
}
);
}
