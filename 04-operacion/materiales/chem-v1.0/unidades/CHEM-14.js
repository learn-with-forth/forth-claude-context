/* Forth: kits v1.0, unidad CHEM-14 Thermochemistry. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', RD = '#c9594a', BL = '#6f9fc4', YE = '#f0c85a';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,30vw)">${s}</span>`;
const arrow = (x1, y, x2, c = FO, w = 3.2) => { const d = x2 > x1 ? -1 : 1; return `<path d="M${x1} ${y}H${x2}m${d * 10}-7l${-d * 10} 7 ${d * 10} 7" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
const vArrow = (x, y1, y2, c = CL, w = 3.2) => { const d = y2 > y1 ? -1 : 1; return `<path d="M${x} ${y1}V${y2}m-6 ${d * 9}l6 ${-d * 9} 6 ${d * 9}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };

window.ART = Object.assign(window.ART || {}, {
  metalwood: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="One hand touches a metal door handle and another hand touches a wooden door; a thermometer on the wall shows one temperature for the room">
    <rect x="96" y="6" width="112" height="146" fill="#a8683c" stroke="${F}" stroke-width="3.500"/><path d="M110 20h84v52h-84ZM110 86h84v54h-84Z" fill="none" stroke="${F}" stroke-width="2.200"/>
    <rect x="98" y="72" width="16" height="30" rx="4" fill="#c5ccc7" stroke="${F}" stroke-width="2.500"/><path d="M106 86H172" stroke="${F}" stroke-width="13" stroke-linecap="round"/><path d="M106 86H172" stroke="#d9dfdb" stroke-width="7" stroke-linecap="round"/>
    <path d="M4 78h48q10-10 24-8l40 4q8 2 6 8-2 5-9 5l-24 0q22 4 22 10 0 7-10 6H64q-8 0-14-5H4Z" fill="#b98560" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/>
    <path d="M298 28h-44q-10-8-22-6l-46 4q-8 1-7 7 1 6 9 6h20l-30 3q-8 1-7 7 1 5 8 5l32-1q10 8 20 6l12-4h55Z" fill="#b98560" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/>
    <rect x="242" y="72" width="40" height="72" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M262 82v40" stroke="${F}" stroke-width="8" stroke-linecap="round"/><path d="M262 84v36" stroke="${W}" stroke-width="4" stroke-linecap="round"/><path d="M262 100v24" stroke="${RD}" stroke-width="4"/><circle cx="262" cy="128" r="7" fill="${RD}" stroke="${F}" stroke-width="2.200"/><path d="M270 90h6M270 100h6M270 110h6" stroke="${F}" stroke-width="1.800"/></svg>`,

  heatflow: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 172" role="img" aria-label="Heat flows from a hot block at 80 degrees to a cold block at 20 degrees until both are at the same temperature">
    ${T(100, 16, 'before', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(336, 16, 'after', 'text-anchor="middle" font-weight="700" font-size="14"')}
    <rect x="8" y="26" width="78" height="78" fill="#e0a08c" stroke="${F}" stroke-width="3.200"/><rect x="118" y="26" width="78" height="78" fill="#a9c6cf" stroke="${F}" stroke-width="3.200"/>${T(47, 72, '80 °C', 'text-anchor="middle" font-weight="800" font-size="17"')}${T(157, 72, '20 °C', 'text-anchor="middle" font-weight="800" font-size="17"')}
    ${arrow(76, 90, 128, CL, 5)}${T(102, 124, 'heat', 'text-anchor="middle" font-weight="800" font-size="15" fill="#8a5631"')}
    ${arrow(212, 64, 242)}
    <rect x="258" y="26" width="78" height="78" fill="#cfc0b4" stroke="${F}" stroke-width="3.200"/><rect x="336" y="26" width="78" height="78" fill="#cfc0b4" stroke="${F}" stroke-width="3.200"/>${T(297, 72, '50 °C', 'text-anchor="middle" font-weight="800" font-size="17"')}${T(375, 72, '50 °C', 'text-anchor="middle" font-weight="800" font-size="17"')}${T(336, 124, 'no more net flow', 'text-anchor="middle" font-weight="600" font-size="13.5"')}
    ${T(220, 158, 'Heat always flows from hot to cold.', 'text-anchor="middle" font-weight="700" font-size="14"')}</svg>`,

  pizzaslice: ({ T, F, C, S, W }) => `<svg viewBox="0 -14 300 172" role="img" aria-label="A hot slice of pizza just out of the oven, with steam over the sauce and cheese">
    <path d="M58 44q92-34 184 0l-6 18H64Z" fill="#d9a05a" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M66 60H234L152 150Z" fill="#c9594a" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M76 62H224q-8 14-18 12-8-3-12 10-4 12-14 6-8-5-12 10-6 16-16 14-10-2-12-16-4-12-12-8-10 5-14-8-4-12-16-10-8 0-12-10Z" fill="${YE}" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/>
    ${[[112, 74], [154, 82], [190, 72], [150, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#a8463a" stroke="${F}" stroke-width="2.200"/>`).join('')}
    ${[[104, 28], [150, 18], [196, 28]].map(([x, y]) => `<path d="M${x} ${y}q-7-7 0-13t0-12" fill="none" stroke="${F}" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>`,

  calorimeter: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 178" role="img" aria-label="A foam cup calorimeter with a thermometer and a hot piece of metal in water; the heat lost by the metal equals the heat gained by the water">
    <path d="M28 34h150l-14 136H42Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 44h126l-11 116H51Z" fill="${IV}" stroke="${F}" stroke-width="2"/><path d="M44 78h118l-8 82H51Z" fill="${WA}"/><rect x="22" y="26" width="162" height="12" rx="4" fill="${C}" stroke="${F}" stroke-width="2.800"/>
    <path d="M132 4v128" stroke="${F}" stroke-width="9" stroke-linecap="round"/><path d="M132 6v124" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M132 74v56" stroke="${RD}" stroke-width="5"/><circle cx="132" cy="134" r="7" fill="${RD}" stroke="${F}" stroke-width="2"/>
    <rect x="70" y="122" width="34" height="30" fill="#8d9a94" stroke="${F}" stroke-width="2.800"/>${[[87, 116, 0, -1], [63, 137, -1, 0], [111, 137, 1, 0]].map(([x, y, a, b]) => `<path d="M${x} ${y}l${a * 9} ${b * 14}" stroke="${C}" stroke-width="3.500" stroke-linecap="round"/>`).join('')}
    ${T(206, 38, 'thermometer', 'font-weight="600" font-size="13"')}<path d="M202 34H142" stroke="${F}" stroke-width="1.500"/>
    <rect x="200" y="56" width="236" height="74" rx="8" fill="${LT}"/>${T(318, 80, 'heat lost by the metal', 'text-anchor="middle" font-weight="700" font-size="14.5"')}${T(318, 98, '=', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(318, 118, 'heat gained by the water', 'text-anchor="middle" font-weight="700" font-size="14.5"')}${T(318, 152, 'They stop at the same final temperature.', 'text-anchor="middle" font-weight="500" font-size="12"')}</svg>`,

  icedrink: ({ T, F, C, S, W }) => {
    const g = (x, ice) => `<path d="M${x} 30h84l-10 116h-64Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${x + 4} 56h76l-8 86h-60Z" fill="#c98f4e"/>${ice}`;
    const cube = (x, y, r) => `<rect x="${x}" y="${y}" width="22" height="22" rx="3" transform="rotate(${r} ${x + 11} ${y + 11})" fill="#eaf4f6" stroke="${F}" stroke-width="2.200"/>`;
    return `<svg viewBox="0 -12 300 172" role="img" aria-label="Two glasses of iced tea: one gets ice cubes and the other gets a splash of cold water at the same temperature">
      ${g(28, cube(38, 46, -12) + cube(66, 50, 10) + cube(50, 72, 24))}${g(186, '')}<path d="M206 2h30l-4 22h-22Z" fill="#a9c6cf" stroke="${F}" stroke-width="2.500" stroke-linejoin="round" transform="rotate(-28 220 12)"/><path d="M233 20q6 14 4 36" fill="none" stroke="#7fb0c2" stroke-width="5" stroke-linecap="round"/>
      ${T(70, 22, 'ice, 0 °C', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(150, 100, 'or', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(246, 18, '0 °C', 'font-weight="700" font-size="13.5"')}</svg>`;
  },

  heatcurve: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 196" role="img" aria-label="Heating curve of water: the temperature rises, stays at 0 degrees while ice melts, rises, stays at 100 degrees while water boils, and rises again">
    <path d="M52 10V164H432" fill="none" stroke="${F}" stroke-width="3"/><path d="M52 118H92M52 56H176" stroke="${F}" stroke-width="1.500" stroke-dasharray="4 4"/>
    <path d="M56 142L92 118H138L196 56H356L400 26" fill="none" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    ${T(46, 122, '0 °C', 'text-anchor="end" font-weight="700" font-size="13"')}${T(46, 60, '100 °C', 'text-anchor="end" font-weight="700" font-size="13"')}
    ${T(115, 138, 'melting', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(276, 46, 'boiling', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(60, 160, 'ice', 'font-weight="500" font-size="12.5"')}${T(178, 100, 'water', 'font-weight="500" font-size="12.5"')}${T(396, 54, 'steam', 'font-weight="500" font-size="12.5"')}
    ${T(276, 76, 'flat: only the phase changes', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(242, 186, 'heat added (not to scale)', 'text-anchor="middle" font-weight="600" font-size="13"')}</svg>`,

  coldpack: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A hand squeezes a sealed cold pack that has a small water bag inside; it goes from room temperature to cold">
    <rect x="34" y="26" width="176" height="112" rx="16" fill="#a9c6cf" stroke="${F}" stroke-width="3.500"/><rect x="44" y="36" width="156" height="92" rx="10" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="7 6"/><rect x="66" y="58" width="76" height="46" rx="16" fill="${BL}" stroke="${F}" stroke-width="2.800"/>${T(104, 86, 'water', 'text-anchor="middle" font-weight="700" font-size="14"')}
    ${[[58, 48], [84, 46], [116, 46], [150, 52], [168, 70], [158, 92], [174, 108], [148, 116], [118, 116], [86, 116], [60, 114], [184, 90], [180, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="${W}" stroke="${F}" stroke-width="1.500"/>`).join('')}
    <path d="M298 64h-42q-14-10-34-8l-34 4q-9 2-8 9 2 7 11 7l24-1-28 5q-8 2-6 9 2 6 10 5l26-3-22 6q-7 3-5 8 2 5 9 4l30-6q14 2 26-5h43Z" fill="#b98560" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/>
    ${T(122, 18, 'squeeze to start', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(122, 156, '22 °C  →  very cold', 'text-anchor="middle" font-weight="700" font-size="14"')}</svg>`,

  enthalpy2: ({ T, F, C, S, W }) => {
    const g = (x, r, p, k, d, cap, c) => `<path d="M${x} 8V134H${x + 188}" fill="none" stroke="${F}" stroke-width="2.800"/><path d="M${x + 6} ${r}H${x + 54}C${x + 74} ${r} ${x + 74} ${k} ${x + 94} ${k}S${x + 112} ${p} ${x + 132} ${p}H${x + 182}" fill="none" stroke="${C}" stroke-width="3.800"/><path d="M${x + 56} ${r}H${x + 174}" stroke="${F}" stroke-width="1.400" stroke-dasharray="4 4"/>${vArrow(x + 166, r, p + (p > r ? -3 : 3), F, 2.800)}${T(x + 30, r - 8, 'reactants', 'text-anchor="middle" font-weight="600" font-size="12"')}${T(x + 152, p > r ? p + 17 : p - 8, 'products', 'text-anchor="middle" font-weight="600" font-size="12"')}${T(x + 158, (r + p) / 2 + 5, 'ΔH', 'text-anchor="end" font-weight="800" font-size="13.5"')}<rect x="${x}" y="142" width="188" height="40" rx="8" fill="${c}"/>${T(x + 94, 159, d, 'text-anchor="middle" font-weight="800" font-size="14"')}${T(x + 94, 175, cap, 'text-anchor="middle" font-weight="500" font-size="12"')}`;
    return `<svg viewBox="0 0 440 186" role="img" aria-label="Two energy diagrams: in an exothermic reaction the products have less energy and delta H is negative; in an endothermic reaction the products have more energy and delta H is positive">
      ${g(22, 58, 108, 24, 'exothermic: ΔH < 0', 'heat goes out', CR)}${g(244, 104, 52, 22, 'endothermic: ΔH > 0', 'heat comes in', LT)}</svg>`;
  },

  waterfire: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A gas can next to a flame, and a glass of water next to a crossed out flame">
    <path d="M20 58h58l22 18v68H20Z" fill="${RD}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M34 58V44h30v14" fill="none" stroke="${F}" stroke-width="5"/><path d="M84 62l18-16" stroke="${F}" stroke-width="6" stroke-linecap="round"/>${T(58, 110, 'GAS', 'text-anchor="middle" font-weight="800" font-size="16" fill="#ffffff"')}
    <g transform="translate(120 92)"><path d="M0 52q-22-4-20-24 2-14 12-22 0 10 6 12 0-22 14-34 0 16 8 24 8 10 6 22-2 20-26 22Z" fill="#e9973f" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M0 48q-10-4-8-14 4-8 8-14 8 8 9 16 0 10-9 12Z" fill="${YE}"/></g>
    <path d="M160 14V146" stroke="${F}" stroke-width="2" stroke-dasharray="5 5"/><path d="M176 54h54l-7 90h-40Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M180 78h46l-5 62h-36Z" fill="#a9c6cf"/>
    <g transform="translate(262 92)" opacity=".55"><path d="M0 52q-22-4-20-24 2-14 12-22 0 10 6 12 0-22 14-34 0 16 8 24 8 10 6 22-2 20-26 22Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/></g><path d="M236 72L290 142M290 72L236 142" stroke="${F}" stroke-width="5" stroke-linecap="round"/></svg>`,

  bondsteps: ({ T, F, C, S, W }) => {
    const at = (x, y, r, f, s) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${F}" stroke-width="2"/>${T(x, y + 4.500, s, 'text-anchor="middle" font-weight="800" font-size="12"')}`;
    return `<svg viewBox="0 0 440 190" role="img" aria-label="H2 and Br2 go up to separate atoms by absorbing 629 kilojoules, then down to 2 HBr by releasing 732 kilojoules">
      <path d="M10 6V186" stroke="${F}" stroke-width="2.800"/><path d="M4 16l6-10 6 10" fill="none" stroke="${F}" stroke-width="2.800"/>${T(20, 16, 'energy', 'font-weight="600" font-size="12"')}
      <path d="M150 48H298M24 120H130M318 166H424" stroke="${F}" stroke-width="3"/>
      ${at(168, 32, 10, W, 'H')}${at(196, 32, 10, W, 'H')}${at(232, 30, 13, '#d8a27a', 'Br')}${at(270, 30, 13, '#d8a27a', 'Br')}
      ${at(38, 104, 10, W, 'H')}${at(54, 104, 10, W, 'H')}${at(90, 102, 13, '#d8a27a', 'Br')}${at(112, 102, 13, '#d8a27a', 'Br')}${T(77, 138, 'H₂ + Br₂', 'text-anchor="middle" font-weight="700" font-size="13.5"')}
      ${at(334, 150, 10, W, 'H')}${at(352, 148, 13, '#d8a27a', 'Br')}${at(388, 150, 10, W, 'H')}${at(406, 148, 13, '#d8a27a', 'Br')}${T(371, 184, '2 HBr', 'text-anchor="middle" font-weight="700" font-size="13.5"')}
      ${vArrow(140, 118, 52, C, 4)}${T(150, 84, 'break bonds', 'font-weight="700" font-size="13"')}${T(150, 101, '629 kJ in', 'font-weight="500" font-size="12.5"')}
      ${vArrow(308, 52, 162, F, 4)}${T(318, 84, 'form bonds', 'font-weight="700" font-size="13"')}${T(318, 101, '732 kJ out', 'font-weight="500" font-size="12.5"')}
      ${T(214, 146, 'ΔH = 629 − 732', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(214, 165, '= −103 kJ', 'text-anchor="middle" font-weight="800" font-size="15"')}</svg>`;
  },

  sugarfire: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A spoonful of sugar in the middle, with an arrow to a runner and an arrow to a flame">
    <ellipse cx="150" cy="52" rx="30" ry="15" fill="#c5ccc7" stroke="${F}" stroke-width="3"/><path d="M178 48l54-26" stroke="${F}" stroke-width="7" stroke-linecap="round"/><path d="M178 48l54-26" stroke="#c5ccc7" stroke-width="3" stroke-linecap="round"/><path d="M126 50q10-22 24-24 16 2 24 24-24 8-48 0Z" fill="${W}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>${T(150, 88, 'sugar', 'text-anchor="middle" font-weight="700" font-size="14"')}
    <path d="M116 66l-26 20m3-12l-3 12 12-1M184 66l26 20m-3-12l3 12-12-1" fill="none" stroke="${F}" stroke-width="3.500"/>
    <circle cx="58" cy="66" r="10" fill="#b98560" stroke="${F}" stroke-width="2.500"/><path d="M54 78l-8 30 18 10-6 26M48 106l-12 16-20 0M52 84l20 10 12-10M50 86L32 94l-4 14" fill="none" stroke="${F}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(240 98)"><path d="M0 50q-24-4-22-26 2-14 13-22 0 10 7 12 0-22 14-34 0 16 9 25 8 10 6 22-3 21-27 23Z" fill="#e9973f" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M0 46q-10-4-8-14 4-8 8-14 8 8 9 16 0 10-9 12Z" fill="${YE}"/></g></svg>`,

  hesspaths: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 186" role="img" aria-label="Carbon and oxygen can go straight to carbon dioxide, minus 393.5 kilojoules, or in two steps through carbon monoxide, minus 110.5 and minus 283.0 kilojoules">
    <path d="M20 24H420M20 162H420M196 66H420" stroke="${F}" stroke-width="3"/>${T(24, 17, 'C + O₂', 'font-weight="800" font-size="15"')}${T(24, 181, 'CO₂', 'font-weight="800" font-size="15"')}${T(416, 60, 'CO + ½ O₂', 'text-anchor="end" font-weight="800" font-size="14"')}
    ${vArrow(70, 27, 158, C, 4.500)}${T(82, 90, 'one step', 'font-weight="700" font-size="13.5"')}${T(82, 108, '−393.5 kJ', 'font-weight="800" font-size="14.5"')}
    ${vArrow(230, 27, 62, F, 3.800)}${T(242, 50, '−110.5 kJ', 'font-weight="700" font-size="13.5"')}${vArrow(230, 69, 158, F, 3.800)}${T(242, 112, '−283.0 kJ', 'font-weight="700" font-size="13.5"')}
    <rect x="322" y="88" width="106" height="52" rx="8" fill="${LT}"/>${T(375, 109, 'two steps', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(375, 128, '−393.5 kJ', 'text-anchor="middle" font-weight="800" font-size="14"')}</svg>`
});

(window.KITS ||= []).push(

/* ===================== CHEM-14.01 ===================== */
{
  code: `CHEM-14.01`, titleEs: `¿Por qué el metal se siente más frío que la madera?`,
  hook: {
    q: `Why does metal feel colder than wood?`, isNew: false, context: `Everyday`, art: `metalwood`,
    intro: `A door and its handle have been in the same room all night. Touch the wood, then touch the metal. One feels much colder, even though nobody put it in the fridge.`,
    notice: `Touch something metal and something wooden in your room. Write what each one feels like.`,
    wonder: `Write one question you have about hot and cold.`,
    predictQ: `Why does the handle feel colder?`,
    options: [`The metal is at a lower temperature`, `The metal takes heat from your hand faster`, `The wood makes its own heat`],
    leads: `Energy, heat and temperature`
  },
  notes: {
    subtitle: `Heat is not temperature`,
    idea: `Temperature tells how fast particles move on average. Heat is energy on the move, and it always goes from hot to cold.`,
    diagram: { art: `heatflow` },
    law: { title: `Three ideas, three units`, html: `<p style="font-size:13px;margin-top:6px"><b>Temperature:</b> average kinetic energy of the particles (°C, K).<br><b>Heat, q:</b> energy that moves because of a difference in temperature (J).<br><b>Chemical energy:</b> potential energy stored in substances (J).</p><p style="font-size:13px;margin-top:6px;color:var(--forest);font-weight:700">1 cal = 4.184 J<br>1 Cal (food) = 1,000 cal = 4.184 kJ</p>` },
    words: [[`system`, `the part you are studying`], [`surroundings`, `everything else`], [`kinetic energy`, `energy of motion`], [`thermal equilibrium`, `same temperature, no net heat`]],
    example: {
      q: `The label on a granola bar says 200. Calories. How much energy is that in kilojoules?`,
      steps: [`Asked for: energy in kJ.`, `200. Cal, with a capital C: food Calories.`, `Conversion factor: 1 Cal = 4.184 kJ`, `200. × 4.184`, `<b>837 kJ</b>`, `A kJ is smaller than a Cal, so the number has to be bigger. OK.`, `If you read it as cal, you'd be wrong by a factor of 1,000.`]
    },
    watch: `Cold isn't something that moves. Only heat moves, from hot to cold. <span class="tag c">E02</span> A big, warm object can have more thermal energy than a small, hot one. <span class="tag c">E02</span> <b>cal</b> and <b>Cal</b> aren't the same. <span class="tag c">E04</span>`,
    say: [`Heat goes from ___ to ___ because…`, `The system is ___, and it gains / loses energy.`]
  },
  practice: {
    subtitle: `Which way does heat go?`,
    p1: { q: `Convert 50.0 cal to joules. Then finish the sentence.`, fill: `50.0 × ___ = ___ J<br>Heat goes from ___ to ___` },
    p2: { q: `A cup of tea is at 80 °C. A bathtub is full of water at 40 °C. Which one has the higher temperature? Which one has more thermal energy?`, hint: `how many particles are there in each one?` },
    p3: { q: `The first object in each pair is the system.`, table: { head: [`System`, `Surroundings`], rows: [[`coffee, 70 °C`, `hand, 33 °C`], [`ice, 0 °C`, `juice, 22 °C`], [`spoon, 25 °C`, `yogurt, 25 °C`]] }, parts: [`a) Does each system gain heat, lose heat or neither?`, `b) What will happen to each temperature in time?`] },
    transfer: { title: `a blanket for the ice`, q: `Two equal blocks of ice are on a table in a warm room. You wrap one of them in a thick wool blanket. Which one melts first? Explain it.` }
  },
  exit: {
    q1: { q: `You put a hot spoon in cold water. What moves?`, opts: [`Cold, from the water to the spoon`, `Heat, from the spoon to the water`, `Heat, from the water to the spoon`, `Temperature, from the spoon to the water`], because: true },
    q2: { q: `A snack has 100. Cal. In kilojoules, that's…`, opts: [`23.9 kJ`, `0.418 kJ`, `4.18 kJ`, `418 kJ`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue calor de temperatura, identifica sistema y alrededores, y convierte entre calorías, Calorías y joules.`,
    antes: [`Pedir al alumno que tenga cerca algo de metal y algo de madera, a temperatura ambiente.`, `Repasar conversión de unidades (MATH-04).`, `Tener a la mano la etiqueta de un alimento.`],
    demo: `Pide que toque el metal y la madera al mismo tiempo, y que adivine la temperatura de cada uno.`,
    errores: [[`«El metal está más frío.»`, `"They've been in the same room all night. What temperature are they?"`], [`«El frío entra en la mano.»`, `"What leaves your hand?"`], [`«Más caliente es más energía.»`, `"A match or a bathtub: which one warms a room more?"`]],
    A: `Flechas de calor en dibujos con dos temperaturas; nombrar el sistema antes de contestar.`,
    B: `Discutir energía cinética promedio, cantidad de partículas y conductividad.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-14.02 en la misma hora.`,
    codes: [[`E02`, `confundir calor con temperatura`], [`E04`, `leer cal como Cal`], [`E01`, `no identificar el sistema`]]
  },
  key: {
    hook: `<b>B</b>. The wood and the metal are at the same temperature, the temperature of the room. Your hand is warmer than both. Metal conducts heat much better, so it takes energy from your hand faster, and your skin feels that as "cold".`,
    p1: `4.184; 209 J; hot, cold.`,
    p2: `The tea has the higher temperature. The bathtub has more thermal energy: its particles move more slowly on average, but there are thousands of times more of them.`,
    p3: `a) The coffee loses heat; the ice gains heat; the spoon, neither. b) The coffee cools, the ice warms and melts, and the spoon stays the same. Each pair ends up at one temperature.`,
    transfer: `Claim: the block without a blanket melts first. Evidence: the room is warmer than the ice, so heat goes into both blocks. Reasoning: wool conducts heat badly. It doesn't make heat; it only slows it down. That's why it keeps a person warm and also keeps ice cold.`,
    x1: `<b>B</b>: heat goes from hot to cold.`,
    x2: `<b>D</b>: 100. × 4.184 = 418 kJ.`
  }
},

/* ===================== CHEM-14.02 ===================== */
{
  code: `CHEM-14.02`, titleEs: `¿Por qué quema la salsa de la pizza y no la orilla?`,
  hook: {
    q: `Why does pizza sauce burn your mouth when the crust doesn't?`, isNew: true, context: `Food & drinks`, art: `pizzaslice`,
    intro: `The slice has just come out of the oven. You can hold it by the crust with your bare fingers. Then you take a bite, and the sauce burns the roof of your mouth.`,
    notice: `Remember a food that burned your mouth. Write which part of it was the hottest.`,
    wonder: `Write one question you have about foods that stay hot.`,
    predictQ: `They come out of the same oven. What's different about the sauce?`,
    options: [`The oven heats red foods more`, `It isn't in contact with the air`, `It holds more energy at the same temperature`],
    leads: `Specific heat and calorimetry`
  },
  notes: {
    subtitle: `Specific heat and calorimetry`,
    idea: `Each substance needs a different amount of energy to warm up. Water needs a lot, so it heats and cools slowly.`,
    diagram: { art: `calorimeter` },
    law: { title: `The heat equation`, html: `<p style="${LAW}">q = m × c × ΔT</p><p style="font-size:13px">ΔT = T<sub>final</sub> − T<sub>initial</sub></p><p style="font-size:13px;margin-top:6px"><b>c</b>, in J/(g·°C):</p><table><tbody><tr><td>water</td><td>4.18</td><td>iron</td><td>0.449</td></tr><tr><td>aluminum</td><td>0.897</td><td>copper</td><td>0.385</td></tr></tbody></table>` },
    words: [[`specific heat, c`, `energy to warm 1 g by 1 °C`], [`calorimeter`, `insulated cup to measure heat`], [`ΔT`, `change in temperature`], [`insulated`, `lets very little heat through`]],
    example: {
      q: `How much heat does it take to warm 250. g of water for tea from 20.0 °C to 90.0 °C?`,
      steps: [`Asked for: q, in J or kJ.`, `m = 250. g; c = 4.18 J/(g·°C); T goes from 20.0 to 90.0 °C.`, `q = m × c × ΔT`, `ΔT = 70.0 °C; q = 250. × 4.18 × 70.0 = 73,150 J`, `<b>73.2 kJ</b>`, `It warms up, so q is positive. OK.`, `The same mass of copper would need about 11 times less.`]
    },
    watch: `ΔT is always final − initial. If something cools, q is negative: it lost heat. <span class="tag c">E03</span> With c in J/(g·°C), use <b>grams</b>, and the answer comes out in J, not kJ. <span class="tag c">E04</span>`,
    say: [`___ needs more energy because its specific heat…`, `The heat lost by ___ is gained by ___.`]
  },
  practice: {
    subtitle: `How much heat?`,
    p1: { q: `200. g of iron (0.449 J/(g·°C)) go from 25.0 °C to 75.0 °C. How much heat do they absorb?`, fill: `ΔT = ___ − ___ = ___<br>q = ___ × ___ × ___<br>q = ___ J` },
    p2: { q: `50.0 g of a metal absorb 500. J and go from 20.0 °C to 46.0 °C. What is its specific heat? Which metal from your notes could it be?`, hint: `solve q = m × c × ΔT for c.` },
    p3: { q: `A hot metal goes into a foam cup with water:`, table: { head: [`Data`, `Metal`, `Water`], rows: [[`Mass (g)`, `100.0`, `100.0`], [`T initial (°C)`, `100.0`, `20.0`], [`T final (°C)`, `27.8`, `27.8`]] }, parts: [`a) How much heat did the water gain?`, `b) Find c of the metal. Which one is it?`] },
    transfer: { title: `weather by the ocean`, q: `San Francisco is on the coast. Sacramento is about 80 miles inland. In summer, Sacramento is usually much hotter in the afternoon, and its temperature drops much more at night. Explain why the ocean makes a difference.` }
  },
  exit: {
    q1: { q: `The same amount of heat goes into 100 g of water and 100 g of copper. Which one gets hotter?`, opts: [`Copper: its specific heat is lower`, `Water: its specific heat is higher`, `Both the same: equal masses`, `Neither: heat isn't temperature`], because: true },
    q2: { q: `How much heat warms 10.0 g of water by 10.0 °C?`, opts: [`41.8 J`, `100. J`, `418 J`, `4,180 J`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula calor, calor específico o cambio de temperatura con q = mcΔT, y usa un calorímetro para identificar un metal.`,
    antes: [`Repasar despejes de una ecuación con cuatro variables (MATH-03).`, `Tener la tabla de calores específicos a la vista.`, `Opcional: un video de un metal caliente que entra en agua, en un vaso de espuma.`],
    demo: `Muestra el dibujo de la pizza. Pregunta qué partes tienen más agua.`,
    errores: [[`«La salsa salió más caliente del horno.»`, `"If you put a thermometer in both, what would you read?"`], [`«ΔT es siempre positivo.»`, `"The metal went from 100 to 27.8. What is final minus initial?"`], [`«La temperatura final es el promedio.»`, `"Do water and iron need the same energy per degree?"`]],
    A: `Un solo cuerpo, con tabla de cuatro casillas (q, m, c, ΔT). Calcular ΔT primero, por separado.`,
    B: `Dos cuerpos con temperatura final desconocida: igualar calor perdido y ganado, y despejar.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E03`, `ΔT al revés o mal despeje`], [`E04`, `mezclar J con kJ`], [`E02`, `creer que igual masa es igual ΔT`]]
  },
  key: {
    hook: `<b>C</b>. Sauce is mostly water, and water has a high specific heat. At the same temperature, each gram of sauce has much more energy to give to your mouth than a gram of dry, airy crust. It also touches your skin better.`,
    p1: `75.0 − 25.0 = 50.0; 200. × 0.449 × 50.0; 4,490 J.`,
    p2: `c = 500. ÷ (50.0 × 26.0) = 0.385 J/(g·°C). It could be copper.`,
    p3: `a) ΔT = 7.8 °C; q = 100.0 × 4.18 × 7.8 = 3,260 J (3.3 kJ). b) The metal lost 3,260 J with ΔT = 72.2 °C: c = 3,260 ÷ (100.0 × 72.2) = 0.45 J/(g·°C). It's iron.`,
    transfer: `Claim: the ocean keeps the coast from getting very hot or very cold. Evidence: Sacramento has hotter afternoons and a bigger drop at night. Reasoning: water has a high specific heat, so the ocean absorbs a lot of energy by day with little change in temperature, and gives it back slowly. Dry land has a low specific heat, so it warms and cools fast.`,
    x1: `<b>A</b>: copper needs less energy per degree.`,
    x2: `<b>C</b>: 10.0 × 4.18 × 10.0 = 418 J.`,
    note: `En el transfer también vale mencionar la brisa y la niebla del mar, si se conectan con la temperatura del agua.`
  }
},

