/* Forth: renderizador de los kits v1.0.
   El contenido vive en unidades/CHEM-UU.js (window.KITS) y el catálogo en catalogo.js, que genera generar-catalogo.sh.
   Para editar un texto, cambia los datos; para cambiar el diseño de todas las hojas, cambia este archivo o kit.css. */
{
const F = '#254538', C = '#BB8055', S = '#B9C4AD', I = '#EDF0E7', D = '#172820', W = '#FFFFFF', SS = '#E3E8DC';
const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o} font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${F}">${s}</text>`; // los atributos de «o» van primero: en SVG gana el primero

/* ---------- Ilustraciones (SVG) ---------- */
const dotsIn = (x0, y0, w, h, n, r, fill, seed) => {
  let out = '', s = seed;
  const cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const jx = (s / 233280 - .5) * (w / cols) * .35;
    const cx = x0 + (i % cols + .5) * w / cols + jx;
    const cy = y0 + (Math.floor(i / cols) + .5) * h / rows;
    out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${fill}"/>`;
  }
  return out;
};
const PP = [[18, 18], [52, 16], [26, 46], [62, 44], [18, 74], [54, 74], [40, 30], [70, 68]];
const atom = (x, y, f) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${f}" stroke="${D}" stroke-width="1"/>`;
const pair = (x, y) => atom(x, y, C) + atom(x + 11, y, F);
const pbox = (x, y, type) => {
  let g = `<rect x="${x}" y="${y}" width="95" height="95" rx="8" fill="${W}" stroke="${F}" stroke-width="2"/>`;
  PP.forEach(([px, py], i) => {
    const ax = x + px, ay = y + py;
    if (type === 'el' && i < 7) g += atom(ax, ay, C);
    if (type === 'co' && i < 6) g += pair(ax - 2, ay);
    if (type === 'me') g += atom(ax, ay, i % 2 ? F : C);
    if (type === 'mc' && i < 7) g += i % 2 ? pair(ax - 2, ay) : atom(ax, ay, C);
  });
  return g;
};
const flame = (cx, top, bot, f) => `<path d="M${cx} ${top}C${cx + 18} ${top + 22} ${cx + 18} ${bot - 18} ${cx} ${bot}C${cx - 18} ${bot - 18} ${cx - 18} ${top + 22} ${cx} ${top}Z" fill="${f}"/>`;

