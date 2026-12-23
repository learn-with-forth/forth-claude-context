/* Forth: kits v1.0, unidad CHEM-05 The Periodic Table. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
// Tabla periódica sin bloque f: pt(x, y, ancho, alto, (grupo, periodo) => color)
const pt = (x, y, w, h, f) => {
  let g = '';
  for (let r = 1; r < 8; r++) for (let k = 1; k < 19; k++) {
    if (r === 1 && k > 1 && k < 18) continue;
    if ((r === 2 || r === 3) && k > 2 && k < 13) continue;
    const c = f(k, r);
    g += `<rect x="${(x + (k - 1) * w).toFixed(1)}" y="${(y + (r - 1) * h).toFixed(1)}" width="${(w - 1.5).toFixed(1)}" height="${(h - 1.5).toFixed(1)}" fill="${c}"${c === '#FFFFFF' ? ' stroke="#8d9a94" stroke-width=".8"' : ''}/>`;
  }
  return g;
};
const LEAD = '#4d7362', SAND = '#d9c08a';

window.ART = Object.assign(window.ART || {}, {
  calendar: ({ T, F, C, W }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A calendar page next to the outline of the periodic table, each with one column highlighted">
    <rect x="10" y="20" width="142" height="130" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M10 28a8 8 0 0 1 8-8H144a8 8 0 0 1 8 8V44H10Z" fill="${F}"/>
    <path d="M42 12V28M120 12V28" stroke="${C}" stroke-width="5" stroke-linecap="round"/><rect x="109" y="46" width="19" height="101" rx="3" fill="${C}" fill-opacity=".45"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => T(24 + c * 19, 64 + r * 24, r * 7 + c + 1, 'text-anchor="middle" font-size="11.5"')).join('')).join('')}
    ${pt(170, 48, 7.4, 12, k => k === 17 ? C : F)}</svg>`,

  classes: ({ T, F, C, S, W }) => {
    const mo = ['13-2', '14-3', '14-4', '15-4', '15-5', '16-5'], no = ['1-1', '18-1', '14-2', '15-2', '16-2', '17-2', '18-2', '15-3', '16-3', '17-3', '18-3', '16-4', '17-4', '18-4', '17-5', '18-5', '18-6'];
    const uk = ['17-6', '13-7', '14-7', '15-7', '16-7', '17-7', '18-7'];
    const key = (x, f, s) => `<rect x="${x}" y="164" width="14" height="14" fill="${f}"/>${T(x + 20, 176, s, 'font-weight="500"')}`;
    return `<svg viewBox="0 0 430 184" role="img" aria-label="Periodic table colored by type: metals on the left and center, nonmetals on the upper right, metalloids along the staircase between them">
      ${pt(26, 22, 22, 19, (k, r) => { const c = `${k}-${r}`; return mo.includes(c) ? C : no.includes(c) ? F : uk.includes(c) ? W : S; })}
      ${T(76, 34, 'group = column', 'font-weight="700"')}<path d="M192 18V34M186 28l6 7 6-7" fill="none" stroke="${C}" stroke-width="2.6"/>
      ${T(76, 54, 'period = row', 'font-weight="700"')}<path d="M168 50H190M184 44l7 6-7 6" fill="none" stroke="${C}" stroke-width="2.6"/>
      ${[1, 2, 3, 4, 5, 6, 7].map(r => T(17, 35 + (r - 1) * 19, r, 'text-anchor="middle" font-size="12"')).join('')}
      ${[[1, 1], [2, 2], [13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 1]].map(([k, r]) => T(36 + (k - 1) * 22, 17 + (r - 1) * 19, k, 'text-anchor="middle" font-size="12"')).join('')}
      ${key(56, S, 'metals')}${key(158, C, 'metalloids')}${key(284, F, 'nonmetals')}</svg>`;
  },

  halofam: ({ T, F, C, W, D }) => `<svg viewBox="0 0 310 160" role="img" aria-label="A swimming pool, a tube of toothpaste and a box of iodized salt">
    <path d="M8 74H128V134a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10Z" fill="#7fa9b8" stroke="${F}" stroke-width="3"/><path d="M14 92q9-8 18 0t18 0 18 0 18 0 18 0 18 0M14 112q9-8 18 0t18 0 18 0 18 0 18 0 18 0" fill="none" stroke="${W}" stroke-width="3"/>
    <path d="M84 110V52q0-10 10-10M106 110V52q0-10 10-10M84 70H106M84 88H106" fill="none" stroke="${F}" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 54H204L198 126H156Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><rect x="148" y="44" width="58" height="11" rx="2" fill="${C}" stroke="${F}" stroke-width="2.5"/><rect x="164" y="126" width="26" height="18" rx="3" fill="${F}"/><path d="M160 82H194M161 94H193" stroke="${C}" stroke-width="5"/>
    <rect x="230" y="40" width="68" height="104" rx="6" fill="${F}"/><rect x="236" y="62" width="56" height="46" rx="4" fill="${W}"/>${T(264, 82, 'iodized', 'text-anchor="middle" font-size="12.5"')}${T(264, 98, 'salt', 'text-anchor="middle" font-size="15" font-weight="800"')}<path d="M252 40l10-12h22l-6 12" fill="${C}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,

  families: ({ T, F, C, S, W, D }) => {
    const l = (x, y, s, f) => T(x, y, s, `text-anchor="middle" font-size="14" font-weight="800" fill="${f}"`);
    const key = (x, y, f, n, s) => `<rect x="${x}" y="${y}" width="14" height="14" fill="${f}"/>${T(x + 20, y + 12, `<tspan font-weight="800">${n}</tspan> ${s}`, 'font-weight="500" font-size="12.5"')}`;
    return `<svg viewBox="0 0 430 188" role="img" aria-label="Periodic table with five families: group 1 alkali metals, group 2 alkaline earth metals, groups 3 to 12 transition metals, group 17 halogens, group 18 noble gases">
      ${pt(18, 6, 22, 19, (k, r) => k === 1 ? (r === 1 ? W : C) : k === 2 ? SAND : k < 13 ? S : k === 17 ? LEAD : k === 18 ? F : '#e3e8dc')}
      ${T(28, 19.5, 'H', 'text-anchor="middle" font-size="12"')}${l(28, 95, '1', D)}${l(50, 95, '2', D)}${l(160, 114, '3 – 12', D)}${l(380, 95, '17', '#EDF0E7')}${l(402, 95, '18', '#EDF0E7')}
      ${key(18, 146, C, '1', 'alkali metals')}${key(150, 146, SAND, '2', 'alkaline earth metals')}${key(18, 168, S, '3–12', 'transition metals')}${key(196, 168, LEAD, '17', 'halogens')}${key(304, 168, F, '18', 'noble gases')}</svg>`;
  },

  phonebath: ({ T, F, C, S, W, D }) => {
    const tile = (y, n, s, m) => `<rect x="196" y="${y}" width="72" height="66" rx="5" fill="${W}" stroke="${F}" stroke-width="3"/>${T(203, y + 16, n, 'font-size="12"')}${T(232, y + 44, s, 'text-anchor="middle" font-size="27" font-weight="800"')}${T(232, y + 60, m, 'text-anchor="middle" font-size="11.5" font-weight="500"')}`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="A phone with a cracked screen next to the periodic table tiles of sodium and potassium">
      <rect x="52" y="8" width="82" height="146" rx="13" fill="${D}"/><rect x="59" y="16" width="68" height="130" rx="6" fill="#dfe5d8"/><rect x="82" y="20" width="22" height="5" rx="2.5" fill="${D}"/>
      <path d="M104 62L59 34M104 62L127 26M104 62L127 74M104 62L116 146M104 62L74 146M104 62L59 82M90 53L97 76 109 82 115 66 108 50ZM78 46L82 86 100 104 113 102" fill="none" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>
      ${tile(10, 11, 'Na', 'sodium')}${tile(84, 19, 'K', 'potassium')}</svg>`;
  },

  radii: ({ T, F, C, S, W, D }) => {
    const k = .125; let x = 8, g = '';
    [['Na', 186], ['Mg', 160], ['Al', 143], ['Si', 118], ['P', 110], ['S', 103], ['Cl', 99]].forEach(([s, r]) => { const R = r * k; x += Math.max(R, 14); g += `<circle cx="${x.toFixed(1)}" cy="46" r="${R.toFixed(1)}" fill="${C}" fill-opacity=".8" stroke="${F}" stroke-width="1.6"/>${T(x.toFixed(1), 50.5, s, `text-anchor="middle" font-weight="800" font-size="12.5" fill="${D}"`)}${T(x.toFixed(1), 86, r, 'text-anchor="middle" font-size="12" font-weight="500"')}`; x += Math.max(R, 14) + 9; });
    const c = (cx, r, s, f, t = D) => `<circle cx="${cx}" cy="144" r="${(r * k).toFixed(1)}" fill="${f}" stroke="${F}" stroke-width="1.6"/>${T(cx, 148.5, s, `text-anchor="middle" font-weight="800" font-size="12" fill="${t}"`)}${T(cx, 184, r, 'text-anchor="middle" font-size="12" font-weight="500"')}`;
    const ar = (a, b, y) => `<path d="M${a} ${y}H${b}M${b - 7} ${y - 6}l7 6-7 6" fill="none" stroke="${F}" stroke-width="2.4"/>`;
    return `<svg viewBox="0 0 440 192" role="img" aria-label="Atomic radius in picometers across period 3: sodium 186, magnesium 160, aluminum 143, silicon 118, phosphorus 110, sulfur 103, chlorine 99. The sodium ion is smaller than its atom, 102, and the chloride ion is larger than its atom, 181">
      ${T(8, 14, 'Period 3 atoms, radius in pm', 'font-weight="700"')}${g}${ar(330, 420, 30)}${T(375, 54, 'smaller', 'text-anchor="middle" font-weight="700"')}${T(375, 71, 'across a period', 'text-anchor="middle" font-weight="400" font-size="12"')}
      ${c(36, 186, 'Na', C)}${ar(68, 96, 144)}${c(118, 102, 'Na⁺', S)}${T(77, 112, 'loses 1 e⁻', 'text-anchor="middle" font-weight="500" font-size="12"')}
      ${c(240, 99, 'Cl', C)}${ar(262, 290, 144)}${c(322, 181, 'Cl⁻', S)}${T(276, 112, 'gains 1 e⁻', 'text-anchor="middle" font-weight="500" font-size="12"')}</svg>`;
  },

  winterhat: ({ F, C, W, D }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A person lifting off a winter hat while their hair stands straight up">
    ${[-62, -50, -38, -26, -14, -2, 10, 22, 34, 46, 58].map((a, i) => { const r = a * Math.PI / 180, L = i % 2 ? 74 : 84; return `<path d="M${(150 + 38 * Math.sin(r)).toFixed(1)} ${(118 - 38 * Math.cos(r)).toFixed(1)}L${(150 + L * Math.sin(r)).toFixed(1)} ${(118 - L * Math.cos(r)).toFixed(1)}" stroke="#6b4a32" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
    <circle cx="150" cy="118" r="40" fill="#e0b48f" stroke="${F}" stroke-width="3"/><path d="M112 106a40 40 0 0 1 76 0q-38-18-76 0Z" fill="#6b4a32"/>
    <circle cx="136" cy="118" r="4" fill="${D}"/><circle cx="164" cy="118" r="4" fill="${D}"/><ellipse cx="150" cy="137" rx="6" ry="7" fill="${D}"/>
    <g transform="rotate(24 246 48)"><path d="M208 64a38 40 0 0 1 76 0Z" fill="${C}" stroke="${F}" stroke-width="3"/><rect x="202" y="60" width="88" height="16" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/><circle cx="246" cy="20" r="9" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M226 56q2-18 8-26M246 56V28M266 56q-2-18-8-26" stroke="${F}" stroke-width="2" fill="none"/></g>
    <path d="M96 160q8-14 54-14t54 14Z" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M192 154Q238 148 226 88" fill="none" stroke="${F}" stroke-width="17" stroke-linecap="round"/><path d="M192 154Q238 148 226 88" fill="none" stroke="#e0b48f" stroke-width="12" stroke-linecap="round"/></svg>`,

  ietrend: ({ T, F, C, S }) => {
    const E = [1312, 2372, 520, 899, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 786, 1012, 1000, 1251, 1521, 419, 590], N = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
    const X = z => 46 + (z - 1) * 19.6, Y = e => 158 - e * .056;
    return `<svg viewBox="0 0 440 198" role="img" aria-label="Line graph of first ionization energy against atomic number from hydrogen to calcium, with peaks at helium, neon and argon and low points at lithium, sodium and potassium">
      ${[0, 500, 1000, 1500, 2000].map(v => `<path d="M40 ${Y(v)}H428" stroke="${S}" stroke-width="1"/>${T(36, Y(v) + 4, v, 'text-anchor="end" font-size="11" font-weight="500"')}`).join('')}
      <path d="M40 20V158H428" fill="none" stroke="${F}" stroke-width="2"/><path d="M${E.map((e, i) => `${X(i + 1).toFixed(1)} ${Y(e).toFixed(1)}`).join('L')}" fill="none" stroke="${C}" stroke-width="2.6" stroke-linejoin="round"/>
      ${E.map((e, i) => { const pk = [2, 10, 18].includes(i + 1), lo = [3, 11, 19].includes(i + 1); return `<circle cx="${X(i + 1).toFixed(1)}" cy="${Y(e).toFixed(1)}" r="${pk || lo ? 4.6 : 3}" fill="${pk || lo ? F : C}"/>${pk ? T(X(i + 1) + 9, Y(e) + 5, N[i], 'font-weight="800"') : lo ? T(X(i + 1), Y(e) + 18, N[i], 'text-anchor="middle" font-weight="800"') : ''}`; }).join('')}
      ${[1, 5, 10, 15, 20].map(z => T(X(z), 173, z, 'text-anchor="middle" font-size="11" font-weight="500"')).join('')}${T(234, 191, 'atomic number', 'text-anchor="middle" font-size="12.5"')}${T(40, 12, 'first ionization energy (kJ/mol)', 'font-size="12.5"')}
      ${T(300, 21, 'peaks: noble gases', 'font-size="12.5" font-weight="500"')}${T(300, 37, 'low points: group 1', 'font-size="12.5" font-weight="500"')}</svg>`;
  },

  sodring: ({ T, F, C, S, W, D }) => {
    const glass = x => `<path d="M${x} 62L${x + 8} 146H${x + 84}L${x + 92} 62" fill="${W}" fill-opacity=".55" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 3} 92H${x + 89}L${x + 84} 144.5H${x + 8}Z" fill="#7fa9b8" fill-opacity=".75"/>`;
    return `<svg viewBox="0 0 300 172" role="img" aria-label="Two glasses of water: a piece of sodium splashes and smokes in one, and a gold ring rests at the bottom of the other">
      ${glass(30)}${glass(178)}
      <path d="M52 90l-12-26 18 14 0-34 14 26 12-32 4 34 20-16-12 34Z" fill="${W}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 88q2-14 14-13t14 13q-14 7-28 0Z" fill="#a9b0ad" stroke="${F}" stroke-width="2.5"/>
      <circle cx="42" cy="34" r="7" fill="#dfe5d8" stroke="${F}" stroke-width="1.5"/><circle cx="60" cy="20" r="10" fill="#dfe5d8" stroke="${F}" stroke-width="1.5"/><circle cx="92" cy="24" r="12" fill="#dfe5d8" stroke="${F}" stroke-width="1.5"/>
      <ellipse cx="224" cy="130" rx="21" ry="10" fill="none" stroke="#8a6a1f" stroke-width="9"/><ellipse cx="224" cy="130" rx="21" ry="10" fill="none" stroke="#e3b04f" stroke-width="5.5"/>
      ${T(76, 166, 'sodium', 'text-anchor="middle" font-size="14"')}${T(224, 166, 'gold', 'text-anchor="middle" font-size="14"')}</svg>`;
  },

  reactmap: ({ T, F, C, S, W, D }) => {
    const l = (k, r, s, f = D) => T(28 + (k - 1) * 22, 20 + (r - 1) * 19 + .5, s, `text-anchor="middle" font-size="12" font-weight="800" fill="${f}"`);
    const mix = (a, b, t) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
    return `<svg viewBox="0 0 430 184" role="img" aria-label="Periodic table shaded by reactivity: metals get more reactive toward the lower left, nonmetals toward the upper right, and noble gases almost never react">
      ${pt(18, 6, 22, 19, (k, r) => k === 18 ? W : k > 14 && r + 13 < k + 2 && r > 1 || (k > 14 && r < 6 && k - r > 11) ? mix('c9d1c0', '254538', Math.min(1, Math.max(.15, (k - 14) / 3 * .6 + (5 - r) / 3 * .4))) : k < 3 && r > 1 ? mix('ead7c6', 'BB8055', Math.min(1, (r - 1) / 5 * .7 + (k === 1 ? .3 : 0))) : '#e3e8dc')}
      ${l(1, 2, 'Li')}${l(1, 3, 'Na')}${l(1, 4, 'K')}${l(1, 5, 'Rb')}${l(1, 6, 'Cs')}${l(17, 2, 'F', '#EDF0E7')}${l(17, 3, 'Cl', '#EDF0E7')}${l(17, 4, 'Br', '#EDF0E7')}${l(17, 5, 'I', '#EDF0E7')}${l(11, 6, 'Au')}
      <path d="M150 74L74 118M80 107l-7 12 14 0M272 112L330 78M316 77l15 1-6 12" fill="none" stroke="${F}" stroke-width="3.4"/>
      ${T(18, 158, 'Metals: they lose electrons', 'font-weight="700" font-size="12.5"')}${T(18, 175, 'more reactive ↓ and ←', 'font-weight="500" font-size="12.5"')}
      ${T(412, 158, 'Nonmetals: they gain electrons', 'text-anchor="end" font-weight="700" font-size="12.5"')}${T(412, 175, 'more reactive ↑ and →', 'text-anchor="end" font-weight="500" font-size="12.5"')}
      ${T(92, 24, 'white column: noble gases,', 'font-weight="500" font-size="12.5"')}${T(92, 40, 'almost no reactions', 'font-weight="500" font-size="12.5"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-05.01 ===================== */
{
  code: `CHEM-05.01`, titleEs: `La tabla periódica y el calendario`,
  hook: {
    q: `How is the periodic table like a calendar?`, isNew: true, context: `Everyday`, art: `calendar`,
    intro: `On a calendar, all the Fridays line up in one column, even though the dates are different. The periodic table was built on a similar idea more than 150 years ago.`,
    notice: `Put a calendar page next to a periodic table. Write two things they have in common.`,
    wonder: `Write one question you have about the shape of the periodic table.`,
    predictQ: `What do the elements in one column have in common?`,
    options: [`They were discovered in the same year`, `They have about the same mass`, `They behave in similar ways`],
    leads: `Groups, periods and blocks`
  },
  notes: {
    subtitle: `Organization of the periodic table`,
    idea: `Elements are arranged by atomic number. Their properties repeat in a pattern, so elements in the same column behave alike.`,
    diagram: { art: `classes`, below: `White: too little is known to classify them.` },
    law: { title: `Read the map`, html: `<p style="font-size:13.5px;margin-top:6px"><b>Period (row):</b> how many energy levels are in use.<br><b>Group (column):</b> same number of valence electrons.<br><b>Metals:</b> shiny, bend, conduct well.<br><b>Nonmetals:</b> dull or gases, conduct poorly.<br><b>Metalloids:</b> in between, along the staircase.<br><b>Blocks:</b> s (1–2), d (3–12), p (13–18), f (below).</p>` },
    words: [[`period`, `a row, numbered 1 to 7`], [`group or family`, `a column, numbered 1 to 18`], [`metalloid`, `has some properties of each type`], [`periodic law`, `properties repeat as atomic number goes up`]],
    example: {
      q: `An element is in period 4, group 17. Which one is it, and what can you say about it?`,
      steps: [`Asked for: the element and what it's like.`, `Period 4 = row 4. Group 17 = column 17.`, `The row gives energy levels; the column gives valence electrons.`, `Row 4, column 17 is Br. Valence electrons: 17 − 10 = 7.`, `<b>Bromine: a nonmetal with 4 levels and 7 valence electrons</b>`, `It's to the right of the staircase, so it's a nonmetal.`, `It should behave like chlorine, right above it.`]
    },
    watch: `Rows are periods and columns are groups. <span class="tag c">E05</span> The order is by atomic number, not mass: tellurium (127.6) comes before iodine (126.9). <span class="tag c">E02</span>`,
    say: [`It's in period ___, so it has ___ energy levels.`, `They behave alike because they're in the same group.`]
  },
  practice: {
    subtitle: `Finding your way around the table`,
    p1: { q: `Find silicon (Si) on the periodic table.`, fill: `Period: ___ &nbsp; Group: ___<br>Block: ___<br>Type: ___` },
    p2: { q: `A metal in period 3 has 2 valence electrons. Which element is it?`, hint: `2 valence electrons tell you the column.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Element`, `Period`, `Group`, `Block`, `Metal, nonmetal or metalloid?`], rows: [[`Calcium`, ``, ``, ``, ``], [`Silver`, ``, ``, ``, ``], [`Selenium`, ``, ``, ``, ``], [`Xenon`, ``, ``, ``, ``]] }, parts: [] },
    transfer: { title: `Mendeleev's empty seat`, q: `In 1871, Mendeleev left a blank space below silicon and predicted an element with a mass of 72 and a density of 5.5 g/cm³. Germanium was found in 1886: mass 72.6, density 5.3 g/cm³. Explain how he could describe something no one had seen.` }
  },
  exit: {
    q1: { q: `Elements in the same group behave alike because they have the same number of…`, opts: [`Protons`, `Neutrons`, `Valence electrons`, `Energy levels`], inline: true, because: true },
    q2: { q: `Which element is a metalloid?`, opts: [`Sodium`, `Silicon`, `Sulfur`, `Argon`], inline: true }
  },
  guide: {
    objetivo: `El alumno ubica periodos, grupos, bloques, metales, no metales y metaloides, y explica qué comparten los elementos de una columna.`,
    antes: [`Tener la misma tabla periódica que usa su escuela (grupos 1–18 o 1A–8A).`, `Repasar electrones de valencia (CHEM-04.06).`, `Tener a la mano una hoja de calendario para el hook.`],
    demo: `Muestra una hoja de calendario junto a la tabla periódica, sin explicar la relación.`,
    errores: [[`«Está ordenada por masa.»`, `"Compare tellurium and iodine. Which has more mass?"`], [`«Los periodos son las columnas.»`, `"Which way do you read a sentence? That's a period."`], [`«El hidrógeno es un metal porque está a la izquierda.»`, `"What is hydrogen like at room temperature?"`]],
    A: `Colorear una tabla en blanco: metales, no metales, metaloides y número de grupo.`,
    B: `Relacionar bloque y configuración electrónica; el experimento de Moseley y por qué el orden es por número atómico.`,
    nota: `Tema de 0.5 sesión: se puede unir con la primera mitad de CHEM-05.02 en la misma hora.`,
    codes: [[`E05`, `confundir periodo y grupo`], [`E02`, `orden por masa`]]
  },
  key: {
    hook: `<b>C</b>. Like the Fridays of a month, elements in one column share something: the same number of valence electrons, so they behave in similar ways. The dates (atomic numbers) keep going up from left to right.`,
    p1: `Period 3, group 14, p block, metalloid.`,
    p2: `Magnesium: period 3, group 2.`,
    p3: `Calcium: 4, 2, s, metal · Silver: 5, 11, d, metal · Selenium: 4, 16, p, nonmetal · Xenon: 5, 18, p, nonmetal.`,
    transfer: `Claim: he used the pattern of the table. Evidence: his prediction (72; 5.5 g/cm³) was very close to germanium (72.6; 5.3 g/cm³). Reasoning: properties repeat in each column and change little by little, so an element between silicon and tin had to be similar to both.`,
    x1: `<b>C</b>, valence electrons: they decide how an atom reacts.`,
    x2: `<b>B</b>, silicon.`
  }
},

