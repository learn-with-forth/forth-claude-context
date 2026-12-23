/* Forth: kits v1.0, unidad CHEM-17 Redox and Electrochemistry. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', RD = '#c9594a', ZN = '#b4bcc2', CU = '#c47f4e', GR = '#8fbfa6', YE = '#f0c85a';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,15vw)">${s}</span>`;
const at = (x, y, r, f, s, fs = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="2"/>${s ? `<text x="${x}" y="${y + fs * .36}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="${fs}" fill="${FO}">${s}</text>` : ''}`;
const beaker = (x, y, w, h, f) => `<path d="M${x + 3} ${y + h * .28}H${x + w - 3}V${y + h - 6}q0 5-5 5H${x + 8}q-5 0-5-5Z" fill="${f}"/><path d="M${x} ${y}v${h - 8}q0 8 8 8h${w - 16}q8 0 8-8V${y}" fill="none" stroke="${FO}" stroke-width="3.200"/>`;
const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${YE}" stroke="${FO}" stroke-width="2.600"/><path d="M${x - 5} ${y + 1}l3-5 4 8 3-5" fill="none" stroke="${FO}" stroke-width="1.800"/>`;

window.ART = Object.assign(window.ART || {}, {
  libertytwo: ({ T, F, C, S, W }) => {
    const st = (x, f) => {
      const sp = [-160, -135, -112, -90, -68, -45, -20].map(a => { const r = a * Math.PI / 180; return `<path d="M${(x + 11 * Math.cos(r)).toFixed(1)} ${(50 + 11 * Math.sin(r)).toFixed(1)}L${(x + 22 * Math.cos(r)).toFixed(1)} ${(50 + 22 * Math.sin(r)).toFixed(1)}" stroke="${F}" stroke-width="3.500" stroke-linecap="round"/>`; }).join('');
      return `<path d="M${x - 12} 76L${x - 34} 34" stroke="${F}" stroke-width="15" stroke-linecap="round"/><path d="M${x - 12} 76L${x - 34} 34" stroke="${f}" stroke-width="9" stroke-linecap="round"/><path d="M${x - 42} 28h14l-4 10h-6Z" fill="${f}" stroke="${F}" stroke-width="2.500"/><path d="M${x - 35} 8q9 10 4 19h-9q-4-9 5-19Z" fill="${YE}" stroke="${F}" stroke-width="2.200"/>${sp}<circle cx="${x}" cy="50" r="12" fill="${f}" stroke="${F}" stroke-width="3"/>
      <path d="M${x - 26} 136L${x - 17} 74Q${x} 58 ${x + 17} 74L${x + 26} 136Z" fill="${f}" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><path d="M${x - 8} 84L${x - 12} 134M${x + 4} 90L${x + 4} 134" stroke="${F}" stroke-width="1.800"/><rect x="${x + 6}" y="78" width="16" height="24" rx="2" transform="rotate(14 ${x + 14} 90)" fill="${f}" stroke="${F}" stroke-width="2.500"/><rect x="${x - 36}" y="134" width="72" height="14" fill="#d9d4c5" stroke="${F}" stroke-width="3"/>`;
    };
    return `<svg viewBox="0 0 300 172" role="img" aria-label="Two drawings of the Statue of Liberty: brown in 1886 and green today">${st(82, '#a9683f')}${st(222, GR)}${T(82, 167, '1886', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(222, 167, 'today', 'text-anchor="middle" font-weight="800" font-size="15"')}<path d="M136 92h32m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/></svg>`;
  },

  oxsum: ({ T, F, C, S, W }) => {
    const col = (x, el, n, tot) => `${T(x, 34, n, 'text-anchor="middle" font-weight="800" font-size="19" fill="#8a5631"')}${T(x, 78, el, 'text-anchor="middle" font-weight="800" font-size="32"')}<rect x="${x - 46}" y="96" width="92" height="28" rx="6" fill="${LT}"/>${T(x, 115, tot, 'text-anchor="middle" font-weight="700" font-size="14"')}`;
    return `<svg viewBox="0 0 440 172" role="img" aria-label="Oxidation numbers in sulfuric acid: hydrogen plus one, sulfur plus six, oxygen minus two; the totals plus two, plus six and minus eight add up to zero">
      ${T(8, 34, 'each atom', 'font-weight="600" font-size="13"')}${T(8, 115, 'total', 'font-weight="600" font-size="13"')}
      ${col(150, 'H₂', '+1', '2 × (+1) = +2')}${col(260, 'S', '+6', '+6')}${col(370, 'O₄', '−2', '4 × (−2) = −8')}
      <rect x="104" y="136" width="312" height="30" rx="6" fill="${CR}"/>${T(260, 156, '+2 + 6 − 8 = 0, the charge of H₂SO₄', 'text-anchor="middle" font-weight="800" font-size="14.5"')}</svg>`;
  },

  jeansbleach: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="Blue jeans with a white spot on one leg, next to a bottle of bleach">
    <path d="M52 14H148L158 150H114L101 66 88 150H42Z" fill="#4f6f95" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M51 28H149" stroke="${F}" stroke-width="2.600"/><path d="M101 28V60M64 28q2 18-14 20M136 28q-2 18 15 20" fill="none" stroke="${F}" stroke-width="2.200"/><rect x="96" y="17" width="10" height="8" rx="2" fill="${YE}" stroke="${F}" stroke-width="1.600"/>
    <path d="M118 86q8-12 18-4 12 0 10 14 6 12-6 16-10 10-18-2-12-8-4-24Z" fill="#eef2f3" stroke="#c4d2dc" stroke-width="2.500"/><circle cx="66" cy="118" r="6" fill="#eef2f3"/><circle cx="76" cy="106" r="3" fill="#eef2f3"/>
    <path d="M212 40h30v14q22 8 22 28v60q0 8-8 8h-58q-8 0-8-8V82q0-20 22-28Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M250 66q22 6 22 24v18q0 6-8 6" fill="none" stroke="${F}" stroke-width="7"/><rect x="209" y="26" width="36" height="16" rx="3" fill="#5d86b0" stroke="${F}" stroke-width="3"/><rect x="190" y="90" width="66" height="36" fill="${S}" stroke="${F}" stroke-width="2.500"/>${T(223, 113, 'bleach', 'text-anchor="middle" font-weight="800" font-size="15"')}</svg>`,

  etransfer: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 184" role="img" aria-label="A zinc atom gives two electrons to a copper ion: zinc is oxidized and copper is reduced">
    ${at(74, 52, 28, ZN, 'Zn', 17)}${at(188, 52, 24, CU, 'Cu²⁺', 14)}${T(131, 58, '+', 'text-anchor="middle" font-weight="800" font-size="22"')}
    <path d="M90 24Q130-6 172 22m-3-13l4 14-14 1" fill="none" stroke="${C}" stroke-width="3.500"/>${T(131, 32, '2 e⁻', 'text-anchor="middle" font-weight="800" font-size="15" fill="#8a5631"')}
    <path d="M224 52h32m-11-8l11 8-11 8" fill="none" stroke="${F}" stroke-width="3.500"/>${at(290, 52, 22, ZN, 'Zn²⁺', 14)}${T(336, 58, '+', 'text-anchor="middle" font-weight="800" font-size="22"')}${at(390, 52, 28, CU, 'Cu', 17)}
    <rect x="6" y="92" width="210" height="86" rx="8" fill="${CR}"/><rect x="224" y="92" width="210" height="86" rx="8" fill="${LT}"/>
    ${T(18, 112, 'Zn is oxidized', 'font-weight="800" font-size="15"')}${T(18, 132, 'loses electrons: 0 → +2', 'font-weight="500" font-size="13"')}${T(18, 150, 'Zn → Zn²⁺ + 2 e⁻', 'font-weight="700" font-size="13.5"')}${T(18, 169, 'It’s the reducing agent.', 'font-weight="500" font-size="13"')}
    ${T(236, 112, 'Cu²⁺ is reduced', 'font-weight="800" font-size="15"')}${T(236, 132, 'gains electrons: +2 → 0', 'font-weight="500" font-size="13"')}${T(236, 150, 'Cu²⁺ + 2 e⁻ → Cu', 'font-weight="700" font-size="13.5"')}${T(236, 169, 'It’s the oxidizing agent.', 'font-weight="500" font-size="13"')}</svg>`,

  phoneold: ({ T, F, C, S, W }) => {
    const ph = (x, h, t) => `<rect x="${x}" y="8" width="76" height="126" rx="12" fill="${F}"/><rect x="${x + 6}" y="18" width="64" height="106" rx="5" fill="${I_}"/><rect x="${x + 17}" y="32" width="38" height="20" rx="4" fill="${W}" stroke="${F}" stroke-width="2.500"/><rect x="${x + 55}" y="38" width="4" height="8" fill="${F}"/>${[0, 1, 2, 3].map(k => `<rect x="${x + 21 + k * 8}" y="36" width="6" height="12" fill="#5f9e74"/>`).join('')}${T(x + 38, 72, '100%', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(x + 38, 96, 'lasts', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(x + 38, 114, h, 'text-anchor="middle" font-weight="800" font-size="15"')}${T(x + 38, 153, t, 'text-anchor="middle" font-weight="800" font-size="14"')}`;
    const I_ = IV;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="The same phone at 100 percent: when it was new, it lasted 20 hours; three years later, it lasts 13 hours">${ph(44, '20 h', 'new')}${ph(180, '13 h', '3 years later')}<path d="M134 70h32m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/></svg>`;
  },

  galvcell: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 206" role="img" aria-label="A zinc and copper cell: electrons go through the wire from the zinc anode to the copper cathode, and ions move through the salt bridge">
    <path d="M100 48V22H340V48" fill="none" stroke="${F}" stroke-width="3"/>${bulb(220, 22)}<path d="M136 12h42m-9-6l9 6-9 6M262 12h42m-9-6l9 6-9 6" fill="none" stroke="${C}" stroke-width="3"/>${T(118, 16, 'e⁻', 'text-anchor="middle" font-weight="800" font-size="15" fill="#8a5631"')}${T(322, 16, 'e⁻', 'text-anchor="middle" font-weight="800" font-size="15" fill="#8a5631"')}
    ${beaker(46, 72, 130, 92, WA)}${beaker(264, 72, 130, 92, '#b9d8e2')}
    <rect x="90" y="46" width="20" height="104" fill="${ZN}" stroke="${F}" stroke-width="2.600"/><rect x="330" y="46" width="20" height="104" fill="${CU}" stroke="${F}" stroke-width="2.600"/>${T(100, 92, 'Zn', 'text-anchor="middle" font-weight="800" font-size="12.5"')}${T(340, 92, 'Cu', 'text-anchor="middle" font-weight="800" font-size="12.5"')}
    <path d="M154 140V84q0-24 24-24H262q24 0 24 24V140" fill="none" stroke="${F}" stroke-width="17"/><path d="M154 139V84q0-24 24-24H262q24 0 24 24V139" fill="none" stroke="#efe3c4" stroke-width="11.500"/>
    ${T(220, 88, 'salt bridge', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(220, 104, 'ions only', 'text-anchor="middle" font-weight="500" font-size="12.5"')}<path d="M112 126h14m-6-5l6 5-6 5M312 126h14m-6-5l6 5-6 5" fill="none" stroke="${F}" stroke-width="2.200"/>${T(70, 122, 'Zn²⁺', 'text-anchor="middle" font-weight="800" font-size="13"')}${T(372, 122, 'Cu²⁺', 'text-anchor="middle" font-weight="800" font-size="13"')}
    ${T(110, 182, 'anode (−): oxidation', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(110, 199, 'the zinc strip gets thinner', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(330, 182, 'cathode (+): reduction', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(330, 199, 'copper builds up', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  bikerain: ({ T, F, C, S, W }) => {
    const R = '#a8562f', wh = x => `<circle cx="${x}" cy="112" r="35" fill="none" stroke="${F}" stroke-width="6"/><circle cx="${x}" cy="112" r="30" fill="none" stroke="${R}" stroke-width="2.500"/>${[0, 45, 90, 135].map(a => `<path d="M${x - 28} 112h56" stroke="${F}" stroke-width="1.200" transform="rotate(${a} ${x} 112)"/>`).join('')}<circle cx="${x}" cy="112" r="5" fill="${R}" stroke="${F}" stroke-width="2"/>`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="An old bike with brown rust spots, left outside in the rain">
      ${[[22, 26], [58, 52], [100, 22], [262, 48], [282, 20], [226, 20], [16, 74], [286, 84]].map(([x, y]) => `<path d="M${x} ${y}l-5 14" stroke="#7fa9b8" stroke-width="3.500" stroke-linecap="round"/>`).join('')}
      ${wh(78)}${wh(222)}<path d="M78 112L112 62H190L142 112ZM112 62L142 112M104 48L112 62M222 112L186 44" fill="none" stroke="${F}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 112L112 62H190L142 112ZM112 62L142 112M104 48L112 62M222 112L186 44" fill="none" stroke="#6f94a8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M92 91l8-12M126 62h16M160 93l12-13M124 82l6 10M204 78l6 12" stroke="${R}" stroke-width="5" stroke-linecap="round"/><path d="M90 46h28" stroke="${F}" stroke-width="8" stroke-linecap="round"/><path d="M186 44l-4-10h20q8 2 4 10" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M78 107L142 101M78 117L142 123" stroke="${R}" stroke-width="3" stroke-dasharray="4 3"/><circle cx="142" cy="112" r="11" fill="${R}" stroke="${F}" stroke-width="2.600"/><path d="M8 150H292" stroke="${F}" stroke-width="3.500" stroke-linecap="round"/></svg>`;
  },

  twocells: ({ T, F, C, S, W }) => {
    const cell = (x, top, a, b, sa, sb) => `<path d="M${x + 56} 70V30H${x + 154}V70" fill="none" stroke="${F}" stroke-width="3"/>${top}${beaker(x + 24, 66, 162, 72, WA)}<rect x="${x + 48}" y="58" width="16" height="66" fill="${a}" stroke="${F}" stroke-width="2.400"/><rect x="${x + 146}" y="58" width="16" height="66" fill="${b}" stroke="${F}" stroke-width="2.400"/>${T(x + 56, 155, 'anode ' + sa, 'text-anchor="middle" font-weight="700" font-size="13"')}${T(x + 154, 155, 'cathode ' + sb, 'text-anchor="middle" font-weight="700" font-size="13"')}`;
    const bat = `<rect x="309" y="18" width="42" height="24" rx="3" fill="${S}" stroke="${F}" stroke-width="2.600"/>${T(319, 35, '+', 'text-anchor="middle" font-weight="800" font-size="15"')}${T(341, 34, '−', 'text-anchor="middle" font-weight="800" font-size="15"')}`;
    return `<svg viewBox="0 0 440 184" role="img" aria-label="A galvanic cell lights a bulb; an electrolytic cell needs a battery to push the reaction">
      ${cell(0, bulb(105, 30), ZN, CU, '(−)', '(+)')}${cell(225, bat, '#d9dfe2', '#c9b36a', '(+)', '(−)')}<path d="M220 8V176" stroke="${F}" stroke-width="1.500" stroke-dasharray="5 5"/>
      ${T(105, 12, 'galvanic', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(330, 12, 'electrolytic', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(105, 176, 'makes electricity', 'text-anchor="middle" font-weight="500" font-size="13"')}${T(330, 176, 'uses electricity', 'text-anchor="middle" font-weight="500" font-size="13"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-17.01 ===================== */
{
  code: `CHEM-17.01`, titleEs: `¿Por qué la Estatua de la Libertad es verde?`,
  hook: {
    q: `The Statue of Liberty used to be brown. Why is it green now?`, isNew: true, context: `Cities & history`, art: `libertytwo`,
    intro: `When it opened in New York in 1886, the statue was the color of a new penny: its skin is made of copper. A few decades later, it was all green. And nobody painted it.`,
    notice: `Look for something made of copper: an old penny, a pipe, a pan. Write what color it is.`,
    wonder: `Write one question you have about metals that change color.`,
    predictQ: `What happened to the copper?`,
    options: [`The color of the copper washed off in the rain`, `Tiny green plants grew on it`, `Its atoms lost electrons and made new compounds`],
    leads: `Oxidation numbers`
  },
  notes: {
    subtitle: `Keeping track of electrons`,
    idea: `An oxidation number tells you how many electrons an atom has lost or gained, compared with the element alone.`,
    diagram: { art: `oxsum` },
    law: { title: `Rules, in order`, html: `<table style="margin-top:6px"><tbody><tr><td>Element alone (Cu, O₂)</td><td><b>0</b></td></tr><tr><td>Ion of one atom (Fe³⁺)</td><td><b>its charge</b></td></tr><tr><td>H with nonmetals</td><td><b>+1</b></td></tr><tr><td>O (in peroxides, −1)</td><td><b>−2</b></td></tr></tbody></table><p style="font-size:13px;margin-top:8px">All the numbers <b>add up to the charge</b> of the formula: 0 for a compound.</p>` },
    words: [[`oxidation number`, `electrons lost (+) or gained (−)`], [`peroxide`, `compound with O–O, like H₂O₂`], [`patina`, `the green layer on old copper`], [`polyatomic ion`, `group of atoms with a charge`]],
    example: {
      q: `Find the oxidation number of nitrogen in the nitrate ion, NO₃⁻.`,
      steps: [`Asked for: the number for N.`, `One N, three O. The charge of the ion is 1−.`, `O is −2. The sum has to be −1.`, `N + 3 × (−2) = −1, so N − 6 = −1`, `<b>N = +5</b>`, `+5 − 6 = −1. It matches the charge. OK.`, `In NO₃⁻, it's +5; in N₂, it's 0. Same element, different number.`]
    },
    watch: `The number is for <b>each</b> atom, not for the total: in Fe₂O₃, the two Fe add up to +6, but each one is +3. <span class="tag c">E08</span> In an ion, the sum is the charge, not zero. <span class="tag c">E06</span> Write the sign first: +2, not 2+. <span class="tag c">E05</span>`,
    say: [`The sum has to be ___, so each ___ is…`, `The number went up, so the atom…`]
  },
  practice: {
    subtitle: `Make it add up`,
    p1: { q: `Find the number for iron in Fe₂O₃.`, fill: `O: 3 × (−2) = ___<br>The two Fe add up to ___<br>Each Fe is ___` },
    p2: { q: `Find the oxidation number of chromium in the ion Cr₂O₇²⁻.`, hint: `the sum isn't zero here. What is it?` },
    p3: { q: `The same element, sulfur, in four places:`, table: { head: [`Formula`, `Where you find it`, hw(`Sum of the others`, 150), hw(`Number for S`, 130)], rows: [[`S₈`, `yellow powder`, ``, ``], [`H₂S`, `rotten egg smell`, ``, ``], [`SO₂`, `volcanoes`, ``, ``], [`SO₄²⁻`, `gypsum`, ``, ``]] }, parts: [] },
    transfer: { title: `three kinds of iron`, q: `Some cereals have tiny pieces of pure iron, Fe. Iron tablets have FeSO₄. Rust has Fe₂O₃. It's always iron, but is it the same iron? Find its oxidation number in each one.`, cols: [[`In cereal, Fe`, `Number and why`], [`In tablets, FeSO₄`, `Hint: sulfate is SO₄²⁻`], [`In rust, Fe₂O₃`, `Which lost the most electrons?`]] }
  },
  exit: {
    q1: { q: `The oxidation number of oxygen in O₂ is…`, opts: [`0`, `−2`, `+2`, `−1`], inline: true, because: true },
    q2: { q: `The oxidation number of nitrogen in NH₃ is…`, opts: [`+3`, `0`, `−3`, `+1`], inline: true }
  },
  guide: {
    objetivo: `El alumno asigna números de oxidación con las reglas y los usa para decir si un átomo perdió o ganó electrones.`,
    antes: [`Repasar cargas de iones y poliatómicos (CHEM-06).`, `Tener dos fotos de una moneda de cobre: nueva y vieja.`, `Practicar sumas con signos si el alumno las confunde.`],
    demo: `Muestra las dos estatuas. Pregunta de qué metal cree que es y en qué objetos lo ha visto.`,
    errores: [[`«O siempre es −2.»`, `"What about O₂, with nothing else?"`], [`«En Fe₂O₃, Fe es +6.»`, `"How many iron atoms share that +6?"`], [`«La suma siempre es cero.»`, `"What's the charge of NO₃⁻?"`]],
    A: `Tabla de tres renglones (átomo, número, total), como en el diagrama, para cada fórmula.`,
    B: `Peróxidos, hidruros metálicos y compuestos con dos átomos del mismo elemento.`,
    codes: [[`E08`, `dar el total en vez de cada átomo`], [`E06`, `igualar a cero en un ion`], [`E05`, `signo perdido`]]
  },
  key: {
    hook: `<b>C</b>. Copper atoms lost electrons to the oxygen in the air: their number went from 0 to +2. With water, CO₂ and sulfur compounds from the air, they made green compounds. That thin layer, the patina, now protects the copper under it.`,
    p1: `−6; +6; +3.`,
    p2: `2 Cr + 7 × (−2) = −2, so 2 Cr = +12, and each Cr is +6.`,
    p3: `S₈: nothing else, 0. H₂S: +2, S is −2. SO₂: −4, S is +4. SO₄²⁻: −8, and the sum is −2, so S is +6.`,
    transfer: `Fe: 0, it's the element alone. FeSO₄: sulfate is 2−, so Fe is +2. Fe₂O₃: +3. It's always iron, but not the same: the iron in rust has lost the most electrons, three for each atom.`,
    x1: `<b>A</b>: it's an element alone.`,
    x2: `<b>C</b>: three H add up to +3, so N is −3.`,
    note: `En este transfer se califica un punto por columna correcta y uno por relacionar el número con los electrones perdidos.`
  }
},

