/* Forth: kits v1.0, unidad CHEM-11 Solutions. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js).
   CHEM-11.03 es el kit de la soda del prototipo (forth-materiales-v0.1.html, antes CHEM-GS-01). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', OX = '#c97f6a', BL = '#7fa9b8', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', SA = '#b9c4ad';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const wide = n => `<span class="blank" style="min-width:${n}px"></span>`;
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,20vw)">${s}</span>`;
const dot = (x, y, r, f, s = FO, w = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const ion = (x, y, r, f, s) => `${dot(x, y, r, f)}<text x="${x}" y="${(y + r * .38).toFixed(1)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${(r * 1.2).toFixed(1)}" font-weight="800" fill="${DK}">${s}</text>`;
// Agua con el oxígeno en (x, y) y los hidrógenos hacia el ángulo a (grados)
const wat = (x, y, a, r = 7) => [a - 52, a + 52].map(t => dot((x + Math.cos(t * Math.PI / 180) * r * 1.15).toFixed(1), (y + Math.sin(t * Math.PI / 180) * r * 1.15).toFixed(1), (r * .58).toFixed(1), '#ffffff', FO, 1.3)).join('') + dot(x, y, r, OX, FO, 1.3);

window.ART = Object.assign(window.ART || {}, {
  fogbeam: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A car at night with bright headlight beams visible in the fog">
    <rect x="6" y="6" width="288" height="148" rx="10" fill="#34463f"/><path d="M104 96L288 58V138L104 108Z" fill="#f3e3a6" fill-opacity=".55"/>
    <g stroke="#dfe8e6" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"><path d="M150 36H262M126 52H196M222 72H284M170 92H250M206 116H280M140 128H190M40 30H96"/></g>
    <path d="M12 128H292" stroke="#dfe8e6" stroke-width="3"/><path d="M16 116V92q0-6 8-8l8-20q2-6 10-6h32q6 0 10 6l10 18 10 4q6 2 6 8v22Z" fill="${C}" stroke="#172820" stroke-width="3" stroke-linejoin="round"/><path d="M36 82l6-14h14v14ZM62 68h10l8 14H62Z" fill="#dfe8e6"/>
    <circle cx="38" cy="118" r="11" fill="#172820"/><circle cx="38" cy="118" r="4.500" fill="${S}"/><circle cx="88" cy="118" r="11" fill="#172820"/><circle cx="88" cy="118" r="4.500" fill="${S}"/><circle cx="106" cy="100" r="5" fill="#fff6cf"/></svg>`,

  mixtures: ({ T, F, C, S, W }) => {
    const jar = (x, inner, beam, n, a, b) => `<rect x="${x}" y="20" width="96" height="86" fill="${WA}"/>${beam}${inner}<path d="M${x} 10V106H${x + 96}V10" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${T(x + 48, 126, n, 'text-anchor="middle" font-weight="700" font-size="14"')}${T(x + 48, 143, a, 'text-anchor="middle" font-weight="500" font-size="12"')}${T(x + 48, 159, b, 'text-anchor="middle" font-weight="500" font-size="12"')}`;
    const pts = (x, n, r, f, s0) => { let s = s0, g = ''; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) g += dot((x + 9 + rnd() * 78).toFixed(1), (28 + rnd() * 70).toFixed(1), r, f, F, r > 2 ? 1 : 0); return g; };
    const inb = x => `<path d="M${x - 22} 58H${x}" stroke="#d9a62e" stroke-width="7"/>`, out = x => `<path d="M${x + 96} 58h20" stroke="#d9a62e" stroke-width="7"/>`;
    return `<svg viewBox="0 0 440 166" role="img" aria-label="A light beam passes invisibly through a solution, becomes visible in a colloid, and is blocked by a suspension whose particles settle">
      ${jar(28, pts(28, 34, 1.7, F, 11), inb(28) + out(28), 'solution', 'salt water', 'beam not visible')}
      ${jar(176, pts(176, 26, 3.4, W, 29), inb(176) + `<path d="M176 53H272V63H176Z" fill="#f0c85a" fill-opacity=".85"/>` + out(176), 'colloid', 'milk, fog', 'beam visible')}
      ${jar(324, [[338, 98], [350, 100], [363, 97], [376, 100], [389, 98], [402, 100], [411, 97], [344, 90], [370, 90], [396, 90], [356, 70], [388, 60], [340, 48]].map(([x, y]) => dot(x, y, 5.5, CL, F, 1.2)).join(''), inb(324), 'suspension', 'muddy water', 'settles')}</svg>`;
  },

  teasugar: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A cup of tea with a spoon and three sugar cubes next to it">
    <ellipse cx="112" cy="142" rx="88" ry="10" fill="#dfe8e6" stroke="${F}" stroke-width="2.500"/><path d="M176 74q34-4 32 20-2 22-42 20" fill="none" stroke="${F}" stroke-width="8"/><path d="M46 58H180q0 62-34 80H80Q46 120 46 58Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/>
    <ellipse cx="113" cy="58" rx="67" ry="14" fill="#b5713a" stroke="${F}" stroke-width="3"/><path d="M122 60L160 8" stroke="#8d9a94" stroke-width="6" stroke-linecap="round"/><path d="M84 34c-6-6 6-10 0-18M104 32c-6-6 6-10 0-18" fill="none" stroke="${F}" stroke-width="2.500" stroke-linecap="round"/>
    ${[[222, 118], [252, 118], [237, 92]].map(([x, y]) => `<path d="M${x} ${y}h26v26h-26Z" fill="${W}" stroke="${F}" stroke-width="2.500"/><path d="M${x} ${y}l8-7h26l-8 7ZM${x + 26} ${y}l8-7v26l-8 7Z" fill="#e9e4da" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>`).join('')}</svg>`,

  dissolving: ({ T, F, C, S, W }) => {
    let cry = ''; for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { if (r === 0 && k > 2) continue; cry += (r + k) % 2 ? ion(30 + k * 26, 44 + r * 26, 12.5, S, '−') : ion(30 + k * 26, 44 + r * 26, 12.5, CL, '+'); }
    const rad = (cx, cy, sgn, f, s) => [0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180, x = cx + Math.cos(t) * 28, y = cy + Math.sin(t) * 28; return wat(+x.toFixed(1), +y.toFixed(1), sgn > 0 ? a : a + 180, 7.5); }).join('') + ion(cx, cy, 13, f, s);
    return `<svg viewBox="0 0 440 178" role="img" aria-label="A salt crystal in water: water molecules pull ions away. The oxygen side faces the positive ion and the hydrogen side faces the negative ion">
      <rect x="2" y="2" width="436" height="140" rx="10" fill="${WA}"/>${cry}${wat(134, 26, 0, 7.5)}${wat(140, 62, 200, 7.5)}${wat(136, 100, 180, 7.5)}
      <path d="M160 72h42m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/>${rad(262, 72, 1, CL, '+')}${rad(378, 72, -1, S, '−')}
      ${T(69, 164, 'NaCl crystal', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(256, 164, 'O side faces Na⁺', 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(380, 164, 'H side faces Cl⁻', 'text-anchor="middle" font-weight="700" font-size="12.5"')}</svg>`;
  },

  // Del prototipo v0.1
  soda: ({ T, F, C, S, W, I }) => `<svg viewBox="-20 0 240 260" role="img" aria-label="An open bottle of soda with bubbles">
    <path d="M45 130H155V236Q155 252 139 252H61Q45 252 45 236Z" fill="${C}"/><path d="M82 52H118V80C118 96 155 104 155 128V236Q155 252 139 252H61Q45 252 45 236V128C45 104 82 96 82 80Z" fill="none" stroke="${F}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="76" y="46" width="48" height="9" rx="2" fill="${F}"/><rect x="132" y="10" width="38" height="14" rx="3" fill="${F}" transform="rotate(28 151 17)"/><rect x="47" y="168" width="106" height="40" fill="${IV}"/>${T(100, 196, 'SODA', 'text-anchor="middle" font-weight="800" font-size="20"')}
    <g fill="${IV}">${[[62, 146, 4], [84, 140, 3], [112, 150, 5], [138, 143, 3.5], [70, 226, 5], [96, 236, 3], [122, 222, 4], [142, 236, 3], [58, 244, 2.5], [100, 118, 4], [92, 98, 3], [106, 82, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <g fill="none" stroke="${F}" stroke-width="3"><circle cx="96" cy="34" r="5"/><circle cx="110" cy="20" r="4"/><circle cx="86" cy="12" r="6"/><circle cx="118" cy="40" r="3"/></g></svg>`,

  sodapair: ({ T, F, C, S, W }) => {
    const bot = x => `<path d="M${x + 30} 36h40V56c0 12 30 18 30 34v86q0 12-12 12H${x + 12}q-12 0-12-12V90c0-16 30-22 30-34Z" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M${x} 104h100v72q0 12-12 12H${x + 12}q-12 0-12-12Z" fill="${C}" fill-opacity=".3"/>`;
    const p = a => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${F}"/>`).join('');
    return `<svg viewBox="0 0 400 236" role="img" aria-label="A sealed bottle with high CO2 pressure and many dissolved CO2 molecules, next to an open bottle where CO2 escapes as bubbles">
      ${bot(20)}<rect x="44" y="26" width="52" height="12" rx="2" fill="${F}"/>${p([[36, 96], [52, 90], [70, 96], [88, 90], [104, 96], [66, 74], [76, 60], [32, 118], [50, 126], [72, 116], [94, 124], [110, 114], [38, 146], [60, 152], [82, 142], [104, 150], [46, 172], [70, 176], [94, 170], [112, 176]])}
      ${T(70, 16, 'Sealed', 'text-anchor="middle" font-weight="700" font-size="15"')}${T(70, 212, 'High pressure:', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(70, 230, 'lots of CO₂ dissolved', 'text-anchor="middle" font-weight="500" font-size="14"')}
      <path d="M142 112h44m-10-9l12 9-12 9" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${T(164, 94, 'open it', 'text-anchor="middle" font-weight="500" font-size="13"')}
      ${bot(220)}${p([[242, 150], [296, 166], [266, 176], [304, 124]])}${[[260, 132, 6], [272, 110, 5], [268, 82, 5], [276, 54, 5], [264, 24, 5], [284, 10, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${F}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.400" fill="${F}"/>`).join('')}
      ${T(270, 212, 'Low pressure:', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(270, 230, 'CO₂ escapes as bubbles', 'text-anchor="middle" font-weight="500" font-size="14"')}
      ${p([[346, 100]])}${T(355, 105, '= CO₂', 'font-weight="500" font-size="14"')}${T(338, 126, 'not to scale', 'font-weight="500" font-size="11"')}</svg>`;
  },

  seathirst: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A small raft with a thirsty person on a wide blue sea under a hot sun">
    <circle cx="252" cy="32" r="17" fill="#f0c85a" stroke="${F}" stroke-width="2.500"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M252 8V1" stroke="#c98f2b" stroke-width="3.500" stroke-linecap="round" transform="rotate(${a} 252 32)"/>`).join('')}
    <path d="M4 100q18-12 36 0t36 0 36 0 36 0 36 0 36 0 36 0 40 0V156H4Z" fill="${BL}"/><path d="M4 100q18-12 36 0t36 0 36 0 36 0 36 0 36 0 36 0 40 0" fill="none" stroke="${F}" stroke-width="3"/>
    <path d="M74 98H196l-8 18H82Z" fill="#8a5631" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M160 98V26" stroke="${F}" stroke-width="4"/><path d="M163 30q30 16 24 54l-24-4Z" fill="${W}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/>
    <circle cx="112" cy="52" r="12" fill="${C}" stroke="${F}" stroke-width="2.500"/><path d="M101 96V74q0-9 11-9t11 9V96Z" fill="${W}" stroke="${F}" stroke-width="2.500"/><path d="M122 74l16 6" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M136 66h15l-2 20h-11Z" fill="#dfe8e6" stroke="${F}" stroke-width="2.200"/><path d="M108 57q5-3 8 0" fill="none" stroke="${F}" stroke-width="2"/>
    <path d="M30 126h34M96 138h40M176 130h30M226 142h40" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/></svg>`,

  molarity: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 168" role="img" aria-label="0.50 moles of solute in a flask filled to 1.0 liter gives 0.50 molar; in 0.50 liter it gives 1.0 molar">
    ${[[16, '1.0 L', '0.50 M', 74, .32], [242, '0.50 L', '1.0 M', 104, .62]].map(([x, v, m, y, o], i) => { const k = i ? .8 : 1; return `<g transform="translate(${x} ${i ? 30 : 0}) scale(${k})"><path d="M40 8h22v52l30 62q6 16-10 18H20q-16-2-10-18l30-62Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M40 46h22v14l30 62q6 16-10 18H20q-16-2-10-18l30-62Z" fill="${C}" fill-opacity="${o}"/><path d="M34 46h34" stroke="${F}" stroke-width="2.500"/>${[[34, 126], [50, 112], [66, 128], [52, 92], [70, 110], [30, 108], [48, 132], [80, 130], [51, 72], [22, 128]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.600" fill="${F}"/>`).join('')}</g>`; }).join('')}
    ${T(122, 48, '0.50 mol', 'font-weight="700" font-size="15"')}${T(122, 68, 'in 1.0 L', 'font-weight="500" font-size="14"')}<rect x="120" y="80" width="86" height="34" rx="7" fill="${LT}"/>${T(163, 103, '0.50 M', 'text-anchor="middle" font-weight="800" font-size="18"')}
    ${T(334, 48, '0.50 mol', 'font-weight="700" font-size="15"')}${T(334, 68, 'in 0.50 L', 'font-weight="500" font-size="14"')}<rect x="332" y="80" width="86" height="34" rx="7" fill="${CR}"/>${T(375, 103, '1.0 M', 'text-anchor="middle" font-weight="800" font-size="18"')}
    ${T(220, 162, 'Same solute, half the volume: twice the concentration.', 'text-anchor="middle" font-weight="600" font-size="13"')}</svg>`,

  juicecans: ({ T, F, C, S, W }) => {
    const can = (x, f, t) => `<rect x="${x}" y="70" width="36" height="66" fill="${f}" stroke="${F}" stroke-width="2.600"/><ellipse cx="${x + 18}" cy="70" rx="18" ry="6" fill="#dfe8e6" stroke="${F}" stroke-width="2.400"/>${T(x + 18, 110, t, 'text-anchor="middle" font-weight="700" font-size="11"')}`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="One can of orange juice concentrate plus three cans of water, and a big pitcher of juice">
      ${can(4, '#eba04a', 'juice')}${T(50, 110, '+', 'text-anchor="middle" font-size="20" font-weight="800"')}${can(60, '#a9c6cf', 'water')}${can(100, '#a9c6cf', 'water')}${can(140, '#a9c6cf', 'water')}
      <path d="M184 104h18m-7-6l7 6-7 6" fill="none" stroke="${F}" stroke-width="3"/><path d="M280 62q18 4 16 32t-20 26" fill="none" stroke="${F}" stroke-width="7"/><path d="M212 26H282L276 140H220Z" fill="${W}" fill-opacity=".7"/><path d="M214 54H280.500L276 140H220Z" fill="#f3bf72"/><path d="M206 22l8 6 6 112h56l6-114h-70" fill="none" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/></svg>`;
  },

  dilution: ({ T, F, C, S, W }) => {
    const pts = (x0, y0, w, h) => [[.12, .2], [.5, .12], [.84, .3], [.28, .5], [.66, .5], [.1, .8], [.45, .82], [.88, .78]].map(([a, b]) => `<circle cx="${(x0 + a * w).toFixed(1)}" cy="${(y0 + b * h).toFixed(1)}" r="4.600" fill="${F}"/>`).join('');
    return `<svg viewBox="0 0 440 176" role="img" aria-label="Fifty milliliters of a 2.0 molar solution become 200 milliliters of 0.50 molar solution. The number of solute particles is the same">
      <rect x="40" y="82" width="84" height="38" fill="${C}" fill-opacity=".6"/>${pts(46, 84, 72, 32)}<path d="M40 40V120H124V40" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M160 86h92m-11-8l11 8-11 8" fill="none" stroke="${C}" stroke-width="3.500"/>${T(206, 72, 'add water', 'text-anchor="middle" font-weight="600" font-size="13.5"')}
      <rect x="288" y="18" width="112" height="102" fill="${C}" fill-opacity=".2"/>${pts(296, 24, 96, 92)}<path d="M288 8V120H400V8" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
      ${T(82, 140, '50. mL', 'text-anchor="middle" font-weight="500" font-size="13.5"')}${T(82, 160, '2.0 M', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(344, 140, '200. mL', 'text-anchor="middle" font-weight="500" font-size="13.5"')}${T(344, 160, '0.50 M', 'text-anchor="middle" font-weight="800" font-size="16"')}
      <rect x="138" y="124" width="136" height="40" rx="8" fill="${LT}"/>${T(206, 141, 'same moles', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(206, 157, '0.10 mol in both', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  },

  saltroad: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A truck spreading salt on an icy road while snow falls">
    <path d="M4 118H296V154H4Z" fill="#cfe0e4" stroke="${F}" stroke-width="3"/><path d="M20 136h40M88 136h40M156 136h40M224 136h40" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
    <path d="M112 40H206V100H98Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M112 40q22-20 46-18t48 18Z" fill="#f4f2ec" stroke="${F}" stroke-width="2.500"/><path d="M206 54h34q8 0 11 8l10 20q5 2 5 8v14H206Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M216 62h20l10 20H216Z" fill="#dfe8e6" stroke="${F}" stroke-width="2"/>
    <circle cx="134" cy="106" r="14" fill="${F}"/><circle cx="134" cy="106" r="5.500" fill="${S}"/><circle cx="240" cy="106" r="14" fill="${F}"/><circle cx="240" cy="106" r="5.500" fill="${S}"/><path d="M98 100l-16 6" stroke="${F}" stroke-width="7" stroke-linecap="round"/>
    ${[[72, 104], [60, 108], [66, 114], [50, 116], [40, 112], [56, 122], [30, 120], [44, 126], [74, 122], [22, 126]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="5" fill="${W}" stroke="${F}" stroke-width="1.200"/>`).join('')}
    ${[[24, 22], [64, 40], [34, 66], [86, 14], [222, 22], [262, 38], [284, 16], [280, 72], [66, 78]].map(([x, y]) => `<path d="M${x - 5} ${y}h10M${x - 2.5} ${y - 4.300}l5 8.600M${x + 2.5} ${y - 4.300}l-5 8.600" stroke="${W}" stroke-width="2" stroke-linecap="round"/>`).join('')}</svg>`,

  freezeline: ({ T, F, C, S, W }) => {
    const row = (y, n, a, b, la, lb) => `${T(4, y + 5, n, 'font-weight="700" font-size="13"')}<rect x="112" y="${y - 11}" width="${a - 112}" height="22" fill="#a9c6cf"/><rect x="${a}" y="${y - 11}" width="${b - a}" height="22" fill="${WA}"/><rect x="${b}" y="${y - 11}" width="${436 - b}" height="22" fill="${CR}"/><path d="M${a} ${y - 15}v30M${b} ${y - 15}v30" stroke="${F}" stroke-width="2.600"/>${T(a, y + 30, la, 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(b, y + 30, lb, 'text-anchor="middle" font-weight="700" font-size="12.5"')}`;
    return `<svg viewBox="0 0 440 158" role="img" aria-label="Pure water freezes at 0 and boils at 100 degrees Celsius. One molal salt water freezes at minus 3.7 and boils at 101.0">
      ${T(140, 16, 'solid', 'text-anchor="middle" font-weight="500"')}${T(270, 16, 'liquid', 'text-anchor="middle" font-weight="500"')}${T(410, 16, 'gas', 'text-anchor="middle" font-weight="500"')}
      ${row(38, 'pure water', 196, 362, '0 °C', '100 °C')}${row(104, 'salt water', 164, 380, '−3.7 °C', '101.0 °C')}
      ${T(4, 126, '1.00 m NaCl', 'font-weight="500" font-size="12"')}<path d="M192 78h-22m7-5l-7 5 7 5M366 78h12m-6-5l6 5-6 5" fill="none" stroke="${C}" stroke-width="2.800"/>${T(270, 154, 'The liquid range gets wider (not to scale).', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-11.01 ===================== */
{
  code: `CHEM-11.01`, titleEs: `¿Por qué se ve la luz de los faros en la niebla?`,
  hook: {
    q: `Why can you see headlight beams in fog, but not on a clear night?`, isNew: true, context: `Outdoors`, art: `fogbeam`,
    intro: `On a clear night, headlights light up the road, but the air in between looks empty. Add fog, and you see two solid beams. The headlights are the same.`,
    notice: `Think of a time you saw a beam of light in the air. Write where you were.`,
    wonder: `Write one question you have about light and mixtures.`,
    predictQ: `What does the fog do?`,
    options: [`It makes the headlights brighter`, `Its tiny drops send some light toward your eyes`, `It slows the light down until you can see it`],
    leads: `Solutions, colloids and suspensions`
  },
  notes: {
    subtitle: `Types of mixtures and electrolytes`,
    idea: `In a solution, the solute is split into particles too small to scatter light. If those particles are ions, the solution conducts electricity.`,
    diagram: { art: `mixtures`, caption: `The bigger the particles, the more light they scatter.` },
    law: { title: `Does it conduct?`, html: `<table style="margin-top:6px"><thead><tr><th>Electrolyte</th><th>In water</th><th>Example</th></tr></thead><tbody><tr><td><b>strong</b></td><td>all splits into ions</td><td>NaCl, HCl</td></tr><tr><td><b>weak</b></td><td>a few ions</td><td>vinegar, NH₃</td></tr><tr><td><b>non</b></td><td>no ions</td><td>sugar, alcohol</td></tr></tbody></table>` },
    words: [[`solute`, `what gets dissolved`], [`solvent`, `what does the dissolving`], [`electrolyte`, `conducts when dissolved`], [`colloid`, `mixture that scatters light`]],
    example: {
      q: `Classify CaCl₂ and ethanol, C₂H₅OH, as electrolytes when they dissolve in water.`,
      steps: [`Asked for: strong, weak or nonelectrolyte.`, `CaCl₂ has a metal and a nonmetal. C₂H₅OH has only nonmetals.`, `Ionic and soluble → ions. Molecular, not an acid or base → no ions.`, `CaCl₂ → Ca²⁺ + 2 Cl⁻. C₂H₅OH stays whole.`, `<b>CaCl₂: strong. Ethanol: nonelectrolyte.</b>`, `With a bulb tester: bright for CaCl₂, off for ethanol.`, `CaCl₂ gives 3 ions per formula unit; NaCl gives only 2.`]
    },
    watch: `Dissolving isn't the same as splitting into ions: sugar dissolves very well and doesn't conduct. <span class="tag c">E02</span> Clear doesn't mean colorless: a blue solution can be clear. <span class="tag c">E02</span>`,
    say: [`The solute is ___ and the solvent is ___.`, `It conducts because it splits into…`]
  },
  practice: {
    subtitle: `Solutions and ions`,
    p1: { q: `You stir a spoonful of salt into a glass of water.`, fill: `Solute: ___<br>Solvent: ___<br>Is it an electrolyte? ___` },
    p2: { q: `A laser pointer aimed at a glass of water with a little milk shows a clear red line. What type of mixture is it? How do you know?`, hint: `compare the size of the particles with your notes.` },
    p3: { q: `Four substances dissolved in water, tested with a light bulb:`, table: { head: [`Substance`, `Bulb`], rows: [[`KBr`, `bright`], [`C₆H₁₂O₆`, `off`], [`NH₃`, `dim`], [`HNO₃`, `bright`]] }, parts: [`a) Classify each one: strong, weak or nonelectrolyte.`, `b) Why is the bulb dim with NH₃?`] },
    transfer: { title: `everyone out of the pool`, q: `Pure water is a poor conductor. Even so, lifeguards close a pool as soon as there's lightning nearby. Explain why pool water conducts electricity.` }
  },
  exit: {
    q1: { q: `Which one is a nonelectrolyte in water?`, opts: [`NaOH`, `MgCl₂`, `HCl`, `C₁₂H₂₂O₁₁ (sugar)`], inline: true, because: true },
    q2: { q: `A mixture doesn't settle, but a beam of light is visible in it. It's a…`, opts: [`solution`, `colloid`, `suspension`, `pure substance`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue disoluciones, coloides y suspensiones, y clasifica solutos en electrolitos fuertes, débiles y no electrolitos.`,
    antes: [`Tener un vaso con agua, otro con agua y unas gotas de leche, y una linterna.`, `Repasar enlace iónico y covalente (CHEM-06.01 y CHEM-07.01).`, `Pedir que el láser, si lo hay, nunca apunte a los ojos.`],
    demo: `Pasa la luz de una linterna por agua sola y por agua con gotas de leche. Pregunta qué cambió.`,
    errores: [[`«Si se disuelve, conduce.»`, `"Sugar dissolves. Does it make ions?"`], [`«Transparente es incoloro.»`, `"Is a blue sports drink a solution?"`], [`«El agua es la que conduce.»`, `"Then why is the bulb off in pure water?"`]],
    A: `Clasificar tarjetas con dibujos de partículas: ¿hay iones?, ¿cuántos? Después, los nombres.`,
    B: `Escribir la ecuación de disociación y comparar la cantidad de iones por mol de soluto.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-11.02 en la misma hora.`,
    codes: [[`E02`, `confundir disolver con separarse en iones`], [`E01`, `soluto y disolvente invertidos`], [`E05`, `clasificar sin mirar el tipo de enlace`]]
  },
  key: {
    hook: `<b>B</b>. Fog is a colloid: drops of water floating in air. They're big enough to scatter light in every direction, and part of it reaches your eyes. The molecules in clean air are far too small to do that well.`,
    p1: `Salt; water; yes, a strong one.`,
    p2: `A colloid. Its particles are big enough to scatter the light, so the beam is visible, but they don't settle.`,
    p3: `a) KBr strong; C₆H₁₂O₆ nonelectrolyte; NH₃ weak; HNO₃ strong. b) Only a few of its molecules form ions, so there are few charges to carry the current.`,
    transfer: `Claim: pool water conducts because it isn't pure. Evidence: it has dissolved ions, from salts, minerals and pool chemicals. Reasoning: ions can move and carry charge, so the water becomes an electrolyte solution and the current can reach a swimmer.`,
    x1: `<b>D</b>: sugar dissolves as whole molecules.`,
    x2: `<b>B</b>, colloid: it scatters light and doesn't settle.`
  }
},

/* ===================== CHEM-11.02 ===================== */
{
  code: `CHEM-11.02`, titleEs: `¿A dónde se va el azúcar en el té?`,
  hook: {
    q: `Where does the sugar go when you stir it into tea?`, isNew: true, context: `Food & drinks`, art: `teasugar`,
    intro: `You drop in a sugar cube and stir. In a minute you can't see it anymore, but one sip tells you it's still there.`,
    notice: `Stir a spoonful of sugar into water. Write what you see during the first minute.`,
    wonder: `Write one question you have about things that dissolve.`,
    predictQ: `What happened to the sugar?`,
    options: [`It melted, like ice does`, `It turned into water`, `Its molecules separated and spread out`],
    leads: `Dissolving at the particle level`
  },
  notes: {
    subtitle: `The dissolving process`,
    idea: `A solute dissolves when solvent particles pull its particles away and surround them. It works when the attractions are similar: like dissolves like.`,
    diagram: { art: `dissolving` },
    law: { title: `Like dissolves like`, html: `<table style="margin-top:6px"><thead><tr><th>Solvent</th><th>Dissolves</th></tr></thead><tbody><tr><td><b>polar</b> (water)</td><td>many ionic compounds, polar molecules</td></tr><tr><td><b>nonpolar</b> (oil)</td><td>nonpolar molecules: wax, grease</td></tr></tbody></table><p class="small" style="margin-top:8px"><b>Faster:</b> stir it, heat it, or use smaller pieces.</p>` },
    words: [[`dissolve`, `spread out evenly among the solvent`], [`hydration`, `water surrounds each particle`], [`miscible`, `two liquids that mix completely`], [`surface area`, `the part that touches the solvent`]],
    example: {
      q: `Iodine, I₂, is nonpolar. Will it dissolve better in water or in hexane, C₆H₁₄?`,
      steps: [`Asked for: the better solvent for I₂.`, `I₂: nonpolar. Water: polar. Hexane: nonpolar.`, `Like dissolves like.`, `I₂ and hexane both have only dispersion forces.`, `<b>In hexane</b>`, `Water molecules attract each other strongly and leave I₂ out. It fits.`, `In a lab, iodine turns hexane purple and barely colors water.`]
    },
    watch: `Dissolving isn't melting: ice melts with one substance, but dissolving takes two. <span class="tag c">E02</span> Stirring makes it dissolve <b>faster</b>, not in a greater amount. <span class="tag c">E05</span>`,
    say: [`It dissolves because both are…`, `The water molecules surround…`]
  },
  practice: {
    subtitle: `Like dissolves like`,
    p1: { q: `Does it dissolve in water? Write yes or no.`, fill: `Potassium chloride, KCl: ___<br>Cooking oil (nonpolar): ___<br>Ammonia, NH₃ (polar): ___` },
    p2: { q: `A sugar cube is in a glass of cold water. Write three ways to make it dissolve faster.`, hint: `think of collisions between water and sugar.` },
    p3: { q: `Four solutes in two solvents:`, table: { head: [`Solute`, `Water`, `Hexane`], rows: [[`NaCl`, `yes`, `no`], [`I₂`, `barely`, `yes`], [`Sucrose`, `yes`, `no`], [`Wax`, `no`, `yes`]] }, parts: [`a) Which solutes are nonpolar? How do you know?`, `b) Would I₂ dissolve in cooking oil? Why?`] },
    transfer: { title: `paint on your hands`, q: `You painted a fence with oil-based paint and now it's on your hands. Water does nothing. Rubbing in some cooking oil loosens the paint. Explain why.` }
  },
  exit: {
    q1: { q: `When NaCl dissolves in water…`, opts: [`it melts into liquid NaCl`, `it reacts and forms a new substance`, `its ions separate and water surrounds them`, `its atoms disappear`], because: true },
    q2: { q: `Which one dissolves best in water?`, opts: [`KNO₃`, `candle wax`, `gasoline`, `olive oil`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica con partículas cómo se disuelve un sólido, predice solubilidad por polaridad y distingue rapidez de cantidad.`,
    antes: [`Tener azúcar, agua, aceite de cocina y dos vasos.`, `Repasar polaridad (CHEM-07.05) y fuerzas intermoleculares (CHEM-08.01).`, `Tener una animación de la sal al disolverse.`],
    demo: `Pide que disuelva azúcar en agua frente a la cámara y que describa cada momento, sin explicarlo.`,
    errores: [[`«El azúcar se derritió.»`, `"Sugar melts at a very high temperature. Is your tea that hot?"`], [`«Desapareció.»`, `"If you weigh the cup before and after, what do you expect?"`], [`«Al agitar cabe más azúcar.»`, `"Does stirring change how much fits, or how fast?"`]],
    A: `Dibujar el cristal y rodear cada ion con cuatro aguas, cuidando qué lado apunta a cada carga.`,
    B: `Comparar la energía para separar el cristal con la que se libera al rodear los iones.`,
    codes: [[`E02`, `confundir disolver con derretir`], [`E05`, `usar rapidez como si fuera solubilidad`], [`E01`, `no reconocer moléculas polares`]]
  },
  key: {
    hook: `<b>C</b>. Water molecules pull sugar molecules away from the cube, one by one, and surround them. They spread through the whole cup. They're too small to see, but the tea is sweet, and its mass went up by exactly the mass of the sugar.`,
    p1: `Yes; no; yes.`,
    p2: `Stir it, use warmer water, and crush the cube. Each one brings more water molecules into contact with sugar, or makes them hit harder.`,
    p3: `a) I₂ and wax: they dissolve in hexane, which is nonpolar, and hardly at all in water. b) Yes: cooking oil is nonpolar too, so like dissolves like.`,
    transfer: `Claim: the cooking oil dissolves the paint. Evidence: water doesn't remove it, and oil does. Reasoning: oil-based paint and cooking oil are both nonpolar, so their molecules attract in the same way and mix. Water is polar: its molecules attract each other and leave the paint out.`,
    x1: `<b>C</b>: the ions separate and water surrounds them.`,
    x2: `<b>A</b>, KNO₃: it's ionic, and the others are nonpolar.`
  }
},

/* ===================== CHEM-11.03 ===================== */
{
  code: `CHEM-11.03`, titleEs: `La química de tu refresco favorito`,
  hook: {
    q: `Why does soda lose its fizz after you open it?`, isNew: false, context: `Food & drinks`, art: `soda`,
    intro: `A sealed soda can sit on a shelf for months and stay fizzy. Open it, and in a few hours it's flat. Something changed the moment you opened it. Let's figure out what.`,
    notice: `Watch a soda being opened. Write two things you see or hear.`,
    wonder: `Write one question you have about what's happening.`,
    predictQ: `What is inside the bubbles?`,
    options: [`Air that got trapped when the can was filled`, `A gas that was dissolved in the drink all along`, `A new gas made by a reaction when you open it`],
    leads: `Henry's law and solubility curves`
  },
  notes: {
    subtitle: `Gas solubility and Henry's law`,
    idea: `A gas dissolves better when its pressure above the liquid is higher. Lower that pressure, and the extra gas escapes as bubbles.`,
    diagram: { art: `sodapair` },
    law: { title: `Henry's law`, html: `<p style="${LAW}">C = k<sub>H</sub> × P</p><p style="font-size:13px"><b>C</b>: dissolved gas (mol/L) · <b>P</b>: pressure of that gas (atm) · <b>k<sub>H</sub></b>: constant for that gas and temperature</p><p style="font-size:13px;margin-top:6px"><b>Warmer water:</b> less gas dissolves, but more of most solids does.</p>` },
    words: [[`solubility`, `how much can dissolve`], [`saturated`, `holds all it can at that temperature`], [`unsaturated`, `can still dissolve more`], [`supersaturated`, `holds extra; unstable`]],
    example: {
      q: `A sealed soda has CO₂ at 2.5 atm. At 25 °C, k<sub>H</sub> is 0.034 mol/(L·atm). How much CO₂ is dissolved?`,
      steps: [`Asked for: concentration of dissolved CO₂.`, `P = 2.5 atm; k<sub>H</sub> = 0.034 mol/(L·atm); T = 25 °C.`, `Henry's law: C = k<sub>H</sub> × P`, `C = 0.034 × 2.5`, `<b>0.085 mol/L of CO₂</b>`, `atm cancels and leaves mol/L. Two significant figures.`, `Open air has about 0.0004 atm of CO₂, so C drops thousands of times.`]
    },
    watch: `The bubbles are CO₂, not air. Opening doesn't make gas: it was dissolved all along. <span class="tag c">E02</span> If P is in kPa, convert first: 1 atm = 101.3 kPa. <span class="tag c">E04</span>`,
    say: [`When the pressure of CO₂ decreases, its solubility decreases, so…`, `The data show that… because…`]
  },
  practice: {
    subtitle: `Pressure, temperature and solubility`,
    p1: { q: `Sparkling water is sealed with CO₂ at 3.0 atm. k<sub>H</sub> = 0.034 mol/(L·atm). How much CO₂ is dissolved?`, fill: `C = k<sub>H</sub> × P<br>C = ___ × ___<br>C = ___ mol/L` },
    p2: { q: `Another bottle has CO₂ at 202.6 kPa. Same k<sub>H</sub>. How much CO₂ is dissolved?`, hint: `look at the units of k<sub>H</sub> before you calculate.` },
    p3: { q: `Grams that dissolve in 100 g of water (CO₂ at 1 atm):`, wide: true, table: { head: [`°C`, `KNO₃ (g)`, `CO₂ (g)`], rows: [[`0`, `13`, `0.33`], [`20`, `32`, `0.17`], [`40`, `64`, `0.10`], [`60`, `110`, `0.06`]] }, parts: [`a) What happens to each one as the water warms up?`, `b) You mix 50 g of KNO₃ in 100 g of water at 40 °C. Is it saturated?`] },
    transfer: { title: `fish on a hot day`, q: `On hot summer days, fish in shallow ponds sometimes swim near the surface, gulping. Use what you learned about gases and temperature to explain why.` }
  },
  exit: {
    q1: { q: `You open a cold soda and a warm soda at the same time. Which goes flat faster?`, opts: [`Cold`, `Warm`, `Same`], inline: true, because: true },
    q2: { q: `If the CO₂ pressure is cut in half, the dissolved CO₂ is…`, opts: [`doubled`, `halved`, `unchanged`, `zero`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica por qué un refresco pierde el gas con presión y solubilidad, y lee datos de solubilidad contra temperatura. En B, calcula con la ley de Henry.`,
    antes: [`Revisar el diagnóstico: ¿domina presión y proporciones?`, `Tener un video corto de una lata al abrirse. Opcional: que el alumno tenga una bebida con gas cerrada, sin agitarla.`, `Tener la gráfica de curvas de solubilidad de su libro para leerla juntos.`],
    demo: `Muestra la diapositiva y lee la pregunta. Si hay lata, que la abra cerca del micrófono.`,
    errores: [[`«Las burbujas son aire.»`, `"If it's air, why does a sealed can stay fizzy for months?"`], [`«Al abrir se forma el gas.»`, `"Where would the new gas come from?"`], [`«Agitar le mete más gas.»`, `"Can shaking add anything to a closed can?"`]],
    A: `Distinguir gas disuelto de gas liberado, comparar bebida fría y caliente, y leer la tabla de Practice 3 renglón por renglón.`,
    B: `Explicar el equilibrio entre gas y líquido, pasar pronto a Practice 2–3 y calcular cuánto KNO₃ se cristaliza al enfriar.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; curvas de solubilidad, Practice 3 y transfer en la siguiente.`,
    codes: [[`E04`, `kPa usados como atm`], [`E02`, `«el gas se crea al abrir»`], [`E06`, `usar PV = nRT en lugar de la ley de Henry`]]
  },
  key: {
    hook: `<b>B</b>. The bubbles are CO₂ that was dissolved under pressure at the factory. When you open the bottle, the pressure of CO₂ above the drink drops, its solubility drops too, and the extra gas leaves little by little.`,
    p1: `0.034 × 3.0 = 0.10 mol/L.`,
    p2: `202.6 ÷ 101.3 = 2.000 atm; 0.034 × 2.000 = 0.068 mol/L.`,
    p3: `a) More KNO₃ dissolves, and less CO₂ dissolves. b) No, it's unsaturated: at 40 °C up to 64 g can dissolve, and there are only 50 g.`,
    transfer: `Claim: the fish are looking for oxygen, because warm water has less. Evidence: gases dissolve less when the temperature goes up, as CO₂ does in the table. Reasoning: with less O₂ dissolved in the pond, fish go to the surface, where the water touches the air and has the most oxygen.`,
    x1: `<b>B</b>, warm: gases are less soluble in warm liquids, so CO₂ leaves faster.`,
    x2: `<b>B</b>, halved: C and P are proportional.`
  }
},

/* ===================== CHEM-11.04 ===================== */
{
  code: `CHEM-11.04`, titleEs: `¿Por qué el agua de mar da más sed?`,
  hook: {
    q: `Why does drinking seawater make you even thirstier?`, isNew: true, context: `Survival`, art: `seathirst`,
    intro: `In movies, people lost at sea never drink the water around them, even when they're desperate. There's water everywhere, and it would only make things worse.`,
    notice: `Read the label of any drink. Write how many milligrams of sodium it has and in what amount.`,
    wonder: `Write one question you have about salt and thirst.`,
    predictQ: `What's the problem with seawater?`,
    options: [`It has more salt per liter than your body can get rid of`, `Its salt is a different kind from table salt`, `It has no oxygen in it`],
    leads: `Molarity, percent and ppm`
  },
  notes: {
    subtitle: `Concentration`,
    idea: `Concentration tells how much solute is in a certain amount of solution. The most common unit in chemistry is molarity: moles per liter.`,
    diagram: { art: `molarity` },
    law: { title: `Three ways to say it`, html: `<p style="${LAW}">M = n ÷ V</p><p style="font-size:13.500px">n: moles of solute · V: liters of <b>solution</b></p><p style="font-size:13.500px;margin-top:6px"><b>% by mass</b> = g solute ÷ g solution × 100<br><b>ppm</b> = mg solute per kg of solution. In water, 1 mg/L ≈ 1 ppm.</p>` },
    words: [[`molarity (M)`, `moles of solute per liter`], [`solution`, `solute + solvent together`], [`ppm`, `parts per million`], [`concentrated`, `a lot of solute per liter`]],
    example: {
      q: `One liter of seawater has about 35.0 g of salt. Treat it all as NaCl (58.44 g/mol). What is its molarity?`,
      steps: [`Asked for: molarity, in mol/L.`, `35.0 g of NaCl; 1.00 L of solution; 58.44 g/mol.`, `Grams → moles, then M = n ÷ V.`, `35.0 ÷ 58.44 = 0.599 mol; 0.599 mol ÷ 1.00 L`, `<b>0.599 M</b>`, `35 g is a bit more than half of 58 g, so 0.6 mol fits.`, `Blood is close to 0.154 M: seawater is about 4 times saltier.`]
    },
    watch: `V goes in <b>liters</b>: 250 mL is 0.250 L. <span class="tag c">E04</span> Divide by the whole solution, not only the water: 10 g in 90 g of water is 10%. <span class="tag c">E06</span>`,
    say: [`In every liter there are ___ moles of…`, `First I change grams to moles, because…`]
  },
  practice: {
    subtitle: `How much is in it?`,
    p1: { q: `You dissolve 0.50 mol of sugar and add water up to 250 mL. What's the molarity?`, fill: `250 mL = ___ L<br>M = n ÷ V = ___ ÷ ___<br>M = ___ mol/L` },
    p2: { q: `5.85 g of NaCl (58.44 g/mol) are dissolved in enough water to make 500. mL of solution. Find the molarity.`, hint: `two changes first: grams to moles and mL to L.` },
    p3: { q: `Salt in 1.00 L (treat it as NaCl, 58.44 g/mol):`, wide: true, table: { head: [`Solution`, `Salt (g)`], rows: [[`Sports drink`, `1.2`], [`Saline (IV)`, `9.00`], [`Great Salt Lake`, `270`]] }, parts: [`a) Find the molarity of each one.`, `b) Why is saline 9.00 g/L and not pure water?`] },
    transfer: { title: `reading a water report`, q: `A family tests the water from their well. The report says 14 mg/L of nitrate (as nitrogen). The U.S. limit for drinking water is 10 ppm. What should they conclude?`, cols: [[`In ppm`, `1 mg/L ≈ 1 ppm in water`], [`Compare`, `With the limit`], [`In 2.0 L`, `How many mg in a day?`]] }
  },
  exit: {
    q1: { q: `What is the molarity of 2.0 mol of solute in 4.0 L of solution?`, opts: [`0.50 M`, `2.0 M`, `6.0 M`, `8.0 M`], inline: true, because: true },
    q2: { q: `10.0 g of sugar are dissolved in 90.0 g of water. What is the percent by mass?`, opts: [`9.0%`, `11.1%`, `10.0%`, `90.0%`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula molaridad, porcentaje en masa y ppm, y elige la unidad que conviene en cada situación.`,
    antes: [`Tema de 1.5 sesiones: molaridad en la primera; porcentaje, ppm y molalidad (H) en la segunda.`, `Repasar gramos a moles (CHEM-09.03).`, `Pedir etiquetas de bebidas de su cocina.`],
    demo: `Muestra dos vasos con distinta cantidad de colorante y pregunta cuál está «más fuerte» y cómo lo diría con números.`,
    errores: [[`«Divido entre los mL.»`, `"How many liters is that? What does M mean?"`], [`«Divido solo entre el agua.»`, `"Is the sugar part of the solution too?"`], [`«Más volumen es más concentrado.»`, `"If you add water to juice, is it stronger?"`]],
    A: `Mapa fijo: g → mol → ÷ L, con una casilla por paso y la conversión de mL escrita antes.`,
    B: `Molalidad, despejar volumen o gramos, y pasar de molaridad a ppm.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E04`, `mL sin pasar a litros`], [`E08`, `usar gramos en lugar de moles`], [`E06`, `dividir entre el disolvente`]]
  },
  key: {
    hook: `<b>A</b>. Seawater has about 35 g of salt per liter. Your kidneys can't make urine that salty, so your body uses its own water to remove the extra salt. You lose more water than you drank.`,
    p1: `0.25 L; 0.50 ÷ 0.25; 2.0 mol/L.`,
    p2: `5.85 ÷ 58.44 = 0.100 mol; 0.100 ÷ 0.500 L = 0.200 M.`,
    p3: `a) Sports drink: 0.021 M. Saline: 0.154 M. Great Salt Lake: 4.6 M. b) So that it matches the concentration of blood: with pure water, water would move into the blood cells and damage them.`,
    transfer: `In ppm: about 14 ppm. Compare: it's above the limit of 10 ppm, so they shouldn't drink it until it's treated or they find another source. In 2.0 L: 14 mg/L × 2.0 L = 28 mg.`,
    x1: `<b>A</b>: 2.0 ÷ 4.0 = 0.50 M.`,
    x2: `<b>C</b>: 10.0 ÷ (10.0 + 90.0) × 100 = 10.0%.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. El agua del Gran Lago Salado cambia con el año y la zona; 270 g/L es un valor de la parte más salada.`
  }
},

/* ===================== CHEM-11.05 ===================== */
{
  code: `CHEM-11.05`, titleEs: `¿Cuánta vitamina C queda en la jarra?`,
  hook: {
    q: `You add three cans of water to one can of juice concentrate. What happens to the vitamin C?`, isNew: true, context: `Food & drinks`, art: `juicecans`,
    intro: `Frozen orange juice comes in a small can. The label says to mix it with three cans of water. The pitcher looks lighter and tastes softer than the concentrate.`,
    notice: `Mix a drink from powder or concentrate. Write how the color changes as you add water.`,
    wonder: `Write one question you have about adding water to a drink.`,
    predictQ: `How much vitamin C does the whole pitcher have, compared with the can?`,
    options: [`A quarter as much`, `Four times as much`, `The same amount`],
    leads: `M₁V₁ = M₂V₂`
  },
  notes: {
    subtitle: `Dilutions`,
    idea: `When you add only solvent, the moles of solute don't change. The volume goes up, so the concentration goes down.`,
    diagram: { art: `dilution` },
    law: { title: `The dilution equation`, html: `<p style="${LAW}">M₁V₁ = M₂V₂</p><p style="font-size:13px">1: before · 2: after, with the <b>total</b> volume</p><p style="font-size:13px;margin-top:6px"><b>In the lab:</b> measure V₁, put it in a flask with some water, add water up to the V₂ mark and mix.</p><p class="small" style="margin-top:4px">With acids: always acid into water.</p>` },
    words: [[`dilute`, `lower the concentration`], [`stock solution`, `the concentrated one you start with`], [`volumetric flask`, `flask with one exact volume mark`], [`aliquot`, `a measured portion`]],
    example: {
      q: `You need 250. mL of 0.500 M HCl. The stock is 6.00 M. How much stock do you need?`,
      steps: [`Asked for: V₁, the volume of stock.`, `M₁ = 6.00 M; M₂ = 0.500 M; V₂ = 250. mL.`, `Only water is added: M₁V₁ = M₂V₂`, `V₁ = 0.500 × 250. ÷ 6.00`, `<b>20.8 mL of stock</b>`, `The stock is 12 times stronger, and 250 ÷ 12 is about 21. OK.`, `Put water in the flask first, add the acid, then fill to 250 mL.`]
    },
    watch: `V₂ is the <b>total</b> volume, not the water you add. <span class="tag c">E06</span> M₁V₁ = M₂V₂ is only for dilutions: in a reaction you need the mole ratio. <span class="tag c">E06</span>`,
    say: [`The moles stay the same because I only added…`, `It's ___ times more dilute, so…`]
  },
  practice: {
    subtitle: `Just add water`,
    p1: { q: `50. mL of a 2.0 M solution are diluted to 200. mL. Find the new molarity.`, fill: `M₁V₁ = ___ × ___<br>M₂ = ___ ÷ 200.<br>M₂ = ___ M` },
    p2: { q: `How many mL of 12.0 M stock do you need to make 500. mL of a 3.00 M solution?`, hint: `is V₁ going to be more or less than 500 mL?` },
    p3: { q: `Find the missing number.`, tag: `Table`, table: { head: [`M₁ (M)`, `V₁ (mL)`, `M₂ (M)`, `V₂ (mL)`], rows: [[`6.0`, `10.0`, `___`, `30.0`], [`3.0`, `___`, `0.60`, `100.`], [`___`, `25.0`, `0.100`, `250.`]] }, parts: [] },
    transfer: { title: `in the pharmacy`, q: `A pharmacist needs 500. mL of 0.90% saline and has a 23.4% salt solution. The dilution equation works with these percents too. How should it be prepared?`, cols: [[`Set up`, `What is known, what isn't`], [`Volume of stock`, `In mL`], [`Procedure`, `What do you do next?`]] }
  },
  exit: {
    q1: { q: `100. mL of 2.0 M solution are diluted to 400. mL. The new molarity is…`, opts: [`8.0 M`, `0.50 M`, `1.0 M`, `0.40 M`], inline: true, because: true },
    q2: { q: `When you add water to a solution, what stays the same?`, opts: [`Molarity`, `Volume`, `Percent by mass`, `Moles of solute`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula diluciones con M₁V₁ = M₂V₂ y describe en orden cómo preparar una disolución en el laboratorio.`,
    antes: [`Tener una bebida en polvo o concentrada, o un video.`, `Repasar molaridad (CHEM-11.04).`, `Recordar la regla de seguridad: el ácido va sobre el agua, nunca al revés.`],
    demo: `Prepara agua con colorante y agrega agua en tres pasos. En cada uno pregunta: ¿hay menos colorante o está más repartido?`,
    errores: [[`«Al diluir se pierde soluto.»`, `"Where would it go? Did you pour anything out?"`], [`«V₂ es el agua que agrego.»`, `"If you start with 50 mL and add 150 mL, how much is in the flask?"`], [`«Sirve para cualquier problema con dos disoluciones.»`, `"Is there a reaction, or only more water?"`]],
    A: `Tabla de cuatro casillas (M₁, V₁, M₂, V₂) y estimar antes si la respuesta sube o baja.`,
    B: `Diluciones en serie y redactar el procedimiento completo con material de laboratorio.`,
    codes: [[`E06`, `usar el agua agregada como V₂`], [`E05`, `no estimar si la respuesta es lógica`], [`E03`, `despejar mal la ecuación`]]
  },
  key: {
    hook: `<b>C</b>. You only added water, so all the vitamin C from the can is still in the pitcher. It's spread through four times the volume, so each glass has less than the same volume of concentrate.`,
    p1: `2.0 × 50. = 100; 100 ÷ 200. = 0.50 M.`,
    p2: `V₁ = 3.00 × 500. ÷ 12.0 = 125 mL.`,
    p3: `M₂ = 2.0 M · V₁ = 20. mL · M₁ = 1.00 M.`,
    transfer: `Set up: 23.4% × V₁ = 0.90% × 500. mL. Volume of stock: V₁ = 19 mL. Procedure: measure 19 mL of the stock and add sterile water until the total volume is 500 mL (about 481 mL of water), then mix and label.`,
    x1: `<b>B</b>: 2.0 × 100. ÷ 400. = 0.50 M.`,
    x2: `<b>D</b>: the moles of solute don't change.`,
    note: `En este transfer se califica un punto por columna correcta y uno por explicar que V₂ es el volumen total.`
  }
},

/* ===================== CHEM-11.06 ===================== */
{
  code: `CHEM-11.06`, titleEs: `¿Por qué le echan sal a las calles con hielo?`,
  hook: {
    q: `Why do we put salt on icy roads?`, isNew: true, context: `Outdoors`, art: `saltroad`,
    intro: `Before a winter storm, trucks drive around spreading salt. Hours later, the salted streets are wet while the ones next to them are covered with ice.`,
    notice: `Put a pinch of salt on an ice cube. Write what you see after two minutes.`,
    wonder: `Write one question you have about salt and ice.`,
    predictQ: `What does the salt do?`,
    options: [`It lowers the temperature at which water freezes`, `It heats the ice until it melts`, `It soaks up the water like a sponge`],
    leads: `Freezing and boiling point changes`
  },
  notes: {
    subtitle: `Colligative properties`,
    idea: `Dissolved particles get in the way of freezing and boiling. The more particles, the lower the freezing point and the higher the boiling point.`,
    diagram: { art: `freezeline` },
    law: { title: `How much does it change?`, html: `<p style="${LAW}">ΔT<sub>f</sub> = i × K<sub>f</sub> × m</p><p style="font-size:13px"><b>i</b>: particles per formula (sugar 1, NaCl 2, CaCl₂ 3)<br><b>K<sub>f</sub></b> for water: 1.86 °C/m · <b>m</b>: molality</p><p class="small" style="margin-top:6px">For boiling, use K<sub>b</sub> = 0.512 °C/m and <b>add</b> to 100 °C.</p>` },
    words: [[`colligative`, `depends on how many particles`], [`molality (m)`, `moles of solute per kg of solvent`], [`van 't Hoff factor (i)`, `particles per formula unit`], [`osmosis`, `water moves toward more solute`]],
    example: {
      q: `What is the freezing point of a 1.00 m solution of CaCl₂ in water?`,
      steps: [`Asked for: the new freezing point, in °C.`, `m = 1.00; K<sub>f</sub> = 1.86 °C/m; CaCl₂ → Ca²⁺ + 2 Cl⁻.`, `i = 3; ΔT<sub>f</sub> = i × K<sub>f</sub> × m`, `ΔT<sub>f</sub> = 3 × 1.86 × 1.00 = 5.58 °C; 0 − 5.58`, `<b>−5.58 °C</b>`, `It's below 0 °C, as expected for a solution.`, `Real solutions change a little less: some ions stay together.`]
    },
    watch: `ΔT is the <b>change</b>, not the answer: subtract it from 0 °C or add it to 100 °C. <span class="tag c">E05</span> Count ions, not atoms: sugar has 45 atoms, but i = 1. <span class="tag c">E02</span>`,
    say: [`It freezes at a lower temperature because…`, `The value of i is ___ because it splits into…`]
  },
  practice: {
    subtitle: `Counting particles`,
    p1: { q: `Write the van 't Hoff factor, i, of each solute in water.`, fill: `Sugar, C₁₂H₂₂O₁₁: i = ___<br>KCl: i = ___<br>MgCl₂: i = ___` },
    p2: { q: `Find the freezing point of a 0.500 m solution of NaCl in water.`, hint: `find i first; the change is subtracted from 0 °C.` },
    p3: { q: `Salts for icy roads (approximate):`, wide: true, table: { head: [`Salt`, `i`, `Works down to`], rows: [[`NaCl`, `2`, `−9 °C`], [`MgCl₂`, `3`, `−15 °C`], [`CaCl₂`, `3`, `−29 °C`]] }, parts: [`a) It's −20 °C tonight. Which salt would you use?`, `b) Why does 1 mol of CaCl₂ lower the freezing point more than 1 mol of NaCl?`] },
    transfer: { title: `ice cream without a freezer`, q: `To make ice cream by hand, people put the bag of cream inside a bigger bag with ice <b>and salt</b>. With ice alone, the cream never freezes. Explain why the salt is needed.` }
  },
  exit: {
    q1: { q: `All three solutions are 1.0 m. Which one has the lowest freezing point?`, opts: [`Sugar`, `NaCl`, `CaCl₂`, `They're all the same`], inline: true, because: true },
    q2: { q: `You add salt to a pot of water. Its boiling point…`, opts: [`goes down a lot`, `goes up a little`, `doesn't change`, `becomes 0 °C`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice y calcula cómo cambia el punto de congelación o de ebullición según el número de partículas disueltas.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar electrolitos (CHEM-11.01) y molalidad (CHEM-11.04).`, `Avisar que la mezcla de hielo con sal quema la piel: usar guantes o una toalla.`],
    demo: `Pide que ponga sal sobre un cubo de hielo y deje otro sin sal, en un plato. Compara a los dos minutos.`,
    errores: [[`«La sal calienta el hielo.»`, `"Measure it: does the mix get warmer or colder?"`], [`«Más masa de sal, mismo efecto siempre.»`, `"How many particles does each one make?"`], [`«El punto de congelación es 5.58 °C.»`, `"Is that the temperature or the change?"`]],
    A: `Contar partículas con fichas (azúcar 1, NaCl 2, CaCl₂ 3) y ordenar sin calcular.`,
    B: `Hallar masa molar a partir de ΔT, y presión osmótica cualitativa con una célula en agua y en agua salada.`,
    codes: [[`E02`, `contar átomos en lugar de iones`], [`E05`, `dar ΔT como respuesta final`], [`E04`, `molaridad en lugar de molalidad`]]
  },
  key: {
    hook: `<b>A</b>. Salt dissolves in the thin layer of water on the ice. The dissolved ions make it harder for water to freeze, so the mix stays liquid below 0 °C and the ice keeps melting. If it's too cold, the salt stops working.`,
    p1: `1; 2; 3.`,
    p2: `i = 2; ΔT = 2 × 1.86 × 0.500 = 1.86 °C; it freezes at −1.86 °C.`,
    p3: `a) CaCl₂: it's the only one that works below −20 °C. b) Each formula unit gives 3 ions instead of 2, so there are more particles in the way.`,
    transfer: `Claim: the salt lets the ice and water get colder than 0 °C. Evidence: salt water freezes below 0 °C, so the ice keeps melting. Reasoning: cream has dissolved sugar, so it also freezes below 0 °C. Melting absorbs heat, and the salty mix can take heat out of the cream until it freezes. Ice alone stays at 0 °C.`,
    x1: `<b>C</b>, CaCl₂: it gives 3 particles per formula unit.`,
    x2: `<b>B</b>: it goes up a little, by about 1 °C for a 1 m solution.`
  }
}
);
}