/* ===================== CHEM-05.02 ===================== */
{
  code: `CHEM-05.02`, titleEs: `¿Qué comparten la alberca, la pasta de dientes y la sal?`,
  hook: {
    q: `What do pools, toothpaste and iodized salt have in common?`, isNew: true, context: `Everyday`, art: `halofam`,
    intro: `One keeps the water clean, one protects your teeth and one goes on your fries. They look like they have nothing to do with each other. A chemist sees a family resemblance.`,
    notice: `Read the label on a tube of toothpaste or a box of salt. Write the names that sound like elements.`,
    wonder: `Write one question you have about what's in these products.`,
    predictQ: `What do these three products share?`,
    options: [`Elements from the same column of the periodic table`, `Exactly the same element`, `Nothing: it's just a coincidence`],
    leads: `Families of elements`
  },
  notes: {
    subtitle: `Groups and their properties`,
    idea: `A group is a family. Its members have the same number of valence electrons, so if you know one, you can predict the others.`,
    diagram: { art: `families` },
    law: { title: `Meet the families`, html: `<table style="margin-top:6px"><thead><tr><th>Group</th><th>Valence e⁻</th><th>What they're like</th></tr></thead><tbody><tr><td><b>1</b></td><td>1</td><td>soft; react with water</td></tr><tr><td><b>2</b></td><td>2</td><td>metals, less reactive</td></tr><tr><td><b>17</b></td><td>7</td><td>very reactive nonmetals</td></tr><tr><td><b>18</b></td><td>8 (He: 2)</td><td>gases; hardly ever react</td></tr></tbody></table>` },
    words: [[`alkali metals`, `group 1, except hydrogen`], [`alkaline earth metals`, `group 2`], [`transition metals`, `groups 3–12`], [`halogens`, `group 17; they form salts with metals`], [`noble gases`, `group 18; full outer level`]],
    example: {
      q: `You've never worked with strontium (Sr). Predict its valence electrons, its ion and how it reacts.`,
      steps: [`Asked for: three predictions about Sr.`, `Strontium is in period 5, group 2.`, `Same group, similar behavior: compare it with calcium.`, `Group 2 has 2 valence electrons. It loses both, like Ca²⁺.`, `<b>2 valence electrons, forms Sr²⁺, reacts with water</b>`, `Calcium does all three. Strontium is right below it.`, `Rubidium, next to it in group 1, should react even faster.`]
    },
    watch: `Hydrogen sits on top of group 1, but it's a nonmetal, not an alkali metal. <span class="tag c">E02</span> Neighbors in a row, like Na and Mg, belong to different families. <span class="tag c">E05</span>`,
    say: [`I expect it to act like ___ because they're in the same group.`, `Noble gases rarely react because their outer level is full.`]
  },
  practice: {
    subtitle: `Element families`,
    p1: { q: `Name the family of each element.`, fill: `(a) Potassium, K → <span class="blank" style="min-width:190px"></span><br>(b) Iodine, I → <span class="blank" style="min-width:190px"></span><br>(c) Neon, Ne → <span class="blank" style="min-width:190px"></span>` },
    p2: { q: `Magnesium forms the ion Mg²⁺. Predict the ion that barium (Ba) forms. How do you know?`, hint: `find barium's column.` },
    p3: { q: `Four mystery elements:`, tag: `Data`, wide: true, table: { head: [`Element`, `What we observe`], rows: [[`A`, `soft, shiny metal; reacts fast with water`], [`B`, `yellow-green gas; very reactive`], [`C`, `colorless gas; doesn't react`], [`D`, `hard metal; its compounds are colorful`]] }, parts: [`a) Match each one with a family.`, `b) Which two would react with each other to make a salt? Why?`] },
    transfer: { title: `the hot tub`, q: `Most pools use chlorine compounds to kill germs. Many hot tubs use bromine compounds for the same job. Use the periodic table to explain why bromine can take chlorine's place.` }
  },
  exit: {
    q1: { q: `Which element should behave most like potassium (K)?`, opts: [`Calcium (Ca)`, `Argon (Ar)`, `Rubidium (Rb)`, `Iodine (I)`], inline: true, because: true },
    q2: { q: `Which family hardly ever reacts?`, opts: [`Noble gases`, `Halogens`, `Alkali metals`, `Transition metals`], inline: true }
  },
  guide: {
    objetivo: `El alumno reconoce las familias principales y predice valencia, ion y reactividad de un elemento a partir de su grupo.`,
    antes: [`Tener a la vista una etiqueta de pasta de dientes (fluoruro) y una de sal yodada.`, `Repasar electrones de valencia y cargas (CHEM-04.06).`, `Tener un video de metales alcalinos en agua. No se hace en casa.`],
    demo: `Pide que lea en voz alta los ingredientes activos de su pasta de dientes.`,
    errores: [[`«El hidrógeno es un metal alcalino.»`, `"Is hydrogen a shiny solid or a gas?"`], [`«Los vecinos de una fila se parecen.»`, `"Is sodium more like magnesium or like potassium? Why?"`], [`«Los gases nobles no reaccionan nunca.»`, `"Xenon can react with fluorine. What does that tell you?"`]],
    A: `Tarjetas de familias con un ejemplo y una propiedad; siempre volver a los electrones de valencia.`,
    B: `Metales de transición con varias cargas, excepción del xenón y configuración externa de cada familia (ns¹, ns²np⁵…).`,
    codes: [[`E02`, `hidrógeno como metal alcalino`], [`E05`, `comparar por fila en vez de por columna`], [`E01`, `no conocer los nombres de las familias`]]
  },
  key: {
    hook: `<b>A</b>. Pools use chlorine compounds, toothpaste has fluoride and iodized salt has iodide. Chlorine, fluorine and iodine are all halogens, group 17. (Products contain them as ions or compounds, not as pure elements.)`,
    p1: `(a) Alkali metals (b) Halogens (c) Noble gases`,
    p2: `Ba²⁺. Barium is in group 2, like magnesium: it has 2 valence electrons and loses both.`,
    p3: `a) A: alkali metal. B: halogen (chlorine). C: noble gas. D: transition metal. b) A and B: A loses its 1 valence electron easily and B needs just 1 to complete its outer level.`,
    transfer: `Claim: bromine can do the job because it belongs to the same family. Evidence: both are in group 17, with 7 valence electrons. Reasoning: the same number of valence electrons means similar reactions, so bromine compounds attack germs in a similar way.`,
    x1: `<b>C</b>, rubidium: same group, 1 valence electron.`,
    x2: `<b>A</b>, noble gases.`
  }
},