/* ===================== CHEM-14.03 ===================== */
{
  code: `CHEM-14.03`, titleEs: `¿Por qué enfría más un hielo que el agua helada?`,
  hook: {
    q: `Why does ice cool your drink much more than the same amount of ice-cold water?`, isNew: true, context: `Food & drinks`, art: `icedrink`,
    intro: `Your iced tea is warm. You can add three ice cubes at 0 °C, or the same mass of water, also at 0 °C. Both are equally cold, but only one of them does the job.`,
    notice: `Watch ice in a glass for two minutes. Write what changes and what doesn't.`,
    wonder: `Write one question you have about ice.`,
    predictQ: `Both are at 0 °C. Why does the ice win?`,
    options: [`Melting takes a lot of energy from the drink`, `Ice is colder than 0 °C inside`, `The ice floats, so it cools from the top`],
    leads: `Heating curves and energy of phase changes`
  },
  notes: {
    subtitle: `Heating curves`,
    idea: `During a phase change, the temperature stays the same. The energy goes into pulling particles apart, not into making them faster.`,
    diagram: { art: `heatcurve` },
    law: { title: `Two kinds of steps`, html: `<p style="font-size:13px;margin-top:6px"><b>Slope</b> (temperature changes):</p><p style="${LAW};margin:2px 0 8px">q = m × c × ΔT</p><p style="font-size:13px"><b>Flat part</b> (phase changes):</p><p style="${LAW};margin:2px 0 8px">q = m × ΔH</p><p style="font-size:13px">For water: ΔH<sub>fus</sub> = 334 J/g to melt<br>ΔH<sub>vap</sub> = 2,260 J/g to boil</p>` },
    words: [[`plateau`, `flat part of a graph`], [`heat of fusion`, `energy to melt 1 g`], [`heat of vaporization`, `energy to boil 1 g`], [`slope`, `how steep a line is`]],
    example: {
      q: `How much heat does it take to melt 50.0 g of ice at 0 °C?`,
      steps: [`Asked for: q to melt the ice.`, `m = 50.0 g; it's already at 0 °C; ΔH<sub>fus</sub> = 334 J/g.`, `Phase change, so there's no ΔT: q = m × ΔH<sub>fus</sub>`, `50.0 × 334 = 16,700 J`, `<b>16.7 kJ</b>`, `The unit g cancels and leaves J. OK.`, `The same heat would warm 50 g of water from 0 to 80 °C!`]
    },
    watch: `While water boils, a stronger flame doesn't make it hotter: it only boils away faster. <span class="tag c">E02</span> No ΔT in a flat part, and no ΔH in a slope. <span class="tag c">E06</span> The line shows temperature, not heat. <span class="tag c">E07</span>`,
    say: [`The temperature stays the same because the energy…`, `This part is a slope, so I use…`]
  },
  practice: {
    subtitle: `Slopes and flat parts`,
    p1: { q: `10.0 g of water are at 100 °C. How much heat turns all of it into steam?`, fill: `Slope or flat part? ___<br>q = ___ × ___<br>q = ___ J = ___ kJ` },
    p2: { q: `A pot is on the stove. T = 20 °C at 0 min, 52 °C at 2 min, 84 °C at 4 min, and 100 °C from 5 to 8 min. How fast does it warm up? What happens after minute 5?`, hint: `the burner never went off.` },
    p3: { q: `You take 20.0 g of ice at 0 °C all the way to steam at 100 °C.`, table: { head: [`Step`, hw(`Work`, 250), hw(`q (J)`, 110)], rows: [[`Melt the ice`, ``, ``], [`Warm the water to 100 °C`, ``, ``], [`Boil the water`, ``, ``], [`Total`, ``, ``]] }, parts: [] },
    transfer: { title: `careful with the steam`, q: `Steam at 100 °C burns much worse than water at 100 °C. Compare the energy that 1.0 g of each one gives to your skin as it cools to 37 °C.`, cols: [[`1.0 g of water`, `From 100 to 37 °C`], [`1.0 g of steam`, `It turns into water first`], [`In the kitchen`, `How should you lift a lid?`]] }
  },
  exit: {
    q1: { q: `While ice melts at 0 °C, its temperature…`, opts: [`goes up slowly`, `stays the same`, `goes down`, `goes up fast`], inline: true, because: true },
    q2: { q: `Which one takes the most energy for 1 g of water?`, opts: [`Warming it from 0 to 100 °C`, `Melting it at 0 °C`, `Warming it from 20 to 30 °C`, `Boiling it at 100 °C`] }
  },
  guide: {
    objetivo: `El alumno lee una curva de calentamiento y calcula la energía de cada tramo; en Honors, suma varios tramos.`,
    antes: [`Repasar cambios de fase (CHEM-08.04) y q = mcΔT (CHEM-14.02).`, `Tener la curva de calentamiento del agua en pantalla.`, `Opcional: un vaso con hielo y un termómetro de cocina.`],
    demo: `Muestra los dos vasos. Pregunta cuál elegiría el alumno y qué le pasa al hielo mientras enfría.`,
    errores: [[`«Mientras hierve, sigue subiendo.»`, `"What does the graph say from minute 5 to 8?"`], [`«Si no cambia la temperatura, no entra energía.»`, `"Is the burner still on? Where does the energy go?"`], [`«Uso mcΔT para todo.»`, `"What is ΔT while the ice melts?"`]],
    A: `Leer la gráfica: señalar pendientes y mesetas, y elegir la ecuación antes de calcular.`,
    B: `Varios tramos, con hielo bajo cero, y pasar entre J/g y kJ/mol.`,
    nota: `Practice 3 (varios tramos) es de nivel Honors; con otros alumnos, haz juntos los dos primeros renglones.`,
    codes: [[`E02`, `creer que T sube durante el cambio`], [`E06`, `usar mcΔT en una meseta`], [`E07`, `leer mal la curva`]]
  },
  key: {
    hook: `<b>A</b>. To melt, each gram of ice takes 334 J from the drink, and it's still at 0 °C. Only then does it start to warm up. Cold water skips that step, so it cools the drink much less.`,
    p1: `Flat part; 10.0 × 2,260; 22,600 J = 22.6 kJ.`,
    p2: `It warms up 16 °C each minute. From minute 5 on, the water boils: the energy goes into turning liquid into gas, and the temperature stays at 100 °C.`,
    p3: `Melt: 20.0 × 334 = 6,680 J. Warm: 20.0 × 4.18 × 100. = 8,360 J. Boil: 20.0 × 2,260 = 45,200 J. Total: 60,240 J, about 60.2 kJ.`,
    transfer: `Water: 1.0 × 4.18 × 63 = 263 J. Steam: 2,260 + 263 = 2,523 J, almost 10 times as much. In the kitchen: open the lid away from you, so the steam comes out on the other side.`,
    x1: `<b>B</b>: the energy goes into the phase change.`,
    x2: `<b>D</b>: 2,260 J, against 418, 334 and 41.8 J.`,
    note: `Los datos de Practice 2 son los del ejemplo del punto 2.6 del documento maestro. En el transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== CHEM-14.04 ===================== */
{
  code: `CHEM-14.04`, titleEs: `¿Cómo se enfría una compresa instantánea?`,
  hook: {
    q: `How does an instant cold pack get cold without a freezer?`, isNew: true, context: `Sports`, art: `coldpack`,
    intro: `It has been in the first-aid kit for a year, at room temperature. Someone twists an ankle. The coach squeezes the pack, something pops inside, and in seconds it's very cold.`,
    notice: `Look at a cold pack or a picture of one. Write what you think is inside.`,
    wonder: `Write one question you have about cold packs.`,
    predictQ: `Where does the "cold" come from?`,
    options: [`It was stored inside at the factory`, `A cold gas is released`, `Something dissolves and absorbs heat`],
    leads: `Enthalpy and thermochemical equations`
  },
  notes: {
    subtitle: `Enthalpy, ΔH`,
    idea: `ΔH tells how much heat a reaction gives off or takes in. Negative: heat goes out. Positive: heat comes in.`,
    diagram: { art: `enthalpy2` },
    law: { title: `Thermochemical equation`, html: `<p style="font:700 13.500px/1.500 var(--h);color:var(--forest);margin:8px 0">CH₄ + 2 O₂ → CO₂ + 2 H₂O&nbsp; ΔH = −890 kJ</p><p style="font-size:13px">It means: 890 kJ are released for each <b>1 mol of CH₄</b>, or for each <b>2 mol of O₂</b>.</p><p style="font-size:13px;margin-top:6px">Twice the moles, twice the heat.<br>Backward reaction: change the sign.</p>` },
    words: [[`enthalpy, H`, `heat content at constant pressure`], [`exothermic`, `releases heat, ΔH < 0`], [`endothermic`, `absorbs heat, ΔH > 0`], [`thermochemical equation`, `balanced equation with its ΔH`]],
    example: {
      q: `How much heat is released when 8.02 g of methane, CH₄ (16.05 g/mol), burn?`,
      steps: [`Asked for: heat released, in kJ.`, `8.02 g of CH₄; ΔH = −890 kJ for 1 mol of CH₄.`, `Grams → moles → kJ`, `8.02 ÷ 16.05 = 0.500 mol; 0.500 × 890`, `<b>445 kJ released</b> (q = −445 kJ)`, `Half a mole gives half of 890. OK.`, `It can bring more than a liter of tap water to a boil.`]
    },
    watch: `The minus sign doesn't mean "negative energy". It says that heat <b>leaves</b> the system. <span class="tag c">E02</span> ΔH goes with the coefficients: check how many moles it's for. <span class="tag c">E01</span>`,
    say: [`ΔH is negative, so the reaction…`, `For every ___ mol of ___, ___ kJ are…`]
  },
  practice: {
    subtitle: `Reading ΔH`,
    p1: { q: `When ammonium nitrate dissolves in water, ΔH = +25.7 kJ/mol.`, fill: `The sign + means: ___<br>Heat goes from ___ to ___<br>The water feels ___` },
    p2: { q: `2 H₂ + O₂ → 2 H₂O&nbsp; ΔH = −572 kJ. How much heat is released when 1.00 mol of H₂ burns?`, hint: `how many moles of H₂ are in the equation?` },
    p3: { q: `Energy from three diagrams:`, table: { head: [`Reaction`, `Reactants (kJ)`, `Products (kJ)`], rows: [[`1`, `120`, `45`], [`2`, `60`, `150`], [`3`, `200`, `20`]] }, parts: [`a) Find ΔH (products − reactants) for each one.`, `b) Which are exothermic? Which releases the most?`] },
    transfer: { title: `how cold does it get?`, q: `A cold pack has 80.0 g of ammonium nitrate (80.06 g/mol) and 200. g of water. ΔH = +25.7 kJ/mol. Treat the solution as 280. g with c = 4.18 J/(g·°C).`, cols: [[`Moles`, `From grams`], [`Heat absorbed`, `In kJ and in J`], [`Drop in temperature`, `ΔT = q ÷ (m × c)`]] }
  },
  exit: {
    q1: { q: `CaCO₃ → CaO + CO₂&nbsp; ΔH = +178 kJ. This reaction…`, opts: [`releases 178 kJ`, `is exothermic`, `needs no energy`, `absorbs 178 kJ`], inline: true, because: true },
    q2: { q: `N₂ + 3 H₂ → 2 NH₃&nbsp; ΔH = −92 kJ. What is ΔH to make 4 mol of NH₃?`, opts: [`−184 kJ`, `−92 kJ`, `−46 kJ`, `+184 kJ`], inline: true }
  },
  guide: {
    objetivo: `El alumno interpreta el signo de ΔH, lee diagramas de energía y calcula el calor de una reacción a partir de moles o gramos.`,
    antes: [`Tener la foto de una compresa instantánea. No se abre: el contenido irrita y no debe tocarse ni ingerirse.`, `Repasar gramos a moles (CHEM-09.03) y razones molares (CHEM-12.01).`, `Recordar CHEM-10.07: romper y formar enlaces.`],
    demo: `Muestra la foto o un video de una compresa que se activa. Pide una predicción antes de decir qué contiene.`,
    errores: [[`«El frío estaba guardado.»`, `"Was it cold in the first-aid kit?"`], [`«ΔH negativo es que se enfría.»`, `"If heat leaves the system, what do your hands feel?"`], [`«−572 kJ es por mol.»`, `"How many moles of H₂ does that equation burn?"`]],
    A: `Signo y dirección primero, con flechas: ¿el calor sale o entra? Después, regla de tres con un solo dato.`,
    B: `Gramos a kJ en un renglón, y combinar ΔH con q = mcΔT como en el transfer.`,
    codes: [[`E02`, `interpretar mal el signo de ΔH`], [`E01`, `no ver a cuántos moles corresponde ΔH`], [`E04`, `mezclar kJ con J`]]
  },
  key: {
    hook: `<b>C</b>. The pack has a bag of water and a solid, often a nitrate salt or urea. Squeezing breaks the bag, and the solid dissolves. That process is endothermic: it takes heat from the water, from the pack and from your skin.`,
    p1: `The process absorbs heat; the water, the solid that dissolves; cold.`,
    p2: `572 ÷ 2 = 286 kJ.`,
    p3: `a) −75 kJ; +90 kJ; −180 kJ. b) 1 and 3 are exothermic; 3 releases the most, 180 kJ.`,
    transfer: `Moles: 80.0 ÷ 80.06 = 0.999 mol. Heat absorbed: 0.999 × 25.7 = 25.7 kJ = 25,700 J. Drop in temperature: 25,700 ÷ (280. × 4.18) = 22.0 °C. From 22 °C, it would get to about 0 °C.`,
    x1: `<b>D</b>: ΔH is positive, so it absorbs heat.`,
    x2: `<b>A</b>: twice the moles, 2 × (−92) = −184 kJ.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Muchas compresas actuales usan urea u otra sal; el cálculo es el mismo con otro ΔH.`
  }
},

