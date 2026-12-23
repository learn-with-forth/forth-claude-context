/* Forth: kits v1.0, unidad CHEM-13 Gases. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', OX = '#c97f6a', BL = '#7fa9b8', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', SA = '#b9c4ad';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const wide = n => `<span class="blank" style="min-width:${n}px"></span>`;
const dot = (x, y, r, f, w = 1.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="${w}"/>`;
// Partícula con una flecha corta que marca su movimiento (ángulo en grados, largo l)
const mov = (x, y, a, l, f, r = 5) => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), X = x + c * (r + l), Y = y + s * (r + l), h = (d) => `${(X - Math.cos(t + d) * 5).toFixed(1)} ${(Y - Math.sin(t + d) * 5).toFixed(1)}`; return `<path d="M${x} ${y}L${X.toFixed(1)} ${Y.toFixed(1)}M${h(.6)}L${X.toFixed(1)} ${Y.toFixed(1)}L${h(-.6)}" fill="none" stroke="${CL}" stroke-width="2"/>${dot(x, y, r, f)}`; };

window.ART = Object.assign(window.ART || {}, {
  chipsplane: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A flat bag of chips on the ground and a puffed up bag next to an airplane window">
    <path d="M20 52l8-5h64l8 5-4 8 4 74-8 8H28l-8-8 4-74Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M24 60H96M24 128H96" stroke="${F}" stroke-width="1.800"/><rect x="34" y="74" width="52" height="30" rx="4" fill="${W}"/>${T(60, 94, 'CHIPS', 'text-anchor="middle" font-weight="800" font-size="14"')}<path d="M38 112l10 8M58 110l-6 10M74 112l8 8" stroke="${F}" stroke-width="1.800"/>
    <rect x="214" y="10" width="76" height="98" rx="34" fill="${W}" stroke="${F}" stroke-width="3.500"/><rect x="224" y="20" width="56" height="78" rx="26" fill="#a9c6cf" stroke="${F}" stroke-width="2.500"/><path d="M226 74q10-10 20-4 12-10 32 2" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round"/>
    <path d="M130 46l8-6h64l8 6-3 8q20 38 0 78l3 8-8 6h-64l-8-6 3-8q-20-40 0-78Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M133 54h74M133 132h74" stroke="${F}" stroke-width="1.800"/><rect x="142" y="76" width="56" height="32" rx="4" fill="${W}"/>${T(170, 97, 'CHIPS', 'text-anchor="middle" font-weight="800" font-size="15"')}
    ${T(60, 157, 'at home', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(250, 136, 'on the', 'text-anchor="middle" font-weight="700" font-size="13"')}${T(250, 152, 'plane', 'text-anchor="middle" font-weight="700" font-size="13"')}</svg>`,

  kmtbox: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 180" role="img" aria-label="Two boxes of the same size: few particles give few collisions and low pressure; many particles give more collisions and high pressure">
    <rect x="30" y="8" width="150" height="104" fill="${WA}" stroke="${F}" stroke-width="3.500"/><rect x="260" y="8" width="150" height="104" fill="${WA}" stroke="${F}" stroke-width="3.500"/>
    ${mov(60, 34, 40, 14, W)}${mov(140, 48, 200, 14, W)}${mov(84, 88, 300, 14, W)}${mov(152, 90, 0, 14, W)}
    ${[[280, 28, 200], [312, 24, 70], [350, 30, 330], [390, 34, 0], [286, 62, 160], [322, 58, 40], [358, 66, 250], [392, 72, 20], [282, 94, 120], [316, 92, 340], [352, 86, 90], [386, 86, 60]].map(([x, y, a]) => mov(x, y, a, 9, W)).join('')}
    ${T(105, 132, 'fewer collisions', 'text-anchor="middle" font-weight="500" font-size="13.5"')}${T(105, 149, 'low pressure', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(335, 132, 'more collisions', 'text-anchor="middle" font-weight="500" font-size="13.5"')}${T(335, 149, 'high pressure', 'text-anchor="middle" font-weight="800" font-size="14.5"')}
    ${T(220, 175, 'Same volume, same temperature', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  coldtire: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A car with a soft front tire on a snowy morning and a thermometer showing cold">
    <path d="M4 134H296V156H4Z" fill="${W}" stroke="${F}" stroke-width="2.500"/><path d="M14 108V84q0-10 12-12l24-6 22-28q6-8 18-8h56q12 0 20 9l24 27 22 6q12 3 12 15v21Z" fill="${C}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M66 66l16-20q4-6 12-6h24v26ZM128 40h20q8 0 14 7l16 19h-50Z" fill="#dfe8e6" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M64 38q30-14 84-10 14 0 22 10" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="60" cy="110" r="23" fill="${F}"/><circle cx="60" cy="110" r="10" fill="#c5ccc7" stroke="${F}" stroke-width="2"/><path d="M155 111q0-22 23-22t23 22q8 24 2 24h-50q-6 0 2-24Z" fill="${F}"/><circle cx="178" cy="112" r="10" fill="#c5ccc7" stroke="${F}" stroke-width="2"/>
    <rect x="254" y="22" width="18" height="78" rx="9" fill="${W}" stroke="${F}" stroke-width="3"/><circle cx="263" cy="106" r="14" fill="#6f9fc4" stroke="${F}" stroke-width="3"/><path d="M263 104V78" stroke="#6f9fc4" stroke-width="8"/><path d="M276 40h8M276 56h8M276 72h8" stroke="${F}" stroke-width="2.500"/>
    ${[[22, 24], [44, 48], [214, 20], [232, 54], [286, 20], [236, 96]].map(([x, y]) => `<path d="M${x - 6} ${y}h12M${x - 3} ${y - 5.200}l6 10.400M${x + 3} ${y - 5.200}l-6 10.400" stroke="${W}" stroke-width="2.200" stroke-linecap="round"/>`).join('')}</svg>`,

  gasgraphs: ({ T, F, C, S, W }) => {
    const g = (x, curve, yl, xl, n, k) => `<path d="M${x} 14V108H${x + 104}" fill="none" stroke="${F}" stroke-width="2.800"/>${curve}${T(x - 8, 22, yl, 'text-anchor="end" font-weight="800" font-size="14"')}${T(x + 104, 125, xl, 'text-anchor="end" font-weight="800" font-size="14"')}${T(x + 50, 146, n, 'text-anchor="middle" font-weight="700" font-size="14"')}${T(x + 50, 163, k, 'text-anchor="middle" font-weight="500" font-size="12"')}`;
    let h = ''; for (let i = 0; i <= 40; i++) { const v = 12 + i * 2.2; h += `${i ? 'L' : 'M'}${(28 + v).toFixed(1)} ${(108 - 1050 / v).toFixed(1)}`; }
    return `<svg viewBox="0 0 440 170" role="img" aria-label="Three graphs: pressure falls as volume rises, volume rises with kelvin temperature, and pressure rises with kelvin temperature">
      ${g(28, `<path d="${h}" fill="none" stroke="${C}" stroke-width="3.500"/>`, 'P', 'V', 'Boyle', 'T constant')}
      ${g(180, `<path d="M180 108L272 24" stroke="${C}" stroke-width="3.500"/>`, 'V', 'T (K)', 'Charles', 'P constant')}
      ${g(332, `<path d="M332 108L424 24" stroke="${C}" stroke-width="3.500"/>`, 'P', 'T (K)', 'Gay-Lussac', 'V constant')}</svg>`;
  },

  weatherballoon: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="Two scientists release a tall, half empty weather balloon that carries a small box">
    <path d="M4 142H296" stroke="${F}" stroke-width="4"/><path d="M158 8q26 0 26 24 0 20-12 38-8 12-9 28h-10q-1-16-9-28-12-18-12-38 0-24 26-24Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M148 44q4 22 8 50M168 46q-6 20-8 48" fill="none" stroke="${S}" stroke-width="2.500"/><path d="M158 98v18" stroke="${F}" stroke-width="2"/><rect x="146" y="116" width="24" height="18" rx="3" fill="${C}" stroke="${F}" stroke-width="2.500"/>
    ${[[96, 1], [222, -1]].map(([x, d]) => `<circle cx="${x}" cy="66" r="11" fill="#b98560" stroke="${F}" stroke-width="2.500"/><path d="M${x - 12} 142V96q0-14 12-14t12 14v46Z" fill="#6f8fa0" stroke="${F}" stroke-width="2.500"/><path d="M${x + d * 10} 92L${158 - d * 7} 98" stroke="${F}" stroke-width="6" stroke-linecap="round"/><path d="M${x} 118v24" stroke="${F}" stroke-width="2"/>`).join('')}
    <path d="M20 44q-2-14 12-14 6-12 18-4 12-2 10 12Z" fill="${W}" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/><path d="M240 38q-2-14 12-14 6-12 18-4 12-2 10 12Z" fill="${W}" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/></svg>`,

  balloonrise: ({ T, F, C, S, W }) => `<svg viewBox="0 0 440 176" role="img" aria-label="A balloon at the ground with 1.00 atmosphere, 2.00 cubic meters and 293 kelvin becomes a balloon high up with 0.0100 atmosphere, 152 cubic meters and 223 kelvin">
    <rect x="2" y="2" width="436" height="172" rx="10" fill="${LT}"/><circle cx="54" cy="84" r="17" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M54 101v14" stroke="${F}" stroke-width="2"/><rect x="48" y="115" width="12" height="9" fill="${C}" stroke="${F}" stroke-width="1.500"/>
    ${T(84, 60, 'P₁ = 1.00 atm', 'font-weight="700" font-size="13"')}${T(84, 82, 'V₁ = 2.00 m³', 'font-weight="700" font-size="13"')}${T(84, 104, 'T₁ = 293 K', 'font-weight="700" font-size="13"')}${T(84, 146, 'on the ground', 'text-anchor="middle" font-weight="500" font-size="12.5"')}
    <path d="M172 82h30m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/><circle cx="260" cy="74" r="50" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M260 124v14" stroke="${F}" stroke-width="2"/><rect x="254" y="138" width="12" height="9" fill="${C}" stroke="${F}" stroke-width="1.500"/>
    ${T(320, 60, 'P₂ = 0.0100 atm', 'font-weight="700" font-size="13"')}${T(320, 82, 'V₂ = 152 m³', 'font-weight="700" font-size="13" fill="#8a5631"')}${T(320, 104, 'T₂ = 223 K', 'font-weight="700" font-size="13"')}${T(372, 146, '30 km up', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`,

  roomscale: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A bedroom with a bed, a window and a lamp, standing on a giant scale that shows a question mark">
    <rect x="40" y="8" width="220" height="104" fill="#f3e6db" stroke="${F}" stroke-width="3.500"/><rect x="70" y="22" width="52" height="40" rx="3" fill="#a9c6cf" stroke="${F}" stroke-width="3"/><path d="M96 22v40M70 42h52" stroke="${F}" stroke-width="2.200"/>
    <path d="M130 104V72M130 86H238M238 104V84" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M133 84q0-10 10-10h20q8 0 8 10Z" fill="${W}" stroke="${F}" stroke-width="2.500"/><path d="M160 84q2-12 14-12h50q12 0 12 14v8H133v-10Z" fill="${C}" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M62 104V76M54 104h16" stroke="${F}" stroke-width="3" stroke-linecap="round"/><path d="M54 76h16l-4-11h-8Z" fill="#f0c85a" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/><path d="M186 20h46v24h-46Z" fill="${W}" stroke="${F}" stroke-width="2.500"/><path d="M190 40l12-12 8 8 6-5 12 9Z" fill="${S}" stroke="${F}" stroke-width="1.500" stroke-linejoin="round"/>
    <path d="M26 114H274L266 124H34Z" fill="#8d9a94" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><rect x="104" y="124" width="92" height="30" rx="5" fill="${F}"/>${T(150, 145, "? kg", 'text-anchor="middle" font-weight="800" font-size="17" fill="' + IV + '"')}</svg>`,

  pvnrt: ({ T, F, C, S, W }) => {
    const l = (x, s, f = FO) => T(x, 56, s, `text-anchor="middle" font-weight="800" font-size="40" fill="${f}"`), u = (x, a, b) => T(x, 84, a, 'text-anchor="middle" font-weight="700" font-size="13"') + T(x, 101, b, 'text-anchor="middle" font-weight="500" font-size="12.5"');
    return `<svg viewBox="0 0 440 172" role="img" aria-label="P V equals n R T. If pressure is in atmospheres, R is 0.0821; if pressure is in kilopascals, R is 8.314">
      ${l(44, 'P')}${l(124, 'V')}${T(180, 54, '=', 'text-anchor="middle" font-weight="800" font-size="32"')}${l(238, 'n')}${l(314, 'R', '#8a5631')}${l(394, 'T')}
      ${u(44, 'pressure', 'atm or kPa')}${u(124, 'volume', 'liters')}${u(238, 'amount', 'moles')}${u(314, 'constant', 'choose it')}${u(394, 'temperature', 'kelvin')}
      <rect x="4" y="116" width="212" height="52" rx="8" fill="${LT}"/><rect x="224" y="116" width="212" height="52" rx="8" fill="${CR}"/>${T(110, 137, 'P in atm → R = 0.0821', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(110, 157, 'L·atm/(mol·K)', 'text-anchor="middle" font-weight="500" font-size="13"')}${T(330, 137, 'P in kPa → R = 8.314', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(330, 157, 'L·kPa/(mol·K)', 'text-anchor="middle" font-weight="500" font-size="13"')}</svg>`;
  },

  mountainair: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A climber near the top of a snowy mountain with a sign that says 21 percent oxygen at the bottom and at the top">
    <path d="M4 150L118 26l26 30 22-22 88 116Z" fill="#8fa08f" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M118 26l26 30-12 8-10-8-10 10-12-6ZM166 34l20 27-12 6-8-8-10 6-9-11Z" fill="${W}" stroke="${F}" stroke-width="2" stroke-linejoin="round"/><path d="M4 150H296" stroke="${F}" stroke-width="4"/>
    <circle cx="86" cy="30" r="7" fill="#b98560" stroke="${F}" stroke-width="2"/><path d="M80 60l3-20h9l5 20" fill="#c9594a" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/><path d="M92 44l12-4M106 34l-3 26M82 60l-4 12M95 58l4-8" stroke="${F}" stroke-width="3" stroke-linecap="round"/><rect x="72" y="40" width="9" height="15" rx="3" fill="${C}" stroke="${F}" stroke-width="1.800"/>
    <rect x="194" y="10" width="98" height="36" rx="6" fill="${W}" stroke="${F}" stroke-width="2.600"/>${T(243, 25, 'at the top', 'text-anchor="middle" font-weight="600" font-size="11.5"')}${T(243, 40, 'O₂: 21%', 'text-anchor="middle" font-weight="800" font-size="13.5"')}
    <rect x="200" y="96" width="92" height="36" rx="6" fill="${W}" stroke="${F}" stroke-width="2.600"/><path d="M246 132v18" stroke="${F}" stroke-width="4"/>${T(246, 111, 'at the beach', 'text-anchor="middle" font-weight="600" font-size="11.5"')}${T(246, 126, 'O₂: 21%', 'text-anchor="middle" font-weight="800" font-size="13.5"')}</svg>`,

  partials: ({ T, F, C, S, W }) => {
    const A = [[24, 30], [62, 26], [96, 44], [40, 62], [80, 78], [20, 88]], B = [[30, 36], [84, 34], [60, 70]];
    const box = (x, p, t, n) => `<rect x="${x}" y="10" width="118" height="96" fill="${WA}" stroke="${F}" stroke-width="3.200"/>${p}${T(x + 59, 128, t, 'text-anchor="middle" font-weight="800" font-size="15.5"')}${T(x + 59, 146, n, 'text-anchor="middle" font-weight="500" font-size="12.5"')}`;
    const da = x => A.map(([a, b]) => dot(x + a, b + 8, 6, CL)).join(''), db = x => B.map(([a, b]) => dot(x + a, b + 12, 8, '#ffffff')).join('');
    return `<svg viewBox="0 0 440 170" role="img" aria-label="Gas A alone has 2.0 atmospheres, gas B alone has 1.0 atmosphere, and together in the same volume they have 3.0 atmospheres">
      ${box(4, da(4), '2.0 atm', 'gas A alone')}${T(141, 66, '+', 'text-anchor="middle" font-weight="800" font-size="24"')}${box(160, db(160), '1.0 atm', 'gas B alone')}${T(297, 66, '=', 'text-anchor="middle" font-weight="800" font-size="24"')}${box(316, da(316) + [[50, 48], [104, 74], [62, 90]].map(([a, b]) => dot(316 + a, b, 8, '#ffffff')).join(''), '3.0 atm', 'A and B together')}
      ${T(220, 167, 'Same volume and temperature in the three boxes', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  },

  floorballoon: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="On Saturday a balloon floats at the end of its string; on Sunday a smaller balloon rests on the floor">
    <path d="M4 134H296" stroke="${F}" stroke-width="4"/><path d="M150 14V128" stroke="${F}" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="M76 10q26 0 26 28 0 20-26 36-26-16-26-36 0-28 26-28Z" fill="#c9594a" stroke="${F}" stroke-width="3"/><path d="M70 74h12l-6-6Z" fill="#c9594a" stroke="${F}" stroke-width="2.500" stroke-linejoin="round"/><path d="M76 76q-8 16 0 28t0 28" fill="none" stroke="${F}" stroke-width="2.200"/><path d="M62 28q2-8 10-10" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(66 214 116)"><path d="M214 96q17 0 17 18 0 13-17 23-17-10-17-23 0-18 17-18Z" fill="#c9594a" stroke="${F}" stroke-width="3"/><path d="M210 138h8l-4-4Z" fill="#c9594a" stroke="${F}" stroke-width="2"/><path d="M208 104l3 7M219 103l-2 8" stroke="${F}" stroke-width="1.600"/></g><path d="M192 124q14 12 30 8t40 0" fill="none" stroke="${F}" stroke-width="2.200"/>
    ${T(76, 154, 'Saturday', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(222, 154, 'Sunday', 'text-anchor="middle" font-weight="700" font-size="13.5"')}</svg>`,

  effuse: ({ T, F, C, S, W }) => {
    const box = (x, p, q) => `<rect x="${x}" y="8" width="200" height="92" fill="${WA}"/><path d="M${x + 100} 8V46M${x + 100} 62V100" stroke="${F}" stroke-width="4"/><rect x="${x}" y="8" width="200" height="92" fill="none" stroke="${F}" stroke-width="3"/>${p}${q}`;
    return `<svg viewBox="0 0 440 170" role="img" aria-label="Helium atoms are light and pass through a tiny hole faster; nitrogen molecules are heavier and pass more slowly">
      ${box(4, [[24, 26, 30], [52, 74, 300], [66, 32, 60], [28, 60, 10]].map(([a, b, t]) => mov(4 + a, b, t, 16, W, 4)).join(''), [[122, 54, 0], [146, 28, 330], [150, 78, 40], [172, 48, 10], [124, 84, 90]].map(([a, b, t]) => (b === 84 ? dot(4 + a, b, 4, W) : mov(4 + a, b, t, 13, W, 4))).join(''))}
      ${box(236, [[22, 28, 30], [54, 26, 60], [26, 58, 0], [50, 82, 310], [72, 54, 0], [76, 82, 280]].map(([a, b, t]) => mov(236 + a, b, t, 5, BL, 7)).join(''), [[136, 48, 20], [164, 76, 40]].map(([a, b, t]) => mov(236 + a, b, t, 5, BL, 7)).join(''))}
      ${T(104, 120, 'He: 4.00 g/mol', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(104, 137, 'faster', 'text-anchor="middle" font-weight="500" font-size="13"')}${T(336, 120, 'N₂: 28.02 g/mol', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(336, 137, 'slower', 'text-anchor="middle" font-weight="500" font-size="13"')}
      ${T(220, 163, 'Same temperature: helium escapes 2.65 times as fast.', 'text-anchor="middle" font-weight="600" font-size="13"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-13.01 ===================== */
{
  code: `CHEM-13.01`, titleEs: `¿Por qué se infla la bolsa de papas en el avión?`,
  hook: {
    q: `Why does a bag of chips puff up on an airplane?`, isNew: true, context: `Travel`, art: `chipsplane`,
    intro: `You pack a normal bag of chips. Two hours later, high in the air, it looks like a small pillow. Nobody opened it, and nobody added anything.`,
    notice: `Press gently on a closed bag of chips. Write what you feel and why it doesn't collapse.`,
    wonder: `Write one question you have about air and sealed bags.`,
    predictQ: `Why does the bag get bigger?`,
    options: [`Cabin air leaks into the bag`, `The air inside pushes harder than the air outside`, `The chips let out a gas`],
    leads: `Pressure and kinetic molecular theory`
  },
  notes: {
    subtitle: `Kinetic molecular theory and pressure`,
    idea: `Gas particles never stop moving. Each time they hit a wall, they push it. Pressure is the sum of all those tiny collisions.`,
    diagram: { art: `kmtbox` },
    law: { title: `The model says…`, html: `<p style="font-size:13px;margin-top:6px"><b>1.</b> Particles are tiny and far apart.<br><b>2.</b> They move in straight lines, at random.<br><b>3.</b> They lose no energy when they collide.<br><b>4.</b> They don't attract each other.<br><b>5.</b> Higher kelvin temperature = faster particles.</p><p style="font-size:13px;margin-top:6px;color:var(--forest);font-weight:700">1 atm = 101.3 kPa = 760 mmHg = 760 torr = 14.7 psi</p>` },
    words: [[`pressure`, `force on each unit of area`], [`collision`, `when a particle hits something`], [`atmospheric pressure`, `push of the air around us`], [`ideal gas`, `one that follows the model`]],
    example: {
      q: `The pressure in a city is 98.5 kPa today. How much is it in atm and in mmHg?`,
      steps: [`Asked for: the pressure in atm and in mmHg.`, `98.5 kPa; 1 atm = 101.3 kPa = 760 mmHg.`, `Multiply by a conversion factor.`, `98.5 ÷ 101.3 = 0.972 atm; 0.9724 × 760`, `<b>0.972 atm, or 739 mmHg</b>`, `98.5 is a bit less than 101.3, so it's a bit less than 1 atm.`, `At sea level that's a low reading. It often comes with rain.`]
    },
    watch: `When a gas is heated, its particles move faster. They do <b>not</b> get bigger. <span class="tag c">E02</span> Check the unit in the question before you answer: kPa, atm and mmHg give very different numbers. <span class="tag c">E04</span>`,
    say: [`The pressure is higher because the particles…`, `There are more collisions, so…`]
  },
  practice: {
    subtitle: `Collisions and units`,
    p1: { q: `Convert 2.00 atm.`, fill: `In kPa: 2.00 × ___ = ___<br>In mmHg: 2.00 × ___ = ___<br>More particles: ___ pressure` },
    p2: { q: `The air in a tire is at 32 psi above the outside pressure of 14.7 psi. What is the total pressure in psi and in atm?`, hint: `add first, then convert.` },
    p3: { q: `Typical air pressure in three places:`, table: { head: [`Place`, `P (atm)`], rows: [[`Miami`, `1.00`], [`Denver`, `0.83`], [`Plane cabin`, `0.75`]] }, parts: [`a) Convert each one to kPa.`, `b) A bag is sealed in Miami. Where will it be the most puffed up?`] },
    transfer: { title: `the truth about straws`, q: `People say a straw works because you "suck up" the drink. On the Moon, in open space, a straw wouldn't work at all. Explain what really pushes the drink up.` }
  },
  exit: {
    q1: { q: `What causes the pressure of a gas?`, opts: [`The weight of the container`, `Attractions between particles`, `Collisions of particles with the walls`, `Particles getting bigger`], because: true },
    q2: { q: `A pressure of 380 mmHg is equal to…`, opts: [`0.50 atm`, `2.0 atm`, `380 atm`, `3.8 atm`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica la presión de un gas con choques de partículas y convierte entre atm, kPa, mmHg, torr y psi.`,
    antes: [`Tener una bolsa de papas cerrada o una foto de una inflada en un avión.`, `Repasar conversión de unidades (MATH-04).`, `Abrir una simulación de gases con partículas en movimiento.`],
    demo: `Muestra la foto de la bolsa inflada. Pide que diga qué hay dentro de la bolsa y qué hay fuera.`,
    errores: [[`«Entró aire a la bolsa.»`, `"The bag is sealed. How would air get in?"`], [`«Las partículas crecen con el calor.»`, `"What changes: their size or their speed?"`], [`«El vacío jala.»`, `"Can nothing pull on something? What is pushing?"`]],
    A: `Simulación primero: contar choques con pocas y muchas partículas. Una conversión a la vez.`,
    B: `Relacionar la energía cinética promedio con los kelvin y comparar rapideces de dos gases.`,
    codes: [[`E02`, `creer que las partículas crecen`], [`E04`, `mezclar kPa, atm y mmHg`], [`E03`, `multiplicar en lugar de dividir`]]
  },
  key: {
    hook: `<b>B</b>. The bag was sealed on the ground, with air at normal pressure. In the cabin, the air pressure is lower, so the air inside pushes out harder than the cabin air pushes in, and the bag expands until the two pushes are almost equal.`,
    p1: `101.3, 203 kPa; 760, 1,520 mmHg; higher.`,
    p2: `32 + 14.7 = 47 psi; 47 ÷ 14.7 = 3.2 atm.`,
    p3: `a) 101 kPa, 84 kPa, 76 kPa. b) In the plane cabin: the outside pressure is the lowest there.`,
    transfer: `Claim: the air outside pushes the drink up. Evidence: a straw doesn't work where there's no air. Reasoning: when you take air out of the straw, the pressure inside drops. The atmosphere pushes on the surface of the drink with more pressure, so the liquid goes up. On the Moon nothing pushes.`,
    x1: `<b>C</b>: particles hit the walls.`,
    x2: `<b>A</b>: 380 ÷ 760 = 0.50 atm.`
  }
},

/* ===================== CHEM-13.02 ===================== */
{
  code: `CHEM-13.02`, titleEs: `¿Por qué se ven bajas las llantas en la mañana fría?`,
  hook: {
    q: `Why do car tires look flat on cold mornings?`, isNew: true, context: `Everyday`, art: `coldtire`,
    intro: `Yesterday the tires were fine. Overnight the temperature dropped, and this morning a warning light is on. By noon, after some driving, the light turns off by itself.`,
    notice: `Ask someone who drives if they've seen the tire light on a cold day. Write what they tell you.`,
    wonder: `Write one question you have about gases and temperature.`,
    predictQ: `What happened inside the tires?`,
    options: [`Air leaked out during the night`, `The air particles got smaller`, `The air particles slowed down and push less`],
    leads: `Boyle's, Charles's and Gay-Lussac's laws`
  },
  notes: {
    subtitle: `The simple gas laws`,
    idea: `A gas has pressure, volume and temperature. Keep one fixed, change another, and you can predict the third one.`,
    diagram: { art: `gasgraphs` },
    law: { title: `Three laws`, html: `<table style="margin-top:6px"><thead><tr><th>Constant</th><th>Law</th></tr></thead><tbody><tr><td>T (Boyle)</td><td><b>P₁V₁ = P₂V₂</b></td></tr><tr><td>P (Charles)</td><td><b>V₁/T₁ = V₂/T₂</b></td></tr><tr><td>V (Gay-Lussac)</td><td><b>P₁/T₁ = P₂/T₂</b></td></tr></tbody></table><p style="font-size:13px;margin-top:6px;color:var(--forest);font-weight:700">Always in kelvin: K = °C + 273</p>` },
    words: [[`inversely proportional`, `one goes up, the other goes down`], [`directly proportional`, `both go up together`], [`constant`, `doesn't change`], [`absolute zero`, `0 K, the lowest temperature`]],
    example: {
      q: `A tire has air at 2.40 atm and 25 °C. Overnight it cools to −10 °C. What is the new pressure? (The volume barely changes.)`,
      steps: [`Asked for: P₂, in atm.`, `P₁ = 2.40 atm; T₁ = 25 + 273 = 298 K; T₂ = −10 + 273 = 263 K.`, `V is constant: P₁/T₁ = P₂/T₂`, `P₂ = 2.40 × 263 ÷ 298`, `<b>2.12 atm</b>`, `Colder, so less pressure. It dropped about 12%. OK.`, `That's enough to turn on the warning light. No air was lost.`]
    },
    watch: `Celsius doesn't work here: 20 °C is <b>not</b> twice as hot as 10 °C. Use kelvin. <span class="tag c">E04</span> Ask what stays constant before you choose the law. <span class="tag c">E06</span>`,
    say: [`___ is constant, so I use…`, `If the temperature goes up, the pressure…, because…`]
  },
  practice: {
    subtitle: `Which law is it?`,
    p1: { q: `A gas fills 4.0 L at 1.0 atm. It's pressed to 2.0 atm at the same temperature.`, fill: `Constant: ___ Law: ___<br>1.0 × 4.0 = 2.0 × V₂<br>V₂ = ___ L` },
    p2: { q: `A balloon has a volume of 2.00 L at 20 °C. You put it in the freezer, at −18 °C. What is its new volume?`, hint: `the pressure doesn't change. What unit does T need?` },
    p3: { q: `Air in a closed syringe, at constant temperature:`, table: { head: [`P (atm)`, `V (mL)`], rows: [[`1.0`, `60.`], [`1.5`, `40.`], [`2.0`, `30.`], [`3.0`, `20.`]] }, parts: [`a) Multiply P × V in each row. What do you notice?`, `b) Predict the volume at 2.4 atm.`] },
    transfer: { title: `why the label says "keep away from heat"`, q: `A closed spray can has gas at 3.0 atm and 25 °C. Someone leaves it in a hot car, where it reaches 60. °C. What happens inside?`, cols: [[`In kelvin`, `Both temperatures`], [`New pressure`, `V is constant`], [`With particles`, `Why is it dangerous?`]] }
  },
  exit: {
    q1: { q: `At constant temperature, the volume of a gas is cut in half. Its pressure…`, opts: [`is cut in half`, `stays the same`, `doubles`, `drops to zero`], inline: true, because: true },
    q2: { q: `What is 27 °C in kelvin?`, opts: [`−246 K`, `300. K`, `27 K`, `273 K`], inline: true }
  },
  guide: {
    objetivo: `El alumno elige entre las leyes de Boyle, Charles y Gay-Lussac según lo que se mantiene constante, y resuelve con temperatura en kelvin.`,
    antes: [`Repasar despejes y proporciones (MATH-02 y MATH-03).`, `Tener una simulación de gases con controles de P, V y T.`, `Opcional: una jeringa sin aguja, con la punta tapada.`],
    demo: `Muestra el dibujo del auto. Pregunta qué cambió entre la noche y la mañana, y qué no cambió.`,
    errores: [[`«Se salió el aire.»`, `"Then why does the light turn off at noon?"`], [`«De 10 a 20 °C se duplica la presión.»`, `"How many kelvin are those? Is it double?"`], [`«Al enfriarse, las moléculas se encogen.»`, `"What changes when a gas cools: size or speed?"`]],
    A: `Una ley por vez con tabla «dado / busco». Siempre: escribir qué es constante y pasar a K antes de sustituir.`,
    B: `Leer y dibujar las tres gráficas, extrapolar al cero absoluto y resolver sin que se diga la ley.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E04`, `usar °C en lugar de K`], [`E06`, `elegir la ley equivocada`], [`E03`, `despejar mal la proporción`]]
  },
  key: {
    hook: `<b>C</b>. When air gets colder, its particles move more slowly. They hit the tire less often and more softly, so the pressure drops. As the tires warm up while driving, the pressure goes back up. Even so, if the light is on, check the tires.`,
    p1: `Temperature; Boyle's law; 2.0 L.`,
    p2: `293 K and 255 K; V₂ = 2.00 × 255 ÷ 293 = 1.74 L.`,
    p3: `a) It's always 60: P × V is constant. b) 60. ÷ 2.4 = 25 mL.`,
    transfer: `In kelvin: 298 K and 333 K. New pressure: 3.0 × 333 ÷ 298 = 3.4 atm. With particles: they move faster and hit the walls harder and more often. The can doesn't stretch, so the pressure rises, and it can burst.`,
    x1: `<b>C</b>: half the volume, twice the pressure.`,
    x2: `<b>B</b>: 27 + 273 = 300. K.`,
    note: `En este transfer se califica un punto por columna correcta y uno por usar kelvin.`
  }
},

