/* Forth: kits v1.0, unidad CHEM-16 Acids and Bases. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', DK = '#172820', CL = '#BB8055', WA = '#cfe0e4', LT = '#e3e8dc', CR = '#f3e6db', RD = '#c9594a', OX = '#d98873', BL = '#7fa9b8', YE = '#f0c85a';
const LAW = 'font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0';
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,15vw)">${s}</span>`;
const at = (x, y, r, f, s, fs = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="2"/>${s ? `<text x="${x}" y="${y + fs * .36}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="${fs}" fill="${FO}">${s}</text>` : ''}`;
const beaker = (x, y, w, h, f) => `<path d="M${x + 3} ${y + h * .28}H${x + w - 3}V${y + h - 6}q0 5-5 5H${x + 8}q-5 0-5-5Z" fill="${f}"/><path d="M${x} ${y}v${h - 8}q0 8 8 8h${w - 16}q8 0 8-8V${y}" fill="none" stroke="${FO}" stroke-width="3.200"/>`;

window.ART = Object.assign(window.ART || {}, {
  cabbagecups: ({ T, F, C, S, W }) => {
    const cup = (x, f, t) => `<path d="M${x} 72h58l-7 60h-44Z" fill="${W}" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><path d="M${x + 3} 88h52l-5 41H${x + 9}Z" fill="${f}"/>${T(x + 29, 152, t, 'text-anchor="middle" font-weight="700" font-size="13"')}`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Three cups of the same purple cabbage juice: pink with lemon, purple alone and green with baking soda">
      <circle cx="150" cy="34" r="29" fill="#8b5a8c" stroke="${F}" stroke-width="3.200"/><path d="M150 62V30M150 44q-14-2-18-16M150 40q14-2 18-16M150 54q-20 0-24-12M150 52q20 0 24-12" fill="none" stroke="#e6d3e4" stroke-width="3" stroke-linecap="round"/>
      ${cup(22, '#d9658f', '+ lemon')}${cup(121, '#7c5597', 'alone')}${cup(220, '#5f9e74', '+ baking soda')}</svg>`;
  },

  cabbagescale: ({ T, F, C, S, W }) => {
    const c = ['#c8374a', '#d9658f', '#a865a0', '#7c5597', '#5677a8', '#4d9a8a', '#a9b84a'], l = ['1–2', '3–4', '5–6', '7', '8–9', '10–11', '12+'];
    return `<svg viewBox="0 0 440 160" role="img" aria-label="Colors of red cabbage juice from red in strong acids, through purple in neutral water, to green and yellow in bases">
      ${c.map((f, i) => `<rect x="${10 + i * 60}" y="30" width="60" height="56" fill="${f}" stroke="${F}" stroke-width="2.500"/>${T(40 + i * 60, 104, l[i], 'text-anchor="middle" font-weight="800" font-size="14"')}`).join('')}
      ${T(100, 20, 'more acidic', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(340, 20, 'more basic', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(220, 20, 'neutral', 'text-anchor="middle" font-weight="700" font-size="13.5"')}
      <path d="M52 16H24m8-5l-8 5 8 5M388 16h28m-8-5l8 5-8 5" fill="none" stroke="${F}" stroke-width="2.500"/>${T(220, 124, 'pH (approximate colors)', 'text-anchor="middle" font-weight="500" font-size="12.5"')}
      ${T(70, 148, 'lemon, vinegar', 'text-anchor="middle" font-weight="600" font-size="13"')}${T(220, 148, 'water', 'text-anchor="middle" font-weight="600" font-size="13"')}${T(364, 148, 'soap, ammonia', 'text-anchor="middle" font-weight="600" font-size="13"')}</svg>`;
  },

  fishlemon: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A hand squeezes a lemon wedge over a cooked fish on a plate">
    <ellipse cx="140" cy="120" rx="128" ry="30" fill="${W}" stroke="${F}" stroke-width="3.500"/><ellipse cx="140" cy="118" rx="100" ry="20" fill="${IV}" stroke="${F}" stroke-width="1.500"/>
    <path d="M54 112q38-34 96-26 30 4 48 26-20 22-52 26-54 6-92-26Z" fill="#8fa9b0" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><path d="M194 112l38-22-8 22 10 20Z" fill="#8fa9b0" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><path d="M88 94q10 18 0 36" fill="none" stroke="${F}" stroke-width="2.500"/><circle cx="72" cy="107" r="3.500" fill="${F}"/><path d="M112 102q8 8 0 18M130 98q10 12 0 26M150 98q10 12 0 26M170 102q6 8 0 18" fill="none" stroke="${F}" stroke-width="1.800"/>
    <path d="M118 36q28-28 60-6-10 30-36 28-18-2-24-22Z" fill="${YE}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M126 38q22-18 44-4M146 32l4 20M146 32l-12 16M148 32l16 14" fill="none" stroke="${W}" stroke-width="2.500"/>
    ${[[142, 70], [132, 80], [150, 82]].map(([x, y]) => `<path d="M${x} ${y - 6}q5 6 0 10-5-4 0-10Z" fill="${YE}" stroke="${F}" stroke-width="1.500"/>`).join('')}
    <path d="M298 14h-66q-22-4-44 6-14 6-12 12 4 5 16 0l-10 10q-6 8 0 10 6 2 14-6l12-6q22 10 36 4h54Z" fill="#b98560" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/></svg>`,

  protonpass: ({ T, F, C, S, W }) => {
    const nh = (x, n) => { const p = [[-17, 12], [17, 12], [0, -20], [0, 22]]; return p.slice(0, n).map(([a, b]) => at(x + a, 62 + b, 9, W, 'H', 10)).join('') + at(x, 62, 15, BL, 'N'); };
    const oh = (x, n) => [[-16, 12], [16, 12]].slice(0, n).map(([a, b]) => at(x + a, 60 + b, 9, W, 'H', 10)).join('') + at(x, 58, 15, OX, 'O');
    return `<svg viewBox="0 0 440 178" role="img" aria-label="Water gives a hydrogen ion to ammonia; ammonium and hydroxide form. The conjugate pairs are ammonia with ammonium, and water with hydroxide">
      ${nh(50, 3)}${T(92, 66, '+', 'text-anchor="middle" font-weight="800" font-size="20"')}${oh(140, 2)}<path d="M126 40Q104 4 66 30m2-13l-3 14 14 1" fill="none" stroke="${C}" stroke-width="3.500"/>${T(116, 14, 'H⁺', 'font-weight="800" font-size="15" fill="#8a5631"')}
      <path d="M186 57h44l-9-6M230 65h-44l9 6" fill="none" stroke="${F}" stroke-width="2.800"/>${nh(288, 4)}${T(312, 42, '+', 'font-weight="800" font-size="16"')}${T(338, 66, '+', 'text-anchor="middle" font-weight="800" font-size="20"')}${oh(392, 1)}${T(414, 48, '−', 'font-weight="800" font-size="18"')}
      ${T(50, 112, 'base', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(140, 112, 'acid', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(276, 112, 'conjugate acid', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(389, 112, 'conjugate base', 'text-anchor="middle" font-weight="800" font-size="13.5"')}
      <path d="M50 120v14H284v-14" fill="none" stroke="${C}" stroke-width="2.800"/><path d="M140 120v32H388v-32" fill="none" stroke="${F}" stroke-width="2.800"/>${T(94, 149, 'pair', 'text-anchor="middle" font-weight="600" font-size="12" fill="#8a5631"')}${T(264, 169, 'pair', 'text-anchor="middle" font-weight="600" font-size="12"')}</svg>`;
  },

  sodacoffee: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A glass of soda labeled pH 2.5 and a cup of coffee labeled pH 5.0">
    <path d="M46 26h70l-9 104H55Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 46h62l-7 80H57Z" fill="#8a4b32"/>${[[64, 62], [82, 76], [96, 58], [70, 96], [92, 104], [80, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="none" stroke="${W}" stroke-width="1.800"/>`).join('')}<path d="M88 44l12-38" stroke="${RD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M176 60h80v44q0 26-26 26h-28q-26 0-26-26Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M256 72h10q14 0 14 15t-14 15h-10" fill="none" stroke="${F}" stroke-width="6"/><ellipse cx="216" cy="62" rx="40" ry="9" fill="#6b4632" stroke="${F}" stroke-width="3"/>${[[202, 40], [226, 36]].map(([x, y]) => `<path d="M${x} ${y}q-6-7 0-12t0-11" fill="none" stroke="${F}" stroke-width="2.800" stroke-linecap="round"/>`).join('')}
    ${T(81, 152, 'pH 2.5', 'text-anchor="middle" font-weight="800" font-size="16"')}${T(216, 152, 'pH 5.0', 'text-anchor="middle" font-weight="800" font-size="16"')}</svg>`,

  phscale: ({ T, F, C, S, W }) => {
    const c = ['#b8323f', '#c94a45', '#d96a4c', '#e38d52', '#ebb05c', '#efcf6c', '#d9d489', '#a9c58c', '#7fb596', '#62a3a0', '#5490a8', '#5079a5', '#53639a', '#5a508d', '#5c4180'];
    const up = [[2, 'lemon'], [5, 'coffee'], [7.4, 'blood'], [10, 'soap']], dn = [[1.2, 'stomach'], [6.5, 'milk'], [8.1, 'ocean'], [12.5, 'bleach']], X = p => 24 + p * 28;
    return `<svg viewBox="0 0 440 180" role="img" aria-label="The pH scale from 0 to 14 with everyday examples, and the hydrogen ion concentration that goes down ten times with each step">
      ${c.map((f, i) => `<rect x="${10 + i * 28}" y="44" width="28" height="34" fill="${f}" stroke="${F}" stroke-width="1.500"/>${T(24 + i * 28, 66, i, `text-anchor="middle" font-weight="800" font-size="13" fill="${i < 3 || i > 10 ? '#ffffff' : FO}"`)}`).join('')}
      ${up.map(([p, t]) => `<path d="M${X(p)} 30v12" stroke="${F}" stroke-width="2"/>${T(X(p), 24, t, 'text-anchor="middle" font-weight="600" font-size="12.5"')}`).join('')}${dn.map(([p, t]) => `<path d="M${X(p)} 80v12" stroke="${F}" stroke-width="2"/>${T(X(p), 105, t, 'text-anchor="middle" font-weight="600" font-size="12.5"')}`).join('')}
      <path d="M20 122H420m-396-6l-12 6 12 6M416 116l12 6-12 6" fill="none" stroke="${F}" stroke-width="2.600"/><rect x="180" y="112" width="80" height="20" fill="#fff"/>${T(220, 127, 'neutral: 7', 'text-anchor="middle" font-weight="800" font-size="13"')}${T(20, 146, 'more H⁺', 'font-weight="700" font-size="13"')}${T(420, 146, 'more OH⁻', 'text-anchor="end" font-weight="700" font-size="13"')}
      ${T(220, 170, 'One step down in pH = 10 times more H⁺', 'text-anchor="middle" font-weight="800" font-size="14"')}</svg>`;
  },

  vinegarsalad: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A bottle of vinegar pours over a bowl of salad">
    <g transform="rotate(52 86 60)"><path d="M74 6h24v26q18 8 18 26v50q0 8-8 8H64q-8 0-8-8V58q0-18 18-26Z" fill="#e6c78f" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><rect x="72" y="2" width="28" height="10" rx="2" fill="${C}" stroke="${F}" stroke-width="2.500"/><rect x="58" y="64" width="56" height="34" fill="${W}" stroke="${F}" stroke-width="2"/>${T(86, 86, 'vinegar', 'text-anchor="middle" font-weight="800" font-size="13"')}</g>
    <path d="M140 30q24 8 36 42" fill="none" stroke="#d9b06a" stroke-width="5" stroke-linecap="round"/>
    <path d="M136 98q-6-18 12-20 2-14 20-10 10-12 24 0 18-8 24 8 18-4 18 12 14 0 10 12Z" fill="#7fa35c" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><circle cx="172" cy="86" r="10" fill="${RD}" stroke="${F}" stroke-width="2.500"/><circle cx="222" cy="88" r="10" fill="${RD}" stroke="${F}" stroke-width="2.500"/><circle cx="198" cy="82" r="8" fill="#dfe8c8" stroke="${F}" stroke-width="2.200"/>
    <path d="M122 98H258q-4 48-46 50h-44q-42-2-46-50Z" fill="${W}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/></svg>`,

  strongweak: ({ T, F, C, S, W }) => {
    const ion = (x, y) => at(x, y, 7, W, 'H⁺', 8.5), an = (x, y) => at(x, y, 9, S, '−', 13), mol = (x, y) => at(x, y, 9, S, '') + at(x + 11, y - 4, 6.500, W, '');
    return `<svg viewBox="0 0 440 176" role="img" aria-label="Two solutions of the same concentration: all the strong acid is split into ions, and most of the weak acid stays as whole molecules">
      ${beaker(20, 4, 170, 118, WA)}${beaker(250, 4, 170, 118, WA)}
      ${[[46, 54], [82, 48], [122, 58], [164, 50], [60, 84], [104, 88], [144, 82], [44, 106]].map(([x, y]) => ion(x, y)).join('')}${[[64, 64], [102, 66], [146, 62], [170, 74], [80, 104], [124, 106], [166, 104], [38, 80]].map(([x, y]) => an(x, y)).join('')}
      ${[[272, 56], [312, 50], [386, 54], [284, 84], [344, 92], [392, 86], [310, 108]].map(([x, y]) => mol(x, y)).join('')}${ion(352, 60)}${an(364, 110)}
      ${T(105, 141, 'strong: HCl', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(335, 141, 'weak: CH₃COOH', 'text-anchor="middle" font-weight="800" font-size="14.5"')}${T(105, 158, 'all of it splits', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(335, 158, 'only about 1 in 100 splits', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(220, 60, 'same', 'text-anchor="middle" font-weight="700" font-size="12.5"')}${T(220, 76, 'molarity', 'text-anchor="middle" font-weight="700" font-size="12.5"')}</svg>`;
  },

  antacidart: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A person with a hand on the chest after a big meal, next to a bottle of antacid tablets">
    <circle cx="96" cy="38" r="22" fill="#b98560" stroke="${F}" stroke-width="3"/><path d="M84 32l8 3M108 32l-8 3M88 50q8-7 16 0" fill="none" stroke="${F}" stroke-width="2.500" stroke-linecap="round"/><path d="M48 156V96q0-32 32-32h32q32 0 32 32v60Z" fill="#6f8fa0" stroke="${F}" stroke-width="3.200"/><path d="M144 108q-6 22-34 8l-14-10" fill="none" stroke="${F}" stroke-width="17" stroke-linecap="round"/><path d="M144 108q-6 22-34 8l-14-10" fill="none" stroke="#6f8fa0" stroke-width="11" stroke-linecap="round"/><circle cx="95" cy="104" r="9" fill="#b98560" stroke="${F}" stroke-width="2.500"/>
    <path d="M94 92q-10-6-4-16 2 5 5 5-2-9 6-14 0 8 5 11 6 10-4 15Z" fill="#e9973f" stroke="${F}" stroke-width="2.200" stroke-linejoin="round"/>
    <rect x="194" y="46" width="70" height="96" rx="9" fill="${W}" stroke="${F}" stroke-width="3.500"/><rect x="200" y="28" width="58" height="20" rx="4" fill="${C}" stroke="${F}" stroke-width="3"/><rect x="194" y="72" width="70" height="40" fill="${S}" stroke="${F}" stroke-width="2.500"/>${T(229, 97, 'antacid', 'text-anchor="middle" font-weight="800" font-size="14"')}
    ${[[172, 146, '#d9a5b4'], [204, 150, '#a9c6cf'], [274, 150, '#e6cf94']].map(([x, y, f]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="7" fill="${f}" stroke="${F}" stroke-width="2.200"/>`).join('')}</svg>`,

  neutralize: ({ T, F, C, S, W }) => {
    const i = (x, y, f, s, r = 12) => at(x, y, r, f, s, 9.5);
    return `<svg viewBox="0 0 440 168" role="img" aria-label="Hydrochloric acid plus sodium hydroxide gives water molecules, with sodium and chloride ions still dissolved">
      ${beaker(6, 6, 112, 100, WA)}${beaker(158, 6, 112, 100, WA)}${beaker(322, 6, 112, 100, WA)}
      ${i(32, 52, W, 'H⁺')}${i(88, 58, W, 'H⁺')}${i(56, 82, S, 'Cl⁻')}${i(92, 88, S, 'Cl⁻')}${i(184, 52, '#d8b48f', 'Na⁺')}${i(242, 60, '#d8b48f', 'Na⁺')}${i(210, 80, OX, 'OH⁻', 13)}${i(250, 90, OX, 'OH⁻', 13)}
      ${i(344, 48, '#d8b48f', 'Na⁺')}${i(412, 88, '#d8b48f', 'Na⁺')}${i(410, 50, S, 'Cl⁻')}${i(342, 90, S, 'Cl⁻')}${i(378, 58, '#7fb0c2', 'H₂O', 15)}${i(376, 90, '#7fb0c2', 'H₂O', 15)}
      ${T(138, 64, '+', 'text-anchor="middle" font-weight="800" font-size="24"')}<path d="M282 58h28m-10-7l10 7-10 7" fill="none" stroke="${F}" stroke-width="3.200"/>
      ${T(62, 126, 'acid: HCl', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(214, 126, 'base: NaOH', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(378, 126, 'salt + water', 'text-anchor="middle" font-weight="700" font-size="13.5"')}
      <rect x="110" y="138" width="220" height="28" rx="6" fill="${CR}"/>${T(220, 157, 'H⁺ + OH⁻ → H₂O', 'text-anchor="middle" font-weight="800" font-size="15"')}</svg>`;
  },

  poolkit: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A pool test kit: a dropper lets drops fall into a small tube of pool water, and a notepad counts the drops">
    <path d="M4 104q18-10 36 0t36 0 36 0 36 0 36 0 36 0 36 0 36 0v54H4Z" fill="#8fc0cf" stroke="${F}" stroke-width="3"/><path d="M30 126q10-6 20 0t20 0M220 134q10-6 20 0t20 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
    <rect x="106" y="62" width="34" height="78" rx="5" fill="${W}" stroke="${F}" stroke-width="3.200"/><path d="M109 86h28v48q0 3-3 3h-22q-3 0-3-3Z" fill="#d9658f"/><path d="M130 96h8M130 108h8M130 120h8" stroke="${F}" stroke-width="1.800"/>
    <g transform="translate(123 0)"><path d="M-9 4h18v26l-5 8v8h-8v-8l-5-8Z" fill="#e6cf94" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/><path d="M-9 14H9" stroke="${F}" stroke-width="2"/><path d="M0 50q5 6 0 10-5-4 0-10Z" fill="#a9c6cf" stroke="${F}" stroke-width="1.600"/><path d="M0 68q5 6 0 10-5-4 0-10Z" fill="#a9c6cf" stroke="${F}" stroke-width="1.600"/></g>
    <rect x="190" y="14" width="84" height="72" rx="4" fill="${W}" stroke="${F}" stroke-width="3"/>${T(232, 34, 'drops', 'text-anchor="middle" font-weight="800" font-size="14"')}${[0, 1].map(k => `<path d="M${204 + k * 34} 46v20M${210 + k * 34} 46v20M${216 + k * 34} 46v20M${222 + k * 34} 46v20M${200 + k * 34} 64l26-16" stroke="${F}" stroke-width="2.400" stroke-linecap="round"/>`).join('')}</svg>`,

  titrate: ({ T, F, C, S, W }) => `<svg viewBox="0 0 466 194" role="img" aria-label="A buret with base over a flask with acid, and a titration curve that jumps at the equivalence point, pH 7">
    <path d="M22 186V6M10 186h100" stroke="${F}" stroke-width="4"/><path d="M22 26h32M22 82h32" stroke="${F}" stroke-width="3"/><rect x="54" y="4" width="16" height="96" fill="${W}" stroke="${F}" stroke-width="2.600"/><rect x="55.500" y="34" width="13" height="65" fill="#a9c6cf"/><path d="M58 100h8v14h-8Z" fill="${W}" stroke="${F}" stroke-width="2.200"/><path d="M50 106h24" stroke="${C}" stroke-width="5"/>${[20, 34, 48, 62, 76, 90].map(y => `<path d="M64 ${y}h6" stroke="${F}" stroke-width="1.400"/>`).join('')}
    <path d="M54 122v14l-24 42q-2 6 4 6h56q6 0 4-6l-24-42v-14Z" fill="${W}" stroke="${F}" stroke-width="2.800" stroke-linejoin="round"/><path d="M43 158h38l11 19q1 4-3 4H35q-4 0-3-4Z" fill="#f0c4d2"/>${T(80, 22, 'base,', 'font-weight="600" font-size="12"')}${T(80, 37, 'known M', 'font-weight="600" font-size="12"')}${T(94, 152, 'acid +', 'font-weight="600" font-size="12"')}${T(94, 167, 'indicator', 'font-weight="600" font-size="12"')}
    <path d="M196 8V158H432" fill="none" stroke="${F}" stroke-width="2.800"/><path d="M200 146C260 144 302 138 316 118 322 108 320 60 326 46 334 30 380 24 428 22" fill="none" stroke="${C}" stroke-width="4"/><path d="M196 84H320M320 84V158" stroke="${F}" stroke-width="1.500" stroke-dasharray="4 4"/><circle cx="320.500" cy="84" r="5.500" fill="${F}"/>
    ${T(190, 89, '7', 'text-anchor="end" font-weight="800" font-size="13"')}${T(190, 20, 'pH', 'text-anchor="end" font-weight="800" font-size="13"')}${T(334, 82, 'equivalence point', 'font-weight="800" font-size="12.5"')}${T(334, 98, 'moles H⁺ = moles OH⁻', 'font-weight="500" font-size="11"')}${T(314, 178, 'mL of base', 'text-anchor="middle" font-weight="600" font-size="12.5"')}</svg>`
});

(window.KITS ||= []).push(

/* ===================== CHEM-16.01 ===================== */
{
  code: `CHEM-16.01`, titleEs: `¿Por qué cambia de color el jugo de col morada?`,
  hook: {
    q: `Why does red cabbage juice change color?`, isNew: true, context: `Food & drinks`, art: `cabbagecups`,
    intro: `Boil some red cabbage and you get purple water. Add lemon juice, and it turns pink. Add baking soda to another cup, and it turns green. It's the same juice in all of them.`,
    notice: `Look at the three cups. Write which change surprises you the most.`,
    wonder: `Write one question you have about colors in food.`,
    predictQ: `What makes the color change?`,
    options: [`The yellow and white mix with the purple`, `A pigment in the juice reacts to acids and bases`, `The juice gets hotter or colder`],
    leads: `Properties of acids and bases`
  },
  notes: {
    subtitle: `Acids, bases and indicators`,
    idea: `Acids and bases are two families with opposite properties. An indicator shows which one you have by changing color.`,
    diagram: { art: `cabbagescale` },
    law: { title: `How to tell them apart`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Acid</th><th>Base</th></tr></thead><tbody><tr><td>In food</td><td>sour</td><td>bitter</td></tr><tr><td>Feel</td><td>watery</td><td>slippery</td></tr><tr><td>Litmus</td><td>turns <b>red</b></td><td>turns <b>blue</b></td></tr><tr><td>With Mg or Zn</td><td>H₂ bubbles</td><td>usually none</td></tr></tbody></table><p style="font-size:12.500px;margin-top:5px">In a lab, <b>never</b> taste or touch.</p>` },
    words: [[`indicator`, `changes color with acids or bases`], [`litmus`, `red and blue test paper`], [`neutral`, `not acidic or basic`], [`pigment`, `a substance that gives color`]],
    example: {
      q: `A clear liquid turns blue litmus red, makes bubbles with magnesium and conducts electricity. Is it an acid, a base or neutral?`,
      steps: [`Asked for: acid, base or neutral.`, `Blue litmus → red; bubbles with Mg; it conducts.`, `Compare each clue with the table of properties.`, `Red litmus: acid. Bubbles with a metal: acid.`, `<b>It's an acid</b>`, `Conducting doesn't decide it: bases and salts do it too.`, `Two different clues agree, so the conclusion is stronger.`]
    },
    watch: `Not all acids are dangerous, and not all bases are safe: drain cleaner is a base. <span class="tag c">E02</span> Both conduct electricity, so that clue alone isn't enough. <span class="tag c">E05</span>`,
    say: [`It's an acid because the litmus…`, `The evidence for a base is…`]
  },
  practice: {
    subtitle: `Read the clues`,
    p1: { q: `Write <i>acid</i>, <i>base</i> or <i>neutral</i>.`, fill: `Lemon juice: ___<br>Soapy water: ___<br>Pure water: ___` },
    p2: { q: `A cleaning liquid turns cabbage juice green. What will it do to red litmus paper? And to blue litmus paper?`, hint: `first decide if it's an acid or a base.` },
    p3: { q: `Three clear liquids:`, table: { head: [`Liquid`, `Cabbage juice`, `With Mg`], rows: [[`1`, `pink`, `bubbles`], [`2`, `green`, `nothing`], [`3`, `purple`, `nothing`]] }, parts: [`a) Classify each one.`, `b) Which one could be vinegar, salt water or baking soda in water?`] },
    transfer: { title: `flowers that test the soil`, q: `Some hydrangeas have blue flowers in acidic soil and pink flowers in basic soil. A gardener moves a blue plant to another yard, and the next year its flowers are pink. What can you say about the new soil? Compare it with litmus.` }
  },
  exit: {
    q1: { q: `Which one is a property of bases?`, opts: [`They taste sour`, `They feel slippery`, `They turn litmus red`, `They make H₂ with zinc`], inline: true, because: true },
    q2: { q: `Blue litmus turns red in…`, opts: [`soapy water`, `salt water`, `baking soda in water`, `vinegar`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue ácidos de bases por sus propiedades y explica qué hace un indicador.`,
    antes: [`Opcional: que el alumno tenga jugo de col morada, limón y bicarbonato en tres vasos. No usar limpiadores en casa.`, `Tener una foto de papel tornasol rojo y azul.`, `Repasar electrolitos (CHEM-11.01).`],
    demo: `Si hay jugo de col, que agregue el limón frente a la cámara. Si no, muestra el dibujo y pide una predicción.`,
    errores: [[`«Los ácidos queman y las bases no.»`, `"Is orange juice dangerous? Is drain cleaner safe?"`], [`«Conduce, entonces es ácido.»`, `"Does salt water conduct? Is it an acid?"`], [`«El color es por la mezcla.»`, `"Purple plus white: would you expect green?"`]],
    A: `Clasificar productos de cocina con tarjetas de color antes de usar la tabla.`,
    B: `Comparar varios indicadores y estimar el pH con dos de ellos.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de CHEM-16.02 en la misma hora.`,
    codes: [[`E02`, `creer que todo ácido es peligroso`], [`E05`, `decidir con una sola propiedad`], [`E07`, `leer mal la escala de color`]]
  },
  key: {
    hook: `<b>B</b>. The juice has pigments called anthocyanins. Their molecules change a little when they gain or lose H⁺, and the new form absorbs other colors of light. That makes the juice a natural indicator.`,
    p1: `Acid; base; neutral.`,
    p2: `Green means it's a base. Red litmus turns blue; blue litmus stays blue.`,
    p3: `a) 1 is an acid, 2 is a base, 3 is neutral. b) 1 vinegar, 2 baking soda in water, 3 salt water.`,
    transfer: `Claim: the new soil is more basic (less acidic) than the old one. Evidence: the same plant changed from blue to pink. Reasoning: the plant works as an indicator of the soil. Its colors are the opposite of litmus, which is red in acid and blue in base, so you need to know the colors of each indicator.`,
    x1: `<b>B</b>: the other three are properties of acids.`,
    x2: `<b>D</b>: vinegar is the only acid.`,
    note: `El color de la hortensia depende también del aluminio del suelo, que la planta absorbe mejor si el suelo es ácido.`
  }
},

/* ===================== CHEM-16.02 ===================== */
{
  code: `CHEM-16.02`, titleEs: `¿Por qué el limón quita el olor a pescado?`,
  hook: {
    q: `Why does lemon juice get rid of the smell of fish?`, isNew: true, context: `Food & drinks`, art: `fishlemon`,
    intro: `In many countries, fish comes to the table with a slice of lemon. A few drops, and the smell almost disappears. Cooks have done it for centuries without knowing the chemistry.`,
    notice: `Think of a food with a strong smell. Write what people do to make it weaker.`,
    wonder: `Write one question you have about smells.`,
    predictQ: `What does the lemon do?`,
    options: [`It changes the smelly molecules into ones that don't evaporate`, `Its own smell covers the smell of the fish`, `It washes the smell off the fish`],
    leads: `Definitions of acids and bases`
  },
  notes: {
    subtitle: `Who gives, who takes`,
    idea: `An acid gives an H⁺, and a base takes it. After that, the acid has become a base, and the base has become an acid.`,
    diagram: { art: `protonpass` },
    law: { title: `Two definitions`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Acid</th><th>Base</th></tr></thead><tbody><tr><td><b>Arrhenius</b></td><td>makes H⁺ in water</td><td>makes OH⁻ in water</td></tr><tr><td><b>Brønsted–Lowry</b></td><td>gives H⁺</td><td>takes H⁺</td></tr></tbody></table><p style="font-size:13px;margin-top:6px">In water, H⁺ joins a molecule: H⁺ + H₂O → H₃O⁺. Both ways of writing it mean the same.</p>` },
    words: [[`proton`, `another name for H⁺`], [`conjugate pair`, `two formulas that differ by one H⁺`], [`hydronium`, `H₃O⁺`], [`amphoteric`, `can be an acid or a base`]],
    example: {
      q: `Identify the acid, the base and the conjugate pairs: HF + H₂O ⇌ F⁻ + H₃O⁺`,
      steps: [`Asked for: acid, base and two conjugate pairs.`, `HF becomes F⁻. H₂O becomes H₃O⁺.`, `Brønsted–Lowry: who gives H⁺, and who takes it?`, `HF loses one H⁺. H₂O gains one H⁺.`, `<b>Acid HF, base H₂O; pairs HF/F⁻ and H₃O⁺/H₂O</b>`, `In each pair, the difference is one H⁺. OK.`, `With NH₃, water is an acid. Here it's a base: it's amphoteric.`]
    },
    watch: `When you add or take away H⁺, change the <b>charge</b> too: NH₃ + H⁺ is NH₄⁺, not NH₄. <span class="tag c">E05</span> A base doesn't need OH in its formula: NH₃ is a base. <span class="tag c">E02</span> A pair differs by only <b>one</b> H⁺. <span class="tag c">E08</span>`,
    say: [`It acts as an acid because it gives…`, `The conjugate base of ___ is ___.`]
  },
  practice: {
    subtitle: `Follow the H⁺`,
    p1: { q: `Add or take away one H⁺.`, fill: `Conjugate base of HCl: ___<br>Conjugate acid of NH₃: ___<br>Conjugate acid of H₂O: ___` },
    p2: { q: `HCO₃⁻ is amphoteric. What does it become if it gives an H⁺? And if it takes one?`, hint: `don't forget to change the charge.` },
    p3: { q: `Complete the table.`, table: { head: [`Reaction`, hw(`Acid`, 100), hw(`Base`, 100), hw(`Conj. acid`, 100)], rows: [[`HNO₃ + H₂O → NO₃⁻ + H₃O⁺`, ``, ``, ``], [`CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻`, ``, ``, ``], [`CH₃COOH + NH₃ ⇌ CH₃COO⁻ + NH₄⁺`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `trouble in the fish tank`, q: `Fish waste makes ammonia: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. NH₃ harms fish much more than NH₄⁺. Is the same tank more dangerous when its water is acidic or when it's basic? Explain why.` }
  },
  exit: {
    q1: { q: `In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, water is…`, opts: [`the acid: it gives H⁺`, `the base: it takes H⁺`, `the conjugate acid`, `neutral: it does nothing`], because: true },
    q2: { q: `The conjugate base of H₂SO₄ is…`, opts: [`SO₄²⁻`, `H₃SO₄⁺`, `HSO₄⁻`, `OH⁻`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica ácidos, bases y pares conjugados con las definiciones de Arrhenius y Brønsted–Lowry, y reconoce sustancias anfóteras.`,
    antes: [`Repasar iones poliatómicos y cargas (CHEM-06).`, `Preparar una ficha o moneda que represente al H⁺ para pasarla de una molécula a otra.`, `Repasar el sentido de ⇌ (CHEM-15.03).`],
    demo: `Muestra el dibujo. Pregunta qué tiene que pasar para que un olor llegue a la nariz.`,
    errores: [[`«Tapa el olor con otro.»`, `"Does the fish smell come back later, or is it gone?"`], [`«Para ser base necesita OH.»`, `"Where is the OH in NH₃? What did it take?"`], [`«H₂SO₄ y SO₄²⁻ son un par.»`, `"How many H⁺ apart are they?"`]],
    A: `Mover la ficha de H⁺ entre dos dibujos y escribir la fórmula nueva con su carga.`,
    B: `Predecir hacia qué lado se favorece el equilibrio comparando los dos ácidos.`,
    codes: [[`E05`, `no cambiar la carga`], [`E02`, `creer que toda base tiene OH`], [`E08`, `quitar más de un H⁺`]]
  },
  key: {
    hook: `<b>A</b>. The smell comes from amines, small molecules that evaporate easily. Amines are bases: they take H⁺ from the citric acid in the lemon and become ions. Ions stay in the liquid, so they don't reach your nose.`,
    p1: `Cl⁻; NH₄⁺; H₃O⁺.`,
    p2: `It gives H⁺: CO₃²⁻. It takes H⁺: H₂CO₃.`,
    p3: `1: HNO₃, H₂O, H₃O⁺. 2: H₂O, CO₃²⁻, HCO₃⁻. 3: CH₃COOH, NH₃, NH₄⁺.`,
    transfer: `Claim: it's more dangerous when the water is basic. Evidence: NH₃ harms fish more, and the reaction goes both ways. Reasoning: basic water has more OH⁻, a product, so the equilibrium shifts to the left and there's more NH₃. In acidic water, H⁺ uses up OH⁻ and most of it becomes NH₄⁺.`,
    x1: `<b>A</b>: water gives an H⁺ to NH₃ and becomes OH⁻.`,
    x2: `<b>C</b>: take away one H⁺, and the charge becomes 1−.`
  }
},

/* ===================== CHEM-16.03 ===================== */
{
  code: `CHEM-16.03`, titleEs: `¿Es el refresco el doble de ácido que el café?`,
  hook: {
    q: `Soda has a pH of 2.5 and coffee has a pH of 5.0. Is soda twice as acidic?`, isNew: true, context: `Food & drinks`, art: `sodacoffee`,
    intro: `The numbers look simple: 5.0 is two times 2.5. And you may know that a lower pH means more acid. But the pH scale has a trick, a bit like the scale for earthquakes.`,
    notice: `Put these in order, from the most acidic to the least: milk, lemon, soap. Write how you decided.`,
    wonder: `Write one question you have about pH.`,
    predictQ: `Compared with coffee, soda has…`,
    options: [`a little more H⁺`, `2 times as much H⁺`, `about 300 times as much H⁺`],
    leads: `pH and pOH`
  },
  notes: {
    subtitle: `pH and pOH`,
    idea: `pH counts powers of ten. Each step down means 10 times more H⁺, so a small change in pH is a big change in the solution.`,
    diagram: { art: `phscale` },
    law: { title: `Four equations (at 25 °C)`, html: `<p style="${LAW};margin:6px 0 2px">pH = −log[H⁺]</p><p style="${LAW};margin:2px 0">[H⁺] = 10<sup>−pH</sup></p><p style="${LAW};margin:2px 0">pH + pOH = 14.00</p><p style="${LAW};margin:2px 0">[H⁺][OH⁻] = 1.0 × 10⁻¹⁴</p><p style="font-size:12.500px;margin-top:4px">pOH = −log[OH⁻]. Pure water has 1.0 × 10⁻⁷ M of each ion.</p>` },
    words: [[`[H⁺]`, `concentration of H⁺, in mol/L`], [`log`, `the power of 10`], [`neutral`, `[H⁺] = [OH⁻]; pH 7 at 25 °C`], [`K<sub>w</sub>`, `1.0 × 10⁻¹⁴ at 25 °C`]],
    example: {
      q: `A lemonade has [H⁺] = 3.2 × 10⁻³ M. Find its pH and its pOH.`,
      steps: [`Asked for: pH and pOH.`, `[H⁺] = 3.2 × 10⁻³ mol/L, at 25 °C.`, `pH = −log[H⁺]; then pOH = 14.00 − pH`, `−log(3.2 × 10⁻³) = 2.49; 14.00 − 2.49`, `<b>pH 2.49; pOH 11.51</b>`, `10⁻³ gives pH 3 and 10⁻² gives 2, so it's in between. OK.`, `It's below 7: acidic, as you'd expect from lemon.`]
    },
    watch: `<b>Lower</b> pH = <b>more</b> acidic. <span class="tag c">E02</span> On the calculator: (−) log ( 3.2 EE −3 ). Don't lose the minus signs. <span class="tag c">E03</span> If you have [OH⁻], you get pOH, not pH: subtract it from 14. <span class="tag c">E08</span>`,
    say: [`The pH goes down by ___, so [H⁺] is ___ times…`, `I have [OH⁻], so first I find…`]
  },
  practice: {
    subtitle: `Powers of ten`,
    p1: { q: `Tomato juice has a pH of 4.00.`, fill: `[H⁺] = 10 to the power ___<br>pOH = 14.00 − ___ = ___<br>It's an acid / a base: ___` },
    p2: { q: `A cleaner with ammonia has [OH⁻] = 2.0 × 10⁻³ M. Find its pOH and its pH.`, hint: `which one do you get from [OH⁻]?` },
    p3: { q: `Complete the table (25 °C).`, table: { head: [`Solution`, hw(`[H⁺] (M)`, 120), hw(`pH`, 90), hw(`pOH`, 90)], rows: [[`1`, `1.0 × 10⁻²`, ``, ``], [`2`, ``, `8.30`, ``], [`3`, ``, ``, `10.50`]] }, parts: [] },
    transfer: { title: `the ocean is changing`, q: `Around 1850, the surface of the ocean had a pH of about 8.2. Today it's about 8.1, because the water has taken in CO₂ from the air. "It's only 0.1," some people say.`, cols: [[`[H⁺] then`, `At pH 8.2`], [`[H⁺] now`, `At pH 8.1`], [`Percent change`, `Is it "only 0.1"?`]] }
  },
  exit: {
    q1: { q: `The pH goes from 5 to 3. [H⁺] is now…`, opts: [`2 times smaller`, `2 times greater`, `100 times greater`, `100 times smaller`], inline: true, because: true },
    q2: { q: `[H⁺] = 1.0 × 10⁻⁴ M. The pH is…`, opts: [`4.00`, `10.00`, `−4.00`, `0.0001`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula pH, pOH, [H⁺] y [OH⁻], y explica que la escala de pH es logarítmica.`,
    antes: [`Repasar logaritmos y notación científica (MATH-08 y MATH-01).`, `Practicar la secuencia de teclas de log y 10ˣ en la calculadora del alumno.`, `Preguntar qué convención de cifras significativas usa su curso para el pH.`],
    demo: `Muestra los dos vasos con su pH. Pide una estimación y no la corrijas hasta el final.`,
    errores: [[`«5 es el doble de 2.5.»`, `"What does one step on the scale mean?"`], [`«pH alto es más ácido.»`, `"Lemon is 2. Which way is more acidic?"`], [`«−log(2.0 × 10⁻³) es el pH.»`, `"Is that the concentration of H⁺ or OH⁻?"`]],
    A: `Empezar con potencias exactas de 10 (pH enteros) y una recta numérica; calculadora después.`,
    B: `Pasar entre las cuatro cantidades en cualquier orden y calcular el pH después de diluir.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E03`, `log o signos en la calculadora`], [`E02`, `creer que la escala es lineal`], [`E08`, `dar pOH como pH`]]
  },
  key: {
    hook: `<b>C</b>. The difference is 2.5 steps, and each step is a factor of 10: 10<sup>2.5</sup> is about 316. Soda also has a lot of sugar, and that hides the sour taste.`,
    p1: `−4.00 (1.0 × 10⁻⁴ M); 4.00, 10.00; an acid.`,
    p2: `pOH = −log(2.0 × 10⁻³) = 2.70; pH = 14.00 − 2.70 = 11.30.`,
    p3: `1: pH 2.00, pOH 12.00. 2: [H⁺] 5.0 × 10⁻⁹, pOH 5.70. 3: [H⁺] 3.2 × 10⁻⁴, pH 3.50.`,
    transfer: `Then: 10<sup>−8.2</sup> = 6.3 × 10⁻⁹ M. Now: 10<sup>−8.1</sup> = 7.9 × 10⁻⁹ M. Percent change: 7.9 ÷ 6.3 = 1.26, so about 26% more H⁺. It isn't "only 0.1": it makes it harder for corals and shellfish to build their shells. The ocean is still basic, but less than before.`,
    x1: `<b>C</b>: two steps, 10 × 10.`,
    x2: `<b>A</b>: −log(10⁻⁴) = 4.00.`,
    note: `En este transfer se califica un punto por columna correcta y uno por explicar la escala. El pH del refresco y del café varía según la marca y la preparación.`
  }
},

/* ===================== CHEM-16.04 ===================== */
{
  code: `CHEM-16.04`, titleEs: `Si el vinagre es ácido, ¿por qué lo comemos?`,
  hook: {
    q: `Vinegar is an acid. Why can you put it on a salad?`, isNew: true, context: `Food & drinks`, art: `vinegarsalad`,
    intro: `In the movies, acid melts through floors. In a lab, you wear goggles and gloves to handle hydrochloric acid. But in the kitchen, you pour another acid on your lettuce.`,
    notice: `Find two foods with acid in the list of ingredients. Write the name of each acid.`,
    wonder: `Write one question you have about acids you can eat.`,
    predictQ: `What's special about the acid in vinegar?`,
    options: [`It isn't a real acid`, `The oil in the dressing cancels it`, `Only a few of its molecules release H⁺`],
    leads: `Strong and weak acids and bases`
  },
  notes: {
    subtitle: `Strong is not concentrated`,
    idea: `A strong acid splits completely into ions. In a weak acid, most molecules stay whole, so there's much less H⁺.`,
    diagram: { art: `strongweak` },
    law: { title: `Learn the strong ones`, html: `<p style="font-size:13px;margin-top:6px"><b>Strong acids:</b> HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄</p><p style="font-size:13px;margin-top:6px"><b>Strong bases:</b> NaOH, KOH, Ca(OH)₂, Ba(OH)₂</p><p style="font-size:13px;margin-top:6px">Almost all the others are <b>weak</b>, such as CH₃COOH and NH₃. We write them with ⇌.</p><p style="font-size:13px;margin-top:6px"><b>Honors:</b> the smaller the K<sub>a</sub>, the weaker the acid.</p>` },
    words: [[`strong`, `splits completely in water`], [`weak`, `splits only a little`], [`concentrated`, `a lot of acid per liter`], [`Kₐ`, `equilibrium constant of an acid`]],
    example: {
      q: `A 0.10 M solution of acetic acid, CH₃COOH, has a pH of 2.88. What percent of its molecules have released H⁺?`,
      steps: [`Asked for: percent of molecules that split.`, `0.10 M; pH = 2.88.`, `[H⁺] = 10<sup>−pH</sup>; percent = [H⁺] ÷ 0.10 × 100`, `10<sup>−2.88</sup> = 1.3 × 10⁻³ M; 0.0013 ÷ 0.10 × 100`, `<b>About 1.3%</b>`, `Far below 100%, so it's a weak acid. OK.`, `HCl at 0.10 M has a pH of 1.00: about 76 times more H⁺.`]
    },
    watch: `<b>Strong/weak</b> is about how much it splits. <b>Concentrated/dilute</b> is about how much there is. <span class="tag c">E02</span> With a strong acid like HCl, [H⁺] is the molarity. With a weak one, it isn't. <span class="tag c">E06</span>`,
    say: [`It's a weak acid because only…`, `It's concentrated, but not strong, because…`]
  },
  practice: {
    subtitle: `Does it split?`,
    p1: { q: `Write <i>strong</i> or <i>weak</i>, and <i>acid</i> or <i>base</i>.`, fill: `HNO₃: ___ ___<br>NH₃: ___ ___<br>NaOH: ___ ___` },
    p2: { q: `Find the pH of 0.0050 M HNO₃.`, hint: `is it strong? Then what is [H⁺]?` },
    p3: { q: `Three acids, all at 0.10 M:`, table: { head: [`Acid`, `K<sub>a</sub>`], rows: [[`HF`, `6.3 × 10⁻⁴`], [`CH₃COOH`, `1.8 × 10⁻⁵`], [`H₂CO₃`, `4.3 × 10⁻⁷`]] }, parts: [`a) Put them in order, from the strongest to the weakest.`, `b) Which solution has the highest pH? Why?`] },
    transfer: { title: `two bottles in the lab`, q: `Bottle 1 has 0.0010 M HCl. Bottle 2 has 10. M acetic acid, and its [H⁺] is 0.013 M. Someone says: "Bottle 1 is worse, because HCl is a strong acid."`, cols: [[`pH of bottle 1`, `Strong acid`], [`pH of bottle 2`, `Use its [H⁺]`], [`Is that person right?`, `Use "strong" and "concentrated"`]] }
  },
  exit: {
    q1: { q: `A weak acid is one that…`, opts: [`has very little acid in the bottle`, `splits only partly into ions`, `has a pH greater than 7`, `never reacts`], because: true },
    q2: { q: `Which one is a strong acid?`, opts: [`CH₃COOH`, `H₂CO₃`, `HF`, `HNO₃`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue ácidos y bases fuertes de débiles según cuánto se ionizan, y no confunde fuerza con concentración.`,
    antes: [`Repasar pH (CHEM-16.03) y electrolitos fuertes y débiles (CHEM-11.01).`, `Tener la lista de ácidos fuertes que pide su curso.`, `Para Honors: repasar K (CHEM-15.05).`],
    demo: `Muestra el dibujo. Pregunta en qué se parece y en qué se distingue el vinagre del ácido de un laboratorio.`,
    errores: [[`«Débil es que hay poco.»`, `"If I add more vinegar to the glass, do more of its molecules split?"`], [`«HF es débil, entonces es seguro.»`, `"Does strength tell you if something is toxic?"`], [`«pH = −log(0.10) para el vinagre.»`, `"Do all its molecules give H⁺?"`]],
    A: `Dibujar 10 moléculas en dos vasos: en uno se separan todas; en el otro, ninguna o una.`,
    B: `Calcular [H⁺] de un ácido débil a partir de Kₐ y comparar porcentajes de ionización.`,
    codes: [[`E02`, `confundir fuerte con concentrado`], [`E06`, `tratar un ácido débil como fuerte`], [`E03`, `log en la calculadora`]]
  },
  key: {
    hook: `<b>C</b>. Vinegar is about 5% acetic acid, a weak acid. Fewer than 1 in 100 of its molecules release H⁺, enough to taste sour but not to burn you. Even so, concentrated acetic acid does burn: the amount matters too.`,
    p1: `Strong acid; weak base; strong base.`,
    p2: `It's strong, so [H⁺] = 0.0050 M. pH = −log(0.0050) = 2.30.`,
    p3: `a) HF, CH₃COOH, H₂CO₃. b) H₂CO₃: it has the smallest K<sub>a</sub>, so it makes the least H⁺.`,
    transfer: `Bottle 1: −log(0.0010) = 3.00. Bottle 2: −log(0.013) = 1.89. The person isn't right: HCl is strong, but it's very dilute. Acetic acid is weak, but so concentrated that it has 13 times more H⁺. Bottle 2 needs more care.`,
    x1: `<b>B</b>: it's about how much it splits.`,
    x2: `<b>D</b>: the other three aren't on the list.`,
    note: `En este transfer se califica un punto por columna correcta y uno por usar bien «strong» y «concentrated». HF es débil y muy peligroso: conviene decirlo si el alumno pregunta.`
  }
},

/* ===================== CHEM-16.05 ===================== */
{
  code: `CHEM-16.05`, titleEs: `¿Por qué un antiácido calma la acidez?`,
  hook: {
    q: `Why do antacids calm heartburn?`, isNew: true, context: `Health`, art: `antacidart`,
    intro: `After a big, spicy meal, some people feel a burning in the chest: acid from the stomach is going up. They chew a tablet that tastes like chalk, and in minutes it feels better.`,
    notice: `Look at a label of an antacid, or a picture of one. Write the active ingredient.`,
    wonder: `Write one question you have about your stomach.`,
    predictQ: `What does the tablet do?`,
    options: [`It reacts with the acid and uses it up`, `It stops the stomach from making acid`, `It adds water, so the acid is weaker`],
    leads: `Neutralization reactions`
  },
  notes: {
    subtitle: `Acid + base → salt + water`,
    idea: `When an acid meets a base, H⁺ and OH⁻ join to form water. The ions that are left form a salt.`,
    diagram: { art: `neutralize` },
    law: { title: `Two patterns`, html: `<p style="font:700 14.500px/1.400 var(--h);color:var(--forest);margin:8px 0 2px">acid + base → salt + water</p><p style="font-size:13px">HCl + NaOH → NaCl + H₂O</p><p style="font:700 14.500px/1.400 var(--h);color:var(--forest);margin:10px 0 2px">acid + carbonate → salt + water + CO₂</p><p style="font-size:13px">2 HCl + CaCO₃ → CaCl₂ + H₂O + CO₂</p><p style="font-size:13px;margin-top:8px">The <b>salt</b>: cation of the base + anion of the acid.</p>` },
    words: [[`neutralize`, `cancel an acid with a base`], [`salt`, `ionic compound from acid + base`], [`diprotic acid`, `gives two H⁺, like H₂SO₄`], [`net ionic equation`, `only what changes`]],
    example: {
      q: `Predict the products and balance: sulfuric acid, H₂SO₄, and potassium hydroxide, KOH.`,
      steps: [`Asked for: products and a balanced equation.`, `Acid H₂SO₄, with two H⁺. Base KOH, with one OH⁻.`, `Acid + base → salt + water`, `Salt: K⁺ and SO₄²⁻ make K₂SO₄. Two H⁺ need two OH⁻.`, `<b>H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O</b>`, `K 2 and 2; S 1 and 1; H 4 and 4; O 6 and 6. OK.`, `One mole of this acid needs two moles of this base.`]
    },
    watch: `Write the salt with its charges balanced: K₂SO₄, not KSO₄. <span class="tag c">E05</span> Equal moles of acid and base don't always cancel: count H⁺ and OH⁻. <span class="tag c">E06</span> "Salt" isn't only NaCl. <span class="tag c">E02</span>`,
    say: [`The salt has the cation of ___ and the anion of ___.`, `One mole of ___ neutralizes ___ moles of…`]
  },
  practice: {
    subtitle: `Predict and balance`,
    p1: { q: `HNO₃ + NaOH → ?`, fill: `Cation of the base: ___<br>Anion of the acid: ___<br>Products: ___ + ___` },
    p2: { q: `Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O. How many moles of HCl do 0.0100 mol of Mg(OH)₂ neutralize?`, hint: `how many OH⁻ are there in each Mg(OH)₂?` },
    p3: { q: `Write the balanced equation.`, table: { head: [`Reactants`, hw(`Balanced equation`, 330)], rows: [[`HBr + KOH`, ``], [`H₂SO₄ + NaOH`, ``], [`HCl + Ca(OH)₂`, ``]] }, parts: [] },
    transfer: { title: `one tablet, how much acid?`, q: `A tablet has 500. mg of calcium carbonate (100.09 g/mol): CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Treat the acid in the stomach as 0.10 M HCl.`, cols: [[`Moles of CaCO₃`, `From milligrams`], [`Moles of HCl`, `Mole ratio`], [`Volume of acid`, `V = n ÷ M, in mL`]] }
  },
  exit: {
    q1: { q: `HCl + KOH make…`, opts: [`KCl + H₂O`, `KH + ClOH`, `K₂O + HCl`, `KCl + H₂`], inline: true, because: true },
    q2: { q: `How many moles of NaOH neutralize 0.50 mol of H₂SO₄?`, opts: [`0.25 mol`, `0.50 mol`, `1.0 mol`, `2.0 mol`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice los productos de una neutralización, balancea la ecuación y resuelve su estequiometría.`,
    antes: [`Repasar fórmulas iónicas (CHEM-06.03) y balanceo (CHEM-10.02).`, `Tener la foto de una etiqueta de antiácido, sin marca visible.`, `No dar consejos médicos: el tema es la reacción, no el tratamiento.`],
    demo: `Muestra la etiqueta y pregunta qué tipo de sustancia es el ingrediente activo.`,
    errores: [[`«La sal es NaCl.»`, `"Which ions are left in this one?"`], [`«Un mol de ácido con uno de base.»`, `"How many H⁺ does H₂SO₄ give?"`], [`«El agua diluye y ya.»`, `"Does adding water make H⁺ disappear?"`]],
    A: `Tarjetas de iones: juntar H⁺ con OH⁻ y ver qué queda; balancear contando H₂O.`,
    B: `Escribir la ecuación iónica neta e incluir ácidos con dos y tres H⁺.`,
    codes: [[`E05`, `fórmula de la sal mal escrita`], [`E06`, `usar siempre la razón 1:1`], [`E08`, `no balancear`]]
  },
  key: {
    hook: `<b>A</b>. Antacids have a base, such as Mg(OH)₂ or CaCO₃. It reacts with HCl in the stomach and makes a salt and water, so there's less acid. Other medicines work in a different way: they make the stomach produce less acid.`,
    p1: `Na⁺; NO₃⁻; NaNO₃ + H₂O.`,
    p2: `0.0100 × 2 = 0.0200 mol of HCl.`,
    p3: `HBr + KOH → KBr + H₂O. H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O. 2 HCl + Ca(OH)₂ → CaCl₂ + 2 H₂O.`,
    transfer: `Moles of CaCO₃: 0.500 ÷ 100.09 = 0.00500 mol. Moles of HCl: 0.00500 × 2 = 0.0100 mol. Volume: 0.0100 ÷ 0.10 = 0.10 L = 100 mL, about half a cup. The CO₂ explains the burp.`,
    x1: `<b>A</b>: K⁺ and Cl⁻ make the salt; H⁺ and OH⁻ make water.`,
    x2: `<b>C</b>: each H₂SO₄ needs two NaOH.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La acidez real del estómago cambia mucho a lo largo del día.`
  }
},

/* ===================== CHEM-16.06 ===================== */
{
  code: `CHEM-16.06`, titleEs: `¿Cómo se mide el agua de una alberca contando gotas?`,
  hook: {
    q: `How can counting drops tell you what's in a swimming pool?`, isNew: true, context: `Outdoors`, art: `poolkit`,
    intro: `The person who takes care of the pool fills a small tube with water. Then they add drops from a bottle, one by one, counting out loud. Suddenly the color changes, and they write down a number.`,
    notice: `Look at the drawing. Write what you think they do with the number of drops.`,
    wonder: `Write one question you have about testing water.`,
    predictQ: `Why does the number of drops matter?`,
    options: [`More drops make the water cleaner`, `Each drop uses up the same amount of what you're measuring`, `The drops tell you how big the pool is`],
    leads: `Titration`
  },
  notes: {
    subtitle: `Titration`,
    idea: `Add a base you know to an acid you don't, until they cancel exactly. The volume you used tells you the unknown concentration.`,
    diagram: { art: `titrate` },
    law: { title: `At the equivalence point`, html: `<p style="font-size:13px;margin-top:6px"><b>If the ratio is 1:1</b> (HCl + NaOH):</p><p style="${LAW};margin:2px 0 8px">M<sub>a</sub>V<sub>a</sub> = M<sub>b</sub>V<sub>b</sub></p><p style="font-size:13px"><b>If it isn't 1:1</b> (H₂SO₄ + 2 NaOH):<br>M × V → moles → ratio → moles → ÷ V</p><p style="font-size:13px;margin-top:8px"><b>Phenolphthalein:</b> colorless in acid, pink in base. Stop at the first pale pink that stays.</p>` },
    words: [[`titrant`, `the solution in the buret`], [`equivalence point`, `acid and base cancel exactly`], [`end point`, `the indicator changes color`], [`buffer`, `solution that resists a pH change`]],
    example: {
      q: `25.0 mL of HCl need 31.5 mL of 0.100 M NaOH to reach the equivalence point. What is the molarity of the HCl?`,
      steps: [`Asked for: M of HCl.`, `V<sub>a</sub> = 25.0 mL; M<sub>b</sub> = 0.100 M; V<sub>b</sub> = 31.5 mL. Ratio 1:1.`, `M<sub>a</sub>V<sub>a</sub> = M<sub>b</sub>V<sub>b</sub>`, `M<sub>a</sub> = 0.100 × 31.5 ÷ 25.0`, `<b>0.126 M</b>`, `It took more base than acid, so the acid is more than 0.100 M.`, `Both volumes are in mL, so there's no need to change to L.`]
    },
    watch: `M<sub>a</sub>V<sub>a</sub> = M<sub>b</sub>V<sub>b</sub> works only if the ratio is <b>1:1</b>. <span class="tag c">E06</span> Read the buret twice: final − initial. <span class="tag c">E07</span> The pH at equivalence is 7 only for a strong acid with a strong base. <span class="tag c">E02</span>`,
    say: [`At the equivalence point, the moles of…`, `The ratio isn't 1:1, so first I find…`]
  },
  practice: {
    subtitle: `Drop by drop`,
    p1: { q: `20.0 mL of HNO₃ need 15.0 mL of 0.200 M KOH.`, fill: `Ratio HNO₃ : KOH = ___<br>M × 20.0 = ___ × ___<br>M = ___` },
    p2: { q: `10.0 mL of H₂SO₄ need 24.0 mL of 0.100 M NaOH. What is the molarity of the H₂SO₄?`, hint: `the ratio is 1 : 2. Go through moles.` },
    p3: { q: `0.100 M NaOH is added to 25.0 mL of HCl:`, table: { head: [`NaOH (mL)`, `pH`], rows: [[`0`, `1.00`], [`20.0`, `1.95`], [`24.0`, `2.69`], [`25.0`, `7.00`], [`26.0`, `11.29`]] }, parts: [`a) Where is the equivalence point? What is the molarity of the HCl?`, `b) Why should you add the base drop by drop near 25 mL?`] },
    transfer: { title: `why your blood doesn't turn acidic`, q: `When you run, your muscles make acid. But your blood stays near pH 7.4, thanks to a buffer: H₂CO₃ ⇌ H⁺ + HCO₃⁻. Explain what happens to the extra H⁺.` }
  },
  exit: {
    q1: { q: `At the equivalence point of HCl with NaOH…`, opts: [`the volumes are equal`, `there's more base than acid`, `the reaction hasn't started`, `the moles of H⁺ and OH⁻ are equal`], because: true },
    q2: { q: `10.0 mL of HCl need 20.0 mL of 0.100 M NaOH. The HCl is…`, opts: [`0.0500 M`, `0.200 M`, `0.100 M`, `2.00 M`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula una concentración desconocida con datos de titulación; en Honors, lee una curva y explica qué hace un amortiguador.`,
    antes: [`Repasar estequiometría de soluciones (CHEM-12.05) y neutralización (CHEM-16.05).`, `Tener un video o simulación de una titulación con fenolftaleína.`, `Practicar la lectura de una bureta: el cero está arriba.`],
    demo: `Muestra el dibujo y cuenten juntos las rayitas de la libreta. Pregunta qué pasaría si el agua tuviera el doble de lo que se mide.`,
    errores: [[`«Volúmenes iguales, siempre.»`, `"What if the acid is twice as concentrated?"`], [`«MₐVₐ = M_bV_b sirve para H₂SO₄.»`, `"How many OH⁻ does each H₂SO₄ need?"`], [`«La bureta marca lo que queda.»`, `"Where is the zero on a buret?"`]],
    A: `Solo razones 1:1, con tabla de cuatro casillas (Mₐ, Vₐ, M_b, V_b).`,
    B: `Razones distintas, curva de un ácido débil y elección del indicador. Puente a APCHEM-8.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer (Honors) en la siguiente.`,
    codes: [[`E06`, `usar la fórmula sin razón 1:1`], [`E07`, `leer mal la bureta o la curva`], [`E04`, `mezclar mL con L`]]
  },
  key: {
    hook: `<b>B</b>. Every drop has the same amount of a substance that reacts with what you're measuring. When all of it is used up, the indicator changes color. More drops mean that there was more of it. That's a titration, with drops instead of a buret.`,
    p1: `1 : 1; 0.200 × 15.0; 0.150 M.`,
    p2: `NaOH: 0.100 × 0.0240 = 0.00240 mol. H₂SO₄: 0.00240 ÷ 2 = 0.00120 mol. M = 0.00120 ÷ 0.0100 = 0.120 M.`,
    p3: `a) At 25.0 mL, pH 7.00. M = 0.100 × 25.0 ÷ 25.0 = 0.100 M. b) From 24 to 26 mL, the pH jumps from 2.69 to 11.29. One drop too many and you go past the point.`,
    transfer: `Claim: the HCO₃⁻ in the blood takes the extra H⁺. Evidence: the muscles make acid, but the pH stays near 7.4. Reasoning: more H⁺ shifts the equilibrium to the left, toward H₂CO₃, which uses up most of it. H₂CO₃ becomes CO₂, and you breathe it out. That's one reason why you breathe faster when you run.`,
    x1: `<b>D</b>: that's what "equivalence" means.`,
    x2: `<b>B</b>: 0.100 × 20.0 ÷ 10.0 = 0.200 M.`,
    note: `Muchos kits de alberca miden cloro o alcalinidad con otras reacciones; la idea de contar gotas es la misma.`
  }
}
);
}