/* ===================== CHEM-14.05 ===================== */
{
  code: `CHEM-14.05`, titleEs: `¿Por qué arde la gasolina y no el agua?`,
  hook: {
    q: `Gasoline burns. Why doesn't water?`, isNew: true, context: `Everyday`, art: `waterfire`,
    intro: `Both are clear liquids, and both have hydrogen in them. Hydrogen gas burns very well. But one of these liquids runs a car, and firefighters use the other to put out fires.`,
    notice: `Make a list of three things that burn and three that don't.`,
    wonder: `Write one question you have about what can burn.`,
    predictQ: `Why can't you burn water?`,
    options: [`It's always too cold`, `Its hydrogen has already burned`, `It has no energy in its particles`],
    leads: `Bond energies`
  },
  notes: {
    subtitle: `ΔH from bond energies`,
    idea: `To estimate ΔH, add the energy of all the bonds you break and subtract the energy of all the bonds you form.`,
    diagram: { art: `bondsteps` },
    law: { title: `Broken − formed`, html: `<p style="${LAW}">ΔH = Σ broken − Σ formed</p><table><thead><tr><th>Bond</th><th>kJ/mol</th><th>Bond</th><th>kJ/mol</th></tr></thead><tbody><tr><td>H–H</td><td>436</td><td>C–H</td><td>413</td></tr><tr><td>Cl–Cl</td><td>243</td><td>C–C</td><td>347</td></tr><tr><td>Br–Br</td><td>193</td><td>C=C</td><td>614</td></tr><tr><td>H–Br</td><td>366</td><td>C–Cl</td><td>339</td></tr></tbody></table>` },
    words: [[`bond energy`, `energy to break 1 mol of bonds`], [`Σ (sigma)`, `"add them all up"`], [`estimate`, `a value that is close, not exact`], [`stable`, `hard to change; low energy`]],
    example: {
      q: `Estimate ΔH for C₂H₄ + H₂ → C₂H₆.`,
      steps: [`Asked for: ΔH, in kJ.`, `Broken: 1 C=C, 1 H–H. Formed: 1 C–C, 2 C–H.`, `ΔH = Σ broken − Σ formed`, `(614 + 436) − (347 + 2 × 413) = 1,050 − 1,173`, `<b>−123 kJ</b>`, `Four C–H bonds don't change, so they can be left out.`, `The measured value is −137 kJ: a good estimate.`]
    },
    watch: `It's broken − formed, <b>not</b> products − reactants. <span class="tag c">E06</span> Draw the structures to count bonds: H₂O has two O–H, and 2 H₂O have four. <span class="tag c">E05</span> Breaking bonds never releases energy. <span class="tag c">E02</span>`,
    say: [`I need to break ___ bonds and form ___.`, `More energy comes out than goes in, so ΔH is…`]
  },
  practice: {
    subtitle: `Count the bonds`,
    p1: { q: `H₂ + Br₂ → 2 HBr. Use the table in your notes.`, fill: `Broken: 436 + ___ = ___<br>Formed: 2 × ___ = ___<br>ΔH = ___ − ___ = ___ kJ` },
    p2: { q: `CH₄ + Cl₂ → CH₃Cl + HCl. Estimate ΔH. (H–Cl: 432 kJ/mol)`, hint: `only one C–H bond breaks.` },
    p3: { q: `N₂ + O₂ → 2 NO, in kJ/mol:`, table: { head: [`Bond`, `Energy`], rows: [[`N≡N`, `941`], [`O=O`, `495`], [`N=O in NO`, `607`]] }, parts: [`a) Estimate ΔH.`, `b) Why does air form NO in lightning or in a hot engine, but not in your room?`] },
    transfer: { title: `a car that drips water`, q: `Some cars run on hydrogen: 2 H₂ + O₂ → 2 H₂O. Use O=O 495 and O–H 467 kJ/mol. Remember: H₂ is 2.02 g/mol.`, cols: [[`Broken and formed`, `In kJ`], [`ΔH`, `For 1 mol of H₂`], [`For 1.00 kg of H₂`, `How many kJ?`]] }
  },
  exit: {
    q1: { q: `A reaction breaks bonds worth 1,200 kJ and forms bonds worth 1,500 kJ. ΔH is…`, opts: [`+300 kJ`, `+2,700 kJ`, `−300 kJ`, `−2,700 kJ`], inline: true, because: true },
    q2: { q: `How many O–H bonds are there in 2 H₂O?`, opts: [`2`, `4`, `1`, `6`], inline: true }
  },
  guide: {
    objetivo: `El alumno estima ΔH contando los enlaces que se rompen y los que se forman, y explica por qué el resultado es aproximado.`,
    antes: [`Repasar estructuras de Lewis (CHEM-07.02) y energía de enlace (CHEM-10.07).`, `Tener papel para dibujar cada molécula con sus enlaces.`, `Tener la tabla de energías de enlace que use su escuela: los valores cambian un poco.`],
    demo: `Muestra el dibujo. Pregunta qué producto deja el hidrógeno cuando se quema.`,
    errores: [[`«El agua no arde porque está mojada.»`, `"What is left after hydrogen burns?"`], [`«Productos menos reactivos.»`, `"What do we do first: break or form?"`], [`«El agua tiene un enlace O–H.»`, `"Draw it. How many lines are there?"`]],
    A: `Dibujar y tachar enlaces rotos con un color y contar los formados con otro, antes de sumar.`,
    B: `Combustiones completas y hallar una energía de enlace desconocida a partir de ΔH.`,
    codes: [[`E05`, `contar mal los enlaces`], [`E06`, `usar productos − reactivos`], [`E02`, `creer que romper libera energía`]]
  },
  key: {
    hook: `<b>B</b>. Water is what's left after hydrogen burns. Its O–H bonds are very strong, so breaking them takes more energy than you could get back. Gasoline has C–H and C–C bonds that can still become CO₂ and H₂O, and that change releases a lot of energy.`,
    p1: `193, 629; 366, 732; 629 − 732 = −103 kJ.`,
    p2: `Broken: 413 + 243 = 656. Formed: 339 + 432 = 771. ΔH = −115 kJ.`,
    p3: `a) (941 + 495) − 2 × 607 = +222 kJ. b) It's endothermic, and the triple bond in N₂ is very strong. Only lightning or a very hot engine gives enough energy to break it.`,
    transfer: `Broken: 2 × 436 + 495 = 1,367 kJ. Formed: 4 × 467 = 1,868 kJ. ΔH: 1,367 − 1,868 = −501 kJ for 2 mol of H₂, so −251 kJ for 1 mol. For 1.00 kg: 1,000 ÷ 2.02 = 495 mol, about 124,000 kJ.`,
    x1: `<b>C</b>: 1,200 − 1,500 = −300 kJ.`,
    x2: `<b>B</b>: two in each molecule.`,
    note: `Los valores medidos son −137 kJ (ejemplo) y +181 kJ (Practice 3). En el transfer se acepta −250 kJ por mol de H₂ y un total entre 123,000 y 125,000 kJ, según el redondeo.`
  }
},