/* ===================== CHEM-13.03 ===================== */
{
  code: `CHEM-13.03`, titleEs: `¿Por qué sueltan casi vacíos los globos del clima?`,
  hook: {
    q: `Why do weather balloons leave the ground almost empty?`, isNew: true, context: `Weather`, art: `weatherballoon`,
    intro: `Every day, scientists release hundreds of balloons that carry small instruments to study the weather. On the ground, the balloon looks long, soft and only partly filled.`,
    notice: `Look at the drawing or a video of a weather balloon. Write two things that surprise you.`,
    wonder: `Write one question you have about how high a balloon can go.`,
    predictQ: `Why don't they fill it up?`,
    options: [`The gas will take up much more space high up`, `So it goes up more slowly`, `There isn't enough helium`],
    leads: `The combined gas law`
  },
  notes: {
    subtitle: `Combined gas law and Avogadro's law`,
    idea: `When pressure, volume and temperature all change at once, one equation joins the three laws, as long as no gas gets in or out.`,
    diagram: { art: `balloonrise` },
    law: { title: `Two equations`, html: `<p style="${LAW}">P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂</p><p style="font-size:13px"><b>Combined law:</b> the moles don't change. If something is constant, it cancels.</p><p style="${LAW}">V₁ ÷ n₁ = V₂ ÷ n₂</p><p style="font-size:13px"><b>Avogadro's law:</b> same T and P. Twice the moles, twice the volume.</p>` },
    words: [[`initial (1)`, `before the change`], [`final (2)`, `after the change`], [`sealed`, `no gas gets in or out`], [`altitude`, `height above sea level`]],
    example: {
      q: `A balloon has 2.00 m³ of gas at 1.00 atm and 20 °C. At 30 km, it's at 0.0100 atm and −50 °C. What is its volume?`,
      steps: [`Asked for: V₂, in m³.`, `P₁ = 1.00 atm; V₁ = 2.00 m³; T₁ = 293 K; P₂ = 0.0100 atm; T₂ = 223 K.`, `P, V and T change; n doesn't: combined gas law.`, `V₂ = 1.00 × 2.00 × 223 ÷ (293 × 0.0100)`, `<b>152 m³</b>`, `Pressure is 100 times lower; the cold shrinks it a bit. It fits.`, `If it started full, it would burst long before 30 km.`]
    },
    watch: `T in kelvin, and the <b>same</b> units for P and V on both sides. <span class="tag c">E04</span> T₂ goes on top when you solve for V₂. <span class="tag c">E03</span> If gas escapes, this equation doesn't work. <span class="tag c">E06</span>`,
    say: [`P, V and T change, but ___ doesn't, so…`, `The pressure makes it bigger, and the temperature…`]
  },
  practice: {
    subtitle: `Everything changes at once`,
    p1: { q: `1.0 mol of a gas fills 24 L. How much space do 2.5 mol fill at the same T and P?`, fill: `24 ÷ 1.0 = V₂ ÷ ___<br>V₂ = ___ × ___<br>V₂ = ___ L` },
    p2: { q: `A gas has a volume of 500. mL at 27 °C and 1.00 atm. What is its volume at 127 °C and 2.00 atm?`, hint: `one change makes it bigger, the other makes it smaller.` },
    p3: { q: `A gas starts at 1.0 atm, 10. L and 300 K. Three changes:`, table: { head: [`Change`, `P₂ (atm)`, `T₂ (K)`], rows: [[`1`, `2.0`, `300`], [`2`, `1.0`, `450`], [`3`, `3.0`, `600`]] }, parts: [`a) Find V₂ in each change.`, `b) In which ones would a simple gas law be enough?`] },
    transfer: { title: `a bubble going up`, q: `A diver at 30 m breathes out a 1.0 mL bubble. There, the pressure is 4.0 atm and the water is at 10 °C. At the surface it's 1.0 atm and 20 °C.`, cols: [[`In kelvin`, `Both temperatures`], [`Volume at the top`, `Combined gas law`], [`For the diver`, `Why never hold your breath going up?`]] }
  },
  exit: {
    q1: { q: `The pressure and the kelvin temperature of a gas both double. Its volume…`, opts: [`doubles`, `is cut in half`, `stays the same`, `is 4 times bigger`], inline: true, because: true },
    q2: { q: `At the same T and P, which one has the greatest volume?`, opts: [`1 mol of CO₂`, `2 mol of O₂`, `2.5 mol of N₂`, `3 mol of He`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa la ley combinada cuando cambian P, V y T, y la ley de Avogadro para relacionar volumen y moles.`,
    antes: [`Repasar las tres leyes simples y los kelvin (CHEM-13.02).`, `Tener un video del lanzamiento de un globo meteorológico.`, `Preparar una tabla de dos renglones: antes y después.`],
    demo: `Muestra el video del lanzamiento y páusalo cuando se vea el globo flojo. Pregunta por qué no lo llenaron.`,
    errores: [[`«Arriba hace frío, entonces se encoge.»`, `"What else changes up there? Which change is bigger?"`], [`«Un gas pesado ocupa más.»`, `"What does Avogadro's law say about 1 mole of any gas?"`], [`«Uso °C porque es una resta.»`, `"Is it a subtraction or a ratio?"`]],
    A: `Tabla antes / después con seis casillas y tapar con el dedo lo que no cambia.`,
    B: `Despejar cualquiera de las seis variables y llegar a PV = nRT juntando las dos leyes.`,
    codes: [[`E04`, `°C o unidades distintas en cada lado`], [`E03`, `T₂ en el lugar equivocado`], [`E06`, `usar la ley cuando cambia n`]]
  },
  key: {
    hook: `<b>A</b>. High up, the air pressure is much lower, so the gas expands. A balloon with 2 m³ on the ground can reach about 150 m³ at 30 km. If it started full, it would burst very soon.`,
    p1: `2.5; 24 × 2.5; 60. L.`,
    p2: `V₂ = 1.00 × 500. × 400. ÷ (300. × 2.00) = 333 mL.`,
    p3: `a) 5.0 L; 15 L; 6.7 L. b) In 1, Boyle's law (T is constant); in 2, Charles's law (P is constant).`,
    transfer: `In kelvin: 283 K and 293 K. Volume at the top: 4.0 × 1.0 × 293 ÷ (283 × 1.0) = 4.1 mL. For the diver: the air in the lungs expands in the same way. Holding it while going up can injure the lungs, so divers keep breathing and go up slowly.`,
    x1: `<b>C</b>: the two changes cancel each other.`,
    x2: `<b>D</b>: more moles, more volume; the type of gas doesn't matter.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== CHEM-13.04 ===================== */
{
  code: `CHEM-13.04`, titleEs: `¿Cuánto pesa el aire de tu cuarto?`,
  hook: {
    q: `How much does the air in your bedroom weigh?`, isNew: true, context: `Everyday`, art: `roomscale`,
    intro: `You walk through it, you breathe it, and you never feel it in your hands. An "empty" room isn't empty: it's full of air. Imagine you could put all of it on a scale.`,
    notice: `Measure your room, or estimate its length, width and height in meters. Write the three numbers.`,
    wonder: `Write one question you have about the mass of a gas.`,
    predictQ: `The air in a medium bedroom weighs about as much as…`,
    options: [`nothing: air has no weight`, `a ten-year-old child`, `a small car`],
    leads: `The ideal gas law`
  },
  notes: {
    subtitle: `The ideal gas law`,
    idea: `One equation joins the pressure, volume, temperature and moles of a gas. If you know three of them, you can find the fourth.`,
    diagram: { art: `pvnrt` },
    law: { title: `When do I use it?`, html: `<p style="font-size:14px;margin-top:6px"><b>PV = nRT:</b> one moment, and there are moles or grams.</p><p style="font-size:14px;margin-top:6px"><b>Combined law:</b> a before and an after.</p><p style="font-size:14px;margin-top:8px"><b>Honors:</b> M = mRT ÷ (PV) gives the molar mass; density is d = PM ÷ (RT).</p>` },
    words: [[`ideal gas`, `follows PV = nRT`], [`R`, `gas constant; its units matter`], [`STP`, `0 °C and 1 atm`], [`density (gas)`, `grams per liter`]],
    example: {
      q: `A party balloon has 0.500 mol of helium at 22 °C and 1.00 atm. What is its volume?`,
      steps: [`Asked for: V, in liters.`, `n = 0.500 mol; P = 1.00 atm; T = 22 + 273 = 295 K.`, `PV = nRT, with R = 0.0821 because P is in atm.`, `V = 0.500 × 0.0821 × 295 ÷ 1.00`, `<b>12.1 L</b>`, `At STP, half a mole fills 11.2 L. It's warmer here, so a bit more.`, `It's about the size of a large party balloon.`]
    },
    watch: `Match R to your units: atm with 0.0821, kPa with 8.314. <span class="tag c">E04</span> T in kelvin and V in liters, always. <span class="tag c">E04</span> If the problem gives grams, change them to moles first. <span class="tag c">E08</span>`,
    say: [`I use R = ___ because the pressure is in…`, `There's only one moment, so I use…`]
  },
  practice: {
    subtitle: `P, V, n, R and T`,
    p1: { q: `A tank of 10.0 L has gas at 1.50 atm and 300. K. How many moles are there?`, fill: `R = ___ because P is in ___<br>n = PV ÷ (RT) = ___ ÷ ___<br>n = ___ mol` },
    p2: { q: `0.250 mol of gas are in a 5.00 L flask at 27 °C. What is the pressure in <b>kPa</b>?`, hint: `which R has kPa in its units?` },
    p3: { q: `An unknown gas in a lab:`, table: { head: [`Data`, `Value`], rows: [[`Mass`, `1.76 g`], [`Volume`, `0.979 L`], [`P`, `1.00 atm`], [`T`, `25 °C`]] }, parts: [`a) How many moles are there?`, `b) Find the molar mass. Could it be O₂, CO₂ or SO₂?`] },
    transfer: { title: `why popcorn pops`, q: `A popcorn kernel has about 0.020 g of water (18.02 g/mol) and a volume of about 0.15 mL. It pops at about 180 °C. How much space does its steam need at 1.0 atm?`, cols: [[`Moles of water`, `From grams`], [`Volume of steam`, `At 453 K and 1.0 atm`], [`Compare`, `With 0.15 mL`]] }
  },
  exit: {
    q1: { q: `To use R = 0.0821 L·atm/(mol·K), your data must be in…`, opts: [`mL, atm and °C`, `L, kPa and K`, `L, atm and K`, `L, mmHg and °C`], inline: true, because: true },
    q2: { q: `What volume does 1.00 mol of gas fill at 1.00 atm and 273 K?`, opts: [`22.4 L`, `1.00 L`, `273 L`, `0.0821 L`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas con PV = nRT eligiendo el valor de R según las unidades; en Honors, calcula masa molar y densidad.`,
    antes: [`Pedir al alumno las medidas aproximadas de su cuarto, en metros.`, `Repasar despejes (MATH-03) y gramos a moles (CHEM-09.03).`, `Confirmar qué valor de R aparece en la hoja de fórmulas de su escuela.`],
    demo: `Pide que mire su cuarto y diga qué hay en el espacio «vacío». Después, que estime cuánto pesa.`,
    errores: [[`«El aire no pesa.»`, `"What makes a full basketball heavier than a flat one?"`], [`«R siempre es 0.0821.»`, `"What unit is the pressure in this time?"`], [`«Uso los gramos como n.»`, `"What does n mean?"`]],
    A: `Lista de cinco casillas (P, V, n, R, T) con su unidad; llenar y convertir antes de despejar.`,
    B: `Masa molar y densidad de un gas, y combinar con estequiometría (CHEM-12.05).`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E04`, `R que no coincide con las unidades`], [`E08`, `no pasar de gramos a moles`], [`E03`, `despejar mal`]]
  },
  key: {
    hook: `<b>B</b>. A room of 4.0 m × 3.0 m × 2.5 m holds 30 m³, or 30,000 L. At 1.0 atm and 295 K, n = PV ÷ (RT) is about 1,240 mol. Air averages 29 g/mol, so that's about 36 kg. You don't feel it because it surrounds you and pushes on every side.`,
    p1: `0.0821, atm; 15.0 ÷ 24.63; 0.609 mol.`,
    p2: `P = 0.250 × 8.314 × 300. ÷ 5.00 = 125 kPa.`,
    p3: `a) n = 1.00 × 0.979 ÷ (0.0821 × 298) = 0.0400 mol. b) 1.76 ÷ 0.0400 = 44.0 g/mol: it could be CO₂ (44.01 g/mol).`,
    transfer: `Moles of water: 0.020 ÷ 18.02 = 0.0011 mol. Volume of steam: 0.00111 × 0.0821 × 453 ÷ 1.0 = 0.041 L = 41 mL. Compare: that's more than 270 times the volume of the kernel, so the hull can't hold it.`,
    x1: `<b>C</b>: those are the units inside R.`,
    x2: `<b>A</b>: that's the molar volume at STP.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Se supone que toda el agua se vuelve vapor; en realidad es una parte.`
  }
},

/* ===================== CHEM-13.05 ===================== */
{
  code: `CHEM-13.05`, titleEs: `¿Por qué cuesta respirar en la montaña?`,
  hook: {
    q: `The air on a mountain is 21% oxygen, the same as at the beach. Why is it hard to breathe?`, isNew: true, context: `Outdoors`, art: `mountainair`,
    intro: `Climbers on the highest mountains stop to rest every few steps, and many carry tanks of oxygen. But if you analyze the air up there, the percent of oxygen hasn't changed.`,
    notice: `Take a normal breath. Write what you think is in that air, besides oxygen.`,
    wonder: `Write one question you have about breathing at high places.`,
    predictQ: `What's different on the mountain?`,
    options: [`Each breath has fewer oxygen molecules`, `The oxygen molecules are heavier`, `The body can't use cold oxygen`],
    leads: `Dalton's law of partial pressures`
  },
  notes: {
    subtitle: `Dalton's law`,
    idea: `In a mixture, each gas pushes as if it were alone. The total pressure is the sum of the pressures of all the gases.`,
    diagram: { art: `partials` },
    law: { title: `Dalton's law`, html: `<p style="${LAW}">P<sub>total</sub> = P₁ + P₂ + P₃ + …</p><p style="font-size:13.500px"><b>One gas:</b> its fraction × P<sub>total</sub></p><p style="font-size:13.500px;margin-top:6px"><b>Honors:</b> gas collected over water also has water vapor:<br>P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub></p>` },
    words: [[`partial pressure`, `the push of one gas in a mixture`], [`mole fraction`, `moles of one gas ÷ total moles`], [`water vapor`, `water as a gas`], [`mixture`, `two or more gases together`]],
    example: {
      q: `At the top of Mount Everest, the air pressure is about 0.33 atm, and 21% of the air is oxygen. What is the partial pressure of O₂?`,
      steps: [`Asked for: partial pressure of O₂.`, `P<sub>total</sub> = 0.33 atm; fraction of O₂ = 0.21.`, `P of one gas = fraction × P<sub>total</sub>`, `0.21 × 0.33`, `<b>0.069 atm</b>`, `It has to be much less than the total. It is.`, `At sea level it's 0.21 atm: three times as much in each breath.`]
    },
    watch: `The percent can be the same and the <b>amount</b> very different. <span class="tag c">E02</span> All the pressures must be in the same unit before you add them. <span class="tag c">E04</span>`,
    say: [`The partial pressure of ___ is…`, `The percent is the same, but the total pressure…`]
  },
  practice: {
    subtitle: `Adding pressures`,
    p1: { q: `A tank has helium at 2.0 atm and oxygen at 0.5 atm.`, fill: `P<sub>total</sub> = ___ + ___<br>P<sub>total</sub> = ___ atm<br>Fraction of O₂: 0.5 ÷ ___ = ___` },
    p2: { q: `Dry air at 760. mmHg has N₂ at 593 mmHg and O₂ at 159 mmHg. What is the pressure of all the other gases together?`, hint: `the parts add up to the total.` },
    p3: { q: `H₂ is collected over water. The total pressure is 755.0 mmHg.`, table: { head: [`T (°C)`, `P water (mmHg)`], rows: [[`20`, `17.5`], [`25`, `23.8`], [`30`, `31.8`]] }, parts: [`a) At 25 °C, what is the pressure of the dry H₂?`, `b) Why does the water vapor change with temperature?`] },
    transfer: { title: `the mask on the plane`, q: `At 10,700 m the outside pressure is about 0.24 atm. If a plane loses cabin pressure, masks give the passengers extra oxygen.`, cols: [[`At sea level`, `P of O₂ (21% of 1.00 atm)`], [`Up there, no mask`, `P of O₂ (21% of 0.24 atm)`], [`With pure O₂`, `P of O₂. Is it enough?`]] }
  },
  exit: {
    q1: { q: `Three gases in a tank have pressures of 0.30, 0.50 and 0.20 atm. The total is…`, opts: [`0.33 atm`, `0.50 atm`, `0.030 atm`, `1.00 atm`], inline: true, because: true },
    q2: { q: `Air (21% O₂) is pressed to 2.0 atm. The partial pressure of O₂ is…`, opts: [`0.21 atm`, `0.42 atm`, `2.0 atm`, `21 atm`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula presiones parciales en una mezcla de gases y distingue porcentaje de cantidad.`,
    antes: [`Repasar unidades de presión (CHEM-13.01).`, `Tener la foto de un alpinista con tanque de oxígeno.`, `Para Honors: tener la tabla de presión de vapor del agua.`],
    demo: `Muestra el dibujo y lee los dos letreros. Pregunta qué cambia si el porcentaje es igual.`,
    errores: [[`«Arriba hay menos porcentaje de oxígeno.»`, `"Read the two signs. What is the same?"`], [`«El gas más pesado empuja más.»`, `"What decides the pressure: the mass or the number of collisions?"`], [`«Sumo atm con mmHg.»`, `"Can you add 2 meters and 30 centimeters as 32?"`]],
    A: `Sumar con cubos o barras de colores, un color por gas, antes de usar fracciones.`,
    B: `Fracción molar, gas recogido sobre agua y combinar con PV = nRT.`,
    nota: `Tema de 0.5 sesión: se puede unir con el cierre de CHEM-13.04 en la misma hora.`,
    codes: [[`E02`, `confundir porcentaje con cantidad`], [`E04`, `sumar presiones con unidades distintas`], [`E08`, `olvidar el vapor de agua`]]
  },
  key: {
    hook: `<b>A</b>. Up high, the total air pressure is lower, so there are fewer molecules of every gas in each liter. The percent of oxygen is the same, but each breath brings in fewer oxygen molecules.`,
    p1: `2.0 + 0.5; 2.5 atm; 0.5 ÷ 2.5 = 0.2.`,
    p2: `760. − 593 − 159 = 8 mmHg (mostly argon).`,
    p3: `a) 755.0 − 23.8 = 731.2 mmHg. b) Warmer water evaporates more, so there's more vapor pushing.`,
    transfer: `At sea level: 0.21 × 1.00 = 0.21 atm. Up there, no mask: 0.21 × 0.24 = 0.050 atm, about a quarter of normal. With pure O₂: 0.24 atm, a little more than at sea level, so it's enough while the plane goes down.`,
    x1: `<b>D</b>: 0.30 + 0.50 + 0.20 = 1.00 atm.`,
    x2: `<b>B</b>: 0.21 × 2.0 = 0.42 atm.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La máscara real mezcla oxígeno con aire de la cabina; aquí se simplifica.`
  }
},

/* ===================== CHEM-13.06 ===================== */
{
  code: `CHEM-13.06`, titleEs: `¿Por qué el globo amanece en el piso?`,
  hook: {
    q: `Why is a helium balloon on the floor the day after the party?`, isNew: true, context: `Everyday`, art: `floorballoon`,
    intro: `On Saturday it pulled on its string all afternoon. On Sunday it's small, wrinkled and on the floor. The knot is still tight, and there's no hole that you can see.`,
    notice: `Remember an old balloon. Write how it looked and felt compared with a new one.`,
    wonder: `Write one question you have about gases that escape.`,
    predictQ: `What happened to the helium?`,
    options: [`It got heavier overnight`, `It turned into air`, `It escaped through tiny gaps in the rubber`],
    leads: `Graham's law and real gases`
  },
  notes: {
    subtitle: `Effusion and real gases`,
    idea: `At the same temperature, lighter particles move faster, so they escape through tiny holes sooner. That's effusion.`,
    diagram: { art: `effuse` },
    law: { title: `Graham's law`, html: `<p style="${LAW}">rate₁ ÷ rate₂ = √(M₂ ÷ M₁)</p><p style="font-size:13.500px">M is the molar mass. Put the lighter gas as 1.</p><p style="font-size:13.500px;margin-top:6px"><b>Real gases</b> follow PV = nRT well at <b>high T and low P</b>. When it's very cold or squeezed, particles attract each other and take up space.</p>` },
    words: [[`effusion`, `escaping through a tiny hole`], [`diffusion`, `spreading through another gas`], [`rate`, `how fast it happens`], [`real gas`, `doesn't follow the model exactly`]],
    example: {
      q: `How many times faster does He (4.00 g/mol) effuse than N₂ (28.02 g/mol)?`,
      steps: [`Asked for: rate of He ÷ rate of N₂.`, `M of He = 4.00; M of N₂ = 28.02. Same temperature.`, `Graham's law: √(M₂ ÷ M₁), with He as gas 1.`, `√(28.02 ÷ 4.00) = √7.005`, `<b>2.65 times as fast</b>`, `He is lighter, so the answer has to be more than 1. OK.`, `It's 7 times lighter, but not 7 times faster: there's a root.`]
    },
    watch: `The heavier mass goes on <b>top</b> when you compare the lighter gas with it. <span class="tag c">E03</span> Don't forget the square root. <span class="tag c">E08</span> At the same T, the average energy is equal; the speed isn't. <span class="tag c">E02</span>`,
    say: [`___ escapes faster because its molar mass…`, `It isn't ideal here because the particles are…`]
  },
  practice: {
    subtitle: `Who gets out first?`,
    p1: { q: `Compare H₂ (2.02 g/mol) with O₂ (32.00 g/mol).`, fill: `Lighter gas: ___<br>√(___ ÷ ___)<br>It effuses ___ times as fast` },
    p2: { q: `NH₃ (17.04 g/mol) and HCl (36.46 g/mol) start at the two ends of a glass tube. Where they meet, a white ring forms. Is it closer to the NH₃ end or to the HCl end?`, hint: `which one travels farther in the same time?` },
    p3: { q: `The same gas, N₂, in three conditions (it boils at 77 K):`, table: { head: [`Case`, `P (atm)`, `T (K)`], rows: [[`1`, `1`, `300`], [`2`, `500`, `300`], [`3`, `1`, `80`]] }, parts: [`a) In which case does PV = nRT work best?`, `b) Why does it fail in the other two?`] },
    transfer: { title: `the smell from the kitchen`, q: `At room temperature, gas molecules move at hundreds of meters per second. Even so, the smell of dinner takes a minute or more to cross the house. Explain why.` }
  },
  exit: {
    q1: { q: `At the same temperature, which gas effuses fastest?`, opts: [`Ne (20.18 g/mol)`, `CH₄ (16.05 g/mol)`, `CO₂ (44.01 g/mol)`, `Ar (39.95 g/mol)`], inline: true, because: true },
    q2: { q: `A real gas behaves most like an ideal gas at…`, opts: [`low T and high P`, `low T and low P`, `high T and high P`, `high T and low P`], inline: true }
  },
  guide: {
    objetivo: `El alumno compara la rapidez de efusión de dos gases con la ley de Graham y explica cuándo un gas deja de ser ideal.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar masa molar y teoría cinética (CHEM-09.02 y CHEM-13.01).`, `Tener un video del anillo de NH₄Cl. Los gases son irritantes: solo en video.`],
    demo: `Muestra el dibujo de los dos globos. Pregunta qué hay ahora dentro del globo y dónde está lo que falta.`,
    errores: [[`«El nudo se aflojó.»`, `"The knot is tight. Why does an air balloon last longer?"`], [`«Siete veces más ligero, siete veces más rápido.»`, `"What does the square root do to that 7?"`], [`«Los gases ideales existen.»`, `"Do real particles take up space?"`]],
    A: `Ordenar gases por masa molar y predecir quién sale primero, sin calcular la raíz.`,
    B: `Hallar una masa molar desconocida con la razón de rapideces y comentar la ecuación de Van der Waals.`,
    nota: `Tema de 0.5 sesión: cierra la unidad; se puede sumar un repaso mixto de las leyes de los gases.`,
    codes: [[`E03`, `invertir las masas`], [`E08`, `olvidar la raíz`], [`E02`, `confundir energía con rapidez`]]
  },
  key: {
    hook: `<b>C</b>. Rubber has gaps between its molecules. Helium atoms are tiny and fast, so they slip out little by little. The molecules in air are heavier, bigger and slower, so a balloon filled with air lasts longer.`,
    p1: `H₂; √(32.00 ÷ 2.02); 3.98.`,
    p2: `Closer to the HCl end. NH₃ is lighter: √(36.46 ÷ 17.04) = 1.46 times as fast, so it travels farther.`,
    p3: `a) Case 1: normal pressure and far from its boiling point. b) In case 2 the particles are squeezed, and their own volume matters. In case 3 they're slow and almost liquid, so their attractions matter.`,
    transfer: `Claim: the smell takes time because the molecules don't travel in a straight line. Evidence: they're fast, but the smell arrives late. Reasoning: they collide billions of times per second with air molecules and change direction every time. That's diffusion. Moving air carries the smell faster.`,
    x1: `<b>B</b>, CH₄: it has the smallest molar mass.`,
    x2: `<b>D</b>: fast particles, far apart.`
  }
}
);
}