/* ===================== CHEM-05.03 ===================== */
{
  code: `CHEM-05.03`, titleEs: `El truco que endurece la pantalla del celular`,
  hook: {
    q: `How can a potassium bath make a phone screen harder to crack?`, isNew: true, context: `Technology`, art: `phonebath`,
    intro: `Before it goes into a phone, the glass soaks in a hot bath of melted potassium salt. Potassium ions from the bath trade places with sodium ions in the surface of the glass, and it comes out much tougher.`,
    notice: `Find sodium and potassium on the periodic table. Write two things you notice about where they are.`,
    wonder: `Write one question you have about the glass in your phone.`,
    predictQ: `Why does trading sodium for potassium help?`,
    options: [`Potassium ions are bigger, so they pack the surface tight`, `Potassium is a stronger metal than sodium`, `The hot bath melts the tiny cracks shut`],
    leads: `Atomic and ionic radius`
  },
  notes: {
    subtitle: `Atomic radius and ionic radius`,
    idea: `An atom's size depends on a tug-of-war: protons pull the outer electrons in, while inner electrons block part of that pull.`,
    diagram: { art: `radii` },
    law: { title: `The trends and their cause`, html: `<p style="font-size:13.5px;margin-top:6px"><b>Across a period → smaller.</b> More protons pull on the same level.<br><b>Down a group ↓ bigger.</b> Each row adds a level, and inner electrons shield the pull.<br><b>Positive ions: smaller</b> than their atom.<br><b>Negative ions: bigger</b> than their atom.<br><b>Pull on outer electrons</b> ≈ protons − inner electrons</p>` },
    words: [[`atomic radius`, `size of an atom, in picometers (pm)`], [`effective nuclear charge`, `the pull outer electrons really feel`], [`shielding`, `inner electrons block part of the pull`], [`cation / anion`, `positive ion / negative ion`]],
    example: {
      q: `Which atom is larger, magnesium (Z = 12) or phosphorus (Z = 15)? Explain.`,
      steps: [`Asked for: the larger atom <b>and</b> the reason.`, `Both are in period 3, with 10 inner electrons each.`, `Same outer level, so compare the pull: protons − inner electrons.`, `Mg: 12 − 10 = +2. P: 15 − 10 = +5.`, `<b>Magnesium is larger: its outer electrons feel a weaker pull.</b>`, `The data agree: Mg 160 pm, P 110 pm.`, `Phosphorus has more electrons, and it's still smaller.`]
    },
    watch: `More electrons doesn't always mean a bigger atom. <span class="tag c">E02</span> If the question says <i>explain</i>, "because of the trend" isn't enough: name the protons, levels or shielding. <span class="tag c">E05</span>`,
    say: [`It's smaller because more protons pull on the same energy level.`, `It's bigger because it has one more level and more shielding.`]
  },
  practice: {
    subtitle: `Comparing sizes`,
    p1: { q: `Write the larger one of each pair.`, fill: `(a) Li or K → ___<br>(b) Na or Cl → ___<br>(c) Na or Na⁺ → ___` },
    p2: { q: `Why is a chloride ion (Cl⁻) bigger than a chlorine atom (Cl)?`, hint: `the number of protons stays the same. What changes?` },
    p3: { q: `Four ions:`, tag: `Data`, wide: true, table: { head: [`Ion`, `Protons`, `Electrons`, `Radius (pm)`], rows: [[`O²⁻`, `8`, `10`, `140`], [`F⁻`, `9`, `10`, `133`], [`Na⁺`, `11`, `10`, `102`], [`Mg²⁺`, `12`, `10`, `72`]] }, parts: [`a) What do the four ions have in common?`, `b) Why does the radius go down?`] },
    transfer: { title: `the calcium look-alike`, q: `In some medical treatments, doctors give patients strontium, because bones take it in almost as if it were calcium. The radius of Ca²⁺ is 100 pm and the radius of Sr²⁺ is 118 pm. Explain why bones can mix them up.` }
  },
  exit: {
    q1: { q: `Which atom is the largest?`, opts: [`Sodium (Na)`, `Magnesium (Mg)`, `Sulfur (S)`, `Chlorine (Cl)`], inline: true, because: true },
    q2: { q: `When an atom loses electrons and becomes a positive ion, it gets…`, opts: [`Larger`, `Smaller`, `It stays the same`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica las tendencias del radio atómico e iónico con protones, niveles y apantallamiento, no solo de memoria.`,
    antes: [`Tener una tabla periódica con radios atómicos (varían un poco según la fuente).`, `Repasar cómo se forman los cationes y aniones.`, `Preparar círculos de papel de distintos tamaños para ordenar Li, Na y K.`],
    demo: `Muestra un celular con la pantalla estrellada (foto o dibujo) y cuenta lo del baño de potasio.`,
    errores: [[`«Más electrones, átomo más grande.»`, `"Sodium has 11 electrons and chlorine has 17. Which is bigger?"`], [`«El ion siempre es más pequeño.»`, `"What happens when electrons that repel each other get company?"`], [`«Es por la tendencia.»`, `"The trend tells me what. Can you tell me why?"`]],
    A: `Una sola regla: «más protones en el mismo nivel atraen más»; luego agregar niveles.`,
    B: `Series isoelectrónicas, carga nuclear efectiva con números y orden de cinco o más especies.`,
    codes: [[`E02`, `más electrones = más grande`], [`E05`, `dar la tendencia sin la causa`], [`E07`, `leer mal la tabla de radios`]]
  },
  key: {
    hook: `<b>A</b>. K⁺ (138 pm) is bigger than Na⁺ (102 pm). When it takes sodium's place in the solid glass, the surface gets squeezed, and a squeezed surface is harder to crack. Down a group, ions and atoms get larger because each row adds an energy level.`,
    p1: `(a) K (b) Na (c) Na`,
    p2: `It gains 1 electron, but still has 17 protons. With 18 electrons, they repel each other more, so the cloud spreads out.`,
    p3: `a) They all have 10 electrons (the same as neon). b) The number of protons goes up from 8 to 12, so the same 10 electrons are pulled in more strongly.`,
    transfer: `Claim: Sr²⁺ can take the place of Ca²⁺ in bone. Evidence: both are in group 2 and form 2+ ions, with radii of 118 pm and 100 pm. Reasoning: with the same charge and a similar size, Sr²⁺ fits where Ca²⁺ would go and bonds in the same way.`,
    x1: `<b>A</b>, sodium: all four are in period 3, and sodium has the fewest protons, so the weakest pull.`,
    x2: `<b>B</b>, smaller: the same protons pull on fewer electrons, and often a whole level is gone.`
  }
},

/* ===================== CHEM-05.04 ===================== */
{
  code: `CHEM-05.04`, titleEs: `¿Por qué se te para el pelo al quitarte el gorro?`,
  hook: {
    q: `Why does your hair stand up when you pull off a winter hat?`, isNew: true, context: `Everyday`, art: `winterhat`,
    intro: `On a cold, dry day you take off a fleece hat and your hair goes everywhere. You might even hear a crackle. Something just happened between the hat and your hair.`,
    notice: `Rub a balloon or a fleece sweater on dry hair, then pull it away slowly. Write what you see.`,
    wonder: `Write one question you have about static electricity.`,
    predictQ: `What happened between the hat and your hair?`,
    options: [`The hat heated your hair`, `Electrons moved from one to the other`, `The hat made new electric charges`],
    leads: `Ionization energy, electronegativity`
  },
  notes: {
    subtitle: `Ionization energy and electronegativity`,
    idea: `Some atoms hold their electrons tightly and others let go easily. Small atoms with a strong pull hold on the hardest.`,
    diagram: { art: `ietrend`, mh: 200 },
    law: { title: `Two trends, one cause`, html: `<p style="font-size:13.5px;margin-top:6px"><b>Ionization energy (IE):</b> energy needed to remove one electron from an atom.<br><b>Electronegativity (EN):</b> how strongly an atom pulls <b>shared</b> electrons in a bond.<br><b>Across a period →</b> both go up: more protons, same level.<br><b>Down a group ↓</b> both go down: the outer level is farther away and more shielded.</p>` },
    words: [[`first ionization energy`, `to remove the first electron`], [`successive energies`, `2nd, 3rd…: always higher (honors)`], [`electron affinity`, `energy change when an atom gains an electron`], [`fluorine`, `the most electronegative element: 4.0`]],
    example: {
      q: `Which has the higher first ionization energy, lithium or potassium? Explain.`,
      steps: [`Asked for: the higher IE <b>and</b> the reason.`, `Both are in group 1. Li is in period 2, K in period 4.`, `Same group: compare distance and shielding.`, `Li's outer electron is in level 2. K's is in level 4, farther and more shielded.`, `<b>Lithium: its outer electron is closer and held more tightly.</b>`, `The data agree: Li 520 kJ/mol, K 419 kJ/mol.`, `Easier to lose means more reactive: K reacts faster than Li.`]
    },
    watch: `High ionization energy means the electron is <b>hard</b> to remove, not easy to give away. <span class="tag c">E02</span> On the graph, read the atomic number on the bottom axis before you name the element. <span class="tag c">E07</span>`,
    say: [`It takes more energy because the electron is closer to the nucleus.`, `It pulls shared electrons harder because…`]
  },
  practice: {
    subtitle: `Who holds on tighter?`,
    p1: { q: `Complete with <i>higher</i>, <i>lower</i> or an element.`, fill: `Across a period, IE gets ___.<br>Down a group, IE gets ___.<br>Most electronegative element: ___` },
    p2: { q: `Put these in order of increasing electronegativity: O, F, S.`, hint: `S and O share a column. O and F share a row.` },
    p3: { q: `Energy needed to remove electrons one at a time from a mystery element in period 3:`, tag: `Data`, table: { head: [`Electron`, `Energy (kJ/mol)`], rows: [[`1st`, `738`], [`2nd`, `1,451`], [`3rd`, `7,733`], [`4th`, `10,543`]] }, parts: [`a) Where is the big jump?`, `b) Which element is it? How do you know?`] },
    transfer: { title: `the sign that never runs out`, q: `A neon sign can glow for years with the same small amount of gas sealed inside. The gas isn't used up. Use ionization energy and valence electrons to explain why.` }
  },
  exit: {
    q1: { q: `Which atom has the highest first ionization energy?`, opts: [`Sodium (Na)`, `Aluminum (Al)`, `Phosphorus (P)`, `Argon (Ar)`], inline: true, because: true },
    q2: { q: `Electronegativity tells you…`, opts: [`How big an atom is`, `How strongly an atom pulls shared electrons`, `How many electrons an atom has`, `The charge of an ion`] }
  },
  guide: {
    objetivo: `El alumno explica las tendencias de la energía de ionización y la electronegatividad con distancia, protones y apantallamiento, y las lee en una gráfica.`,
    antes: [`Tener la gráfica de energía de ionización a la vista.`, `Repasar la tendencia del radio (CHEM-05.03): es la misma causa.`, `Preguntar si su curso pide excepciones y energías sucesivas (honors).`],
    demo: `Frota un globo o un gorro de felpa en tu pelo frente a la cámara y sepáralo despacio.`,
    errores: [[`«Energía de ionización alta: pierde electrones fácil.»`, `"If it takes a lot of energy, is it easy or hard?"`], [`«Frotar crea cargas.»`, `"Where did those electrons come from?"`], [`«Electronegatividad es la carga negativa.»`, `"Does a neutral fluorine atom have a charge?"`]],
    A: `Tendencias con flechas en una tabla en blanco y la regla «más cerca, más agarrado». En Practice 3, marcar juntos el salto.`,
    B: `Excepciones Be → B y N → O con diagramas de orbitales; energías sucesivas para identificar el grupo.`,
    codes: [[`E07`, `leer mal la gráfica o la tabla`], [`E02`, `energía alta = pierde fácil`], [`E05`, `no dar la causa`]]
  },
  key: {
    hook: `<b>B</b>. Electrons moved from your hair to the hat. Each hair was left with a positive charge, and like charges repel, so the hairs push apart. Materials, like atoms, differ in how tightly they hold their electrons.`,
    p1: `Higher; lower; fluorine.`,
    p2: `S < O < F (2.6, 3.4, 4.0).`,
    p3: `a) Between the 2nd and the 3rd electron (1,451 to 7,733 kJ/mol). b) Magnesium: it loses 2 electrons fairly easily, so it has 2 valence electrons (group 2). The 3rd comes from an inner level.`,
    transfer: `Claim: neon isn't used up because it doesn't react with anything in the tube. Evidence: it has 8 valence electrons and one of the highest ionization energies (2,081 kJ/mol). Reasoning: its outer level is full and held tightly. Electricity only excites its electrons; they drop back, give off light, and the atom is the same as before.`,
    x1: `<b>D</b>, argon: all four are in period 3, and argon has the most protons pulling on the same level.`,
    x2: `<b>B</b>, how strongly an atom pulls shared electrons.`
  }
},

/* ===================== CHEM-05.05 ===================== */
{
  code: `CHEM-05.05`, titleEs: `El sodio explota en agua y el oro no`,
  hook: {
    q: `Why does sodium explode in water but gold doesn't?`, isNew: true, context: `Everyday`, art: `sodring`,
    intro: `You can wash your hands with a gold ring on every day for fifty years, and nothing happens. Drop a small piece of sodium in water and it fizzes, melts and can burst into flames. Both are metals.`,
    notice: `Watch a short video of sodium in water. Write two things you see.`,
    wonder: `Write one question you have about why metals behave so differently.`,
    predictQ: `What makes sodium react when gold doesn't?`,
    options: [`Gold is too heavy to react`, `Sodium gives up its outer electron much more easily`, `Sodium is hotter than gold`],
    leads: `Reactivity from periodic trends`
  },
  notes: {
    subtitle: `Using trends to predict reactivity`,
    idea: `Metals react by losing electrons, so the most reactive ones let go easily. Nonmetals react by gaining them, so the most reactive ones pull hard.`,
    diagram: { art: `reactmap` },
    law: { title: `Two opposite corners`, html: `<p style="font-size:13.5px;margin-top:6px"><b>Metals:</b> large atoms and low ionization energy → more reactive. The champions are at the lower left.<br><b>Nonmetals:</b> small atoms and high electronegativity → more reactive. The champion is fluorine.</p><p style="font-size:13.5px;margin-top:6px"><b>Sodium in water:</b><br>2 Na + 2 H₂O → 2 NaOH + H₂</p>` },
    words: [[`reactivity`, `how easily a substance reacts`], [`metallic character`, `how easily an atom loses electrons`], [`activity`, `another word for reactivity`], [`tarnish`, `a dull layer on a metal that has reacted`]],
    example: {
      q: `Which reacts more strongly with sodium, chlorine or iodine? Explain.`,
      steps: [`Asked for: the more reactive halogen and why.`, `Cl: group 17, period 3. I: group 17, period 5.`, `They're nonmetals: they react by <b>gaining</b> electrons.`, `Cl is smaller, so its nucleus pulls a new electron harder.`, `<b>Chlorine reacts more strongly.</b>`, `EN agrees: Cl 3.2, I 2.7.`, `With two <b>metals</b>, the lower one in the group would win.`]
    },
    watch: `The trends for metals and nonmetals point in opposite directions. Decide first: does it lose or gain electrons? <span class="tag c">E08</span> Noble gases are at the far right, but they aren't the most reactive. <span class="tag c">E02</span>`,
    say: [`It's more reactive because it loses its electron more easily.`, `Its outer electron is farther away, so…`]
  },
  practice: {
    subtitle: `Predicting reactivity`,
    p1: { q: `Write the more reactive element of each pair.`, fill: `(a) Li or K → ___<br>(b) Cl or I → ___<br>(c) Na or Mg → ___` },
    p2: { q: `In a video, lithium fizzes in water and potassium bursts into flames. Predict what rubidium does, and explain.`, hint: `is rubidium above or below potassium?` },
    p3: { q: `Three metals from group 2 in cold water:`, tag: `Data`, wide: true, table: { head: [`Metal`, `Period`, `What happens`], rows: [[`Magnesium`, `3`, `almost nothing`], [`Calcium`, `4`, `steady bubbles`], [`Strontium`, `5`, `fast bubbles`]] }, parts: [`a) What is the pattern?`, `b) Predict what barium does. Why?`] },
    transfer: { title: `the shipwreck`, q: `Divers find a ship that sank 300 years ago. The gold coins still shine, but the iron cannons are covered in thick rust. Explain the difference using what you know about losing electrons.` }
  },
  exit: {
    q1: { q: `Which metal is the most reactive?`, opts: [`Potassium (K)`, `Sodium (Na)`, `Magnesium (Mg)`, `Copper (Cu)`], inline: true, because: true },
    q2: { q: `Fluorine is the most reactive nonmetal because it…`, opts: [`Loses electrons easily`, `Has the most electrons`, `Attracts electrons very strongly`, `Is a gas`] }
  },
  guide: {
    objetivo: `El alumno usa las tendencias periódicas para predecir y explicar la reactividad de metales y no metales.`,
    antes: [`Tener un video de Li, Na y K en agua. Solo en video, nunca en casa.`, `Repasar radio y energía de ionización (CHEM-05.03 y 05.04).`, `Tener una tabla en blanco para dibujar las dos flechas de reactividad.`],
    demo: `Muestra un anillo (o su foto) y después el video del sodio en agua, sin explicar.`,
    errores: [[`«El oro no reacciona porque pesa mucho.»`, `"Mercury is heavy too. Does mass decide who reacts?"`], [`«Todos los elementos reaccionan más hacia abajo.»`, `"Does fluorine want to lose or gain an electron?"`], [`«Los gases nobles son los más reactivos: están a la derecha.»`, `"How full is their outer level?"`]],
    A: `Primero decidir «¿pierde o gana?»; luego usar una sola flecha a la vez.`,
    B: `Explicar con energía de ionización, afinidad y tamaño; adelantar la serie de actividad (CHEM-10.04).`,
    codes: [[`E02`, `aplicar la tendencia de los metales a los no metales`], [`E08`, `no decidir antes si pierde o gana`], [`E05`, `no explicar la causa`]]
  },
  key: {
    hook: `<b>B</b>. Sodium has a single outer electron, far from the nucleus and easy to remove (496 kJ/mol). Gold holds its outer electron much more tightly (890 kJ/mol), so water can't take it. Sodium's reaction releases heat and hydrogen gas, which can catch fire.`,
    p1: `(a) K (b) Cl (c) Na`,
    p2: `It reacts even more violently than potassium. Rubidium is below K: its outer electron is farther away and more shielded, so it's lost more easily.`,
    p3: `a) Reactivity goes up from magnesium to strontium, going down the group. b) Barium reacts even faster: it's one row lower, so it loses its 2 outer electrons more easily.`,
    transfer: `Claim: iron reacted with oxygen and seawater, and gold didn't. Evidence: the iron is covered in rust, a new compound; the gold still shines after 300 years. Reasoning: iron atoms lose electrons to oxygen much more easily than gold atoms do, so gold stays as the pure metal.`,
    x1: `<b>A</b>, potassium: it's in group 1 and lowest in the group, so it loses its electron most easily.`,
    x2: `<b>C</b>: it's small and has the highest electronegativity.`
  }
}
);
}