/* ===================== CHEM-14.06 ===================== */
{
  code: `CHEM-14.06`, titleEs: `¿Da la misma energía el azúcar en el cuerpo que en el fuego?`,
  hook: {
    q: `Does your body get as much energy from sugar as a fire does?`, isNew: true, context: `Health`, art: `sugarfire`,
    intro: `A spoonful of sugar can burn in seconds, with a bright flame. Your cells use up the same spoonful in hours, at 37 °C, in dozens of small steps and with no flame.`,
    notice: `Find the Calories and the grams of sugar on a food label. Write both numbers.`,
    wonder: `Write one question you have about how your body uses food.`,
    predictQ: `Both end in CO₂ and H₂O. Which way releases more energy?`,
    options: [`Both release the same`, `The fire: it's much hotter`, `The body: it has more steps`],
    leads: `Hess's law and enthalpies of formation`
  },
  notes: {
    subtitle: `Hess's law`,
    idea: `ΔH depends only on where you start and where you end, not on the path. So you can add up steps to find a ΔH that is hard to measure.`,
    diagram: { art: `hesspaths` },
    law: { title: `Two ways to find ΔH`, html: `<p style="font-size:13px;margin-top:6px"><b>1. Add steps.</b> Reverse a step: change its sign. Multiply a step: multiply its ΔH.</p><p style="font-size:13px;margin-top:6px"><b>2. Enthalpies of formation:</b></p><p style="font:700 13px/1.400 var(--h);color:var(--forest);margin:4px 0">ΔH<sub>rxn</sub> = Σ ΔH<sub>f</sub>°(products) − Σ ΔH<sub>f</sub>°(reactants)</p><p style="font-size:12.500px">In kJ/mol: CO₂ −393.5 · H₂O(l) −285.8 · CH₄ −74.8 · C₃H₈ −103.8. Elements such as O₂ or H₂: 0.</p>` },
    words: [[`enthalpy of formation`, `ΔH to make 1 mol from elements`], [`standard, °`, `at 1 atm, usually 25 °C`], [`state function`, `doesn't depend on the path`], [`overall reaction`, `the sum of all the steps`]],
    example: {
      q: `Use enthalpies of formation to find ΔH for CH₄ + 2 O₂ → CO₂ + 2 H₂O(l).`,
      steps: [`Asked for: ΔH<sub>rxn</sub>.`, `CO₂ −393.5; H₂O(l) −285.8; CH₄ −74.8; O₂ 0.`, `Σ products − Σ reactants, each times its coefficient.`, `[−393.5 + 2(−285.8)] − [−74.8 + 0] = −965.1 + 74.8`, `<b>−890.3 kJ</b>`, `It's a combustion, so it has to be negative. OK.`, `It's the −890 kJ you used in CHEM-14.04.`]
    },
    watch: `Here it <b>is</b> products − reactants. With bond energies, it's broken − formed. <span class="tag c">E06</span> Subtracting a negative means adding. <span class="tag c">E03</span> Don't forget the coefficients. <span class="tag c">E08</span>`,
    say: [`I reverse this step, so its ΔH…`, `The path doesn't matter because…`]
  },
  practice: {
    subtitle: `Adding up the steps`,
    p1: { q: `C + O₂ → CO₂ is −393.5 kJ. CO + ½ O₂ → CO₂ is −283.0 kJ. Find ΔH for C + ½ O₂ → CO.`, fill: `Which step do you reverse? ___<br>Its new ΔH: ___ kJ<br>Sum: −393.5 + ___ = ___ kJ` },
    p2: { q: `Find ΔH for the propane in a grill: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(l).`, hint: `use the values in your notes and their coefficients.` },
    p3: { q: `C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O(l)`, table: { head: [`Substance`, `ΔH<sub>f</sub>° (kJ/mol)`], rows: [[`C₆H₁₂O₆`, `−1,273.3`], [`O₂`, `0`], [`CO₂`, `−393.5`], [`H₂O(l)`, `−285.8`]] }, parts: [`a) Find ΔH for 1 mol of glucose (180.18 g).`, `b) How many kJ is that per gram? Food labels use about 17.`] },
    transfer: { title: `is a diamond forever?`, q: `Nobody can wait to see a diamond turn into graphite. But both burn: C(diamond) + O₂ → CO₂ is −395.4 kJ, and C(graphite) + O₂ → CO₂ is −393.5 kJ.`, cols: [[`Set it up`, `Which step do you reverse?`], [`ΔH`, `Diamond → graphite`], [`What it means`, `Should you worry about a ring?`]] }
  },
  exit: {
    q1: { q: `A → B has ΔH = +50 kJ. What is ΔH for B → A?`, opts: [`+50 kJ`, `0 kJ`, `+100 kJ`, `−50 kJ`], inline: true, because: true },
    q2: { q: `The enthalpy of formation of O₂ gas is…`, opts: [`0 kJ/mol`, `−393.5 kJ/mol`, `495 kJ/mol`, `−285.8 kJ/mol`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula ΔH sumando pasos con la ley de Hess y con entalpías estándar de formación.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar signo de ΔH y ecuaciones termoquímicas (CHEM-14.04).`, `Repasar suma y resta de números negativos (MATH-01).`],
    demo: `Muestra el dibujo. Pregunta en qué se convierte el azúcar en los dos casos.`,
    errores: [[`«El fuego da más porque está más caliente.»`, `"Do both ways start and end with the same substances?"`], [`«−(−74.8) es −74.8.»`, `"What does subtracting a debt do?"`], [`«O₂ también tiene un valor.»`, `"What does it take to form O₂ from O₂?"`]],
    A: `Tarjetas con cada paso: voltear una tarjeta cambia el signo. Tachar lo que se repite en los dos lados.`,
    B: `Tres pasos con multiplicación e inversión, y comparar el resultado con el de energías de enlace.`,
    codes: [[`E03`, `errores con signos negativos`], [`E06`, `confundir los dos métodos`], [`E08`, `olvidar coeficientes`]]
  },
  key: {
    hook: `<b>A</b>. Both start with sugar and oxygen and end with CO₂ and water, so ΔH is the same: that's Hess's law. The difference is that your body releases it in small steps and stores part of it to move and to work, instead of losing it all as heat.`,
    p1: `The second one; +283.0; +283.0, −110.5 kJ.`,
    p2: `[3(−393.5) + 4(−285.8)] − [−103.8] = −2,323.7 + 103.8 = −2,219.9 kJ.`,
    p3: `a) [6(−393.5) + 6(−285.8)] − [−1,273.3] = −4,075.8 + 1,273.3 = −2,802.5 kJ. b) 2,802.5 ÷ 180.18 = 15.6 kJ per gram, close to 17. The label uses one average for all carbohydrates.`,
    transfer: `Set it up: keep the diamond step and reverse the graphite step (+393.5). ΔH: −395.4 + 393.5 = −1.9 kJ. What it means: graphite is slightly more stable, so diamond could change. But at room temperature it's so slow that you'd never see it. ΔH doesn't tell how fast a reaction goes.`,
    x1: `<b>D</b>: reverse the reaction, change the sign.`,
    x2: `<b>A</b>: it's an element in its normal form.`,
    note: `En este transfer se califica un punto por columna correcta y uno por el signo.`
  }
}
);
}