/* ===================== CHEM-17.02 ===================== */
{
  code: `CHEM-17.02`, titleEs: `¿Por qué el blanqueador le quita el color a la ropa?`,
  hook: {
    q: `Why does bleach take the color out of your jeans?`, isNew: true, context: `Home`, art: `jeansbleach`,
    intro: `One drop of bleach falls on your favorite jeans. You wash them right away, but it's too late: there's a white spot. You can wash them a hundred times, and the blue won't come back.`,
    notice: `Look at a label of bleach, or a picture of one, without opening it. Write one warning that you find.`,
    wonder: `Write one question you have about stains or dyes.`,
    predictQ: `What happened to the blue dye?`,
    options: [`It's still there, covered with something white`, `Bleach took electrons from it, and it isn't blue anymore`, `It dissolved and went down the drain`],
    leads: `Oxidation–reduction reactions`
  },
  notes: {
    subtitle: `Electrons change hands`,
    idea: `In a redox reaction, electrons go from one substance to another. One can't lose them unless another gains them.`,
    diagram: { art: `etransfer` },
    law: { title: `Two halves, always together`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Oxidized</th><th>Reduced</th></tr></thead><tbody><tr><td>Electrons</td><td>loses</td><td>gains</td></tr><tr><td>Number</td><td>goes up</td><td>goes down</td></tr><tr><td>It's the…</td><td>reducing agent</td><td>oxidizing agent</td></tr></tbody></table><p style="font-size:13px;margin-top:8px">To remember it: <b>OIL RIG</b>. Oxidation Is Loss, Reduction Is Gain (of electrons).</p>` },
    words: [[`redox`, `reduction + oxidation`], [`half-reaction`, `only the loss or only the gain`], [`oxidizing agent`, `takes electrons`], [`reducing agent`, `gives electrons`]],
    example: {
      q: `Mg + 2 HCl → MgCl₂ + H₂. What is oxidized, and what is reduced?`,
      steps: [`Asked for: which loses and which gains electrons.`, `Before: Mg 0, H +1, Cl −1. After: Mg +2, Cl −1, H 0.`, `Number up: oxidized. Number down: reduced.`, `Mg: 0 → +2. H: +1 → 0. Cl doesn't change.`, `<b>Mg is oxidized; H⁺ (in HCl) is reduced</b>`, `Mg loses 2 e⁻; two H gain 1 e⁻ each. 2 = 2. OK.`, `Mg is the reducing agent, and HCl is the oxidizing agent.`]
    },
    watch: `The <b>oxidizing</b> agent is the one that gets <b>reduced</b>. <span class="tag c">E02</span> The electrons lost and gained must be equal. <span class="tag c">E08</span> Not every reaction is redox: if no number changes, it isn't. <span class="tag c">E05</span>`,
    say: [`___ is oxidized because its number goes from…`, `It isn't redox because no…`]
  },
  practice: {
    subtitle: `Who loses, who gains`,
    p1: { q: `2 Na + Cl₂ → 2 NaCl`, fill: `Na goes from ___ to ___<br>Cl goes from ___ to ___<br>Oxidized: ___` },
    p2: { q: `Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag. Write the two half-reactions.`, hint: `the electrons have to be equal in both.` },
    p3: { q: `Is it redox? If it is, say what changes.`, table: { head: [`Reaction`, hw(`Redox?`, 80), hw(`Oxidized`, 110), hw(`Reduced`, 110)], rows: [[`Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂`, ``, ``, ``], [`HCl + NaOH → NaCl + H₂O`, ``, ``, ``], [`CH₄ + 2 O₂ → CO₂ + 2 H₂O`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the stain that disappears`, q: `Iodine, I₂, leaves a brown stain. If you rub it with a wet tablet of vitamin C, the stain disappears. Iodide, I⁻, has no color. What does vitamin C do to the iodine? Is it the oxidizing or the reducing agent?` }
  },
  exit: {
    q1: { q: `Zn + Cu²⁺ → Zn²⁺ + Cu. What is oxidized?`, opts: [`Cu²⁺`, `Zn`, `Zn²⁺`, `Cu`], inline: true, because: true },
    q2: { q: `A substance that is reduced…`, opts: [`loses electrons`, `loses mass`, `has a number that goes up`, `gains electrons`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica qué se oxida y qué se reduce, nombra los agentes y escribe semirreacciones sencillas.`,
    antes: [`Repasar números de oxidación (CHEM-17.01).`, `Tener un video de zinc en una solución de cobre(II).`, `Seguridad: el blanqueador no se abre ni se mezcla con nada en la sesión.`],
    demo: `Muestra el dibujo. Pregunta qué diferencia hay entre quitar un color y taparlo.`,
    errores: [[`«Oxidarse es ganar oxígeno, y ya.»`, `"Where's the oxygen in 2 Na + Cl₂?"`], [`«El agente oxidante se oxida.»`, `"A travel agent helps others travel. What does this agent do?"`], [`«Se pierden 2 e⁻ y se gana 1.»`, `"Where did the other electron go?"`]],
    A: `Escribir el número arriba de cada átomo antes y después, y marcar solo los que cambian.`,
    B: `Balancear reacciones redox por semirreacciones, en medio ácido.`,
    codes: [[`E02`, `confundir el agente con lo que le pasa`], [`E08`, `electrones que no coinciden`], [`E05`, `número mal asignado`]]
  },
  key: {
    hook: `<b>B</b>. Bleach has the ion ClO⁻, a strong oxidizing agent: it takes electrons from the dye. That changes the bonds of the dye, and the new molecules don't absorb visible light, so the fabric looks white. Never mix bleach with ammonia, acids or other cleaners: it makes toxic gases.`,
    p1: `0, +1; 0, −1; Na.`,
    p2: `Cu → Cu²⁺ + 2 e⁻. 2 Ag⁺ + 2 e⁻ → 2 Ag.`,
    p3: `1: yes; C (+2 → +4) is oxidized, Fe (+3 → 0) is reduced. 2: no, no number changes. 3: yes; C (−4 → +4) is oxidized, O (0 → −2) is reduced.`,
    transfer: `Claim: vitamin C is the reducing agent: it gives electrons to the iodine. Evidence: the brown color (I₂) disappears, and I⁻ has no color. Reasoning: I₂ + 2 e⁻ → 2 I⁻. The number of iodine goes from 0 to −1, so it's reduced. Vitamin C loses those electrons, so it's oxidized.`,
    x1: `<b>B</b>: Zn goes from 0 to +2.`,
    x2: `<b>D</b>: reduction is gain of electrons.`,
    note: `En las reacciones 1 y 3 también se acepta «CO» y «Fe₂O₃», o «CH₄» y «O₂»: la sustancia completa.`
  }
},

/* ===================== CHEM-17.03 ===================== */
{
  code: `CHEM-17.03`, titleEs: `¿Por qué la batería del teléfono dura cada vez menos?`,
  hook: {
    q: `Why does a phone battery lose capacity over time?`, isNew: false, context: `Technology`, art: `phoneold`,
    intro: `When your phone was new, a full charge lasted all day. Three years later, it still says 100% in the morning, but it dies in the afternoon. And you use it the same as always.`,
    notice: `Ask someone with an old phone how long the battery lasts now, and how long it lasted before.`,
    wonder: `Write one question you have about batteries.`,
    predictQ: `What happens inside the battery over the years?`,
    options: [`Its electrons run out little by little`, `The charger fills it with less electricity each time`, `Some of its lithium gets stuck and can't react anymore`],
    leads: `Galvanic cells and batteries`
  },
  notes: {
    subtitle: `Electricity from a reaction`,
    idea: `In a galvanic cell, oxidation and reduction happen in separate places, so the electrons have to go through a wire.`,
    diagram: { art: `galvcell` },
    law: { title: `Which metal is the anode?`, html: `<p style="font-size:13px;margin-top:6px">The more active metal loses electrons:</p><p style="font:700 15px/1.400 var(--h);color:var(--forest);margin:6px 0">Mg &gt; Al &gt; Zn &gt; Fe &gt; Cu &gt; Ag</p><p style="font-size:13px"><b>An Ox:</b> anode, oxidation.<br><b>Red Cat:</b> reduction, cathode.</p><p style="font-size:13px;margin-top:6px">Farther apart on the list → more volts, in general.</p>` },
    words: [[`electrode`, `the metal strip in each side`], [`anode`, `where oxidation happens`], [`cathode`, `where reduction happens`], [`salt bridge`, `lets ions move, keeps charge balanced`]],
    example: {
      q: `A cell has zinc in Zn²⁺ and silver in Ag⁺. Which one is the anode, and which way do the electrons go?`,
      steps: [`Asked for: the anode and the direction of the electrons.`, `Metals: Zn and Ag, each in its own solution.`, `Activity list: the higher metal is oxidized (anode).`, `Zn → Zn²⁺ + 2 e⁻. Ag⁺ + e⁻ → Ag.`, `<b>Zn is the anode; electrons go from Zn to Ag</b>`, `Oxidation is at the anode. Electrons leave from there. OK.`, `The Zn strip gets lighter, and the Ag strip gets heavier.`]
    },
    watch: `Electrons go through the <b>wire</b>, never through the salt bridge. The bridge only moves <b>ions</b>. <span class="tag c">E02</span> The anode is where oxidation happens. In a galvanic cell, it's the negative side. <span class="tag c">E06</span>`,
    say: [`The anode is ___ because it's more active.`, `The strip gets heavier because…`]
  },
  practice: {
    subtitle: `Follow the electrons`,
    p1: { q: `A cell has magnesium in Mg²⁺ and copper in Cu²⁺.`, fill: `Anode: ___<br>Cathode: ___<br>Electrons go from ___ to ___` },
    p2: { q: `After an hour, the copper strip of a Zn–Cu cell weighs more. Why? What happened to the zinc strip?`, hint: `where do the Cu²⁺ ions go?` },
    p3: { q: `Three cells, all with copper on one side:`, table: { head: [`Cell`, `Voltage (V)`], rows: [[`Zn–Cu`, `1.10`], [`Fe–Cu`, `0.78`], [`Mg–Cu`, `2.71`]] }, parts: [`a) Put Fe, Mg and Zn in order of activity. How do you know?`, `b) What voltage would two identical strips of copper give? Why?`] },
    transfer: { title: `the lemon battery`, q: `With a zinc nail and a piece of copper in a lemon, you get almost 1 V. With two pieces of copper, you get nothing. After some days, the nail is eaten away. "The energy comes from the lemon," says a friend. Is that right?` }
  },
  exit: {
    q1: { q: `In a galvanic cell, the electrons travel through…`, opts: [`the salt bridge`, `the solution`, `the wire`, `the glass`], inline: true, because: true },
    q2: { q: `Oxidation happens at the…`, opts: [`cathode`, `anode`, `salt bridge`, `wire`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo una celda galvánica produce electricidad: ánodo, cátodo, cable, puente salino y dirección de los electrones.`,
    antes: [`Repasar semirreacciones (CHEM-17.02) y la serie de actividad (CHEM-10.04).`, `Abrir una simulación de celda galvánica.`, `Seguridad: no abrir, golpear ni calentar baterías.`],
    demo: `Muestra los dos teléfonos. Pregunta qué significa «100%» en cada uno.`,
    errores: [[`«Los electrones cruzan el puente salino.»`, `"Can electrons travel alone in water? What does?"`], [`«La batería se queda sin electrones.»`, `"Electrons leave one side. Where do they arrive?"`], [`«El ánodo siempre es el positivo.»`, `"Which side sends the electrons out?"`]],
    A: `Celda dibujada sin etiquetas: ponerlas una por una, empezando por el metal más activo.`,
    B: `Calcular el voltaje con potenciales estándar y relacionarlo con ΔG. Puente a APCHEM-9.`,
    codes: [[`E02`, `electrones por el puente salino`], [`E06`, `ánodo y cátodo al revés`], [`E07`, `leer mal el diagrama`]]
  },
  key: {
    hook: `<b>C</b>. A battery works because lithium ions move from one side to the other while electrons go through the phone. With each charge, small side reactions trap a little of the lithium in solid layers. "100%" means full, but full is now less. Heat makes those reactions faster.`,
    p1: `Mg; Cu; Mg, Cu.`,
    p2: `Cu²⁺ ions gain electrons and become solid copper on the strip. The zinc strip weighs less: its atoms became Zn²⁺ and went into the solution.`,
    p3: `a) Mg, Zn, Fe: the more active the metal, the higher the voltage with the same copper. b) 0 V: neither side gives electrons more easily than the other.`,
    transfer: `Claim: no, the energy comes from the reaction of the zinc. Evidence: with two pieces of copper there's no voltage, and the nail is eaten away. Reasoning: zinc is more active than copper, so it loses electrons, and they go through the wire. The juice only has ions that let charge move, and H⁺ that takes the electrons at the copper.`,
    x1: `<b>C</b>: the bridge and the solutions move ions.`,
    x2: `<b>B</b>: An Ox.`,
    note: `Después del experimento, el limón no se come: tiene zinc y cobre disueltos. Las 20 y 13 horas del dibujo son un ejemplo, no un dato medido.`
  }
},

/* ===================== CHEM-17.04 ===================== */
{
  code: `CHEM-17.04`, titleEs: `¿Por qué se oxida una bici que se queda afuera?`,
  hook: {
    q: `Why does a bike left outside rust?`, isNew: true, context: `Sports & outdoors`, art: `bikerain`,
    intro: `Two brothers got the same bike. One keeps his in the garage. The other one leaves his in the yard, in the rain. After one winter, the chain of the second bike is brown and won't move.`,
    notice: `Look for something rusty outside your house. Write where the rust is: everywhere, or only in some places?`,
    wonder: `Write one question you have about rust.`,
    predictQ: `What does the rain do to the iron?`,
    options: [`Water helps oxygen take electrons from it`, `Rain brings the rust and leaves it there`, `Water dissolves the iron like sugar`],
    leads: `Corrosion and electrolysis`
  },
  notes: {
    subtitle: `Two kinds of cells`,
    idea: `Rust is a tiny galvanic cell that runs by itself. An electrolytic cell is the opposite: electricity pushes the reaction.`,
    diagram: { art: `twocells` },
    law: { title: `Compare them`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Galvanic</th><th>Electrolytic</th></tr></thead><tbody><tr><td>Reaction</td><td>runs by itself</td><td>needs a push</td></tr><tr><td>Anode</td><td>oxidation, (−)</td><td>oxidation, (+)</td></tr><tr><td>Examples</td><td>battery in use, rust</td><td>charging, metal plating</td></tr></tbody></table><p style="font-size:12.500px;margin-top:6px"><b>Rust:</b> Fe → Fe²⁺ + 2 e⁻, and O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</p>` },
    words: [[`corrosion`, `a metal reacts with its surroundings`], [`electrolysis`, `electricity causes a reaction`], [`plating`, `covering an object with a metal`], [`sacrificial metal`, `corrodes first, protects another`]],
    example: {
      q: `A block of magnesium is connected to a buried steel pipe. The pipe doesn't rust. Why?`,
      steps: [`Asked for: why the iron in the pipe doesn't rust.`, `Two metals touching: Mg and Fe (steel).`, `Activity list: Mg is higher, so it loses electrons first.`, `Mg → Mg²⁺ + 2 e⁻. Those electrons go to the pipe.`, `<b>Mg is the anode and corrodes instead of the iron</b>`, `The pipe is the cathode, so its iron isn't oxidized. OK.`, `One day the magnesium runs out, so workers replace it.`]
    },
    watch: `Oxidation is at the <b>anode</b> in both cells. What changes is the sign: (−) in galvanic, (+) in electrolytic. <span class="tag c">E06</span> Rust needs water <b>and</b> oxygen, not only water. <span class="tag c">E02</span>`,
    say: [`It's electrolytic because it needs…`, `The metal that corrodes first is ___ because…`]
  },
  practice: {
    subtitle: `By itself or with a push?`,
    p1: { q: `Write <i>galvanic</i> or <i>electrolytic</i>.`, fill: `A flashlight that's on: ___<br>A phone that's charging: ___<br>Silver plating a spoon: ___` },
    p2: { q: `To plate a spoon with silver, should the spoon be the anode or the cathode? Write its half-reaction.`, hint: `Ag⁺ has to become Ag. Does it gain or lose electrons?` },
    p3: { q: `Four nails, five days:`, table: { head: [`Nail in…`, `Rust`], rows: [[`water and air`, `some`], [`salt water and air`, `a lot`], [`boiled water, sealed (no air)`, `none`], [`dry air`, `none`]] }, parts: [`a) Which two things does rust need? Which nails prove it?`, `b) Why do bikes near the ocean rust faster?`] },
    transfer: { title: `two scratches`, q: `A steel bucket is covered with zinc. A steel can is covered with tin. Both get a deep scratch that reaches the iron. The can rusts fast, and the bucket doesn't. Activity: Zn > Fe > Sn. Explain the difference.` }
  },
  exit: {
    q1: { q: `While your phone charges, its battery works as…`, opts: [`a galvanic cell`, `an electrolytic cell`, `a salt bridge`, `an indicator`], inline: true, because: true },
    q2: { q: `Which one protects a bike chain best?`, opts: [`rinsing it with salt water`, `leaving it in the rain`, `covering it with oil`, `scratching its paint`], inline: true }
  },
  guide: {
    objetivo: `El alumno compara celdas galvánicas y electrolíticas, y explica la corrosión del hierro y cómo prevenirla.`,
    antes: [`Repasar la celda galvánica (CHEM-17.03).`, `Tener fotos de objetos oxidados: cadena, clavo, barco.`, `La electrólisis se ve en video; no armar celdas en casa.`],
    demo: `Muestra el dibujo. Pregunta qué tiene el patio que no tiene la cochera.`,
    errores: [[`«Solo hace falta agua.»`, `"What happened to the nail in sealed, boiled water?"`], [`«El ánodo es siempre negativo.»`, `"What defines the anode: its sign or its reaction?"`], [`«El zinc solo tapa.»`, `"Then why does it still work after a scratch?"`]],
    A: `Tabla de dos columnas con flechas de energía: sale electricidad o entra electricidad.`,
    B: `Electrólisis del agua con semirreacciones y cálculo de masa depositada como reto.`,
    nota: `Tema de 0.5 sesión: se puede unir con el final de CHEM-17.03 en la misma hora.`,
    codes: [[`E06`, `cambiar ánodo por cátodo al cambiar de celda`], [`E02`, `olvidar el oxígeno`], [`E05`, `usar mal la serie de actividad`]]
  },
  key: {
    hook: `<b>A</b>. Iron gives electrons to the oxygen of the air, and water makes it possible: it takes part in the reaction and lets the ions move. The Fe²⁺ that forms reacts with more oxygen and water and becomes rust, Fe₂O₃ with water. In the dry garage, that's very slow.`,
    p1: `Galvanic; electrolytic; electrolytic.`,
    p2: `The cathode, because Ag⁺ is reduced there: Ag⁺ + e⁻ → Ag.`,
    p3: `a) Water and oxygen. The sealed nail has water but no air, and the one in dry air has no water: neither one rusts. b) The salt in the air and the water has ions, so charge moves better and the reaction is faster.`,
    transfer: `Claim: zinc protects the iron even with a scratch, and tin doesn't. Evidence: the bucket doesn't rust, and Zn > Fe > Sn. Reasoning: zinc is more active, so it loses electrons first and corrodes instead of the iron. Tin is less active than iron, so in the scratch the iron is the one that loses electrons, even faster than alone.`,
    x1: `<b>B</b>: the charger pushes the reaction backwards.`,
    x2: `<b>C</b>: oil keeps out water and oxygen.`,
    note: `Los datos de los clavos son simulados, con el resultado usual de este experimento.`
  }
}
);
}