const ART = {
  ice3: () => `<svg viewBox="0 0 300 150" role="img" aria-label="Three equal ice cubes on plates: one with salt, one with sugar, one with nothing">
    ${[50, 150, 250].map((x, i) => `<ellipse cx="${x}" cy="114" rx="44" ry="12" fill="${W}" stroke="${F}" stroke-width="2"/>
    <rect x="${x - 17}" y="74" width="34" height="34" rx="4" fill="${W}" stroke="${F}" stroke-width="2.5"/>
    <path d="M${x - 11} ${80}h10" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
    ${i === 0 ? [[-10, 70], [-2, 72], [7, 69], [12, 73], [-6, 66], [3, 65], [-14, 110], [16, 111]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${dy}" r="1.8" fill="${F}"/>`).join('') : ''}
    ${i === 1 ? [[-10, 68], [0, 70], [9, 67], [-4, 64], [14, 109], [-15, 110]].map(([dx, dy]) => `<rect x="${x + dx}" y="${dy}" width="4" height="4" fill="${W}" stroke="${F}" stroke-width="1"/>`).join('') : ''}
    ${T(x, 144, ['salt', 'sugar', 'nothing'][i], 'text-anchor="middle" font-size="14"')}`).join('')}</svg>`,

  spoons: () => `<svg viewBox="0 0 300 160" role="img" aria-label="Three kitchen spoons of different sizes next to a dosing syringe marked in mL">
    ${[[40, 38, 11, 15], [92, 38, 14, 19], [150, 38, 18, 25]].map(([x, y, rx, ry]) => `<path d="M${x} ${y + ry - 2}V132" stroke="${F}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S}" stroke="${F}" stroke-width="2.5"/>`).join('')}
    ${T(95, 154, 'kitchen spoons', 'text-anchor="middle"')}
    <rect x="216" y="2" width="30" height="8" rx="2" fill="${F}"/><rect x="227" y="8" width="8" height="18" fill="${F}"/>
    <rect x="214" y="24" width="34" height="96" rx="4" fill="${W}" stroke="${F}" stroke-width="2.5"/>
    <rect x="216" y="70" width="30" height="48" fill="${C}" fill-opacity=".45"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M214 ${112 - i * 20}h10" stroke="${F}" stroke-width="1.6"/>${i ? T(256, 116 - i * 20, i, 'font-size="11"') : ''}`).join('')}
    <rect x="226" y="120" width="10" height="16" rx="2" fill="${F}"/>
    ${T(231, 154, 'syringe (mL)', 'text-anchor="middle"')}</svg>`,

  cylinder: () => {
    let t = '';
    for (let v = 40; v <= 50; v++) {
      const y = 180 - 16 * (v - 40), maj = v % 5 === 0;
      t += `<path d="M60 ${y}h${maj ? 22 : 12}" stroke="${F}" stroke-width="${maj ? 2 : 1.3}"/>`;
      if (maj) t += T(52, y + 4, v, 'text-anchor="end" font-size="12"');
    }
    return `<svg viewBox="0 0 330 200" role="img" aria-label="Close-up of a graduated cylinder: the bottom of the meniscus sits at 43.6 mL, read at eye level">
      <path d="M60 114Q90 130.8 120 114V192H60Z" fill="${S}"/>
      <path d="M60 114Q90 130.8 120 114" fill="none" stroke="${F}" stroke-width="2"/>
      <path d="M60 6V192M120 6V192" stroke="${F}" stroke-width="3"/>${t}
      <path d="M90 122.4H228" stroke="${C}" stroke-width="2" stroke-dasharray="5 4"/>
      <ellipse cx="244" cy="122.4" rx="12" ry="7" fill="${W}" stroke="${F}" stroke-width="2"/><circle cx="240" cy="122.4" r="3.5" fill="${F}"/>
      ${T(232, 148, 'eye level')}
      <path d="M150 92L100 118" stroke="${F}" stroke-width="1.5"/>${T(152, 90, 'bottom of the meniscus')}
      <rect x="140" y="160" width="128" height="28" rx="6" fill="${F}"/>${T(204, 179, 'Reading: 43.6 mL', `text-anchor="middle" fill="${I}"`)}
    </svg>`;
  },

  calc: () => `<svg viewBox="0 0 230 160" role="img" aria-label="Calculator showing 2.7058823529 next to a metal block labeled 46 g and 17 cubic centimeters">
    <rect x="8" y="4" width="118" height="152" rx="12" fill="${F}"/>
    <rect x="18" y="16" width="98" height="32" rx="4" fill="${I}"/>
    <text x="110" y="37" text-anchor="end" font-family="Manrope,sans-serif" font-weight="700" font-size="12.5" fill="${F}">2.7058823529</text>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${22 + c * 24}" y="${60 + r * 23}" width="18" height="15" rx="3" fill="${c === 3 ? C : S}"/>`).join('')).join('')}
    <path d="M150 74l12-10h56l-12 10z" fill="${SS}" stroke="${F}" stroke-width="2"/>
    <rect x="150" y="74" width="56" height="50" fill="${S}" stroke="${F}" stroke-width="2"/><path d="M206 74l12-10v50l-12 10z" fill="#9fae93" stroke="${F}" stroke-width="2"/>
    ${T(184, 56, '46 g', 'text-anchor="middle"')}${T(184, 146, '17 cm³', 'text-anchor="middle"')}</svg>`,

  orbiter: () => `<svg viewBox="0 0 380 180" role="img" aria-label="Mars with the planned orbit far from the planet and the actual path dipping much closer to the surface">
    <circle cx="200" cy="92" r="78" fill="none" stroke="${F}" stroke-opacity=".45" stroke-width="3" stroke-dasharray="7 6"/>
    <circle cx="200" cy="92" r="48" fill="${C}"/><circle cx="185" cy="76" r="7" fill="#a56d45"/><circle cx="214" cy="108" r="5" fill="#a56d45"/><circle cx="222" cy="80" r="3.5" fill="#a56d45"/>
    ${T(200, 97, 'Mars', `text-anchor="middle" fill="${I}" font-size="14" font-weight="700"`)}
    <path d="M44 42C104 34 140 58 151 96C155 112 160 124 168 132" fill="none" stroke="${F}" stroke-width="3" stroke-dasharray="6 5"/>
    <rect x="14" y="36" width="26" height="12" fill="#6b5b45" stroke="${F}" stroke-width="1.5"/><rect x="24" y="30" width="6" height="24" fill="${F}"/>
    <rect x="8" y="26" width="12" height="7" fill="${S}" stroke="${F}" stroke-width="1"/><rect x="34" y="51" width="12" height="7" fill="${S}" stroke="${F}" stroke-width="1"/>
    ${T(60, 74, 'actual path')}${T(284, 96, 'planned orbit')}</svg>`,

  cans: () => `<svg viewBox="0 0 300 172" role="img" aria-label="Tank of water: the diet soda can floats at the top and the regular soda can rests on the bottom">
    <rect x="10" y="18" width="280" height="148" fill="${W}"/><rect x="12" y="50" width="276" height="114" fill="${S}" fill-opacity=".6"/>
    <path d="M10 18V166H290V18" fill="none" stroke="${F}" stroke-width="3"/>
    <path d="M12 50H288" stroke="${F}" stroke-width="1.5"/>
    <rect x="62" y="24" width="40" height="70" rx="6" fill="${F}"/><rect x="62" y="46" width="40" height="20" fill="${I}"/>${T(82, 61, 'DIET', 'text-anchor="middle" font-size="11" font-weight="800"')}
    <rect x="186" y="92" width="40" height="70" rx="6" fill="${F}"/><rect x="186" y="116" width="40" height="20" fill="${C}"/>${T(206, 130, 'REGULAR', `text-anchor="middle" font-size="8.5" font-weight="800" fill="${D}"`)}
    ${T(110, 40, 'floats')}${T(234, 128, 'sinks')}</svg>`,

  density: () => `<svg viewBox="0 0 330 140" role="img" aria-label="Three cubes of equal volume with more and more particles: cork, water and aluminum">
    ${[['cork', '0.24 g/cm³', 5, 15], ['water', '1.00 g/mL', 14, 125], ['aluminum', '2.70 g/cm³', 38, 235]].map(([n, d, k, x], i) => `<rect x="${x}" y="8" width="80" height="80" rx="6" fill="${W}" stroke="${F}" stroke-width="2"/>${dotsIn(x + 4, 12, 72, 72, k, 4.2, [C, S, F][i] === S ? '#7f9474' : [C, S, F][i], 7 + i)}${T(x + 40, 110, n, 'text-anchor="middle" font-size="14" font-weight="700"')}${T(x + 40, 128, d, 'text-anchor="middle" font-weight="500"')}`).join('')}</svg>`,

  juice: () => `<svg viewBox="0 0 220 160" role="img" aria-label="Orange juice carton labeled 100% pure next to a glass of juice with pulp">
    <rect x="20" y="50" width="72" height="102" fill="${W}" stroke="${F}" stroke-width="2.5"/>
    <path d="M20 50L56 22L92 50" fill="${SS}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><rect x="48" y="12" width="16" height="12" fill="${F}"/>
    <text x="56" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="17" fill="${F}">100%</text>
    <text x="56" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="14" fill="${F}">PURE</text>
    <circle cx="56" cy="130" r="11" fill="${C}"/><path d="M56 119v-5" stroke="${F}" stroke-width="2"/>
    <path d="M124 76L131 150H181L188 76Z" fill="${C}" fill-opacity=".55"/>
    <path d="M120 50L131 150H181L192 50" fill="none" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>
    ${[[140, 96], [160, 110], [172, 90], [150, 128], [166, 136], [145, 116], [176, 120]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="3" rx="1" fill="#8a5631"/>`).join('')}</svg>`,

  particles4: () => `<svg viewBox="0 0 420 150" role="img" aria-label="Particle diagrams: an element, a compound, a mixture of two elements, and a mixture of an element and a compound">
    ${[['el', 'Element', ''], ['co', 'Compound', ''], ['me', 'Mixture of', 'two elements'], ['mc', 'Mixture: element', '+ compound']].map(([t, a, b], i) => pbox(5 + i * 105, 5, t) + T(52 + i * 105, 120, a, 'text-anchor="middle"') + (b ? T(52 + i * 105, 136, b, 'text-anchor="middle"') : '')).join('')}</svg>`,

  boxes3: () => `<svg viewBox="0 0 320 125" role="img" aria-label="Three particle boxes labeled A, B and C">
    ${['el', 'co', 'me'].map((t, i) => pbox(5 + i * 108, 5, t) + T(52 + i * 108, 120, 'ABC'[i], 'text-anchor="middle" font-size="15" font-weight="800"')).join('')}</svg>`,

  chip: () => `<svg viewBox="0 0 240 150" role="img" aria-label="Phone circuit board with a chip and a row of gold-plated contacts">
    <rect x="8" y="8" width="224" height="134" rx="10" fill="${F}"/>
    <path d="M30 30H80V60M160 60V28H210M30 100H84M156 100H212M120 96V118" stroke="${S}" stroke-width="2" fill="none"/>
    <rect x="84" y="34" width="72" height="62" rx="4" fill="${D}"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${90 + i * 13}" y="28" width="6" height="6" fill="${I}"/><rect x="${90 + i * 13}" y="96" width="6" height="6" fill="${I}"/>`).join('')}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${26 + i * 24}" y="118" width="14" height="22" rx="2" fill="${C}"/>`).join('')}
    ${T(120, 112, 'gold-plated contacts', `text-anchor="middle" fill="${I}" font-size="12"`)}</svg>`,

  beakers: () => `<svg viewBox="0 0 320 175" role="img" aria-label="A small beaker with 50 g of water and a large pot with 2000 g of water; both boil at 100 degrees Celsius">
    <rect x="46" y="98" width="58" height="42" fill="${S}"/><path d="M40 70H48V140H102V70H110" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="172" y="44" width="116" height="96" fill="${S}"/><path d="M166 24V140H294V24" fill="none" stroke="${F}" stroke-width="3.5"/><path d="M150 34H166M294 34H310" stroke="${F}" stroke-width="5" stroke-linecap="round"/>
    ${T(75, 156, 'mass: 50 g', 'text-anchor="middle"')}${T(75, 172, 'boils at 100 °C', 'text-anchor="middle" font-weight="500"')}
    ${T(230, 156, 'mass: 2000 g', 'text-anchor="middle"')}${T(230, 172, 'boils at 100 °C', 'text-anchor="middle" font-weight="500"')}</svg>`,

  apple: () => {
    const half = (x, flesh, spots) => `<circle cx="${x}" cy="76" r="52" fill="${flesh}" stroke="#a5432f" stroke-width="7"/>${spots}
      <path d="M${x - 9} 76c0-14 18-14 18 0s-18 14-18 0" fill="none" stroke="${S}" stroke-width="2"/>
      <ellipse cx="${x - 4}" cy="74" rx="3" ry="5" fill="${D}"/><ellipse cx="${x + 5}" cy="78" rx="3" ry="5" fill="${D}"/>
      <path d="M${x} 24v-14" stroke="${F}" stroke-width="4" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Two apple halves: one just cut and white, one turned brown after thirty minutes">
      ${half(78, '#FBF5E8', '')}
      ${half(222, '#E3C29B', `<circle cx="204" cy="58" r="14" fill="#C89A6A"/><circle cx="240" cy="96" r="17" fill="#C89A6A"/><circle cx="246" cy="56" r="9" fill="#C89A6A"/>`)}
      ${T(78, 154, 'just cut', 'text-anchor="middle"')}${T(222, 154, '30 minutes later', 'text-anchor="middle"')}</svg>`;
  },

  evidence: () => {
    const cell = (i, g, a, b) => `<g transform="translate(${i * 104} 0)">${g}${T(52, 104, a, 'text-anchor="middle" font-size="12.5"')}${b ? T(52, 119, b, 'text-anchor="middle" font-size="12.5"') : ''}</g>`;
    const tube = (x, f) => `<path d="M${x - 10} 14V66a10 10 0 0 0 20 0V14" fill="none" stroke="${F}" stroke-width="2.5"/><path d="M${x - 8.6} 36V66a8.6 8.6 0 0 0 17.2 0V36Z" fill="${f}"/>`;
    return `<svg viewBox="0 0 520 124" role="img" aria-label="Five kinds of evidence of a chemical change: gas bubbles, a solid forming, a color change, heat or light, and a new smell">
      ${cell(0, `<rect x="31" y="44" width="42" height="40" fill="${S}"/><path d="M28 18V84H76V18" fill="none" stroke="${F}" stroke-width="2.5"/>${[[42, 70, 4], [58, 60, 5], [48, 50, 3.5], [62, 36, 4], [44, 28, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" stroke="${F}" stroke-width="1.6"/>`).join('')}`, 'gas bubbles', '(not boiling)')}
      ${cell(1, tube(52, SS) + [[46, 70], [52, 72], [58, 70], [49, 66], [55, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${C}"/>`).join(''), 'a solid forms', '(precipitate)')}
      ${cell(2, tube(32, S) + `<path d="M46 50H60M55 44l6 6-6 6" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` + tube(74, C), 'color change', '')}
      ${cell(3, flame(52, 14, 84, C) + flame(52, 44, 82, I), 'heat or light', '')}
      ${cell(4, `<path d="M46 40V54L30 84H74L58 54V40" fill="${W}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 76H70L64 66H40Z" fill="${S}"/>${[38, 52, 66].map(x => `<path d="M${x} 32c-5-5 5-9 0-14s5-9 0-14" fill="none" stroke="${C}" stroke-width="2" stroke-linecap="round"/>`).join('')}`, 'a new smell', '')}</svg>`;
  },

  popcorn: () => `<svg viewBox="0 0 300 150" role="img" aria-label="A popcorn kernel with water inside, heated until it bursts into popped popcorn">
    <path d="M62 36C88 52 88 100 62 110C36 100 36 52 62 36Z" fill="${C}"/>
    <path d="M62 64C70 74 70 86 62 90C54 86 54 74 62 64Z" fill="${S}" stroke="${F}" stroke-width="1.5"/>
    ${T(62, 132, 'kernel', 'text-anchor="middle"')}${T(62, 147, '(water inside)', 'text-anchor="middle" font-weight="500" font-size="12"')}
    <path d="M104 74H150M142 66l9 8-9 8" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${T(127, 60, 'heat', 'text-anchor="middle"')}
    ${[[214, 58, 22], [240, 74, 20], [204, 86, 20], [228, 96, 18], [192, 64, 15], [252, 54, 14], [216, 70, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" stroke="${F}" stroke-width="2"/>`).join('')}
    <path d="M206 106l8 6 9-4" fill="${C}"/>
    ${[[178, 34, 170, 26], [270, 40, 280, 32], [276, 92, 288, 98], [176, 104, 166, 112]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    ${T(222, 140, 'popped!', 'text-anchor="middle"')}</svg>`,

  phases: () => {
    const box = (x, name, inner) => `<rect x="${x}" y="70" width="110" height="88" rx="8" fill="${W}" stroke="${F}" stroke-width="2"/>${inner}${T(x + 55, 64, name, 'text-anchor="middle" font-size="14" font-weight="700"')}`;
    let solid = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) solid += `<circle cx="${33 + c * 21}" cy="${88 + r * 18}" r="7.5" fill="${C}" stroke="${D}" stroke-width="1"/>`;
    const liquid = [[222, 142], [240, 146], [258, 140], [276, 146], [294, 141], [230, 126], [249, 124], [268, 127], [287, 123], [240, 107], [262, 108], [280, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${C}" stroke="${D}" stroke-width="1"/>`).join('');
    const gas = [[408, 88], [462, 96], [430, 120], [482, 136], [404, 144], [452, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${C}" stroke="${D}" stroke-width="1"/>`).join('');
    const arr = (x1, x2, y, lab, ly) => `<path d="M${x1} ${y}H${x2}" stroke="${F}" stroke-width="2.2"/><path d="M${x2 + (x2 > x1 ? -7 : 7)} ${y - 5}L${x2} ${y}L${x2 + (x2 > x1 ? -7 : 7)} ${y + 5}" fill="none" stroke="${F}" stroke-width="2.2" stroke-linejoin="round"/>${T((x1 + x2) / 2, ly, lab, 'text-anchor="middle" font-size="11.5"')}`;
    return `<svg viewBox="0 0 520 228" role="img" aria-label="Particles in a solid, a liquid and a gas, with arrows for the six phase changes">
      <path d="M75 50Q260 -18 445 50" fill="none" stroke="${C}" stroke-width="2.4"/><path d="M436 42L446 51L434 55" fill="none" stroke="${C}" stroke-width="2.4" stroke-linejoin="round"/>${T(260, 22, 'sublimation', 'text-anchor="middle" font-size="12"')}
      <path d="M445 172Q260 238 75 172" fill="none" stroke="${C}" stroke-width="2.4"/><path d="M86 168L74 172L84 180" fill="none" stroke="${C}" stroke-width="2.4" stroke-linejoin="round"/>${T(260, 224, 'deposition', 'text-anchor="middle" font-size="12"')}
      ${box(20, 'Solid', solid)}${box(205, 'Liquid', liquid)}${box(390, 'Gas', gas)}
      ${arr(134, 201, 98, 'melting', 90)}${arr(201, 134, 132, 'freezing', 150)}
      ${arr(319, 386, 98, 'vaporization', 90)}${arr(386, 319, 132, 'condensation', 150)}</svg>`;
  },

  chroma: () => `<svg viewBox="0 0 260 175" role="img" aria-label="Two paper strips in water: the ink from Pen A and Pen B has separated into bands of different colors">
    <rect x="40" y="30" width="180" height="122" fill="${W}"/><rect x="42" y="124" width="176" height="26" fill="${S}" fill-opacity=".7"/>
    <path d="M40 30V152H220V30" fill="none" stroke="${F}" stroke-width="3"/>
    <path d="M28 22H232" stroke="${F}" stroke-width="4" stroke-linecap="round"/>
    <rect x="80" y="22" width="34" height="122" fill="${W}" stroke="${F}" stroke-width="1.5"/><rect x="146" y="22" width="34" height="122" fill="${W}" stroke="${F}" stroke-width="1.5"/>
    <path d="M80 116H114M146 116H180" stroke="${F}" stroke-width="1" stroke-dasharray="3 3"/>
    <rect x="84" y="44" width="26" height="9" rx="4" fill="${F}"/><rect x="84" y="80" width="26" height="9" rx="4" fill="#d6b24a"/>
    <rect x="150" y="44" width="26" height="9" rx="4" fill="${F}"/><rect x="150" y="96" width="26" height="9" rx="4" fill="${C}"/>
    ${T(97, 170, 'Pen A', 'text-anchor="middle"')}${T(163, 170, 'Pen B', 'text-anchor="middle"')}${T(214, 144, 'water', 'text-anchor="end" font-size="11.5"')}</svg>`
};
/* Cada unidad añade sus ilustraciones en window.ART (reciben estas ayudas como argumento). */
const H = { T, F, C, S, I, D, W, SS, dotsIn, flame };
const art = k => ART[k] ? ART[k]() : (window.ART && window.ART[k]) ? window.ART[k](H) : "";

/* ---------- Piezas comunes ---------- */
const PH = ['Engage', 'Predict', 'Explain', 'Apply', 'Transfer', 'Assess'];
const path = (n, end) => `<div class="path" aria-label="Phases: ${PH.slice(0, n).join(', ')}">${PH.map((p, i) => `<div class="${i < n ? 'on' : ''}${end && i === 5 ? ' end' : ''}">${p}</div>`).join('')}</div>`;
const LOGO = '<svg class="logo" viewBox="0 0 474 176" role="img" aria-label="forth."><use href="#logo"/></svg>';
const hdr = (kind, sub, fields = ['Name', 'Date']) => `<header class="sh">${LOGO}<div class="kind">${kind}<small>${sub}</small></div><div class="fields">${fields.map(f => `<span${f.plain ? ' class="plain"' : ''}>${f.plain || f}</span>`).join('')}</div></header>`;
const foot = (l, r) => `<footer class="sf"><span>${l}</span><span>${r}</span></footer>`;
const brand = '<b>forth.</b> Go further, together.';
const blanks = s => s.replace(/___/g, '<span class="blank"></span>');
const opts = (list, inline) => `<div class="opt${inline ? ' inline' : ''}">${list.map((o, i) => `<span><b>${'ABCD'[i] || ''}</b><em>${o}</em></span>`).join('')}</div>`;
const conf = l => `<div class="conf">${l.map(x => `<span>${x}</span>`).join('')}</div>`;
const sheet = (body, cls = '', lang = 'en') => `<article class="sheet ${cls}" lang="${lang}">${body}</article>`;
const kc = k => `${k.code}-K1`;

const slide = k => `<div class="slide" role="img" aria-label="Slide: ${k.hook.q.replace(/"/g, '')}">
  <div class="l"><span class="lab">Science Hook · Chemistry</span><h4>${k.hook.q}</h4><p class="q">${k.hook.predictQ}</p>
  <div class="ch">${k.hook.options.map((o, i) => `<span><b>${'ABC'[i]}</b><em>${o}</em></span>`).join('')}</div>
  <div class="ft">${LOGO}<span>Pick one and tell me why.</span><span style="margin-left:auto">${kc(k)}-SL</span></div></div>
  <div class="r">${art(k.hook.art)}</div></div>`;

const hookCard = k => sheet(`${hdr('Science Hook', `Chemistry · ${k.title}`)}
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:20px;align-items:center" class="pr">
    <div><h2 style="font-size:30px;font-weight:800;color:var(--forest);line-height:1.08">${k.hook.q}</h2>
    <p style="margin-top:10px;font-size:15px;color:#3d5148">${k.hook.intro}</p></div>
    <div class="art">${art(k.hook.art)}</div></div>
  ${path(2, true)}
  <div class="g2"><div class="box"><h3 class="you">Notice</h3><p style="margin:4px 0 6px">${k.hook.notice}</p><div class="lines"></div></div>
  <div class="box"><h3 class="you">Wonder</h3><p style="margin:4px 0 6px">${k.hook.wonder}</p><div class="lines"></div></div></div>
  <div class="box"><h3 class="you">Predict: ${k.hook.predictQ}</h3>${opts(k.hook.options)}
    <p style="margin:10px 0 4px">I think so because…</p><div class="lines"></div>
    <p style="margin-top:6px;font-weight:600;color:var(--forest)">How sure are you?</p>${conf(['1 Guessing', '2 Unsure', '3 Fairly sure', '4 Certain'])}</div>
  <div class="box" style="border-color:var(--clay);background:#fdf9f5"><h3 class="you">At the end of the session: check your prediction</h3>
    ${opts(['I was right', 'Partly right', 'I changed my mind'].map(x => x), true).replace(/<b>[A-C]<\/b>/g, '<b></b>')}
    <p style="margin:10px 0 4px">Now I can explain it like this:</p><div class="lines"></div></div>
  ${foot(brand, `${kc(k)}-HC · Hook card · v1.0 draft`)}`);

const notes = k => {
  const n = k.notes, b2 = n.box2 || { title: "Say it like a scientist", html: `<p class="say" style="font-size:13.5px">${n.say.map(s => `"${s}"`).join("<br>")}</p>` };
  const fig = n.diagram.art ? `<div class="fig" style="--mh:${n.diagram.mh || 190}px">${art(n.diagram.art)}</div>` : n.diagram.html;
  return sheet(`${hdr('Concept notes', n.subtitle, ['Name'])}${path(3)}
  <div style="display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:16px;align-items:center" class="pr">
    <div class="key"><h3>The big idea</h3><p>${n.idea}</p></div><div>${fig}${n.diagram.below ? `<p class="small" style="text-align:center;margin-top:4px">${n.diagram.below}</p>` : ''}</div></div>
  <div class="g2"><div class="box"><h3>${n.law.title}</h3>${n.law.html}</div>
    <div class="hint"><h3>Words to know</h3><p style="margin-top:6px">${n.words.map(([t, d]) => `<b>${t}</b>: ${d}`).join('<br>')}</p></div></div>
  <div><h3 style="margin-bottom:4px">Worked example with the SCIENCE Method</h3><p style="margin-bottom:6px">${n.example.q}</p>
    <table class="we"><tbody>${['S · Scan', 'C · Clarify', 'I · Identify', 'E · Execute', 'N · Note', 'C · Check', 'E · Evaluate'].map((s, i) => `<tr><th>${s}</th><td>${n.example.steps[i]}</td></tr>`).join('')}</tbody></table></div>
  <div class="g2"><div class="warn"><h3>Watch out</h3><p style="margin-top:4px">${n.watch}</p></div>
    <div class="${b2.kind || "hint"}"><h3>${b2.title}</h3><div style="margin-top:4px">${b2.html}</div></div></div>
  ${foot(brand, `${kc(k)}-CN · Concept notes · v1.0 draft`)}`);
};

const LADDER = ['Re-read the question.', 'Find the rule in your notes.', 'Check units and digits.', 'Ask for one step, then finish.'];
const practice = k => {
  const p = k.practice;
  const prob = (n, label, tag, inner) => `<div class="box"><div class="row"><h3 class="you">${n}. ${label}</h3><span class="tag">${tag}</span></div>${inner}</div>`;
  const tbl = t => `<table><thead><tr>${t.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const parts = p.p3.parts.map(x => `<p style="margin-top:4px">${x}</p><div class="lines l1"></div>`).join('');
  const p3 = !p.p3.table ? parts : p.p3.parts.length
    ? `<div style="display:grid;grid-template-columns:minmax(0,${p.p3.wide ? 1.1 : .8}fr) minmax(0,1fr);gap:14px;margin-top:6px" class="pr"><div>${tbl(p.p3.table)}</div><div>${parts}</div></div>`
    : `<div class="fillin" style="margin-top:6px">${tbl(p.p3.table)}</div>`;
  const cols = p.transfer.cols || [['Claim', 'What is happening?'], ['Evidence', 'What do you know that supports it?'], ['Reasoning', 'Which science idea connects them?']];
  return sheet(`${hdr('Practice', p.subtitle)}${path(5)}
  <div class="hint ladder"><h3>Stuck? Climb the hint ladder</h3><ol>${LADDER.map(x => `<li>${x}</li>`).join('')}</ol></div>
  <div style="display:grid;gap:10px">
    <div class="g2">
      ${prob(1, 'Guided', 'We do it together', `<p style="margin:6px 0">${p.p1.q}</p>${p.p1.art ? `<div style="max-width:300px;margin:4px 0">${art(p.p1.art)}</div>` : ''}<p style="font-size:14.5px;line-height:1.9">${blanks(p.p1.fill)}</p>`)}
      ${prob(2, 'A little help', 'One hint', `<p style="margin:6px 0">${p.p2.q}</p><p class="small" style="margin-bottom:4px">Hint: ${p.p2.hint}</p><div class="lines"></div>`)}
    </div>
      ${prob(3, 'On your own', p.p3.tag || 'Data', `<p style="margin-top:6px">${p.p3.q}</p>${p3}`)}
  </div>
  <div class="box" style="border-color:var(--forest)"><div class="row"><h3 class="you">4. Real world: ${p.transfer.title}</h3><span class="tag c">Transfer</span></div>
    <p style="margin:6px 0 8px">${p.transfer.q}</p>
    <div class="g3">${cols.map(([a, b]) => `<div><p style="font-weight:600;color:var(--forest)">${a}</p><p class="small">${b}</p><div class="lines l3"></div></div>`).join('')}</div></div>
  ${foot(brand, `${kc(k)}-PR · Practice · v1.0 draft`)}`);
};

const exit = k => {
  const x = k.exit;
  return sheet(`${hdr('Exit ticket', k.title)}
  <div class="g2" style="flex:1">
    <div style="display:grid;gap:12px;align-content:start">
      <div><h3 class="you">1. ${x.q1.q}</h3>${opts(x.q1.opts, x.q1.inline)}${x.q1.because ? '<p style="margin:8px 0 2px">Because…</p><div class="lines l3"></div>' : ''}</div>
      <div><h3 class="you">2. ${x.q2.q}</h3>${opts(x.q2.opts, x.q2.inline)}</div></div>
    <div style="display:grid;gap:12px;align-content:start">
      <div><h3 class="you">One thing I understand now</h3><div class="lines l3"></div></div>
      <div><h3 class="you">One thing I'm still unsure about</h3><div class="lines l3"></div></div>
      <div><h3 class="you">How confident do you feel about today's topic?</h3>${conf(['1', '2', '3', '4'])}</div></div></div>
  ${foot('Tutor only · Error codes: ______ · Follow-up: ______', `${kc(k)}-XT · Exit ticket · v1.0 draft`)}`, 'half');
};

const guide = k => {
  const g = k.guide;
  const steps = [['0:00', g.demo], ['0:40', 'Pide una predicción A, B o C y su razón. <span class="say">"What makes you think that?"</span>'], ['1:40', 'Pide el nivel de confianza (1–4) y que lo anote en la Hook card.'], ['2:30', 'No corrijas todavía. Repite su idea con sus palabras: <span class="say">"So your idea is… Let\'s test it."</span>'], ['3:20', 'Conecta con el objetivo: <span class="say">"By the end of today, you\'ll check your own prediction."</span>']];
  return sheet(`${hdr('Guía del maestro', `Science Hook · ${k.titleEs}`, [{ plain: `Química · ${k.code} · ${k.sessions} ses.` }])}
  <div class="g2"><div class="key" style="padding:14px 16px"><h3>Objetivo de la sesión</h3><p style="font-size:14.5px">${g.objetivo}</p>
    <p style="font:500 13px var(--b);color:var(--sage);margin-top:8px">Para el alumno: <em>"${k.objective}"</em></p></div>
    <div class="box"><h3>Antes de la sesión</h3><ul class="ul" style="font-size:13px">${g.antes.map(a => `<li>${a}</li>`).join('')}</ul></div></div>
  <div><h3 style="margin-bottom:6px">Qué material va en cada bloque</h3><div style="display:grid;gap:6px">
    <div class="tlrow"><b style="color:var(--forest)">Programa A</b><div class="tl"><span class="s1" style="flex:2">2</span><span class="s1" style="flex:6">Warm-up</span><span class="s3" style="flex:4">Hook</span><span class="s4" style="flex:15">Concept notes</span><span class="s2" style="flex:21">Practice 1–3</span><span class="s2" style="flex:7">Transfer</span><span class="s3" style="flex:5">Exit</span></div></div>
    <div class="tlrow"><b style="color:var(--forest)">Programa B</b><div class="tl"><span class="s1" style="flex:2">2</span><span class="s1" style="flex:6">Warm-up</span><span class="s3" style="flex:4">Hook</span><span class="s4" style="flex:10">Notes</span><span class="s2" style="flex:16">Practice 2–3</span><span class="s2" style="flex:17">Transfer + examen</span><span class="s3" style="flex:5">Exit</span></div></div></div>
    <p class="small" style="margin-top:4px">${g.nota || 'Ancho proporcional a los minutos de la plantilla del punto 3.4.1 (duración sin confirmar).'}</p></div>
  <div class="g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
    <div><h3 style="margin-bottom:6px">Guion del hook (4 minutos)</h3><div class="steps">${steps.map(([t, s]) => `<div><b>${t}</b><span>${s}</span></div>`).join('')}</div></div>
    <div><h3 style="margin-bottom:6px">Ideas erróneas que conviene provocar</h3><table><thead><tr><th>Idea del alumno</th><th>Pregunta para provocar</th></tr></thead>
      <tbody>${g.errores.map(([a, b]) => `<tr><td>${a}</td><td class="say">${b}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="g2"><div class="hint"><h3>Programa A</h3><p style="margin-top:4px;font-size:13px">${g.A}</p></div>
    <div class="hint" style="background:var(--clay-soft)"><h3>Programa B</h3><p style="margin-top:4px;font-size:13px">${g.B}</p></div></div>
  <div class="box"><h3>Al cerrar</h3><p style="margin-top:4px;font-size:13px">Vuelve a la predicción de la Hook card. Registra en Airtable el tema <b>${k.code}</b>, la confianza, el exit ticket y los códigos del Error Log. Más probables aquí: ${g.codes.map(([c, t]) => `<span class="tag c">${c}</span> ${t}`).join(' · ')}.</p></div>
  ${foot('<b>forth.</b> Guía docente · uso interno', `${kc(k)}-TG · Guía del maestro · v1.0 borrador`)}`, '', 'es');
};

const keySheet = k => {
  const a = k.key;
  const rows = [['Hook: predicción', a.hook], ['Practice 1', a.p1], ['Practice 2', a.p2], ['Practice 3', a.p3], ['Transfer (respuesta modelo)', a.transfer], ['Exit ticket 1', a.x1], ['Exit ticket 2', a.x2]];
  return sheet(`${hdr('Clave de respuestas', `${k.titleEs} · uso interno`, [{ plain: `${k.code} · respuestas en inglés` }])}
  <table><thead><tr><th style="width:150px">Pieza</th><th>Respuesta esperada</th></tr></thead><tbody lang="en">${rows.map(([l, r]) => `<tr><th lang="es" style="background:none">${l}</th><td style="font-size:13.5px">${r}</td></tr>`).join('')}</tbody></table>
  <div class="g2"><div class="hint"><h3>Cómo calificar el transfer (4 puntos)</h3><ul class="ul" style="font-size:13px"><li><b>Claim</b> correcto y en una frase (1).</li><li><b>Evidence</b> pertinente: un dato, una observación o una propiedad (1).</li><li><b>Reasoning</b> que conecta la evidencia con la idea científica del tema (1).</li><li>Vocabulario científico usado con precisión (1).</li></ul></div>
    <div class="warn"><h3>Si el alumno falla</h3><ul class="ul" style="font-size:13px"><li>Practice 1: volver al ejemplo resuelto de las Concept notes y repetir con otros números.</li><li>Practice 2 o 3: usar la escalera de pistas; no dar la respuesta.</li><li>Exit ticket: anotar el código del error y abrir la próxima sesión con ese punto en el warm-up.</li></ul></div></div>
  ${a.note ? `<p class="small">${a.note}</p>` : ''}
  ${foot('<b>forth.</b> Clave docente · uso interno', `${kc(k)}-AK · Clave · v1.0 borrador`)}`, '', 'es');
};

/* ---------- Hojas del curso ---------- */
const errorLog = () => sheet(`${hdr('My Error Log', 'Mistakes are information. Spot your pattern, fix the method.', ['Name'])}
  <div><h3 style="margin-bottom:8px">Error codes</h3><div class="codes">${[['E01', "Didn't know the concept yet"], ['E02', 'Had the wrong idea'], ['E03', 'Math slip'], ['E04', 'Units'], ['E05', 'Misread the question'], ['E06', 'Wrong formula, rule or method'], ['E07', 'Misread a graph or table'], ['E08', 'Skipped steps'], ['E09', "Didn't check my answer"], ['E10', 'Ran out of time']].map(([c, t]) => `<div><b>${c}</b>${t}</div>`).join('')}</div></div>
  <table class="log"><thead><tr><th style="width:62px">Date</th><th style="width:100px">Topic / problem</th><th style="width:52px">Code</th><th>What went wrong</th><th>My fix for next time</th><th style="width:52px">Fixed?</th></tr></thead>
  <tbody><tr class="sample"><td>Sep 9</td><td>00.04 · P2</td><td>E02</td><td>Multiplied °C by 273 to get kelvins</td><td>Temperature: add 273, don't multiply</td><td>✓</td></tr>
  <tr class="sample"><td>Sep 11</td><td>00.05 · P2</td><td>E03</td><td>Divided instead of multiplying (m = ρ × V)</td><td>Rearrange the formula before plugging in numbers</td><td></td></tr>
  ${'<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(9)}</tbody></table>
  <p class="sample" style="margin-top:-6px">The first two rows and the chart below are examples.</p>
  <div class="g2" style="align-items:start"><div><h3 style="margin-bottom:8px">My pattern this month</h3><div class="bars">
    ${[['E04 Units', 6], ['E03 Math slip', 4], ['E09 No check', 3], ['E02 Wrong idea', 2], ['E05 Misread', 1]].map(([l, n]) => `<div><span>${l}</span><i style="width:${n / 6 * 100}%"></i><span>${n}</span></div>`).join('')}</div></div>
    <div class="box" style="border-color:var(--clay)"><h3 class="you">My focus next week</h3><p class="small" style="margin:2px 0 4px">Your most common code is where practice pays off most.</p><div class="lines"></div></div></div>
  ${foot('<b>forth.</b> Progress, not perfection.', 'CHEM-EL · Error log · v1.0 draft')}`);

const bank = (list, u) => sheet(`${hdr('Science Hook bank', u.code + ' · ' + u.title, [])}
  <div class="cards">${list.map(k => `<div class="card"><div class="t"><span class="tag">${k.code}</span><span class="tag c">${k.hook.context}</span>${k.hook.isNew ? '<span class="tag">new</span>' : ''}</div>
    <h4>${k.hook.q}</h4><div class="art">${art(k.hook.art)}</div>
    <dl><dt>Predict</dt><dd>${k.hook.predictQ}</dd><dt>Topic</dt><dd>${k.title}</dd><dt>Leads to</dt><dd>${k.hook.leads}</dd></dl></div>`).join('')}</div>
  ${foot('<b>forth.</b> From curiosity to competence.', `${u.code}-HB · Hook bank · v1.0 draft`)}`);

/* ---------- Datos: catálogo + kits ---------- */
const CAT = window.CATALOGO;
const unitOf = code => CAT.units.find(u => u.code === code.slice(0, 7));
const toId = code => code.replace('.', '-');
const TOPICS = CAT.topics.map(t => {
  const u = unitOf(t.code), kit = (window.KITS || []).find(k => k.code === t.code);
  // El temario pone título, objetivo, sesiones y NGSS; el kit puede sustituirlos.
  return { ngss: u.ngss, prereq: u.prereq, ...t, ...kit, id: toId(t.code), u, unit: `${u.code} · ${u.title}`, kit: !!kit };
});
const READY = TOPICS.filter(t => t.kit);
const PIECES = [
  ['SL', 'Diapositiva del hook', 'Maestro, en pantalla · bloque 3 (hook)', slide, 'm'],
  ['HC', 'Science Hook card', 'Alumno · bloques 3 y 7', hookCard, 'a'],
  ['CN', 'Concept notes', 'Alumno y maestro · bloque 4 (explicación)', notes, 'a'],
  ['PR', 'Practice', 'Alumno · bloques 5 y 6', practice, 'a'],
  ['XT', 'Exit ticket', 'Alumno · bloque 7 (cierre)', exit, 'a'],
  ['TG', 'Guía del maestro', 'Maestro · en español', guide, 'm'],
  ['AK', 'Clave de respuestas', 'Maestro · respuestas en inglés', keySheet, 'm']];

/* ---------- Búsqueda ---------- */
const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, ' ');
TOPICS.forEach(t => {
  t.errs = t.kit ? t.guide.codes.map(c => c[0]) : [];
  t.hay = flat([t.code, t.id, t.title, t.temas, t.objective, t.unit, t.level, t.ngss,
    ...(t.kit ? [t.titleEs, t.hook.q, t.hook.context, t.notes.subtitle, t.guide.objetivo, ...t.notes.words.map(w => w[0]), ...t.guide.codes.flat(), ...PIECES.map(p => `${t.code}-K1-${p[0]} ${t.id}-K1-${p[0]}`)] : [])].join(' '));
});
const $ = id => document.getElementById(id);
const main = $('kit');
const fill = (id, opts) => { $(id).innerHTML = opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join(''); };
fill('f-unidad', [['', 'Todas las unidades'], ...CAT.units.map(u => [u.code, `${u.code} · ${u.title}`])]);
fill('f-pieza', [['', 'Todas las piezas'], ['a', 'Solo para el alumno'], ['m', 'Solo para el maestro'], ...PIECES.map(p => [p[0], `${p[0]} · ${p[1]}`])]);
fill('f-error', [['', 'Cualquier error'], ...['E01 Concepto no visto', 'E02 Idea equivocada', 'E03 Matemáticas', 'E04 Unidades', 'E05 Lectura de la pregunta', 'E06 Regla o fórmula', 'E07 Gráficas y tablas', 'E08 Pasos omitidos', 'E09 Sin revisar', 'E10 Tiempo'].map(e => [e.slice(0, 3), e])]);
fill('f-estado', [['', 'Con y sin kit'], ['si', 'Con kit (borrador v1.0)'], ['no', 'Planeados']]);

const catalog = () => {
  const q = flat($('q').value.trim()).split(/\s+/).filter(Boolean).map(w => w.length > 4 && !/\d/.test(w) ? w.replace(/s$/, '') : w); // sin la s final: isótopos = isótopo
  const un = $('f-unidad').value, pz = $('f-pieza').value, er = $('f-error').value, es = $('f-estado').value;
  // Un código de pieza escrito completo deja solo esa pieza.
  const only = (q.join(' ').match(/chem-\d\d[.-]\d\d-k1-(sl|hc|cn|pr|xt|tg|ak)\b/) || [])[1];
  const ps = PIECES.filter(p => only ? p[0].toLowerCase() === only : !pz || p[0] === pz || p[4] === pz);
  const list = TOPICS.filter(t => q.every(w => t.hay.includes(w)) && (!un || t.u.code === un) && (!er || t.errs.includes(er)) && (!es || t.kit === (es === 'si')));
  const row = t => `<div class="row-t${t.kit ? '' : ' off'}"><b class="cd">${t.code}</b><div><p class="tt">${t.kit ? `<a href="#${t.id}">${t.title}</a>` : t.title}${t.level === 'Honors' ? ' <span class="tag">Honors</span>' : ''}</p>
      <p class="hk">${t.kit ? t.hook.q : 'Planeado'}</p></div>
      <div class="chips">${t.kit ? ps.map(p => `<a href="#${t.id}-K1-${p[0]}" title="${t.code}-K1-${p[0]} · ${p[1]}">${p[0]}</a>`).join('') : ''}</div></div>`;
  const kits = list.filter(t => t.kit).length;
  document.title = 'Materiales de química';
  main.innerHTML = `<div class="cat"><p class="count" role="status">${list.length} ${list.length === 1 ? 'tema' : 'temas'}, ${kits} con kit</p>`
    + (list.length ? CAT.units.filter(u => list.some(t => t.u === u)).map(u => `<section><div class="uh"><h2>${u.code} · ${u.title}</h2>${READY.some(t => t.u === u) ? `<a href="#${u.code}-HB">Fichas de hooks (${u.code}-HB)</a>` : ''}</div>${list.filter(t => t.u === u).map(row).join('')}</section>`).join('')
      : '<p>Ningún tema coincide. Prueba con menos palabras, en inglés o en español, o quita algún filtro.</p>') + '</div>';
};

/* ---------- Superíndices y subíndices ----------
   En los datos se escriben con Unicode (O²⁻, H₂O). Inter no trae todos esos signos y el menos casi no se ve,
   así que aquí se cambian por <sup>/<sub> (o <tspan> dentro de un SVG) con la tipografía de la hoja. */
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ', DN = '₀₁₂₃₄₅₆₇₈₉₋', UPT = '0123456789+−n', DNT = '0123456789−';
const tidy = root => {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (w.nextNode()) if (/[⁰¹²³⁴-⁹⁺⁻ⁿ₀-₉₋]/.test(w.currentNode.data)) list.push(w.currentNode);
  list.forEach(n => {
    const svg = n.parentNode.namespaceURI.endsWith('svg'), f = document.createDocumentFragment();
    let shift = 0;   // em (del texto normal) que hay que deshacer dentro de un SVG
    n.data.split(/([⁰¹²³⁴-⁹⁺⁻ⁿ]+|[₀-₉₋]+)/).filter(Boolean).forEach(s => {
      const up = UP.includes(s[0]), dn = DN.includes(s[0]);
      if (!svg) {
        if (!up && !dn) return f.append(s);
        const e = document.createElement(up ? 'sup' : 'sub');
        e.className = 'x'; e.textContent = [...s].map(c => up ? UPT[UP.indexOf(c)] : DNT[DN.indexOf(c)]).join('');
        return f.append(e);
      }
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'), to = up ? -.36 : dn ? .2 : 0, k = up || dn ? .72 : 1;
      if (k < 1) t.setAttribute('font-size', '.72em');
      t.setAttribute('dy', `${((to - shift) / k).toFixed(3)}em`); shift = to;
      t.textContent = up || dn ? [...s].map(c => up ? UPT[UP.indexOf(c)] : DNT[DN.indexOf(c)]).join('') : s;
      f.append(t);
    });
    n.replaceWith(f);
  });
};

/* ---------- Visor ---------- */
const piece = (code, name, who, html) => `<section class="piece" id="${toId(code)}"><div class="pc"><h3>${name}</h3><button type="button" class="copy" data-code="${code}" title="Copiar código">${code}</button><span>${who}</span></div>${html}</section>`;
const back = '<a class="back" href="#catalogo">← Catálogo</a>';

const show = () => {
  const h = location.hash.slice(1);
  const m = h.match(/^(CHEM-\d\d-\d\d)(?:-K1(?:-([A-Z]{2}))?)?$/);
  const k = m && READY.find(t => t.id === m[1]);
  const hb = h.match(/^(CHEM-\d\d)-HB$/), el = h === 'CHEM-EL' || h === 'curso';
  document.body.dataset.v = k || hb || el ? 'kit' : 'cat';
  if (el) {
    document.title = 'CHEM-EL Error Log';
    main.innerHTML = `<div class="sum"><div>${back}<h2>Student Error Log</h2><p>Una sola hoja para todo el curso: acompaña al alumno durante el paquete completo. Sus códigos E01–E10 también sirven para buscar materiales en el catálogo.</p></div></div>` + piece('CHEM-EL', 'Student Error Log', 'Alumno con el maestro · uso continuo', errorLog());
    return scrollTo(0, 0);
  }
  if (hb && READY.some(t => t.u.code === hb[1])) {
    const u = unitOf(hb[1]), ks = READY.filter(t => t.u === u);
    document.title = `${u.code}-HB Hooks`;
    main.innerHTML = `<div class="sum"><div>${back}<h2>Science Hooks de ${u.code}</h2><p>Fichas para el banco de 100+ ganchos (punto 2.8.3); «new» marca los propuestos en la v1.0.</p></div></div>`;
    for (let i = 0; i < ks.length; i += 6) main.innerHTML += piece(`${u.code}-HB`, 'Banco de Science Hooks', 'Maestro, al planear', bank(ks.slice(i, i + 6), u));
    return scrollTo(0, 0);
  }
  if (!k) return catalog();
  const i = READY.indexOf(k), go = (t, l) => t ? `<a href="#${t.id}">${l} ${t.code}</a>` : '';
  document.title = `${k.code} ${k.title}`;
  main.innerHTML = `<div class="sum"><div>${back}<span class="code">${k.unit}</span><h2>${k.code} ${k.title}</h2><p>${k.guide.objetivo}</p>
      <div class="jump">${PIECES.map(([c, name]) => `<a href="#${k.id}-K1-${c}">${name}</a>`).join('')}</div></div>
    <dl><dt>Objetivo</dt><dd><em>${k.objective}</em></dd><dt>Science Hook</dt><dd>${k.hook.q}${k.hook.isNew ? ' (nuevo)' : ' (banco)'}</dd><dt>Sesiones</dt><dd>${k.sessions}${k.sessions < 1 ? ' (se combina con otro tema)' : ''}</dd><dt>Nivel</dt><dd>${k.level}</dd><dt>NGSS</dt><dd>${k.ngss}</dd><dt>Prerrequisitos</dt><dd>${k.prereq}</dd><dt>Otros temas</dt><dd class="pn">${go(READY[i - 1], '←')} ${go(READY[i + 1], '→')}</dd></dl></div>`
    + PIECES.map(([c, name, who, fn]) => piece(`${k.code}-K1-${c}`, name, who, fn(k))).join('');
  const target = m[2] && $(`${k.id}-K1-${m[2]}`);
  if (target) target.scrollIntoView(); else scrollTo(0, 0);
};

$('buscar').addEventListener('submit', e => {
  e.preventDefault();
  const code = $('q').value.trim().toUpperCase().replace('.', '-');
  if (/^CHEM-(\d\d-\d\d(-K1(-[A-Z]{2})?)?|\d\d-HB|EL)$/.test(code)) location.hash = code;
  else { const a = main.querySelector('.row-t a'); if (a) a.focus(); }
});
$('buscar').addEventListener('input', () => { if (document.body.dataset.v === 'kit') { history.pushState(null, '', '#catalogo'); document.body.dataset.v = 'cat'; } catalog(); });
$('limpiar').addEventListener('click', () => { $('buscar').reset(); location.hash = 'catalogo'; draw(); $('q').focus(); });
main.addEventListener('click', e => {
  const b = e.target.closest('.copy');
  if (!b) return;
  navigator.clipboard?.writeText(b.dataset.code).then(() => { b.textContent = 'Copiado'; setTimeout(() => { b.textContent = b.dataset.code; }, 1200); }).catch(() => {});
});
const draw = () => { show(); tidy(main); if (document.body.dataset.v === 'kit') { const p = location.hash.length > 13 && $(location.hash.slice(1)); if (p) p.scrollIntoView(); } };
addEventListener('hashchange', draw);
draw();
}
