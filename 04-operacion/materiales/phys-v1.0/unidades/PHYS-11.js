/* Forth: kits v1.0, unidad PHYS-11 Light and Optics. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b', VI = '#7a5fa3', OR = '#e08a3c';
/* Rayo de luz con punta a la mitad. */
const ray = (x1, y1, x2, y2, c = C, w = 3) => { const mx = x1 + (x2 - x1) * .58, my = y1 + (y2 - y1) * .58; return line([[x1, y1], [x2, y2]], c, w) + arr(x1, y1, mx, my, c, w); };
const cara = (x, y, r, up = 1) => `<g transform="translate(${x} ${y}) scale(${r / 20} ${up * r / 20})">${circ(0, 0, 20, SK, 2.6)}${path('M-20-4Q0-34 20-4Q0-14-20-4Z', F, 1.6)}${dot(-7, 1, 2.4)}${dot(7, 1, 2.4)}${path('M-7 9q7 6 14 0', 'none', 2)}</g>`;

window.ART = Object.assign(window.ART || {}, {
  wifiwall: () => svg(300, 160, 'A router in one room sends Wi-Fi through a wall to a phone in the next room; the light of a lamp stays on its side', `
    <rect x="0" y="0" width="142" height="160" fill="#f6e9b8"/><rect x="158" y="0" width="142" height="160" fill="#7f958b"/><rect x="142" y="-4" width="16" height="168" fill="${CR}" stroke="${F}" stroke-width="3"/><path d="M0 138H142M158 138H300" stroke="${F}" stroke-width="4"/>
    <path d="M44 0V24" stroke="${F}" stroke-width="3"/>${path('M24 46q4-22 20-22t20 22Z', RD, 3)}${circ(44, 50, 6, YE, 2.4)}${[[22, 64, 10, 80], [44, 68, 44, 88], [66, 64, 78, 80]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${OR}" stroke-width="3" stroke-linecap="round"/>`).join('')}
    ${rect(62, 118, 48, 16, F, 4, 2)}<path d="M72 118V98M100 118V98" stroke="${F}" stroke-width="4"/>${dot(74, 126, 2.4, YE)}${dot(82, 126, 2.4, YE)}${[14, 26, 38].map(r => path(`M${100 + r * .82} ${92 - r * .5}q${r * .34} ${r * .5} 0 ${r}`, 'none', 3)).join('')}${[176, 192, 208].map(x => path(`M${x} 72q13 20 0 40`, 'none', 3, I)).join('')}
    <g transform="translate(262 100)">${rect(-15, -28, 30, 54, F, 5, 2)}${rect(-11, -22, 22, 40, SKY, 1, 1)}${[14, 9, 4].map((r, i) => path(`M${-r * .7} ${-4 - r * .5}q${r * .7}-${r * .7} ${r * 1.4} 0`, 'none', 2.2)).join('')}${dot(0, 2, 2.2)}</g>${tt(210, 30, '?', 26, 'm', 800, I)}`),

  emspec: () => {
    const n = [['radio', '1 km – 1 m', S], ['micro-', '1 cm', S], ['infrared', '10⁻⁵ m', '#d9a08c'], ['visible', '', W], ['ultra-', '10⁻⁸ m', '#b8a9d0'], ['X-ray', '10⁻¹⁰ m', S], ['gamma', '10⁻¹² m', S]];
    const b2 = { 0: 'waves', 1: 'waves', 4: 'violet', 6: 'rays' };
    return svg(440, 178, 'The electromagnetic spectrum, from radio waves with long wavelengths to gamma rays with short ones; visible light is a small part from 700 to 400 nanometers', `
      ${line(plot(t => 26 - 14 * Math.sin(2 * Math.PI * (t / 74 + (t / 210) ** 3 * 2.2)), 6, 434, 700), C, 2.6)}
      ${n.map(([a, l, c], i) => rect(4 + i * 62, 50, 60, 40, c, 0, 2) + tt(34 + i * 62, b2[i] ? 67 : 75, a, 12, 'm', 700) + (b2[i] ? tt(34 + i * 62, 82, b2[i], 12, 'm', 700) : '') + (l ? tt(34 + i * 62, 106, l, 11, 'm', 500) : '')).join('')}
      ${path('M191 92L178 122M250 92L262 122', 'none', 1.4)}${[RD, OR, YE, GN, BL, VI].map((c, i) => `<rect x="${178 + i * 14}" y="122" width="14.500" height="20" fill="${c}"/>`).join('')}<rect x="178" y="122" width="84" height="20" fill="none" stroke="${F}" stroke-width="2"/>${tt(176, 158, '700 nm', 11.5, 'm', 600)}${tt(264, 158, '400 nm', 11.5, 'm', 600)}
      ${tt(6, 140, 'long wave', 12.5, 's', 700)}${tt(6, 156, 'low energy', 12.5, 's', 500)}${tt(434, 140, 'short wave', 12.5, 'e', 700)}${tt(434, 156, 'high energy', 12.5, 'e', 500)}`);
  },

  bluesky: () => svg(300, 160, 'A person lies on a hill and looks up at a bright blue sky with white clouds and the Sun', `
    <rect width="300" height="160" fill="#7fb2d9"/>${circ(252, 34, 17, YE, 3)}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${(252 + 23 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(34 + 23 * Math.sin(a * Math.PI / 180)).toFixed(1)}L${(252 + 31 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(34 + 31 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${YE}" stroke-width="3.6" stroke-linecap="round"/>`).join('')}
    ${[[72, 44, 1.1], [170, 66, .8]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-34 10a12 12 0 0 1 6-22 18 18 0 0 1 34-4 13 13 0 0 1 20 26Z" fill="${W}" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/>`).join('')}<path d="M0 132Q90 96 180 120T300 116V160H0Z" fill="${GN}" stroke="${F}" stroke-width="3"/>
    <g transform="translate(150 126) rotate(-84)">${fig(0, 0, .74, { la: [[-10, -84], [-3, -98]], ra: [[10, -84], [3, -98]], shirt: RD })}</g>${tt(122, 92, '?', 26, 'm', 800)}`),

  scatter: () => svg(440, 176, 'At noon, sunlight crosses little air and blue light is scattered to our eyes; at sunset it crosses much more air and mostly orange light arrives', `
    <path d="M40 170A190 190 0 0 1 400 170" fill="none" stroke="${SKY}" stroke-width="40"/><path d="M58 172A170 170 0 0 1 382 172Z" fill="${GN}" stroke="${F}" stroke-width="3"/>${circ(220, 12, 10, YE, 2.4)}${circ(20, 78, 10, YE, 2.4)}
    ${line([[220, 24], [220, 68]], '#e8dfb0', 6)}${[[204, 48], [236, 48], [212, 56], [228, 56]].map(([x, y]) => arr(220, 40, x + (x < 220 ? -10 : 10), y, BL, 2)).join('')}${line([[32, 80], [128, 98]], '#e8dfb0', 6)}${line([[128, 98], [208, 84]], OR, 5)}
    ${[[70, 70], [96, 74], [116, 80]].map(([x, y]) => arr(x, y + 16, x + 4, y - 6, BL, 2)).join('')}${fig(220, 84, .15, {})}${dot(220, 76, 6)}
    ${tt(236, 18, 'noon: short path', 13, 's', 700)}${tt(236, 34, 'blue spreads all over', 12.5, 's', 500)}${tt(14, 36, 'sunset: long path', 13, 's', 700)}${tt(14, 52, 'the blue is lost on the way', 12.5, 's', 500)}${tt(220, 122, 'you', 13, 'm', 700, W)}${tt(152, 112, 'orange arrives', 12.5, 'm', 700, W)}`),

  mirrorwall: () => svg(300, 160, 'A person looks at a mirror and sees a reflection; next to the mirror there is a plain white wall with a question mark', `
    <rect width="300" height="160" fill="${W}"/><path d="M0 146H300V160H0Z" fill="${BR}"/><path d="M0 146H300" stroke="${F}" stroke-width="3"/>${rect(120, 22, 78, 100, '#a8683c', 6, 3)}${rect(128, 30, 62, 84, SKY, 2, 2.6)}<path d="M136 48L152 32M136 64L168 32" stroke="${W}" stroke-width="3"/>
    <clipPath id="esp1103"><rect x="129" y="31" width="60" height="82"/></clipPath><g clip-path="url(#esp1103)">${cara(162, 72, 18)}${path('M138 124q4-32 24-32t24 32Z', RD, 2.6)}</g>${fig(62, 150, 1.12, { ra: [[16, -60], [30, -50]], shirt: RD })}${tt(250, 88, '?', 36, 'm', 800, BR)}${tt(250, 126, 'white wall', 13, 'm', 600)}`),

  planemir: () => svg(440, 180, 'A ray reflects from a flat mirror at the same angle it arrives; the image of a candle appears behind the mirror at the same distance', `
    <path d="M16 126H196" stroke="${F}" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${22 + i * 13} 128l-7 9" stroke="${F}" stroke-width="1.5"/>`).join('')}${dash(106, 22, 106, 126)}${ray(26, 46, 106, 126)}${ray(106, 126, 186, 46)}${ang(106, 126, 40, 90, 135, F, 2)}${ang(106, 126, 40, 45, 90, F, 2)}
    ${tt(88, 74, sb('θ', 'i'), 15, 'm', 800)}${tt(124, 74, sb('θ', 'r'), 15, 'm', 800)}${tt(106, 16, 'normal', 12.5, 'm', 600)}${tt(106, 158, 'same angle in and out', 13.5, 'm', 700)}
    <path d="M330 20V140" stroke="${F}" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M333 ${28 + i * 13}l8 6" stroke="${F}" stroke-width="1.5"/>`).join('')}${rect(254, 82, 12, 40, C, 1, 2.4)}${path('M260 80q-7-9 0-18 7 9 0 18Z', YE, 2)}<g opacity=".5">${rect(394, 82, 12, 40, C, 1, 2.4)}${path('M400 80q-7-9 0-18 7 9 0 18Z', YE, 2)}</g>
    ${dim(260, 134, 328, 134)}${dim(333, 134, 400, 134)}${tt(294, 150, 'd', 14, 'm', 800)}${tt(368, 150, 'd', 14, 'm', 800)}${tt(262, 40, 'object', 13, 'm', 600)}${tt(394, 40, 'image', 13, 'm', 600)}${tt(330, 172, 'the image is behind the mirror', 13, 'm', 700)}`),

  spoonface: () => svg(300, 160, 'A person looks into the hollow side of a big shiny spoon and sees an upside-down face', `
    ${path('M168 96L286 146', 'none', 15)}${path('M168 96L286 146', 'none', 9, '#c5ccc7')}<ellipse cx="134" cy="76" rx="56" ry="64" fill="#c5ccc7" stroke="${F}" stroke-width="4" transform="rotate(-12 134 76)"/><ellipse cx="134" cy="76" rx="45" ry="53" fill="#dfe5e1" stroke="${F}" stroke-width="2" transform="rotate(-12 134 76)"/>
    ${cara(134, 72, 24, -1)}${tt(236, 62, '?', 34, 'm', 800, BR)}<path d="M104 46q8-14 20-18" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`),

  concave: () => {
    const R = 168, cx = 366 - R; let d = ''; for (let i = -24; i <= 24; i++) { const a = i * Math.PI / 180; d += `${i > -24 ? 'L' : 'M'}${(cx + R * Math.cos(a)).toFixed(1)} ${(90 + R * Math.sin(a)).toFixed(1)}`; }
    const xm = y => cx + Math.sqrt(R * R - (y - 90) ** 2);
    return svg(440, 180, 'Ray diagram of a concave mirror: a tall object beyond the center of curvature makes a smaller, upside-down real image between the focus and the center', `
      <path d="${d}" fill="none" stroke="${F}" stroke-width="6"/><path d="M10 90H380" stroke="${GR}" stroke-width="1.8"/>${dot(282, 90, 5)}${dot(198, 90, 5)}${tt(268, 85, 'f', 15, 'm', 800)}${tt(194, 82, 'C', 14, 'm', 800)}
      ${arr(114, 90, 114, 40, F, 5)}${tt(98, 34, 'object', 13.5, 'm', 700)}${ray(114, 40, xm(40), 40)}${line([[xm(40), 40], [198, 140]], C, 3)}${ray(114, 40, 366, 90, BL)}${line([[366, 90], [198, 123.5]], BL, 3)}${arr(230, 90, 230, 117, RD, 5)}${tt(200, 164, 'image: real, upside down, smaller', 13.5, 'm', 700, BR)}
      ${tt(404, 70, 'concave', 13, 'm', 700)}${tt(404, 87, 'mirror', 13, 'm', 700)}`);
  },

  strawglass: () => svg(300, 160, 'A straw in a glass of water looks broken at the surface', `
    ${path('M92 14H208L196 152H104Z', W, 3.6)}<path d="M96.500 62H203.500L196 150H104Z" fill="${SKY}"/><path d="M96 62H204" stroke="${BL}" stroke-width="3"/>${path('M172-2L150 62', 'none', 13)}${path('M172-2L150 62', 'none', 8, RD)}${path('M136 62L112 142', 'none', 13)}${path('M136 62L112 142', 'none', 8, RD)}${path('M92 14H208L196 152H104Z', 'none', 3.6)}${tt(246, 80, '?', 32, 'm', 800, BR)}<path d="M108 30l3 24" stroke="${SS}" stroke-width="4" stroke-linecap="round"/>`),

  refract: () => svg(440, 180, 'A ray goes from air into water and bends toward the normal: 45 degrees in air become 32 degrees in water', `
    <rect x="8" y="90" width="224" height="86" fill="${SKY}"/><path d="M8 90H232" stroke="${BL}" stroke-width="3.6"/>${dash(120, 8, 120, 174)}${ray(46, 16, 120, 90, C, 4)}${ray(120, 90, 170, 170, C, 4)}${dash(120, 90, 190, 160, GR)}${ang(120, 90, 38, 90, 135, F, 2.2)}${ang(120, 90, 42, 270, 302, F, 2.2)}
    ${tt(98, 42, '45°', 14, 'm', 800)}${tt(138, 154, '32°', 14, 'm', 800)}${tt(18, 82, 'air', 13.5, 's', 700)}${tt(18, 108, 'water', 13.5, 's', 700)}${tt(126, 18, 'normal', 12.5, 's', 600)}
    ${pill(248, 14, 186, 152, I)}${tt(341, 38, 'into a slower medium', 13.5, 'm', 800)}${tt(341, 57, '(bigger n)', 12.5, 'm', 500)}${tt(341, 76, 'toward the normal', 14, 'm', 700, BR)}${tt(341, 112, 'into a faster medium', 13.5, 'm', 800)}${tt(341, 131, '(smaller n)', 12.5, 'm', 500)}${tt(341, 150, 'away from the normal', 14, 'm', 700, BR)}`),

  fiberloop: () => svg(300, 160, 'A thin glass fiber with many curves; light goes in at one end and comes out at the other', `
    ${path('M20 40H70Q150 40 150 80T218 122 262 84V40', 'none', 24)}${path('M20 40H70Q150 40 150 80T218 122 262 84V40', 'none', 18, SKY)}${arr(-2, 40, 20, 40, OR, 5)}${arr(262, 34, 262, 6, OR, 5)}${tt(34, 74, 'light in', 13.5, 'm', 700)}${tt(222, 26, 'light out', 13.5, 'm', 700)}${tt(88, 122, '?', 32, 'm', 800, BR)}${tt(152, 150, 'thinner than a hair', 12.5, 'm', 500)}`),

  tir3: () => {
    const r = (x, a, b, t, c) => { const A = a * Math.PI / 180, x0 = x - 60 * Math.tan(A) * .82, y0 = 86 + 60 * .82; const out = b === null ? ray(x, 86, x + 60 * Math.tan(A) * .82, y0, C, 3.4) : b === 90 ? arr(x, 85, x + 58, 85, C, 3.4) : ray(x, 86, x + 48 * Math.sin(b * Math.PI / 180), 86 - 48 * Math.cos(b * Math.PI / 180), C, 3.4); return dash(x, 34, x, 142, GR) + ray(x0, y0, x, 86, C, 3.4) + out + tt(x, 158, t, 13.5, 'm', 700) + tt(x, 175, c, 12.5, 'm', 500); };
    return svg(440, 180, 'Light inside glass reaches the surface at three angles: below the critical angle it gets out, at the critical angle it runs along the surface, and above it all the light reflects back', `
      <rect x="6" y="86" width="428" height="56" fill="${SKY}"/><path d="M6 86H434" stroke="${F}" stroke-width="3"/>${tt(12, 78, 'air', 13, 's', 700)}${tt(12, 136, 'glass', 13, 's', 700)}${r(96, 25, 39, 'small angle', 'light gets out')}${r(224, 42, 90, 'critical angle', '42° in glass')}${r(346, 52, null, 'bigger angle', 'all of it stays in')}`);
  },

  glasses2: () => {
    const g = (x, y) => `<g transform="translate(${x} ${y})">${circ(-20, 0, 15, SKY, 3.4)}${circ(20, 0, 15, SKY, 3.4)}${path('M-5-3q5-5 10 0M-35-3l-7-4M35-3l7-4', 'none', 3.4)}</g>`;
    return svg(300, 160, 'One person puts on glasses to read a book; another one puts on glasses to drive a car', `
      <path d="M150 10V150" stroke="${F}" stroke-width="2" stroke-dasharray="5 5"/>${fig(66, 176, 1.16, { ra: [[18, -62], [34, -72]], la: [[14, -56], [30, -66]], shirt: GN })}${path('M88 96l20-10 24 10-20 12Z', W, 2.8)}<path d="M110 90v14" stroke="${F}" stroke-width="1.6"/>${circ(65, 70, 5, W, 2)}${circ(76, 70, 5, W, 2)}${tt(70, 24, 'only to read', 13.5, 'm', 700)}
      ${tt(226, 24, 'only to drive', 13.5, 'm', 700)}${car(166, 144, 1.14, RD)}${g(226, 60)}<path d="M156 146H296" stroke="${F}" stroke-width="3"/>`);
  },

  lensray: () => svg(440, 180, 'Ray diagram of a converging lens: three rays from the top of an object meet on the other side and form a real, upside-down image', `
    <path d="M8 86H432" stroke="${GR}" stroke-width="1.8"/><path d="M200 14Q224 86 200 158Q176 86 200 14Z" fill="${SKY}" stroke="${F}" stroke-width="3"/>${dot(140, 86, 4.500)}${dot(260, 86, 4.500)}${tt(140, 106, 'f', 14, 'm', 800)}${tt(260, 74, 'f', 14, 'm', 800)}
    ${arr(50, 86, 50, 40, F, 5)}${tt(50, 30, 'object', 13.5, 'm', 700)}${ray(50, 40, 200, 40)}${line([[200, 40], [336, 144.3]], C, 3)}${ray(50, 40, 200, 86, BL)}${line([[200, 86], [326, 124.6]], BL, 3)}${line([[50, 40], [200, 116.7], [340, 116.7]], GN, 3)}${arr(300, 86, 300, 116, RD, 5)}
    ${tt(352, 112, 'image: real,', 13.500, 's', 700, BR)}${tt(352, 129, 'upside down', 13.500, 's', 700, BR)}${dim(50, 168, 198, 168)}${dim(202, 168, 300, 168)}${tt(124, 162, sb('d', 'o'), 14, 'm', 800)}${tt(251, 162, sb('d', 'i'), 14, 'm', 800)}`),

  bubbles: () => {
    const b = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" fill-opacity=".55" stroke="${F}" stroke-width="2.6"/>` + [[RD, .86, 200, 290], [YE, .74, 205, 285], [BL, .62, 210, 280], [VI, .84, 20, 95], [GN, .72, 25, 90]].map(([c, k, a, e]) => ang(x, y, r * k, a, e, c, r * .1)).join('') + `<path d="M${x - r * .5} ${y - r * .52}q${r * .1}-${r * .14} ${r * .24}-${r * .18}" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return svg(300, 160, 'A child blows soap bubbles that shine with bands of many colors', `${ground(4, 130, 150)}${fig(56, 150, .92, { ra: [[16, -72], [30, -82]], shirt: YE })}<path d="M82 74L94 64" stroke="${F}" stroke-width="3.4"/>${circ(98, 58, 7, 'none', 3)}${b(150, 60, 28)}${b(222, 98, 44)}${b(254, 28, 19)}${b(140, 124, 14)}`);
  },

  slits: () => {
    const cy = 84, fr2 = [0, 1, 2, -1, -2].map(m => `<rect x="380" y="${(cy + m * 29 - 8).toFixed(1)}" width="16" height="16" fill="${RD}" opacity="${[1, .8, .5][Math.abs(m)]}"/>`).join('');
    const arcs = y => [22, 44, 66, 88, 110, 132, 154, 176, 198].map(r => { const a = Math.min(40, 2600 / r); return ang(150, y, r, -a, a, y < cy ? C : BL, 1.7); }).join('');
    return svg(440, 180, 'Light goes through two narrow slits; the two sets of waves overlap and make bright and dark bands on a screen', `
      ${[30, 52, 74, 96, 118].map(x => `<path d="M${x} 34V134" stroke="${C}" stroke-width="2"/>`).join('')}${arcs(70)}${arcs(98)}<path d="M150 8V64M150 76V92M150 104V160" stroke="${F}" stroke-width="7"/><rect x="380" y="10" width="16" height="150" fill="${D}"/>${fr2}
      ${tt(74, 24, 'light', 13, 'm', 700)}${tt(150, 176, 'two slits', 13, 'm', 700)}${tt(388, 176, 'screen', 13, 'm', 700)}${tt(402, 88, 'bright', 12.5, 's', 700)}${tt(402, 73, 'dark', 12.5, 's', 500)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-11.01 ===================== */
{
  code: `PHYS-11.01`, titleEs: `¿Por qué el Wi-Fi atraviesa la pared y la luz no?`,
  hook: {
    q: `Why can Wi-Fi go through a wall if light can't?`, isNew: true, context: `Technology`, art: `wifiwall`,
    intro: `The router is in the living room. You're in your bedroom, with the door closed, and your phone has a good signal. But the lamp in the living room doesn't light up your room at all.`,
    notice: `Turn on a TV remote and look at its tip through your phone's camera. Do you see anything?`,
    wonder: `Write one question you have about signals you can't see.`,
    predictQ: `What's the difference between Wi-Fi and light?`,
    options: [`Wi-Fi is a kind of sound`, `They're the same kind of wave, with different wavelengths`, `Wi-Fi is made of particles, and light isn't`],
    leads: `The electromagnetic spectrum and the nature of light`
  },
  notes: {
    subtitle: `One family of waves`,
    idea: `Radio, Wi-Fi, light and X-rays are all electromagnetic waves. They only differ in wavelength, frequency and energy.`,
    diagram: { art: `emspec`, mh: 200 },
    law: { title: `Wave and particle`, html: LAW(`c = f × λ = 3.00 × 10⁸ m/s`, 14.5) + LAW(`E = h × f`, 15.5) + sm(`h = 6.63 × 10⁻³⁴ J·s`) + sm(`<b>Wave:</b> light bends, spreads and interferes.<br><b>Particle:</b> it gives its energy in packets, called photons. We need both models.`) + sm(`Ultraviolet, X-rays and gamma rays can damage cells.`) },
    words: [[`electromagnetic`, `fields that travel, no medium`], [`spectrum`, `all the wavelengths in order`], [`photon`, `one packet of light energy`], [`nanometer, nm`, `10⁻⁹ m`]],
    example: {
      q: `A radio station broadcasts at 100. MHz. How long are its waves?`,
      steps: [`Asked for: λ, in m.`, `f = 100. MHz = 1.00 × 10⁸ Hz; c = 3.00 × 10⁸ m/s.`, `It's electromagnetic, so c = f × λ.`, `λ = 3.00 × 10⁸ ÷ 1.00 × 10⁸`, `<b>3.00 m</b>`, `Radio waves are long, from about 1 m up to kilometers. OK.`, `It moves at the speed of light, not of sound.`]
    },
    watch: `Light doesn't need a medium: it crosses empty space. <span class="tag c">E02</span> A radio wave isn't a sound wave. <span class="tag c">E02</span> Short wavelength means high frequency and high energy. <span class="tag c">E03</span> MHz and nm: change them first. <span class="tag c">E04</span>`,
    say: [`It has a longer wavelength, so its energy…`, `Light acts like a wave when…`]
  },
  practice: {
    subtitle: `Across the spectrum`,
    p1: { q: `Green light has a wavelength of 500. nm.`, fill: `λ = ___ × 10⁻⁷ m<br>f = c ÷ λ = 3.00 × 10⁸ ÷ ___<br>f = ___ Hz` },
    p2: { q: `Infrared warms your skin, but it doesn't give you a sunburn. Ultraviolet does. Which one has photons with more energy? Explain with E = hf.`, hint: `look at the spectrum in your notes. Which one has the higher frequency?` },
    p3: { q: `Which kind of wave is it?`, table: { head: [`Use`, hw(`Kind of wave`, 220), hw(`Longer or shorter λ than visible light?`, 220)], rows: [[`a TV remote`, ``, ``], [`a photo of a broken bone`, ``, ``], [`heating soup in a microwave oven`, ``, ``], [`a car radio`, ``, ``]] }, parts: [] },
    transfer: { title: `looking at the past`, q: `The Sun is 1.50 × 10¹¹ m away. The next nearest star is 4.0 × 10¹⁶ m away. A year is about 3.16 × 10⁷ s.`, cols: [[`Sunlight`, `How many minutes does it take?`], [`Starlight`, `How many years does it take?`], [`Explain it`, `Why is looking at stars like seeing the past?`]] }
  },
  exit: {
    q1: { q: `In empty space, X-rays and radio waves…`, opts: [`don't travel`, `travel, but X-rays are faster`, `travel at the same speed`, `travel, but radio waves are faster`], because: true },
    q2: { q: `Which one has the photons with the most energy?`, opts: [`radio`, `infrared`, `visible`, `ultraviolet`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe el espectro electromagnético, usa c = fλ y explica por qué la luz se modela como onda y como partícula.`,
    antes: [`Repasar v = fλ (PHYS-09.02) y notación científica.`, `Tener un control remoto y la cámara de un teléfono.`, `Repasar prefijos: MHz, GHz, nm.`],
    demo: `Apunta un control remoto a la cámara y presiona un botón: en muchas cámaras se ve un punto de luz.`,
    errores: [[`«El radio es sonido.»`, `"Does the radio signal need air?"`], [`«Los rayos X son más rápidos.»`, `"What is the speed of every wave in this family?"`], [`«La luz es onda o es partícula.»`, `"Can one model explain everything we see?"`]],
    A: `Ordenar tarjetas de usos por longitud de onda; un solo cálculo con c = fλ.`,
    B: `Energía de fotones y evidencia de los dos modelos (HS-PS4-3).`,
    codes: [[`E02`, `confundir ondas de radio con sonido`], [`E04`, `MHz o nm sin convertir`], [`E03`, `errores con potencias de diez`]]
  },
  key: {
    hook: `<b>B</b>. Wi-Fi and light are both electromagnetic waves. Wi-Fi waves are about 12 cm long, and those of visible light are less than a thousandth of a millimeter. A wall absorbs light, but it lets a good part of those longer waves through. Metal, though, blocks both.`,
    p1: `5.00; 5.00 × 10⁻⁷; 6.00 × 10¹⁴ Hz.`,
    p2: `Ultraviolet. It has a higher frequency, and E = hf, so each photon has more energy: enough to damage molecules in the skin.`,
    p3: `Remote: infrared, longer. Bone: X-rays, shorter. Microwave oven: microwaves, longer. Car radio: radio waves, longer.`,
    transfer: `Sunlight: 1.50 × 10¹¹ ÷ 3.00 × 10⁸ = 500. s = 8.33 min. Starlight: 1.33 × 10⁸ s = 4.2 years. Explain it: the light we see tonight left the star years ago, so we see it as it was then.`,
    x1: `<b>C</b>: all of them travel at c.`,
    x2: `<b>D</b>: it has the highest frequency of the four.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. El hook del protector solar que sugiere el temario se parece mucho al de CHEM-04 (quemadura con luz invisible), así que aquí quedó como Practice 2.`
  }
},

/* ===================== PHYS-11.02 ===================== */
{
  code: `PHYS-11.02`, titleEs: `¿Por qué el cielo es azul?`,
  hook: {
    q: `Why is the sky blue?`, isNew: false, context: `Nature`, art: `bluesky`,
    intro: `A glass full of air has no color. A room full of air has no color either. But many miles of that same air, over your head, look bright blue. And at sunset, they turn orange.`,
    notice: `Look at the sky at noon and at sunset, never at the Sun. Write its colors.`,
    wonder: `Write one question you have about colors.`,
    predictQ: `Sunlight has all the colors. Why does the sky look blue?`,
    options: [`The air scatters blue light in every direction`, `It reflects the color of the ocean`, `Air is a gas with a light blue color`],
    leads: `Color and scattering`
  },
  notes: {
    subtitle: `Where colors come from`,
    idea: `White light has all the colors. We see the ones that get to our eyes after the others are absorbed or scattered away.`,
    diagram: { art: `scatter`, mh: 200 },
    law: { title: `Two ways to mix colors`, html: tab([`Mixing light (screens)`, `Mixing ink or paint`], [[`red + green = yellow`, `cyan + yellow = green`], [`green + blue = cyan`, `cyan + magenta = blue`], [`red + blue = magenta`, `magenta + yellow = red`], [`all three = white`, `all three = almost black`]]) + sm(`An object looks <b>red</b> if it reflects red and absorbs the rest.`) },
    words: [[`scatter`, `send in all directions`], [`absorb`, `take in; it turns into heat`], [`reflect`, `bounce back`], [`pigment`, `material that absorbs some colors`]],
    example: {
      q: `A red apple is in a dark room with only a green light. What color does it look?`,
      steps: [`Asked for: the color that gets to your eyes.`, `The light has only green. The apple reflects only red.`, `Compare: what arrives, and what it reflects.`, `Green arrives and gets absorbed. There's no red to reflect.`, `<b>It looks black.</b>`, `Black means that no light gets to your eyes. OK.`, `With white light, it would look red, because red is in it.`]
    },
    watch: `Color isn't only in the object: it also depends on the light. <span class="tag c">E02</span> Mixing light isn't like mixing paint. <span class="tag c">E06</span> The sky isn't blue because of the ocean. <span class="tag c">E02</span>`,
    say: [`It looks ___ because it reflects…`, `At sunset, the light crosses more air, so…`]
  },
  practice: {
    subtitle: `Which colors arrive?`,
    p1: { q: `Every dot of a screen has a red, a green and a blue light.`, fill: `Red and green on: ___<br>All three on: ___<br>All three off: ___` },
    p2: { q: `At sunset, sunlight crosses about 40 times more air than at noon. Why does the Sun look orange or red then?`, hint: `what does the air do to the blue light along the way?` },
    p3: { q: `What color does each thing look?`, table: { head: [`Object`, hw(`Under white light`, 170), hw(`Under red light`, 170), hw(`Under blue light`, 170)], rows: [[`white shirt`, ``, ``, ``], [`red apple`, ``, ``, ``], [`blue jeans`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the ink in a printer`, q: `A screen uses red, green and blue. A printer uses cyan, magenta and yellow ink on white paper.`, cols: [[`Cyan ink`, `Which color does it absorb?`], [`Cyan + yellow`, `What color do you see? Why?`], [`No white ink`, `How does it print white?`]] }
  },
  exit: {
    q1: { q: `A leaf looks green in sunlight because it…`, opts: [`absorbs green light`, `makes green light`, `reflects green light`, `turns white light into green light`], because: true },
    q2: { q: `A red light and a green light overlap on a white wall. You see…`, opts: [`brown`, `white`, `black`, `yellow`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el color de los objetos y del cielo con absorción, reflexión y dispersión, y distingue mezclar luz de mezclar tinta.`,
    antes: [`Repasar el espectro visible (PHYS-11.01).`, `Tener un vaso con agua, unas gotas de leche y la linterna del teléfono.`, `Recordar al alumno que nunca mire directamente al Sol.`],
    demo: `Alumbra con el teléfono un vaso con agua y unas gotas de leche: de lado se ve azulado y de frente, amarillento.`,
    errores: [[`«El cielo refleja el mar.»`, `"What color is the sky in the middle of a desert?"`], [`«Rojo con verde da café.»`, `"With paint or with light?"`], [`«La hoja absorbe el verde.»`, `"Then which color gets to your eyes?"`]],
    A: `Tres preguntas fijas: qué luz llega, qué se absorbe, qué se refleja.`,
    B: `Relacionar la dispersión con la longitud de onda y explicar por qué el cielo no se ve violeta.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-11.03 en la misma hora.`,
    codes: [[`E02`, `creer que el color está solo en el objeto`], [`E06`, `mezclar luz como si fuera pintura`], [`E05`, `no considerar qué luz llega`]]
  },
  key: {
    hook: `<b>A</b>. The molecules of the air scatter short waves much more than long ones. So blue light bounces around the whole sky and reaches your eyes from every direction, and the other colors go almost straight through. The ocean looks blue mostly for other reasons.`,
    p1: `yellow; white; black.`,
    p2: `Along such a long path, the air scatters almost all the blue light away in other directions. What's left to arrive is mostly orange and red.`,
    p3: `White shirt: white, red, blue. Red apple: red, red, black (or almost). Blue jeans: blue, black (or almost), blue.`,
    transfer: `Cyan ink absorbs red, and reflects green and blue. Cyan + yellow: green; cyan takes away red, yellow takes away blue, and only green is left. No white ink: it leaves the paper blank, and the paper reflects all the colors.`,
    x1: `<b>C</b>: the reflected color is the one we see.`,
    x2: `<b>D</b>: with light, red + green = yellow.`,
    note: `Violeta se dispersa aún más que el azul, pero el Sol emite menos, la atmósfera alta absorbe una parte y el ojo es menos sensible a él.`
  }
},

/* ===================== PHYS-11.03 ===================== */
{
  code: `PHYS-11.03`, titleEs: `¿Por qué los espejos reflejan la luz?`,
  hook: {
    q: `Why do mirrors reflect light?`, isNew: false, context: `Everyday`, art: `mirrorwall`,
    intro: `A white wall reflects a lot of light: that's why a white room is so bright. A mirror reflects a lot of light, too. But only in one of them can you fix your hair.`,
    notice: `Look at your reflection in a new spoon, a window and a phone that's off. Where is it sharpest?`,
    wonder: `Write one question you have about mirrors.`,
    predictQ: `Why can't you see your face in a white wall?`,
    options: [`The wall absorbs all the light`, `Mirrors make their own light`, `The wall is rough and sends the light everywhere`],
    leads: `Reflection and plane mirrors`
  },
  notes: {
    subtitle: `Law of reflection`,
    idea: `Light bounces off at the same angle it arrives. In a flat mirror, the image seems to be behind the glass, just as far as you are.`,
    diagram: { art: `planemir`, mh: 200 },
    law: { title: `Plane mirrors`, html: LAW(`θ<sub>i</sub> = θ<sub>r</sub>`) + sm(`Both angles are measured from the <b>normal</b>.`) + sm(`The image in a flat mirror is:`) + `<ul class="ul" style="font-size:13px"><li>as far behind as the object is in front</li><li>the same size, and right side up</li><li><b>virtual</b>: the light doesn't really come from there</li></ul>` },
    words: [[`normal`, `line at 90° to the surface`], [`virtual image`, `light only seems to come from it`], [`smooth`, `rays stay in order`], [`rough`, `rays go in all directions`]],
    example: {
      q: `You stand 1.5 m in front of a flat mirror. How far away does your image look? You take one step of 0.5 m closer. And now?`,
      steps: [`Asked for: distance from you to your image, twice.`, `First 1.5 m from the mirror, and then 1.0 m.`, `The image is as far behind the mirror as you are in front.`, `1.5 + 1.5 = 3.0 m; 1.0 + 1.0 = 2.0 m`, `<b>3.0 m, and then 2.0 m</b>`, `You moved 0.5 m, and the image got 1.0 m closer. OK.`, `To take a photo of your image, focus at 3.0 m, not 1.5 m.`]
    },
    watch: `If the angle is given from the <b>surface</b>, subtract it from 90° first. <span class="tag c">E06</span> You can see a virtual image; you just can't catch it on a screen. <span class="tag c">E02</span> The wall reflects light, too. <span class="tag c">E02</span>`,
    say: [`The angle from the normal is…`, `The image is virtual because…`]
  },
  practice: {
    subtitle: `Angles and images`,
    p1: { q: `A ray hits a mirror and makes a 30° angle with its <b>surface</b>.`, fill: `normal: 90° − ___ = ___<br>θ<sub>r</sub> = ___<br>between the two rays: ___` },
    p2: { q: `You walk toward a flat mirror at 1.0 m/s. How fast does your image come toward <b>you</b>?`, hint: `both of you move. Compare the distance now and one second later.` },
    p3: { q: `Smooth or rough? Could you see your face?`, table: { head: [`Surface`, hw(`Smooth or rough for light?`, 210), hw(`Can you see a clear image?`, 210)], rows: [[`a lake with no wind`, ``, ``], [`a sheet of paper`, ``, ``], [`a phone that's turned off`, ``, ``], [`a windy lake`, ``, ``]] }, parts: [] },
    transfer: { title: `how tall should the mirror be?`, q: `You're 1.70 m tall, and you want to buy the smallest mirror that shows your whole body. Draw yourself, the mirror, and the rays that go from your shoes to your eyes.`, cols: [[`Your shoes`, `Where on the mirror do those rays bounce?`], [`Its height`, `The smallest one, in m`], [`Step back`, `Does it help to stand farther away?`]] }
  },
  exit: {
    q1: { q: `Your image in a flat mirror is…`, opts: [`real, in front of the mirror`, `virtual, behind the mirror`, `on the surface of the glass`, `smaller than you`], because: true },
    q2: { q: `A ray arrives at 25° from the normal. The reflected ray leaves at…`, opts: [`25° from the normal`, `65° from the normal`, `50° from the normal`, `90° from the normal`] }
  },
  guide: {
    objetivo: `El alumno aplica la ley de la reflexión y localiza imágenes virtuales en espejos planos.`,
    antes: [`Tener un espejo pequeño, una regla y un transportador.`, `Repasar ángulos complementarios.`, `No usar apuntadores láser: basta la linterna del teléfono.`],
    demo: `Alumbra un espejo y una hoja blanca con la linterna del teléfono, y pide que compare las manchas de luz en la pared.`,
    errores: [[`«La pared no refleja.»`, `"Then how can you see it?"`], [`«La imagen está sobre el vidrio.»`, `"If you focus a camera on the glass, is your face sharp?"`], [`«Mido el ángulo desde el espejo.»`, `"Where is the normal?"`]],
    A: `Trazar rayos con regla y transportador; medir y comparar los dos ángulos.`,
    B: `Dos espejos en ángulo recto y campo visual de un espejo.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-11.02 en la misma hora.`,
    codes: [[`E06`, `medir el ángulo desde la superficie`], [`E02`, `creer que una imagen virtual no se puede ver`], [`E07`, `trazar mal los rayos`]]
  },
  key: {
    hook: `<b>C</b>. Both reflect light. The metal behind the glass of a mirror is so smooth that rays that arrive in order leave in order, and your eye can rebuild your face. A wall is rough for light, so the rays from each point of your face go everywhere and mix.`,
    p1: `30°, 60°; 60°; 120°.`,
    p2: `2.0 m/s. In one second, you move 1.0 m, and your image also moves 1.0 m toward the mirror.`,
    p3: `Still lake: smooth, yes. Paper: rough, no. Phone: smooth, yes (dark). Windy lake: rough, no; it's broken into pieces.`,
    transfer: `Your shoes: halfway between the height of your shoes and your eyes. Its height: half of yours, 0.85 m, hung at the right height. Step back: it doesn't help. The angles change, but the piece of mirror you use is the same.`,
    x1: `<b>B</b>: the rays only seem to come from there.`,
    x2: `<b>A</b>: the two angles are equal.`,
    note: `En este transfer se califica un punto por columna correcta y uno por el dibujo con rayos.`
  }
},

/* ===================== PHYS-11.04 ===================== */
{
  code: `PHYS-11.04`, titleEs: `¿Por qué te ves de cabeza en una cuchara?`,
  hook: {
    q: `Why does a spoon turn you upside down?`, isNew: true, context: `Food & drinks`, art: `spoonface`,
    intro: `Look at the inside of a shiny soup spoon. There you are: tiny, and upside down. Now turn it over and look at the back. You're right side up again, with a huge nose.`,
    notice: `Bring the inside of a spoon very close to one eye. Does the image flip at some point?`,
    wonder: `Write one question you have about curved mirrors.`,
    predictQ: `Why are you upside down on the inside?`,
    options: [`Its curve makes the light rays cross`, `Metal always turns images over`, `The spoon is smaller than your face`],
    leads: `Curved mirrors`
  },
  notes: {
    subtitle: `Concave and convex`,
    idea: `A concave mirror brings rays together at its focus. If you're beyond the focus, your image is real and upside down.`,
    diagram: { art: `concave`, mh: 200 },
    law: { title: `Mirror equation`, html: LAW(`${fr(`1`, `f`)} = ${fr(`1`, `d<sub>o</sub>`)} + ${fr(`1`, `d<sub>i</sub>`)} &nbsp; m = −${fr(`d<sub>i</sub>`, `d<sub>o</sub>`)}`, 15) + tab([``, `+`, `−`], [[`f`, `concave`, `convex`], [`d<sub>i</sub>`, `in front: real`, `behind: virtual`], [`m`, `right side up`, `upside down`]]) },
    words: [[`concave`, `curved in, like a cave`], [`convex`, `curved out, like a ball`], [`focus, f`, `where parallel rays meet; f = R ÷ 2`], [`magnification, m`, `image size ÷ object size`]],
    example: {
      q: `You hold a pen 30. cm from a concave mirror with f = 10. cm. Where is its image, and what is it like?`,
      steps: [`Asked for: d<sub>i</sub> and m.`, `f = +10. cm, because it's concave; d<sub>o</sub> = 30. cm.`, `1/d<sub>i</sub> = 1/f − 1/d<sub>o</sub>; then m = −d<sub>i</sub>/d<sub>o</sub>`, `1/10. − 1/30. = 2/30.; d<sub>i</sub> = 15 cm; m = −15 ÷ 30.`, `<b>15 cm in front; upside down, half the size</b>`, `d<sub>i</sub> is positive: a real image. m is negative: upside down. OK.`, `You could catch that image on a sheet of paper.`]
    },
    watch: `After you find 1/d<sub>i</sub>, turn it over to get d<sub>i</sub>. <span class="tag c">E08</span> For a convex mirror, f is negative. <span class="tag c">E03</span> Don't mix cm and m. <span class="tag c">E04</span> Sketch the rays to check your signs. <span class="tag c">E09</span>`,
    say: [`The image is real because d<sub>i</sub>…`, `It's upside down because m…`]
  },
  practice: {
    subtitle: `Images in curved mirrors`,
    p1: { q: `A candle is 30. cm from a concave mirror with f = 20. cm.`, fill: `1/d<sub>i</sub> = 1/___ − 1/___<br>d<sub>i</sub> = ___ cm<br>m = −___ ÷ 30. = ___` },
    p2: { q: `A makeup mirror is concave, with f = 50. cm. Your face is 25 cm from it. Find d<sub>i</sub> and m. Why is it useful?`, hint: `you're closer than the focus, so expect a negative d<sub>i</sub>.` },
    p3: { q: `Fill in the table. Watch the signs.`, table: { head: [`f (cm)`, `d<sub>o</sub> (cm)`, hw(`d<sub>i</sub> (cm)`, 130), hw(`m`, 110), hw(`Real or virtual?`, 160)], rows: [[`+10.`, `20.`, ``, ``, ``], [`+10.`, `5.0`, ``, ``, ``], [`−10.`, `10.`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `objects in mirror are closer`, q: `In the U.S., the passenger-side mirror of a car is convex, and a message on it says that objects are closer than they appear. Take f = −2.0 m and a car 10. m behind.`, cols: [[`The image`, `d<sub>i</sub>, in m`], [`Its size`, `m, and what it means`], [`The message`, `Why is it there? Why use a convex mirror?`]] }
  },
  exit: {
    q1: { q: `An object is beyond the center of curvature of a concave mirror. Its image is…`, opts: [`virtual and right side up`, `real and upside down`, `there's no image`, `bigger and right side up`], because: true },
    q2: { q: `Stores put convex mirrors in their corners because these mirrors…`, opts: [`make things look bigger`, `make real images`, `show a wider area`, `focus the light`], inline: true }
  },
  guide: {
    objetivo: `El alumno traza rayos en espejos cóncavos y convexos y usa la ecuación del espejo con signos.`,
    antes: [`Repasar reflexión (PHYS-11.03) y suma de fracciones.`, `Tener una cuchara sopera brillante.`, `Revisar la convención de signos de la escuela del alumno.`],
    demo: `Pide que se mire en los dos lados de una cuchara y que la acerque y la aleje.`,
    errores: [[`«El metal voltea las imágenes.»`, `"Then why is the back of the spoon different?"`], [`«1/di ya es la respuesta.»`, `"What do you have to do to get di?"`], [`«Una distancia no puede ser negativa.»`, `"Where is the image if it's behind the mirror?"`]],
    A: `Tres casos con diagrama de rayos ya empezado; después, la ecuación solo para comprobar.`,
    B: `Hallar f a partir de d y m, y casos límite: objeto en el foco y muy lejos.`,
    nota: `Tema de 1.5 sesiones: rayos y Practice 1 en la primera hora; signos, Practice 2–3 y transfer en la siguiente.`,
    codes: [[`E03`, `signos de f, di y m`], [`E08`, `no invertir 1/di`], [`E07`, `trazar mal los rayos`]]
  },
  key: {
    hook: `<b>A</b>. The inside of the spoon is a concave mirror with a very short focus. Your face is farther than the focus, so the rays from your forehead and from your chin cross before they get to your eyes, and the image is flipped. The back is convex: rays spread out and don't cross.`,
    p1: `20., 30. (that's 1/60.); 60.; 60., −2.0.`,
    p2: `1/50. − 1/25 = −1/50., so d<sub>i</sub> = −50. cm and m = +2.0. It's virtual, right side up and twice as big: good to see details.`,
    p3: `1) 20. cm; −1.0; real. 2) −10. cm; +2.0; virtual. 3) −5.0 cm; +0.50; virtual.`,
    transfer: `The image: 1/d<sub>i</sub> = −1/2.0 − 1/10. = −0.60, so d<sub>i</sub> = −1.7 m. Its size: m = +0.17; it looks 6 times smaller. The message: a small image looks far away, so drivers could think they have more space. A convex mirror shows a wider area.`,
    x1: `<b>B</b>: the rays really cross in front of the mirror.`,
    x2: `<b>C</b>: the images are smaller, so more fits in.`,
    note: `En este transfer se califica un punto por columna correcta y uno por los signos. La distancia focal del espejo del auto es un valor de ejemplo.`
  }
},

/* ===================== PHYS-11.05 ===================== */
{
  code: `PHYS-11.05`, titleEs: `¿Por qué un popote se ve roto en un vaso de agua?`,
  hook: {
    q: `Why does a straw look broken in a glass of water?`, isNew: true, context: `Food & drinks`, art: `strawglass`,
    intro: `You put a straw in your water, and it snaps in two, right at the surface. You take it out: it's perfect. You put it back in: broken again. The straw isn't doing anything.`,
    notice: `Put a pencil in a glass of water. Look at it from the side, from above and from one corner.`,
    wonder: `Write one question you have about looking through water or glass.`,
    predictQ: `What makes it look broken?`,
    options: [`The water bends the straw a little`, `Light bends when it comes out of the water`, `The glass works like a mirror`],
    leads: `Refraction and Snell's law`
  },
  notes: {
    subtitle: `Light bends at the border`,
    idea: `Light changes speed when it enters another material, and that makes it bend. If it slows down, it bends toward the normal.`,
    diagram: { art: `refract`, mh: 200 },
    law: { title: `Snell's law`, html: LAW(`n = c ÷ v`, 15.5) + LAW(`n₁ sin θ₁ = n₂ sin θ₂`) + tab([`Material`, `n`, `Material`, `n`], [[`air`, `1.00`, `glass`, `1.50`], [`water`, `1.33`, `diamond`, `2.42`]]) + sm(`Each color bends a bit differently. That's how a prism, or rain, makes a rainbow.`) },
    words: [[`refraction`, `bending at a boundary`], [`index of refraction, n`, `how much light slows down`], [`normal`, `line at 90° to the surface`], [`dispersion`, `colors that separate`]],
    example: {
      q: `Light goes from air into water at 45.0° from the normal. At what angle does it continue?`,
      steps: [`Asked for: θ₂, in the water.`, `n₁ = 1.00; θ₁ = 45.0°; n₂ = 1.33.`, `n₁ sin θ₁ = n₂ sin θ₂`, `sin θ₂ = 0.707 ÷ 1.33 = 0.532; θ₂ = sin⁻¹(0.532)`, `<b>32.1°</b>`, `Smaller than 45°: toward the normal, because water is slower. OK.`, `Going back out, it would follow the same path.`]
    },
    watch: `Measure the angles from the <b>normal</b>, not from the surface. <span class="tag c">E06</span> n is never less than 1. <span class="tag c">E09</span> Don't forget sin⁻¹ at the end, in degrees. <span class="tag c">E03</span> Straight in, at 0°, it doesn't bend. <span class="tag c">E01</span>`,
    say: [`It bends toward the normal because…`, `The light slows down, so…`]
  },
  practice: {
    subtitle: `In and out`,
    p1: { q: `Light goes from air into glass (n = 1.50) at 30.0° from the normal.`, fill: `1.00 × sin ___ = 1.50 × sin θ₂<br>sin θ₂ = ___ ÷ 1.50 = ___<br>θ₂ = ___°` },
    p2: { q: `How fast does light move inside a diamond?`, hint: `n = c ÷ v. Should your answer be more or less than 3.00 × 10⁸ m/s?` },
    p3: { q: `A class sends light from air into an unknown clear block (example data).`, table: { head: [`θ₁ (air)`, `θ₂ (block)`], rows: [[`20.0°`, `13.2°`], [`40.0°`, `25.4°`], [`60.0°`, `35.3°`]] }, parts: [`a) Find n in each row.`, `b) Which material from your notes could it be?`] },
    transfer: { title: `the hungry heron`, q: `A heron stands in a lake and hunts fish from above. The light from the fish bends as it leaves the water. Should the bird aim right at the fish it sees, above it, or below it? Explain.` }
  },
  exit: {
    q1: { q: `Light goes at an angle from air into glass. It…`, opts: [`bends toward the normal`, `bends away from the normal`, `goes on in a straight line`, `goes back into the air`], because: true },
    q2: { q: `In Snell's law, the angles are measured from…`, opts: [`the surface`, `the reflected ray`, `the horizontal`, `the normal`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa el índice de refracción y la ley de Snell para predecir cómo se desvía la luz al cambiar de medio.`,
    antes: [`Repasar seno y seno inverso en grados.`, `Tener un vaso transparente con agua y un lápiz.`, `No usar láser: el efecto se ve a simple vista.`],
    demo: `Mete un lápiz en el vaso y muévelo de lado frente a la cámara. Pregunta qué le pasa a la luz, no al lápiz.`,
    errores: [[`«El agua dobla el popote.»`, `"What do you feel if you touch it?"`], [`«Mido desde la superficie.»`, `"Draw the normal. Which angle is it now?"`], [`«En vidrio va más rápido porque es transparente.»`, `"What does n = 1.50 tell you?"`]],
    A: `Decidir primero hacia dónde se dobla, con «más lento, hacia la normal», y después calcular.`,
    B: `Varias capas, prismas y dispersión de colores.`,
    codes: [[`E06`, `medir el ángulo desde la superficie`], [`E03`, `olvidar el seno inverso`], [`E02`, `creer que siempre se acerca a la normal`]]
  },
  key: {
    hook: `<b>B</b>. The light from the part underwater bends when it goes out into the air. Your brain supposes that light always travels in a straight line, so it puts that part of the straw where it isn't.`,
    p1: `30.0°; 0.500, 0.333; 19.5°.`,
    p2: `v = 3.00 × 10⁸ ÷ 2.42 = 1.24 × 10⁸ m/s.`,
    p3: `a) sin θ₁ ÷ sin θ₂: 1.50, 1.50, 1.50. b) Glass.`,
    transfer: `Claim: it should aim below the fish it sees. Evidence: light bends away from the normal when it leaves the water. Reasoning: the bird's eye follows the ray back in a straight line, so the fish looks higher than it really is. The real fish is deeper.`,
    x1: `<b>A</b>: light is slower in glass.`,
    x2: `<b>D</b>: always from the normal.`
  }
},

/* ===================== PHYS-11.06 ===================== */
{
  code: `PHYS-11.06`, titleEs: `¿Cómo se queda la luz dentro de una fibra de vidrio doblada?`,
  hook: {
    q: `How does light stay inside a bent glass fiber?`, isNew: true, context: `Technology`, art: `fiberloop`,
    intro: `Your videos cross the ocean as flashes of light, inside glass threads thinner than a hair. Glass is transparent, and the threads have curves. So why doesn't the light leak out through the sides?`,
    notice: `Look at the surface of the water in an aquarium from below, at a slant. What does it look like?`,
    wonder: `Write one question you have about the internet.`,
    predictQ: `What keeps the light in?`,
    options: [`The fiber has a coat of silver, like a mirror`, `Light always follows the shape of the glass`, `It hits the sides at such a slant that it all bounces back`],
    leads: `Total internal reflection`
  },
  notes: {
    subtitle: `When light can't get out`,
    idea: `Going from a slow material into a faster one, light bends away from the normal. Past the critical angle, none of it gets out.`,
    diagram: { art: `tir3`, mh: 200 },
    law: { title: `Critical angle`, html: LAW(`sin θ<sub>c</sub> = ${fr(`n₂`, `n₁`)} &nbsp; (n₁ > n₂)`) + sm(`Light has to come from the material with the <b>bigger</b> n.`) + tab([`Into air from…`, `θ<sub>c</sub>`], [[`water (1.33)`, `48.8°`], [`glass (1.50)`, `41.8°`], [`diamond (2.42)`, `24.4°`]]) },
    words: [[`critical angle, θ<sub>c</sub>`, `the last angle that gets out`], [`total`, `100% of the light`], [`core`, `center of the fiber`], [`cladding`, `glass layer with a smaller n`]],
    example: {
      q: `A diver shines a flashlight up at the surface, at 55° from the normal. Does the light get out of the water?`,
      steps: [`Asked for: does it get out or not?`, `n₁ = 1.33 (water); n₂ = 1.00 (air); θ = 55°.`, `First the critical angle: sin θ<sub>c</sub> = n₂ ÷ n₁`, `1.00 ÷ 1.33 = 0.752; θ<sub>c</sub> = 48.8°`, `<b>No: 55° is more than 48.8°, so it all reflects back</b>`, `The light goes from slow (water) to fast (air). OK.`, `From below, that part of the surface looks like a mirror.`]
    },
    watch: `It never happens from air into water or glass. <span class="tag c">E02</span> The smaller n goes on top: a sine can't be more than 1. <span class="tag c">E09</span>`,
    say: [`The angle is bigger than θ<sub>c</sub>, so…`, `It can't happen here because the light goes from…`]
  },
  practice: {
    subtitle: `Out or back in?`,
    p1: { q: `Find the critical angle for light that goes from glass (1.50) into air.`, fill: `sin θ<sub>c</sub> = ___ ÷ ___ = ___<br>θ<sub>c</sub> = ___°` },
    p2: { q: `The critical angle of a diamond is only 24.4°. Why does that help it sparkle?`, hint: `think of the light that goes in and tries to get out. Which angles let it go?` },
    p3: { q: `Does the light get out? Use the angles in your notes.`, table: { head: [`From → to`, `Angle`, hw(`Does any light get out?`, 200), hw(`Why?`, 220)], rows: [[`glass → air`, `30°`, ``, ``], [`glass → air`, `50°`, ``, ``], [`air → glass`, `50°`, ``, ``], [`water → air`, `60°`, ``, ``]] }, parts: [] },
    transfer: { title: `inside an internet cable`, q: `The core of an optical fiber has n = 1.48. Around it there's another layer of glass, with n = 1.46.`, cols: [[`Critical angle`, `From the core to the outer layer`], [`The path`, `How close to parallel must the light travel?`], [`Careful`, `Why shouldn't you bend the cable sharply?`]] }
  },
  exit: {
    q1: { q: `Total internal reflection can happen when light goes from…`, opts: [`air into water`, `water into air`, `air into glass`, `empty space into glass`], inline: true, because: true },
    q2: { q: `The angle is bigger than the critical angle. Then…`, opts: [`all the light gets out`, `half of it gets out`, `all the light is reflected`, `the light stops`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula el ángulo crítico, decide cuándo hay reflexión total interna y explica la fibra óptica.`,
    antes: [`Repasar la ley de Snell (PHYS-11.05).`, `Tener un vaso con agua: visto desde abajo, la superficie parece espejo.`, `Opcional: un video de luz que sigue un chorro de agua.`],
    demo: `Levanta un vaso con agua por encima de los ojos y mira la superficie desde abajo. Pide que describa lo que ve.`,
    errores: [[`«La fibra tiene un espejo adentro.»`, `"What happens to the light past 42° in glass?"`], [`«También pasa del aire al agua.»`, `"Can the angle in water ever get to 90°?"`], [`«sen θ = 1.33.»`, `"What's the biggest value a sine can have?"`]],
    A: `Tabla de ángulos críticos dada: solo comparar y decidir.`,
    B: `Prismas a 45°, fibras con dos vidrios y ángulo máximo de entrada.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-11.05 en la misma hora.`,
    codes: [[`E02`, `creer que ocurre en cualquier sentido`], [`E06`, `invertir los índices`], [`E09`, `aceptar un seno mayor que 1`]]
  },
  key: {
    hook: `<b>C</b>. The light travels almost parallel to the fiber, so it hits the sides at a very big angle from the normal, beyond the critical angle. All of it bounces back inside, thousands of times, even around gentle curves.`,
    p1: `1.00, 1.50, 0.667; 41.8.`,
    p2: `Most of the light that goes in reaches the inner faces at more than 24.4°, so it bounces several times before it finds a way out. It leaves through the top, toward your eyes, in bright flashes.`,
    p3: `Glass to air, 30°: yes; less than 41.8°. Glass to air, 50°: no; more than 41.8°. Air to glass, 50°: yes; it goes into a slower material. Water to air, 60°: no; more than 48.8°.`,
    transfer: `Critical angle: sin θ<sub>c</sub> = 1.46 ÷ 1.48; θ<sub>c</sub> = 80.6°. The path: less than 9.4° from the direction of the fiber. Careful: in a sharp bend, the light hits the side at a smaller angle than 80.6°, and part of it leaks out.`,
    x1: `<b>B</b>: from the bigger n to the smaller one.`,
    x2: `<b>C</b>: that's why it's called total.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Los índices de la fibra son valores típicos.`
  }
},

/* ===================== PHYS-11.07 ===================== */
{
  code: `PHYS-11.07`, titleEs: `¿Por qué unos usan lentes solo para leer y otros solo para manejar?`,
  hook: {
    q: `Why do some people need glasses only to read, and others only to drive?`, isNew: true, context: `Health`, art: `glasses2`,
    intro: `Grandpa puts on his glasses to read the menu and takes them off to look at the street. Your cousin does the opposite. Try on their glasses, and you see worse with both.`,
    notice: `Hold a finger in front of your face. Bring it closer until it gets blurry. How far is it?`,
    wonder: `Write one question you have about eyes or cameras.`,
    predictQ: `What's different about their eyes?`,
    options: [`They focus the light in front of the retina or behind it`, `They let in less light`, `They get tired faster than other people's`],
    leads: `Lenses`
  },
  notes: {
    subtitle: `Lenses and eyes`,
    idea: `A converging lens brings rays together to make an image. Your eye has one, and glasses move its image to the right place.`,
    diagram: { art: `lensray`, mh: 200 },
    law: { title: `Thin-lens equation`, html: LAW(`${fr(`1`, `f`)} = ${fr(`1`, `d<sub>o</sub>`)} + ${fr(`1`, `d<sub>i</sub>`)} &nbsp; m = −${fr(`d<sub>i</sub>`, `d<sub>o</sub>`)}`, 15) + sm(`<b>f:</b> + converging, − diverging<br><b>d<sub>i</sub>:</b> + on the other side (real), − same side (virtual)`) + tab([`Eye`, `Image forms…`, `Lens`], [[`nearsighted`, `before the retina`, `diverging`], [`farsighted`, `behind the retina`, `converging`]]) },
    words: [[`converging`, `thicker in the middle`], [`diverging`, `thinner in the middle`], [`retina`, `the "screen" of the eye`], [`diopter`, `1 ÷ f, with f in meters`]],
    example: {
      q: `A camera lens has f = 5.0 cm. A toy is 20. cm from it. Find the place and the size of its image.`,
      steps: [`Asked for: d<sub>i</sub> and m.`, `f = +5.0 cm; d<sub>o</sub> = 20. cm.`, `1/d<sub>i</sub> = 1/f − 1/d<sub>o</sub>; m = −d<sub>i</sub>/d<sub>o</sub>`, `0.200 − 0.050 = 0.150; d<sub>i</sub> = 6.7 cm; m = −6.7 ÷ 20.`, `<b>6.7 cm behind the lens; m = −0.33</b>`, `Positive d<sub>i</sub>: a real image, on the other side. OK.`, `It's upside down and 3 times smaller. The phone turns it over.`]
    },
    watch: `Turn 1/d<sub>i</sub> over at the end. <span class="tag c">E08</span> A diverging lens has a <b>negative</b> f. <span class="tag c">E03</span> Diopters need f in meters. <span class="tag c">E04</span>`,
    say: [`The image is on the ___ side, so it's…`, `This eye needs a ___ lens because…`]
  },
  practice: {
    subtitle: `Where is the image?`,
    p1: { q: `A magnifying glass has f = 10. cm. A stamp is 6.0 cm from it.`, fill: `1/d<sub>i</sub> = 1/___ − 1/___<br>d<sub>i</sub> = ___ cm<br>m = ___` },
    p2: { q: `A prescription says −2.0 diopters. What is the focal length? What kind of lens is it? What problem does it fix?`, hint: `diopters = 1 ÷ f, in meters. Look at the sign.` },
    p3: { q: `Match each person with a lens.`, table: { head: [`Problem`, hw(`Where does the image form?`, 220), hw(`Which lens helps?`, 200)], rows: [[`The board looks blurry, but not the book.`, ``, ``], [`The book looks blurry, but not the board.`, ``, ``]] }, parts: [] },
    transfer: { title: `a friend on your phone`, q: `The lens of a phone camera has f = 5.0 mm. You take a photo of a friend who is 1.7 m tall and stands 2.0 m (2,000 mm) away.`, cols: [[`d<sub>i</sub>`, `In mm, with three figures`], [`The image`, `Its height, in mm. Which way up?`], [`Close-ups`, `Why does the lens move to focus on a flower?`]] }
  },
  exit: {
    q1: { q: `In a nearsighted eye, the image of a faraway object forms…`, opts: [`in front of the retina`, `behind the retina`, `right on the retina`, `on the lens`], inline: true, because: true },
    q2: { q: `The focal length of a converging lens is…`, opts: [`negative`, `zero`, `always 1 m`, `positive`], inline: true }
  },
  guide: {
    objetivo: `El alumno traza rayos en lentes, usa la ecuación de lentes delgadas y explica cómo corrigen la vista los anteojos.`,
    antes: [`Repasar refracción (PHYS-11.05) y la ecuación del espejo (PHYS-11.04).`, `Tener una lupa, una hoja blanca y una ventana. Nunca enfocar el Sol.`, `Preguntar con tacto si el alumno usa anteojos; no es obligatorio decirlo.`],
    demo: `Proyecta con una lupa la imagen de una ventana sobre una hoja blanca: sale de cabeza.`,
    errores: [[`«Los ojos débiles ven menos luz.»`, `"Is a blurry photo always a dark photo?"`], [`«Una imagen virtual no se puede ver.»`, `"What do you see through a magnifying glass?"`], [`«f negativa es un error.»`, `"What does a lens that's thinner in the middle do to the rays?"`]],
    A: `Dos rayos principales con regla en tres casos y tabla «convergente o divergente».`,
    B: `Sistemas de dos lentes, dioptrías y punto cercano del ojo.`,
    nota: `Tema de 1.5 sesiones: rayos y Practice 1 en la primera hora; ojo, Practice 2–3 y transfer en la siguiente.`,
    codes: [[`E03`, `signos de f y di`], [`E08`, `no invertir 1/di`], [`E04`, `dioptrías con f en centímetros`]]
  },
  key: {
    hook: `<b>A</b>. To see clearly, the image has to form right on the retina. In a nearsighted eye, faraway things focus in front of it. In a farsighted eye, or an older one, nearby things would focus behind it. Each problem needs a different lens, so their glasses don't work for you.`,
    p1: `10., 6.0; −15; +2.5.`,
    p2: `f = 1 ÷ (−2.0) = −0.50 m. Diverging. It fixes nearsightedness: faraway things look blurry without it.`,
    p3: `Board blurry: nearsighted; in front of the retina; diverging lens. Book blurry: farsighted (or an older eye); behind the retina; converging lens.`,
    transfer: `d<sub>i</sub>: 1/5.0 − 1/2,000 = 0.1995; d<sub>i</sub> = 5.01 mm. The image: m = −0.0025; 1,700 × 0.0025 = 4.3 mm, upside down. Close-ups: for a near object, d<sub>i</sub> is longer, so the lens has to move away from the sensor.`,
    x1: `<b>A</b>: the eye bends the light too much.`,
    x2: `<b>D</b>: it brings rays together.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La vista cansada de los adultos mayores no es hipermetropía, pero se corrige igual para leer.`
  }
},

/* ===================== PHYS-11.08 ===================== */
{
  code: `PHYS-11.08`, titleEs: `¿Por qué las burbujas de jabón tienen colores?`,
  hook: {
    q: `Why do soap bubbles show rainbow colors?`, isNew: true, context: `Everyday`, art: `bubbles`,
    intro: `Water is clear. Dish soap is almost clear. The air is clear. Put them together in a bubble, and you get pink, green, blue and gold, sliding around and changing until: pop.`,
    notice: `Blow a bubble against a dark background. What happens to its colors just before it pops?`,
    wonder: `Write one question you have about colors that change.`,
    predictQ: `Where do the colors come from?`,
    options: [`From dyes in the soap`, `From light waves that add up or cancel`, `From the bubble, which glows a little`],
    leads: `Diffraction and interference of light`
  },
  notes: {
    subtitle: `Light plus light`,
    idea: `Light is a wave, so it can interfere. Where crests meet crests, it's bright. Where crests meet troughs, it's dark.`,
    diagram: { art: `slits`, mh: 200 },
    law: { title: `Double slit`, html: LAW(`d sin θ = mλ`) + LAW(`Δy = ${fr(`λL`, `d`)}`) + sm(`<b>d</b>: distance between the slits. <b>L</b>: distance to the screen. <b>Δy</b>: from one bright band to the next.`) + sm(`<b>Thin film:</b> light bounces off both sides of the soap film. The thickness decides which colors add up.`) },
    words: [[`diffraction`, `waves spread past an edge`], [`interference`, `waves add up or cancel`], [`fringe`, `a bright or a dark band`], [`thin film`, `a very thin clear layer`]],
    example: {
      q: `Red light (650. nm) goes through two slits 0.10 mm apart. The screen is 2.0 m away. How far apart are the bright bands?`,
      steps: [`Asked for: Δy, in cm.`, `λ = 6.50 × 10⁻⁷ m; d = 1.0 × 10⁻⁴ m; L = 2.0 m.`, `Δy = λL ÷ d, everything in meters.`, `6.50 × 10⁻⁷ × 2.0 ÷ 1.0 × 10⁻⁴ = 0.013 m`, `<b>1.3 cm</b>`, `m × m ÷ m = m. OK.`, `Light is tiny, but its bands can be measured with a ruler.`]
    },
    watch: `Particles would make only two bands; many bands mean waves. <span class="tag c">E02</span> Slits closer together make bands <b>farther</b> apart. <span class="tag c">E03</span> Change nm and mm to meters. <span class="tag c">E04</span>`,
    say: [`There's a dark band here because the waves…`, `Red bands are farther apart because…`]
  },
  practice: {
    subtitle: `Bands of light`,
    p1: { q: `Green light (500. nm) goes through two slits 2.0 × 10⁻⁴ m apart. The screen is 4.0 m away.`, fill: `λ = ___ m<br>Δy = ___ × 4.0 ÷ ___<br>Δy = ___ m = ___ cm` },
    p2: { q: `What happens to the bands if you use blue light instead of red? And if you put the slits farther apart?`, hint: `look at Δy = λL ÷ d. What is on top, and what's below?` },
    p3: { q: `The same two slits with different lasers, in a school lab (example data):`, table: { head: [`λ (nm)`, `Δy (mm)`], rows: [[`450`, `9.0`], [`550`, `11.0`], [`650`, `13.0`]] }, parts: [`a) What kind of relationship is it? How do you know?`, `b) Predict Δy for 500 nm.`] },
    transfer: { title: `a rainbow on an old CD`, q: `A CD has tracks 1.6 μm apart. White light bounces off them, and each color adds up at its own angle: sin θ = λ ÷ d. Take red (650 nm) and blue (450 nm).`, cols: [[`Red`, `Its angle`], [`Blue`, `Its angle`], [`The rainbow`, `Why do the colors separate? Why do they change if you tilt it?`]] }
  },
  exit: {
    q1: { q: `In a double-slit pattern, the dark bands are places where the light waves…`, opts: [`don't arrive`, `arrive opposite and cancel`, `are absorbed by the screen`, `arrive in step`], because: true },
    q2: { q: `Interference is evidence that light behaves like…`, opts: [`a particle`, `a sound`, `a wave`, `a gas`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica los patrones de interferencia de la luz con el modelo de ondas y calcula la separación entre franjas.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar superposición y diferencia de caminos (PHYS-09.04).`, `Mostrar los patrones de láser solo en video o simulación. Tener agua con jabón y un aro para hacer burbujas.`],
    demo: `Haz una burbuja frente a un fondo oscuro, o muestra un video en cámara lenta. Pide que nombre los colores.`,
    errores: [[`«El jabón tiene colorante.»`, `"What color is the soap in the bottle?"`], [`«Las franjas oscuras son sombras.»`, `"If you cover one slit, that dark band gets light. Why?"`], [`«Rendijas más separadas, franjas más separadas.»`, `"Is d on the top or the bottom?"`]],
    A: `Solo el patrón: señalar dónde se suman y dónde se cancelan, con papel y dos ondas recortadas.`,
    B: `Rejillas de difracción y película delgada con cambio de fase, en forma conceptual.`,
    codes: [[`E04`, `nm o mm sin convertir`], [`E03`, `razonar al revés con d`], [`E02`, `explicar las franjas como sombras`]]
  },
  key: {
    hook: `<b>B</b>. Part of the light bounces off the outside of the soap film, and part of it off the inside. The two waves meet. For some thicknesses, red adds up; for others, blue does. As the water runs down, the film gets thinner, and the colors move.`,
    p1: `5.00 × 10⁻⁷; 5.00 × 10⁻⁷, 2.0 × 10⁻⁴; 0.010, 1.0.`,
    p2: `Blue: a shorter λ, so the bands are closer together. Slits farther apart: a bigger d, so the bands are closer together, too.`,
    p3: `a) Directly proportional: Δy ÷ λ is the same in every row (0.020 mm for each nm). b) 10.0 mm.`,
    transfer: `Red: sin θ = 0.650 ÷ 1.6 = 0.406; 24°. Blue: 0.281; 16°. The rainbow: each wavelength adds up at a different angle, so your eye gets a different color from each place. If you tilt it, the angles change, and so do the colors.`,
    x1: `<b>B</b>: crest with trough.`,
    x2: `<b>C</b>: particles don't cancel each other.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Se supone luz que llega perpendicular al disco.`
  }
}
);
}
