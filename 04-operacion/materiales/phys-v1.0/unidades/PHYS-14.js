/* Forth: kits v1.0, unidad PHYS-14 Electric Circuits. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b';
/* Símbolos de circuito. wire: cable; res/resV: resistencia horizontal o vertical (centro); bat/batV: batería; amp: medidor. */
const wire = d => path(d, 'none', 3);
const res = (x, y, s = '', dy = -14) => `<path d="M${x - 24} ${y}H${x + 24}" stroke="${W}" stroke-width="6"/>` + line([[x - 24, y], [x - 20, y], [x - 16.5, y - 8], [x - 9.5, y + 8], [x - 2.5, y - 8], [x + 4.5, y + 8], [x + 11.5, y - 8], [x + 17, y + 8], [x + 20, y], [x + 24, y]], C, 3.4) + (s ? tt(x, y + dy, s, 13.5, 'm', 800) : '');
const resV = (x, y, s = '', dx = 14, a = 's') => `<path d="M${x} ${y - 24}V${y + 24}" stroke="${W}" stroke-width="6"/>` + line([[x, y - 24], [x, y - 20], [x - 8, y - 16.5], [x + 8, y - 9.5], [x - 8, y - 2.5], [x + 8, y + 4.5], [x - 8, y + 11.5], [x + 8, y + 17], [x, y + 20], [x, y + 24]], C, 3.4) + (s ? tt(x + dx, y + 5, s, 13.5, a, 800) : '');
const batV = (x, y, s = '', dx = -20, a = 'e') => `<path d="M${x} ${y - 4}V${y + 4}" stroke="${W}" stroke-width="7"/><path d="M${x - 15} ${y - 4.5}H${x + 15}" stroke="${F}" stroke-width="3"/><path d="M${x - 8} ${y + 4.5}H${x + 8}" stroke="${F}" stroke-width="5.5"/>${tt(x + 13, y - 10, '+', 14, 'm', 800)}` + (s ? tt(x + dx, y + 5, s, 13.5, a, 800) : '');
const amp = (x, y, l = 'A') => circ(x, y, 12, W, 2.8) + tt(x, y + 5, l, 14, 'm', 800);
/* Foco dibujado (no símbolo). */
const bulb = (x, y, k = 1, on = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${on ? [0, 45, 90, 135, 180].map(a => `<path d="M${(22 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(-20 - 22 * Math.sin(a * Math.PI / 180)).toFixed(1)}L${(31 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(-20 - 31 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="#e9b949" stroke-width="3.4" stroke-linecap="round"/>`).join('') : ''}${path('M-7 0v-7q-9-6-9-15a16 16 0 0 1 32 0q0 9-9 15v7Z', on ? YE : '#dfe5e1', 2.8)}${path('M-7-1h14v9h-14Z', GR, 2.4)}${on ? path('M-6-14l3-8 3 6 3-6 3 8', 'none', 1.8) : path('M-6-14l3-8M6-14l-3-8', 'none', 1.8)}</g>`;

window.ART = Object.assign(window.ART || {}, {
  switchlamp: () => svg(300, 160, 'A hand flips a wall switch and a ceiling lamp far away turns on; a wire joins them', `
    <rect width="300" height="160" fill="${CR}"/><path d="M228 0V26" stroke="${F}" stroke-width="3.4"/>${path('M204 48q4-24 24-24t24 24Z', RD, 3)}${path('M212 48a16 16 0 0 0 32 0Z', YE, 2.6)}${[[204, 72, 194, 92], [228, 76, 228, 98], [252, 72, 262, 92]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#e9b949" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M66 78V12H222" fill="none" stroke="${F}" stroke-width="2.6" stroke-dasharray="7 5"/>${rect(48, 78, 36, 54, W, 5, 3)}${rect(59, 92, 14, 26, SS, 2, 2.2)}${rect(60, 92, 12, 12, GR, 2, 1.8)}${limb('M0 158Q30 138 62 116', 15)}${tt(140, 34, '?', 28, 'm', 800, BR)}${tt(150, 132, 'click!', 17, 'm', 800)}`),

  drift: () => svg(440, 172, 'Inside a wire, electrons drift slowly to the left while the conventional current points to the right', `
    <rect x="24" y="42" width="392" height="62" rx="8" fill="${CR}" stroke="${F}" stroke-width="3.2"/><ellipse cx="416" cy="73" rx="12" ry="31" fill="${C}" stroke="${F}" stroke-width="3.2"/>
    ${[[54, 58], [96, 84], [138, 60], [180, 88], [222, 62], [264, 84], [306, 58], [348, 86], [388, 64]].map(([x, y]) => arr(x, y, x - 22, y, BL, 2.2) + circ(x + 4, y, 7, BL, 2) + `<path d="M${x + .5} ${y}h7" stroke="${W}" stroke-width="2"/>`).join('')}
    ${arr(140, 24, 300, 24, C, 5)}${tt(130, 29, 'current, I', 14, 'e', 800, BR)}${tt(310, 29, 'from + to −', 13, 's', 500)}${tt(220, 128, 'electrons drift the other way, very slowly', 13.5, 'm', 700)}${tt(220, 158, 'I = charge that crosses here ÷ time', 14.5, 'm', 800)}`),

  dimlight: () => svg(300, 160, 'Two flashlights: one with new batteries makes a bright beam, the other one with old batteries makes a dim beam', `
    ${[[46, 1, 'new batteries'], [122, 0, 'old batteries']].map(([y, on, t]) => `<path d="M118 ${y - 12}L286 ${y - 32}V${y + 32}L118 ${y + 12}Z" fill="${on ? YE : '#d9d6b4'}" opacity="${on ? .95 : .6}"/>${rect(14, y - 12, 74, 24, RD, 4, 3)}${path(`M88 ${y - 12}L108 ${y - 20}V${y + 20}L88 ${y + 12}Z`, GR, 3)}<path d="M108 ${y - 17}q9 17 0 34" fill="${on ? W : '#ddd9bd'}" stroke="${F}" stroke-width="2.6"/>${rect(42, y - 17, 18, 6, D, 2, 1)}${tt(204, y + 5, t, 13.5, 'm', 700)}`).join('')}`),

  ohmcirc: () => svg(440, 178, 'A circuit diagram with a battery, a resistor and an ammeter, next to a table of symbols', `
    ${wire('M46 40H196V136H46Z')}${batV(46, 88, 'V', 22, 's')}${resV(196, 88, 'R', -16, 'e')}${amp(120, 40)}${arr(140, 24, 176, 24, C, 3)}${tt(132, 20, 'I', 14, 'e', 800, BR)}${tt(120, 162, 'V pushes, R holds back', 13, 'm', 600)}
    ${pill(232, 6, 204, 166, I)}${tt(334, 26, 'symbols', 13.5, 'm', 800)}<g transform="translate(276 54) rotate(90)">${batV(0, 0).replace(/<text.*<\/text>/, '')}</g><path d="M250 54H270M282 54H302" stroke="${F}" stroke-width="2.6"/>${tt(320, 59, 'battery', 13.5, 's', 600)}
    <path d="M246 84H306" stroke="${F}" stroke-width="2.6"/>${res(276, 84)}${tt(320, 89, 'resistor', 13.5, 's', 600)}<path d="M250 116H302" stroke="${F}" stroke-width="2.6"/>${circ(276, 116, 11, W, 2.6)}<path d="M268 108L284 124M284 108L268 124" stroke="${F}" stroke-width="2.2"/>${tt(320, 121, 'light bulb', 13.5, 's', 600)}<path d="M250 152H264M288 152H302M264 152L285 140" stroke="${F}" stroke-width="2.6"/>${dot(264, 152, 3)}${dot(288, 152, 3)}${tt(320, 157, 'switch', 13.5, 's', 600)}`),

  cords: () => svg(300, 160, 'A thick cord goes to a clothes dryer and a thin cord goes to a phone', `
    ${rect(16, 16, 92, 118, W, 6, 3.4)}${rect(24, 24, 76, 16, SS, 3, 2)}${circ(38, 32, 4, RD, 1.6)}${circ(52, 32, 4, YE, 1.6)}${circ(62, 88, 32, GR, 3.2)}${circ(62, 88, 24, SKY, 2.6)}${path('M50 84q12-12 24 2t-20 14', 'none', 3)}${limb('M108 120H128Q146 120 146 100V70', 11, D)}${rect(132, 42, 28, 28, D, 4, 1)}<path d="M139 42V30M153 42V30" stroke="${GR}" stroke-width="4.5"/>
    ${rect(208, 26, 46, 86, F, 8, 2)}${rect(213, 34, 36, 66, SKY, 2, 1.4)}${path('M233 48l-10 18h8l-4 16 12-20h-8Z', YE, 2)}${path('M231 112v14q0 14 18 14t18-14V80', 'none', 3.2)}${rect(257, 58, 20, 22, W, 3, 2.6)}<path d="M262 58V50M272 58V50" stroke="${F}" stroke-width="2.6"/>${tt(62, 152, 'dryer', 13.5, 'm', 700)}${tt(214, 152, 'phone', 13.5, 'm', 700)}${tt(182, 100, '?', 28, 'm', 800, BR)}`),

  wires3: () => {
    const w = (y, L, h, a, b) => `<rect x="20" y="${y - h / 2}" width="${L}" height="${h}" fill="${C}" stroke="${F}" stroke-width="2.6"/><ellipse cx="${20 + L}" cy="${y}" rx="${h * .28}" ry="${h / 2}" fill="#d9b08f" stroke="${F}" stroke-width="2.6"/>` + tt(290, y - 2, a, 13.5, 's', 700) + tt(290, y + 16, b, 14.5, 's', 800, BR);
    return svg(440, 172, 'Three wires of the same material: twice the length gives twice the resistance; twice the area gives half the resistance', `${w(28, 120, 18, 'length L, area A', 'R')}${w(84, 240, 18, 'length 2L, area A', '2R')}${w(140, 120, 26, 'length L, area 2A', 'R ÷ 2')}`);
  },

  phoneyear: () => svg(300, 160, 'A phone charging next to a calendar and a stack of coins and bills with a question mark', `
    ${rect(28, 14, 62, 118, F, 10, 2)}${rect(35, 24, 48, 92, SKY, 3, 1.4)}${path('M62 42l-14 26h11l-5 22 17-28h-11Z', YE, 2.6)}${path('M59 132v10q0 10 12 10h34', 'none', 3.4)}${rect(128, 22, 74, 74, W, 5, 3)}<path d="M128 42H202" stroke="${F}" stroke-width="2.6"/>${tt(165, 37, '365 days', 12, 'm', 800)}${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${136 + c * 12.5}" y="${50 + r * 11}" width="8" height="7" fill="${S}"/>`).join('')).join('')}
    ${rect(218, 48, 66, 32, '#b9d0b0', 3, 2.8)}${circ(251, 64, 10, W, 2)}${tt(251, 69, '$', 13, 'm', 800)}${[0, 1, 2].map(i => `<ellipse cx="234" cy="${134 - i * 9}" rx="17" ry="7" fill="${C}" stroke="${F}" stroke-width="2.4"/>`).join('')}${tt(270, 132, '?', 32, 'm', 800, BR)}`),

  costbars: () => svg(440, 172, 'Cost of one hour of use at 18 cents per kilowatt-hour: LED bulb 0.2 cents, gaming computer 9 cents, space heater 27 cents, home air conditioner 63 cents', `
    ${tt(220, 15, 'one hour of use, at $0.18 per kWh', 13.5, 'm', 700)}${[['LED bulb, 9 W', 9, '0.2¢'], ['gaming PC, 500 W', 500, '9¢'], ['space heater, 1,500 W', 1500, '27¢'], ['home AC, 3,500 W', 3500, '63¢']].map(([n, p, c], i) => tt(162, 45 + i * 36, n, 13, 'e', 700) + `<rect x="170" y="${31 + i * 36}" width="${Math.max(2, p / 3500 * 212).toFixed(1)}" height="21" fill="${C}" stroke="${F}" stroke-width="2"/>` + tt(178 + p / 3500 * 212, 46 + i * 36, c, 14, 's', 800, BR)).join('')}`),

  xmaslights: () => {
    const p = [[24, 44], [62, 62], [102, 70], [142, 72], [182, 70], [222, 60], [262, 44]];
    return svg(300, 160, 'A string of holiday lights with every bulb off; one bulb is black and broken', `
      <path d="M0 30Q30 44 62 48T150 58 262 32 300 18" fill="none" stroke="${GN}" stroke-width="5"/>${p.map(([x, y], i) => `<g transform="translate(${x} ${y - 6})">${rect(-6, -6, 12, 12, F, 2, 1)}<path d="M-9 6Q-13 26 0 38 13 26 9 6Z" fill="${i === 3 ? D : '#cdd6c8'}" stroke="${F}" stroke-width="2.6"/>${i === 3 ? `<path d="M-5 14l5 6-4 5 6 6" stroke="${W}" stroke-width="2" fill="none"/>` : ''}</g>`).join('')}
      ${path('M142 122V108m-5 6l5-6 5 6', 'none', 3)}${tt(142, 142, 'burned out', 13.5, 'm', 700)}${tt(258, 124, '?', 32, 'm', 800, BR)}`);
  },

  seriesc: () => svg(440, 176, 'Series circuit: a 12 volt battery with resistors of 2 and 4 ohms in a single loop; the current is 2 amperes everywhere and the voltages are 4 and 8', `
    ${wire('M56 34H230V138H56Z')}${batV(56, 86, '12 V', -20, 'e')}${res(142, 34, '2.0 Ω', -14)}${resV(230, 86, '4.0 Ω', -14, 'e')}${arr(176, 152, 130, 152, C, 3)}${tt(186, 157, 'I = 2.0 A', 13.5, 's', 800, BR)}${tt(142, 62, '4.0 V', 13, 'm', 600)}${tt(244, 91, '8.0 V', 13, 's', 600)}
    ${pill(296, 14, 140, 146, I)}${tt(366, 38, 'one path', 14.5, 'm', 800)}${tt(366, 66, 'same current', 13.5, 'm', 700, BR)}${tt(366, 84, 'everywhere', 12.5, 'm', 500)}${tt(366, 112, 'voltage is shared', 13.5, 'm', 700, BR)}${tt(366, 130, '4.0 + 8.0 = 12 V', 12.5, 'm', 500)}`),

  lamptv: () => svg(300, 160, 'A living room with a lamp that is off and a TV that is still on', `
    <rect width="300" height="160" fill="${SS}"/><path d="M0 138H300V160H0Z" fill="${BR}"/><path d="M0 138H300" stroke="${F}" stroke-width="3"/><path d="M62 72V132M40 136H84" stroke="${F}" stroke-width="6" stroke-linecap="round"/>${path('M34 72L46 30H78L90 72Z', '#cdd6c8', 3)}
    ${rect(142, 112, 134, 24, C, 3, 3)}${rect(148, 30, 122, 74, D, 5, 3)}${rect(156, 38, 106, 58, BL, 2, 1.6)}<path d="M156 78Q190 58 214 76T262 66V96H156Z" fill="${GN}"/>${circ(236, 54, 8, YE, 1.6)}<path d="M209 104V112" stroke="${F}" stroke-width="6"/>${tt(62, 20, 'off', 14, 'm', 700)}${tt(209, 20, 'still on', 14, 'm', 700)}${tt(116, 100, '?', 28, 'm', 800, BR)}`),

  parallelc: () => svg(440, 176, 'Parallel circuit: a 12 volt battery with resistors of 6 and 3 ohms on separate branches; the currents are 2 and 4 amperes and add up to 6', `
    ${wire('M50 28H262V142H50ZM156 28V142')}${batV(50, 85, '12 V', -20, 'e')}${resV(156, 85, '6.0 Ω', -14, 'e')}${resV(262, 85, '3.0 Ω', -14, 'e')}${arr(74, 14, 116, 14, C, 4.4)}${tt(124, 19, '6.0 A', 13.5, 's', 800, BR)}${arr(168, 38, 168, 60, C, 2.4)}${tt(174, 56, '2.0 A', 12.5, 's', 700, BR)}${arr(274, 38, 274, 62, C, 3.4)}${tt(281, 56, '4.0 A', 12.5, 's', 700, BR)}${dot(156, 28, 4.5)}${dot(156, 142, 4.5)}
    ${pill(322, 14, 114, 146, I)}${tt(379, 38, 'many paths', 14, 'm', 800)}${tt(379, 66, 'same voltage', 13, 'm', 700, BR)}${tt(379, 84, 'on each branch', 12.5, 'm', 500)}${tt(379, 112, 'currents add', 13, 'm', 700, BR)}${tt(379, 130, '2.0 + 4.0 = 6.0', 12.5, 'm', 500)}`),

  acdim: () => svg(300, 160, 'At night, a house with lit windows; an air conditioner outside turns on and the lights flicker', `
    <rect width="300" height="160" fill="${D}"/><path d="M0 140H300V160H0Z" fill="${GN}"/><path d="M0 140H300" stroke="${I}" stroke-width="2"/>${rect(44, 66, 132, 74, CR, 0, 3)}${path('M32 68L110 18L188 68Z', RD, 3, I)}${[[60, 82], [126, 82]].map(([x, y]) => rect(x, y, 32, 28, '#d8c274', 1, 2.6) + `<path d="M${x + 16} ${y}v28M${x} ${y + 14}h32" stroke="${F}" stroke-width="2"/>`).join('')}${rect(98, 98, 22, 42, BR, 0, 2.6)}
    ${rect(206, 92, 62, 48, W, 4, 3)}${circ(237, 116, 18, GR, 2.6)}${[0, 72, 144, 216, 288].map(a => `<path d="M237 116L${(237 + 16 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(116 + 16 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${F}" stroke-width="4"/>`).join('')}${tt(237, 80, 'vrrrm!', 14.5, 'm', 800, I)}${tt(236, 42, '?', 30, 'm', 800, YE)}${[[24, 22], [270, 20], [200, 14], [16, 56]].map(([x, y]) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="${I}" stroke-width="1.6"/>`).join('')}`),

  combo: () => svg(440, 178, 'A 12 volt battery with 4 ohms in series with a parallel pair of 6 and 3 ohms; the pair becomes 2 ohms and the total is 6 ohms', `
    ${wire('M34 34H186V140H34ZM128 34V140')}${batV(34, 92, '12 V', 20, 's')}${res(82, 34, '4.0 Ω', -14)}${resV(128, 92, '6.0', 12, 's')}${resV(186, 92, '3.0', -13, 'e').replace('text-anchor="end"', 'text-anchor="start"').replace(`x="173"`, `x="200"`)}${dot(128, 34, 4)}${dot(128, 140, 4)}
    ${arr(228, 88, 252, 88, F, 3.4)}${wire('M276 34H346V140H276Z')}${batV(276, 92)}${res(311, 34, '4.0', -13)}${resV(346, 92, '2.0', -13, 'e')}${arr(362, 88, 384, 88, F, 3.4)}${tt(414, 82, '6.0 Ω', 15, 'm', 800, BR)}${tt(414, 102, '2.0 A', 15, 'm', 800, BR)}
    ${tt(110, 168, '1. Find the parallel pair', 13, 'm', 600)}${tt(312, 168, '2. Add the ones in series', 13, 'm', 600)}`),

  gfci: () => svg(300, 160, 'A bathroom outlet with two small buttons marked test and reset, next to a sink', `
    <rect width="300" height="160" fill="${SKY}"/>${[40, 80, 120].map(y => `<path d="M0 ${y}H300" stroke="${W}" stroke-width="2"/>`).join('')}${[50, 100, 150, 200, 250].map(x => `<path d="M${x} 0V160" stroke="${W}" stroke-width="2"/>`).join('')}${rect(44, 12, 82, 126, W, 9, 3.4)}
    ${[[40], [112]].map(([y]) => `<path d="M72 ${y - 10}v15M98 ${y - 8}v11" stroke="${F}" stroke-width="5"/>${circ(85, y + 11, 4.5, F, 1)}`).join('')}${rect(60, 62, 50, 13, D, 3, 1)}${rect(60, 79, 50, 13, RD, 3, 1)}${tt(85, 73, 'TEST', 10.5, 'm', 800, W)}${tt(85, 90, 'RESET', 10.5, 'm', 800, W)}
    ${path('M164 116H292L276 156H180Z', W, 3.2)}${path('M228 116V84q0-16-16-16h-6v10', 'none', 7)}${path('M228 116V84q0-16-16-16h-6v10', 'none', 3, '#c5ccc7')}${path('M206 88q-4 6 0 8 4-2 0-8ZM206 102q-4 6 0 8 4-2 0-8Z', BL, 1.4)}${tt(256, 52, '?', 30, 'm', 800, BR)}`),

  homewire: () => svg(440, 180, 'A home circuit: hot and neutral wires go from the breaker panel to devices in parallel; the ground wire connects the metal case to the earth', `
    ${rect(8, 18, 72, 112, GR, 5, 3)}${[30, 52, 74, 96].map(y => rect(20, y, 48, 14, y === 30 ? YE : W, 2, 2)).join('')}${tt(44, 148, 'breaker panel', 13, 'm', 700)}
    <path d="M80 37H404" stroke="${D}" stroke-width="4.4"/><path d="M80 80H404" stroke="${F}" stroke-width="7"/><path d="M80 80H404" stroke="${W}" stroke-width="3.6"/><path d="M80 122H404" stroke="${GN}" stroke-width="4.4"/>${tt(90, 29, 'hot (120 V)', 12.5, 's', 700)}${tt(90, 72, 'neutral', 12.5, 's', 700)}${tt(90, 114, 'ground', 12.5, 's', 700)}
    ${[[206, 'lamp'], [290, 'TV'], [374, 'washer']].map(([x, n], i) => `<path d="M${x} 37V80" stroke="${F}" stroke-width="2.6"/>${rect(x - 25, 46, 50, 24, [YE, SKY, W][i], 4, 2.6)}${tt(x, 63, n, 12.5, 'm', 700)}`).join('')}<path d="M394 70V122" stroke="${GN}" stroke-width="3"/>${path('M120 122V146M108 146H132M112 151H128M116 156H124', 'none', 2.6, GN)}
    ${tt(290, 150, 'in parallel: each one gets 120 V', 13.5, 'm', 700, BR)}${tt(290, 170, 'the ground carries current only in a fault', 12.5, 'm', 500)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-14.01 ===================== */
{
  code: `PHYS-14.01`, titleEs: `La luz enciende al instante: ¿qué tan rápido van los electrones?`,
  hook: {
    q: `You flip the switch, and the light is on at once. How fast do the electrons move?`, isNew: true, context: `Home`, art: `switchlamp`,
    intro: `The switch is by the door. The lamp is on the other side of the room, 5 meters of wire away. There's no delay that you can see. So the electrons in the wire must be flying. Right?`,
    notice: `Turn a light on and off. Can you see any delay at all?`,
    wonder: `Write one question you have about electricity in your home.`,
    predictQ: `Along the wire, the electrons move…`,
    options: [`almost at the speed of light`, `about as fast as sound`, `more slowly than a snail`],
    leads: `Electric current`
  },
  notes: {
    subtitle: `Charge that flows`,
    idea: `Current is the charge that passes each second. The electrons drift slowly, but they all start moving almost at once.`,
    diagram: { art: `drift` },
    law: { title: `Current`, html: LAW(`I = ${fr(`q`, `t`)}`) + sm(`Unit: <b>ampere, A</b>. 1 A = 1 C/s.`) + sm(`<b>Conventional current</b> goes from + to −, outside the battery. In a metal, <b>electrons</b> really move the other way. Diagrams use the first one.`) + sm(`A phone battery says <b>mAh</b>: 1,000 mAh is 1 A for 1 hour, or 3,600 C.`) },
    words: [[`current, I`, `charge per second`], [`ampere, A`, `one coulomb per second`], [`drift`, `slow average motion`], [`closed circuit`, `a complete path, with no gaps`]],
    example: {
      q: `A charger sends 2.0 A into your phone for 1.0 hour. How much charge goes in?`,
      steps: [`Asked for: q, in coulombs.`, `I = 2.0 A; t = 1.0 h = 3,600 s.`, `I = q ÷ t, so q = I × t`, `2.0 × 3,600`, `<b>7,200 C</b>`, `A × s = C. OK.`, `On a battery label, that's 2,000 mAh.`]
    },
    watch: `The current isn't "used up" by a lamp: the same charge comes out. <span class="tag c">E02</span> Minutes and hours to seconds. <span class="tag c">E04</span> The arrow of I points against the electrons. <span class="tag c">E02</span>`,
    say: [`Every second, ___ coulombs pass…`, `The light is instant because…`]
  },
  practice: {
    subtitle: `Coulombs and seconds`,
    p1: { q: `In one minute, 90. C pass through a wire.`, fill: `t = ___ s<br>I = ___ ÷ ___<br>I = ___ A` },
    p2: { q: `A phone battery holds 3,000 mAh. The phone draws 0.25 A while you watch videos. How many hours does it last?`, hint: `3,000 mAh is the same as 3.0 A for 1 hour.` },
    p3: { q: `Fill in what's missing.`, table: { head: [`Device`, hw(`Current (A)`, 150), hw(`Time (s)`, 150), hw(`Charge (C)`, 150)], rows: [[`flashlight`, `0.50`, `120`, ``], [`toaster`, `8.0`, ``, `960`], [`charger`, ``, `3,600`, `7,200`]] }, parts: [] },
    transfer: { title: `the slowest race`, q: `In a house wire, electrons drift at about 1 × 10⁻⁴ m/s. The lamp is 5.0 m of wire away from the switch.`, cols: [[`One electron`, `How long to get to the lamp?`], [`But…`, `Why does the light turn on at once?`], [`An analogy`, `Use a garden hose that's already full`]] }
  },
  exit: {
    q1: { q: `In a metal wire, what actually moves is…`, opts: [`electrons`, `protons`, `whole atoms`, `protons and electrons`], inline: true, because: true },
    q2: { q: `10. C pass through a wire in 5.0 s. The current is…`, opts: [`2.0 A`, `50. A`, `0.50 A`, `15 A`], inline: true }
  },
  guide: {
    objetivo: `El alumno define corriente como carga por unidad de tiempo, la calcula y distingue corriente convencional de flujo de electrones.`,
    antes: [`Repasar carga y voltaje (PHYS-13.01, 13.04).`, `Tener una linterna de pilas y la etiqueta de una batería de teléfono.`, `Aclarar que todo se hace con pilas: nunca con enchufes.`],
    demo: `Enciende y apaga una linterna. Pide que estime la rapidez de los electrones.`,
    errores: [[`«Los electrones viajan a la velocidad de la luz.»`, `"When you open a full hose, does the water at the tap get to the plants first?"`], [`«El foco gasta la corriente.»`, `"If 2 C go in each second, how many come out?"`], [`«La corriente va como los electrones.»`, `"Which way did scientists choose, before they knew about electrons?"`]],
    A: `Contar cargas que pasan por una línea dibujada, por cada segundo.`,
    B: `Rapidez de deriva con I = nAvq y corriente como área bajo una gráfica.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-14.02 en la misma hora.`,
    codes: [[`E02`, `creer que la corriente se gasta`], [`E04`, `minutos u horas sin convertir`], [`E03`, `dividir al revés`]]
  },
  key: {
    hook: `<b>C</b>. Electrons in a house wire drift about a tenth of a millimeter per second. A garden snail is ten times faster. But the wire is already full of electrons, and the push travels along it at almost the speed of light, so they all start to move at once.`,
    p1: `60.; 90. ÷ 60.; 1.5 A.`,
    p2: `3.0 A·h ÷ 0.25 A = 12 h.`,
    p3: `Flashlight: 60. C. Toaster: 120 s. Charger: 2.0 A.`,
    transfer: `One electron: 5.0 ÷ 1 × 10⁻⁴ = 5 × 10⁴ s, about 14 hours. But: the electrons in the lamp were already there, and they start to move when the circuit closes. An analogy: open the tap of a full hose, and water comes out at the other end at once, but it isn't the water that just came in.`,
    x1: `<b>A</b>: the atoms stay in place.`,
    x2: `<b>A</b>: 10. ÷ 5.0.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. En las casas la corriente es alterna: los electrones van y vienen casi sin avanzar; aquí se usa corriente directa para el cálculo.`
  }
},

/* ===================== PHYS-14.02 ===================== */
{
  code: `PHYS-14.02`, titleEs: `¿Por qué alumbra menos la linterna cuando se acaban las pilas?`,
  hook: {
    q: `Why does a flashlight get dimmer as its batteries run down?`, isNew: true, context: `Outdoors`, art: `dimlight`,
    intro: `On the first night of the camping trip, your flashlight lights up the whole trail. By the third night, it hardly shows you your own feet. It's the same bulb and the same flashlight.`,
    notice: `Compare a flashlight with new batteries and one with old ones, if you can.`,
    wonder: `Write one question you have about batteries.`,
    predictQ: `What has changed?`,
    options: [`The bulb is worn out`, `The batteries push less current through the bulb`, `The batteries ran out of electrons`],
    leads: `Voltage, resistance and Ohm's law`
  },
  notes: {
    subtitle: `Push, hold back, flow`,
    idea: `Voltage pushes the charge, resistance holds it back, and the current is the result of both.`,
    diagram: { art: `ohmcirc`, mh: 200 },
    law: { title: `Ohm's law`, html: LAW(`V = I × R`) + LAW(`I = ${fr(`V`, `R`)} &nbsp;&nbsp; R = ${fr(`V`, `I`)}`, 15.5) + sm(`Unit of resistance: <b>ohm, Ω</b>. 1 Ω = 1 V/A.`) + sm(`A material is <b>ohmic</b> if its R is the same at any voltage: its V–I graph is a straight line through zero.`) + sm(`To read a diagram, start at the + of the battery and follow the path with your finger.`) },
    words: [[`resistance, R`, `how much it holds back current`], [`resistor`, `a part with a known R`], [`ammeter`, `measures current`], [`voltmeter`, `measures voltage`]],
    example: {
      q: `You connect a 9.0 V battery to a 180 Ω resistor. How much current flows?`,
      steps: [`Asked for: I, in A.`, `V = 9.0 V; R = 180 Ω.`, `V = IR, so I = V ÷ R`, `9.0 ÷ 180 = 0.050 A`, `<b>0.050 A</b>, or 50. mA`, `V ÷ Ω = A. OK.`, `With twice the resistance, only 25 mA would flow.`]
    },
    watch: `A battery doesn't give a fixed current: the current depends on what you connect. <span class="tag c">E02</span> mA and kΩ: change them to A and Ω. <span class="tag c">E04</span> More resistance means <b>less</b> current. <span class="tag c">E03</span>`,
    say: [`If the resistance doubles, the current…`, `The voltage pushes, and the resistance…`]
  },
  practice: {
    subtitle: `V, I and R`,
    p1: { q: `The bulb of a flashlight has a resistance of 10. Ω. New batteries give 3.0 V, and old ones, 2.0 V.`, fill: `New: ___ ÷ ___ = ___ A<br>Old: ___ ÷ ___ = ___ A` },
    p2: { q: `A car headlight works at 12 V and draws 4.6 A. What is its resistance?`, hint: `solve V = IR for R.` },
    p3: { q: `A resistor in the lab (example data):`, table: { head: [`V (V)`, `I (A)`], rows: [[`1.5`, `0.050`], [`3.0`, `0.10`], [`4.5`, `0.15`], [`6.0`, `0.20`]] }, parts: [`a) Is it ohmic? Find its resistance.`, `b) Predict the current at 9.0 V.`] },
    transfer: { title: `dry hands, wet hands`, q: `Dry skin can have a resistance of about 100,000 Ω. Wet skin, about 1,000 Ω. An outlet is 120 V. More than about 0.010 A through the body is dangerous. <b>Only on paper: never try it.</b>`, cols: [[`Dry skin`, `Current, in A`], [`Wet skin`, `Current, in A`], [`The rule`, `Explain it to a younger kid`]] }
  },
  exit: {
    q1: { q: `The voltage stays the same, and the resistance doubles. The current is…`, opts: [`twice as big`, `half as big`, `the same`, `4 times as big`], inline: true, because: true },
    q2: { q: `A device draws 2.0 A at 6.0 V. Its resistance is…`, opts: [`12 Ω`, `8.0 Ω`, `0.33 Ω`, `3.0 Ω`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa la ley de Ohm para hallar voltaje, corriente o resistencia, y lee diagramas de circuitos sencillos.`,
    antes: [`Repasar voltaje (PHYS-13.04) y corriente (PHYS-14.01).`, `Opcional: una simulación gratuita para armar circuitos.`, `Usar solo pilas de 1.5 o 9 V si se arma algo de verdad.`],
    demo: `Muestra el dibujo. Pide que ordene en palabras: qué empuja, qué estorba y qué pasa.`,
    errores: [[`«A la pila se le acaban los electrones.»`, `"Where do the electrons go after the bulb?"`], [`«La pila siempre da la misma corriente.»`, `"What if you connect a different bulb?"`], [`«Más resistencia, más corriente.»`, `"What happens to the water if you pinch the hose?"`]],
    A: `Analogía de la manguera y tabla V, I, R con números enteros.`,
    B: `Gráficas V–I de materiales óhmicos y no óhmicos, como un foco de filamento.`,
    codes: [[`E02`, `tratar la pila como fuente de corriente fija`], [`E04`, `mA o kΩ sin convertir`], [`E03`, `despejar mal`]]
  },
  key: {
    hook: `<b>B</b>. As the batteries run down, they give a lower voltage. The bulb resists about the same, so less current flows (I = V ÷ R), and it shines less. No electrons are lost: they go around the circuit. What runs out is the chemical energy.`,
    p1: `3.0, 10., 0.30; 2.0, 10., 0.20.`,
    p2: `R = 12 ÷ 4.6 = 2.6 Ω.`,
    p3: `a) Yes: V ÷ I = 30. Ω in every row. b) 9.0 ÷ 30. = 0.30 A.`,
    transfer: `Dry skin: 120 ÷ 100,000 = 0.0012 A. Wet skin: 120 ÷ 1,000 = 0.12 A, 100 times more, and 12 times over the limit. The rule (example): "Never touch plugs or devices with wet hands. Water lets a lot more electricity go through you."`,
    x1: `<b>B</b>: I = V ÷ R.`,
    x2: `<b>D</b>: 6.0 ÷ 2.0.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La resistencia de la piel varía mucho; son valores ilustrativos. En realidad, el filamento de un foco cambia de resistencia al calentarse.`
  }
},

/* ===================== PHYS-14.03 ===================== */
{
  code: `PHYS-14.03`, titleEs: `¿Por qué el cable de la secadora es más grueso que el del cargador?`,
  hook: {
    q: `Why is a dryer's cord so much thicker than a phone charger's?`, isNew: true, context: `Home`, art: `cords`,
    intro: `Look behind the clothes dryer: its cord is as thick as your thumb. Your charger's cord is like a shoelace. Both carry electricity through copper. Why not use thin cords for everything?`,
    notice: `Look at the cords in your home, without unplugging anything. Which one is the thickest?`,
    wonder: `Write one question you have about wires.`,
    predictQ: `Why does the dryer need a thick cord?`,
    options: [`So it resists less and doesn't get too hot`, `So it doesn't break if someone pulls it`, `So it slows the electricity down`],
    leads: `Resistivity`
  },
  notes: {
    subtitle: `The shape of a wire`,
    idea: `A long, thin wire resists more. A short, thick one resists less. The material matters, too.`,
    diagram: { art: `wires3` },
    law: { title: `Resistance of a wire`, html: LAW(`R = ρ ${fr(`L`, `A`)}`) + sm(`<b>L</b>: length (m). <b>A</b>: area of the cross section (m²), πr².<br><b>ρ</b>: resistivity, from the material:`) + tab([`Material`, `ρ (Ω·m)`], [[`copper`, `1.68 × 10⁻⁸`], [`aluminum`, `2.65 × 10⁻⁸`], [`nichrome (toasters)`, `1.10 × 10⁻⁶`]]) },
    words: [[`resistivity, ρ`, `depends only on the material`], [`cross section`, `the circle you see if you cut it`], [`gauge`, `U.S. number for wire thickness`], [`filament`, `a very thin wire that glows`]],
    example: {
      q: `A copper wire is 10. m long, with a cross section of 1.0 × 10⁻⁶ m². What is its resistance?`,
      steps: [`Asked for: R, in Ω.`, `ρ = 1.68 × 10⁻⁸ Ω·m; L = 10. m; A = 1.0 × 10⁻⁶ m².`, `R = ρL ÷ A`, `1.68 × 10⁻⁸ × 10. ÷ 1.0 × 10⁻⁶`, `<b>0.17 Ω</b>`, `Ω·m × m ÷ m² = Ω. OK.`, `It's very small: that's why we use copper for wires.`]
    },
    watch: `Twice the <b>diameter</b> is 4 times the area, so the resistance is 4 times smaller. <span class="tag c">E03</span> 1 mm² = 10⁻⁶ m². <span class="tag c">E04</span> Resistivity is for the material; resistance is for that one wire. <span class="tag c">E01</span>`,
    say: [`A longer wire resists more because…`, `If the area doubles, then…`]
  },
  practice: {
    subtitle: `Longer, thicker, better`,
    p1: { q: `A wire has a resistance of 12 Ω. Then you change it.`, fill: `3 times as long: R = ___ Ω<br>…and also twice the diameter:<br>A is ___ times as big; R = ___ Ω` },
    p2: { q: `A toaster needs a nichrome wire of 10. Ω, with a cross section of 1.0 × 10⁻⁷ m². How long should it be?`, hint: `solve R = ρL ÷ A for L.` },
    p3: { q: `Four wires of the same metal (example data):`, table: { head: [`Wire`, `L (m)`, `A (mm²)`, `R (Ω)`], rows: [[`1`, `1.0`, `1.0`, `0.40`], [`2`, `2.0`, `1.0`, `0.80`], [`3`, `1.0`, `2.0`, `0.20`], [`4`, `4.0`, `2.0`, `?`]] }, parts: [`a) Compare 1 with 2, and 1 with 3. What does each change do?`, `b) Predict the resistance of wire 4.`] },
    transfer: { title: `the extension cord`, q: `A heater draws 10. A through an extension cord. A thin cord has 1.0 Ω in total, and a thick one, 0.20 Ω. The power that turns into heat in the cord is P = I²R.`, cols: [[`Thin cord`, `Heat, in W`], [`Thick cord`, `Heat, in W`], [`Advice`, `Why shouldn't you use it coiled up or under a rug?`]] }
  },
  exit: {
    q1: { q: `All of these wires are copper. Which one has the least resistance?`, opts: [`long and thin`, `long and thick`, `short and thin`, `short and thick`], inline: true, because: true },
    q2: { q: `You double the length of a wire, and also its area. Its resistance is…`, opts: [`the same`, `twice as big`, `4 times as big`, `half as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice cómo cambia la resistencia de un alambre con su longitud, su área y su material.`,
    antes: [`Repasar la ley de Ohm (PHYS-14.02) y área de un círculo.`, `Tener dos popotes: uno delgado y uno grueso.`, `Tener una foto de cables de distinto grosor.`],
    demo: `Pide que sople por un popote delgado y luego por uno grueso. ¿En cuál cuesta más?`,
    errores: [[`«Un cable grueso estorba más.»`, `"Which straw was easier?"`], [`«El doble de diámetro es la mitad de resistencia.»`, `"What happens to the area?"`], [`«Más largo es más camino libre.»`, `"More meters, more or fewer atoms to bump into?"`]],
    A: `Popotes y pasillos como analogía; solo factores de 2 y 3.`,
    B: `Calibres AWG, dependencia con la temperatura y superconductores.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-14.04 en la misma hora.`,
    codes: [[`E03`, `confundir diámetro con área`], [`E04`, `mm² sin convertir`], [`E01`, `confundir resistividad con resistencia`]]
  },
  key: {
    hook: `<b>A</b>. A dryer draws around 25 amperes, more than ten times what a charger does. In a thin cord, with more resistance, so much current would make a lot of heat, and it could start a fire. A thick cord has more area, so it resists less and stays cool.`,
    p1: `36; 4, 9.0.`,
    p2: `L = RA ÷ ρ = 10. × 1.0 × 10⁻⁷ ÷ 1.10 × 10⁻⁶ = 0.91 m.`,
    p3: `a) Twice the length: twice the resistance. Twice the area: half the resistance. b) 4 times the length and twice the area: 0.40 × 4 ÷ 2 = 0.80 Ω.`,
    transfer: `Thin cord: 10.² × 1.0 = 100 W, more than an old light bulb. Thick cord: 20. W. Advice: coiled up or under a rug, the heat can't get out, and the cord can melt or burn. Use a thick cord, fully unrolled.`,
    x1: `<b>D</b>: R = ρL ÷ A.`,
    x2: `<b>A</b>: the two changes cancel.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La resistencia de las extensiones es un valor de ejemplo.`
  }
},

/* ===================== PHYS-14.04 ===================== */
{
  code: `PHYS-14.04`, titleEs: `¿Cuánto cuesta cargar tu teléfono todo un año?`,
  hook: {
    q: `How much does it cost to charge your phone for a whole year?`, isNew: true, context: `Money`, art: `phoneyear`,
    intro: `You plug it in every single night. That's 365 charges. Your mom says the electric bill is too high, and she looks at your charger. Is it guilty?`,
    notice: `Look at an electric bill, or a photo of one. Find the letters kWh.`,
    wonder: `Write one question you have about the electric bill.`,
    predictQ: `A year of charging costs…`,
    options: [`about $1`, `about $30`, `about $100`],
    leads: `Electric power and energy cost`
  },
  notes: {
    subtitle: `Watts and kilowatt-hours`,
    idea: `Power is energy per second. On the bill, you pay for energy: power × time, in kilowatt-hours.`,
    diagram: { art: `costbars` },
    law: { title: `Power and cost`, html: LAW(`P = I × V = I²R = ${fr(`V²`, `R`)}`, 15.5) + LAW(`energy (kWh) = P (kW) × t (h)`, 14.5) + LAW(`cost = kWh × price`, 14.5) + sm(`1 kWh = 1,000 W for 1 hour = 3.6 × 10⁶ J`) + sm(`In the U.S., 1 kWh costs about $0.18 on average.`) },
    words: [[`power, P`, `energy per second, W`], [`kilowatt, kW`, `1,000 watts`], [`kilowatt-hour, kWh`, `energy, not power`], [`rating`, `the watts on the label`]],
    example: {
      q: `A 500. W gaming computer is on 3.0 hours a day, for 30 days. How much does it cost, at $0.18 per kWh?`,
      steps: [`Asked for: cost, in dollars.`, `P = 500. W = 0.500 kW; t = 3.0 × 30 = 90. h.`, `energy = P × t; cost = energy × price`, `0.500 × 90. = 45 kWh; 45 × 0.18`, `<b>$8.10 a month</b>`, `kW × h = kWh. OK.`, `One hour is only 9 cents. What adds up is the time.`]
    },
    watch: `Change watts to <b>kilowatts</b> before you use the price. <span class="tag c">E04</span> kW is power, and kWh is energy: don't swap them. <span class="tag c">E02</span> In I²R, square only the current. <span class="tag c">E03</span>`,
    say: [`It uses a lot of power, but for a short time, so…`, `The cost depends on…`]
  },
  practice: {
    subtitle: `Reading the bill`,
    p1: { q: `A 1,200 W hair dryer is plugged into a 120 V outlet.`, fill: `P = I × V, so I = ___ ÷ ___<br>I = ___ A<br>R = V ÷ I = ___ Ω` },
    p2: { q: `A 1,500 W space heater is on for 8.0 hours every night. How much does one night cost, at $0.18 per kWh?`, hint: `kilowatts first, then kilowatt-hours, then dollars.` },
    p3: { q: `One month (30 days) in a home, at $0.18 per kWh:`, table: { head: [`Device`, `Power`, `Hours a day`, hw(`kWh`, 140), hw(`Cost`, 120)], rows: [[`LED bulb`, `9 W`, `10`, ``, ``], [`fridge`, `60 W`, `24`, ``, ``], [`home AC`, `3,500 W`, `8`, ``, ``]] }, parts: [] },
    transfer: { title: `why does a gaming computer need cooling?`, q: `A 500. W gaming computer turns almost all of its electricity into heat, not into light or sound.`, cols: [[`Heat in one hour`, `In joules`], [`Compare`, `With a 1,500 W space heater`], [`In summer`, `Why does it cost you twice?`]] }
  },
  exit: {
    q1: { q: `The electric company charges you for…`, opts: [`power, in watts`, `current, in amperes`, `voltage, in volts`, `energy, in kilowatt-hours`], inline: true, because: true },
    q2: { q: `The current through a resistor doubles. Its power is…`, opts: [`the same`, `twice as big`, `4 times as big`, `half as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula potencia eléctrica, energía en kWh y el costo de usar un aparato.`,
    antes: [`Repasar potencia (PHYS-06.06) y la ley de Ohm (PHYS-14.02).`, `Tener la foto de una etiqueta con watts y de un recibo de luz, sin datos personales.`, `Buscar el precio del kWh en la ciudad del alumno.`],
    demo: `Pide que lea los watts de su cargador y que apueste cuánto cuesta al año.`,
    errores: [[`«kW y kWh son lo mismo.»`, `"Which one is like speed, and which one is like miles?"`], [`«Lo pequeño que uso diario es lo que más gasta.»`, `"How many watts is a charger? And an AC?"`], [`«P = IR.»`, `"What are the units of I × R?"`]],
    A: `Tabla de cuatro columnas: watts, kilowatts, horas, kWh; después, el precio.`,
    B: `Comparar dos aparatos con precio de compra y de uso, y pérdidas I²R.`,
    codes: [[`E04`, `usar watts con el precio por kWh`], [`E02`, `confundir potencia con energía`], [`E03`, `no elevar I al cuadrado`]]
  },
  key: {
    hook: `<b>A</b>. A full charge takes about 0.015 kWh. In a year, that's 0.015 × 365 = 5.5 kWh, or about $1 at $0.18 per kWh. The charger is innocent. Look at whatever heats or cools: the AC, the water heater and the dryer.`,
    p1: `1,200, 120; 10.; 12.`,
    p2: `1.5 × 8.0 = 12 kWh; 12 × 0.18 = $2.16 a night, about $65 a month.`,
    p3: `LED bulb: 2.7 kWh, $0.49. Fridge: 43 kWh, $7.78. Home AC: 840 kWh, $151.`,
    transfer: `Heat in one hour: 500. × 3,600 = 1.8 × 10⁶ J. Compare: it's like a third of a space heater. In summer: you pay for the electricity of the computer, and again for the AC that takes its heat out of the room. Without fans, that heat would damage the chips.`,
    x1: `<b>D</b>: power × time.`,
    x2: `<b>C</b>: P = I²R, and 2² = 4.`,
    note: `Precio promedio residencial de EE. UU. en 2026, según la EIA: unos 18 centavos por kWh; cambia por estado. El hook de la computadora que sugiere el temario quedó como transfer. Se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-14.05 ===================== */
{
  code: `PHYS-14.05`, titleEs: `¿Por qué un foco fundido apaga toda la serie navideña?`,
  hook: {
    q: `Why does one burned-out bulb turn off an entire string of old holiday lights?`, isNew: true, context: `Holidays`, art: `xmaslights`,
    intro: `You take the old lights out of the box, and nothing. Fifty bulbs, all dark. You try them one by one until, at number 37, the whole string lights up. One bad bulb had turned off the other 49.`,
    notice: `Look at a string of lights. How many wires go into each bulb?`,
    wonder: `Write one question you have about strings of lights.`,
    predictQ: `What did the bad bulb do?`,
    options: [`It used up all the electricity`, `It broke the only path of the current`, `It sent the others too much current`],
    leads: `Series circuits`
  },
  notes: {
    subtitle: `One path`,
    idea: `In a series circuit there's only one path. The current is the same everywhere, and the voltage is shared.`,
    diagram: { art: `seriesc`, mh: 200 },
    law: { title: `Series rules`, html: LAW(`R<sub>total</sub> = R₁ + R₂ + R₃…`, 15) + LAW(`I = I₁ = I₂ = I₃`, 15) + LAW(`V<sub>battery</sub> = V₁ + V₂ + V₃…`, 15) + sm(`The bigger resistor gets the bigger share of the voltage.`) + sm(`<b>Order:</b> total R → current (I = V ÷ R<sub>total</sub>) → each voltage (V = IR).`) },
    words: [[`series`, `one after another, one path`], [`equivalent resistance`, `one R that does the same job`], [`voltage drop`, `volts used by one part`], [`open circuit`, `a path with a gap`]],
    example: {
      q: `A 12 V battery is in series with 2.0 Ω and 4.0 Ω. Find the current and the voltage on each resistor.`,
      steps: [`Asked for: I, V₁ and V₂.`, `V = 12 V; R₁ = 2.0 Ω; R₂ = 4.0 Ω; one path.`, `Series: add the resistances. Then use Ohm's law.`, `R = 6.0 Ω; I = 12 ÷ 6.0 = 2.0 A; V₁ = 4.0 V; V₂ = 8.0 V`, `<b>2.0 A; 4.0 V and 8.0 V</b>`, `4.0 + 8.0 = 12 V. OK.`, `Twice the resistance gets twice the voltage.`]
    },
    watch: `The current isn't smaller after the first bulb. <span class="tag c">E02</span> For one resistor, use <b>its</b> voltage, not the battery's. <span class="tag c">E06</span> Check that the voltages add up to the battery's. <span class="tag c">E09</span>`,
    say: [`There's only one path, so the current…`, `The voltages add up to…`]
  },
  practice: {
    subtitle: `One after another`,
    p1: { q: `A 9.0 V battery is in series with 10. Ω, 15 Ω and 20. Ω.`, fill: `R = ___ + ___ + ___<br>I = 9.0 ÷ ___ = ___ A<br>on the 20. Ω: V = ___ V` },
    p2: { q: `An old string has 50 equal bulbs in series, plugged into 120 V. What voltage does each bulb get? What would happen if you cut out half of the bulbs and joined the ends?`, hint: `the voltages have to add up to 120 V. On paper only!` },
    p3: { q: `A 24 V battery is in series with R₁ and R₂. Fill in the table.`, table: { head: [``, hw(`V (V)`, 170), hw(`I (A)`, 170), hw(`R (Ω)`, 170)], rows: [[`R₁`, ``, ``, `4.0`], [`R₂`, ``, ``, `8.0`], [`Total`, `24`, ``, ``]] }, parts: [] },
    transfer: { title: `the new strings`, q: `In newer strings, each bulb has a tiny extra wire inside, next to the filament. It starts to conduct only if the filament breaks. Now one bad bulb goes dark, but the others stay on. Explain why.` }
  },
  exit: {
    q1: { q: `Two bulbs are in series. After the first bulb, the current is…`, opts: [`smaller`, `the same`, `bigger`, `zero`], inline: true, because: true },
    q2: { q: `You add another bulb in series, with the same battery. The other bulbs…`, opts: [`get brighter`, `don't change`, `get dimmer`, `burn out`], inline: true }
  },
  guide: {
    objetivo: `El alumno analiza circuitos en serie: suma resistencias, halla la corriente única y reparte el voltaje.`,
    antes: [`Repasar la ley de Ohm (PHYS-14.02).`, `Opcional: una simulación gratuita de circuitos.`, `Dibujar una tabla V–I–R en la pizarra compartida.`],
    demo: `En la simulación, arma tres focos en serie y quita uno. Pide una predicción antes.`,
    errores: [[`«El primer foco gasta corriente.»`, `"Count the charges: how many go in and how many come out each second?"`], [`«Cada foco recibe los 12 V.»`, `"What do the voltages add up to?"`], [`«Más focos, más corriente.»`, `"What happens to the total resistance?"`]],
    A: `Tabla V–I–R con la columna de corriente ya igual en todos los renglones.`,
    B: `Resistencia interna de la pila y circuitos con una incógnita.`,
    codes: [[`E02`, `creer que la corriente se gasta`], [`E06`, `usar el voltaje de la pila en cada resistencia`], [`E09`, `no comprobar la suma de voltajes`]]
  },
  key: {
    hook: `<b>B</b>. In those old strings, the bulbs are in series: the current has to go through every filament. If one breaks, there's a gap in the only path, and the current stops everywhere, like closing a single-lane road.`,
    p1: `10., 15, 20.; 45, 0.20; 4.0.`,
    p2: `120 ÷ 50 = 2.4 V each. With 25 bulbs, each one would get 4.8 V, twice as much: they'd be too bright, get too hot and burn out quickly.`,
    p3: `R₁: 8.0 V, 2.0 A. R₂: 16 V, 2.0 A. Total: 24 V, 2.0 A, 12 Ω.`,
    transfer: `Claim: the extra wire closes the path again. Evidence: one bulb goes dark, but the others stay on. Reasoning: in series, the current needs a complete path. When the filament breaks, the extra wire starts to conduct, and the current can go on to the next bulbs, which get a little more voltage each.`,
    x1: `<b>B</b>: charge isn't used up.`,
    x2: `<b>C</b>: more resistance, less current.`
  }
},

/* ===================== PHYS-14.06 ===================== */
{
  code: `PHYS-14.06`, titleEs: `¿Por qué puedes apagar la lámpara y dejar la tele prendida?`,
  hook: {
    q: `Why can you turn off the lamp and leave the TV on?`, isNew: true, context: `Home`, art: `lamptv`,
    intro: `Movie night. You turn off the lamp, and the TV doesn't even blink. It sounds too obvious to ask. But with those old holiday lights, turning off one bulb turned off all of them.`,
    notice: `Turn off one lamp at home. Does anything else change?`,
    wonder: `Write one question you have about the wiring of a house.`,
    predictQ: `Why doesn't the TV go off, too?`,
    options: [`The TV has its own battery inside`, `The current always goes to the TV first`, `Each one has its own path for the current`],
    leads: `Parallel circuits`
  },
  notes: {
    subtitle: `Many paths`,
    idea: `In a parallel circuit, each device has its own path. All of them get the full voltage, and their currents add up.`,
    diagram: { art: `parallelc`, mh: 200 },
    law: { title: `Parallel rules`, html: LAW(`${fr(`1`, `R<sub>total</sub>`)} = ${fr(`1`, `R₁`)} + ${fr(`1`, `R₂`)} + …`, 15) + LAW(`V = V₁ = V₂`, 15) + LAW(`I<sub>total</sub> = I₁ + I₂ + …`, 15) + sm(`The total resistance is <b>smaller</b> than the smallest one: every new path makes it easier for the current.`) + sm(`Two equal resistors: R<sub>total</sub> is half of one.`) },
    words: [[`parallel`, `side by side, separate paths`], [`branch`, `one of the paths`], [`junction`, `a point where wires meet`], [`overload`, `too much total current`]],
    example: {
      q: `A 12 V battery feeds 6.0 Ω and 3.0 Ω in parallel. Find the current in each one, the total current and the total resistance.`,
      steps: [`Asked for: I₁, I₂, I<sub>total</sub> and R<sub>total</sub>.`, `V = 12 V on each branch; R₁ = 6.0 Ω; R₂ = 3.0 Ω.`, `Ohm's law in each branch; then add the currents.`, `12 ÷ 6.0 = 2.0 A; 12 ÷ 3.0 = 4.0 A; 12 ÷ (2.0 + 4.0)`, `<b>2.0 A and 4.0 A; 6.0 A in total; 2.0 Ω</b>`, `2.0 Ω is less than 3.0 Ω. OK.`, `1/6.0 + 1/3.0 = 1/2.0: it's the same.`]
    },
    watch: `Don't add resistances in parallel as if they were in series. <span class="tag c">E06</span> After you add 1/R₁ + 1/R₂, turn the result over. <span class="tag c">E08</span> The battery gives <b>more</b> current if you add branches. <span class="tag c">E02</span>`,
    say: [`Each branch gets the full voltage because…`, `Adding a branch makes the total current…`]
  },
  practice: {
    subtitle: `Side by side`,
    p1: { q: `Two 8.0 Ω lamps are in parallel with a 12 V battery.`, fill: `each: ___ ÷ ___ = ___ A<br>total: I = ___ A<br>R<sub>total</sub> = 12 ÷ ___ = ___ Ω` },
    p2: { q: `You add a third equal lamp in parallel. What happens to the brightness of the first two, to the total current and to the total resistance?`, hint: `does the voltage on each branch change?` },
    p3: { q: `A toaster and a lamp are in parallel, at 120 V. Fill in the table.`, table: { head: [``, hw(`V (V)`, 170), hw(`I (A)`, 170), hw(`R (Ω)`, 170)], rows: [[`toaster`, ``, ``, `15`], [`lamp`, ``, ``, `240`], [`Total`, `120`, ``, ``]] }, parts: [] },
    transfer: { title: `the kitchen goes dark`, q: `One kitchen circuit works at 120 V, and its breaker opens at 20. A. On it there's a microwave (1,200 W), a toaster (960 W) and a coffee maker (840 W), all in parallel.`, cols: [[`Each current`, `In A (I = P ÷ V)`], [`All at once?`, `Add them and decide`], [`Good morning`, `Which ones can you use together?`]] }
  },
  exit: {
    q1: { q: `You plug another device into a parallel circuit. The total resistance…`, opts: [`goes up`, `goes down`, `stays the same`, `becomes zero`], inline: true, because: true },
    q2: { q: `Two different bulbs are in parallel with a 6.0 V battery. Each one gets…`, opts: [`3.0 V`, `12 V`, `0 V`, `6.0 V`], inline: true }
  },
  guide: {
    objetivo: `El alumno analiza circuitos en paralelo: mismo voltaje en cada rama, corrientes que se suman y resistencia total menor.`,
    antes: [`Repasar circuitos en serie (PHYS-14.05) y suma de fracciones.`, `Opcional: la misma simulación de circuitos.`, `Tener la tabla V–I–R en la pizarra.`],
    demo: `En la simulación, arma dos focos en paralelo y quita uno. Compara con la serie.`,
    errores: [[`«Más aparatos, más resistencia.»`, `"If a store opens another checkout line, is it harder or easier to get out?"`], [`«La pila siempre da la misma corriente.»`, `"What does the total do when you add a branch?"`], [`«Los 12 V se reparten.»`, `"What's connected to the two ends of each branch?"`]],
    A: `Resolver cada rama por separado con la ley de Ohm, y sumar corrientes; la fórmula de 1/R al final.`,
    B: `Tres ramas distintas, potencia por rama y comparar el brillo en serie y en paralelo.`,
    codes: [[`E06`, `usar la fórmula de serie`], [`E08`, `no invertir la suma de 1/R`], [`E02`, `creer que se reparte el voltaje`]]
  },
  key: {
    hook: `<b>C</b>. The outlets of a house are in parallel. The lamp and the TV are on different branches, so opening the lamp's switch cuts only the lamp's path. The TV still has its complete path and its 120 V.`,
    p1: `12, 8.0, 1.5; 3.0; 3.0, 4.0.`,
    p2: `The first two don't change: each one still gets 12 V. The total current goes up from 3.0 to 4.5 A. The total resistance goes down from 4.0 to 2.7 Ω.`,
    p3: `Toaster: 120 V, 8.0 A. Lamp: 120 V, 0.50 A. Total: 8.5 A, 14 Ω.`,
    transfer: `Each current: 10. A, 8.0 A and 7.0 A. All at once: 25 A, more than 20. A, so the breaker opens. Good morning: any two of them; the biggest pair is 18 A. The third one has to wait or go on another circuit.`,
    x1: `<b>B</b>: one more path for the current.`,
    x2: `<b>D</b>: both ends of each bulb are connected to the battery.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-14.07 ===================== */
{
  code: `PHYS-14.07`, titleEs: `¿Por qué bajan las luces cuando arranca el aire acondicionado?`,
  hook: {
    q: `Why do the lights dim for a moment when the AC turns on?`, isNew: true, context: `Home`, art: `acdim`,
    intro: `It's a hot night. Click, vrrrm: the air conditioner starts. For an instant, all the lights in the house go a bit darker, and then they come back. But the lights and the AC are in parallel…`,
    notice: `Notice if your lights dim when the AC, the fridge or a big motor starts.`,
    wonder: `Write one question you have about big appliances.`,
    predictQ: `If they're in parallel, why do the lights notice?`,
    options: [`The AC takes the lights' share of the current`, `The extra current uses up some voltage in the wires`, `The power company lowers the voltage to save energy`],
    leads: `Combination circuits and Kirchhoff's rules`
  },
  notes: {
    subtitle: `Series and parallel together`,
    idea: `Simplify a mixed circuit one step at a time, from the inside out. Charge and energy are conserved at every step.`,
    diagram: { art: `combo`, mh: 200 },
    law: { title: `Kirchhoff's rules`, html: sm(`<b>Junction rule</b> (charge is conserved):`) + LAW(`ΣI<sub>in</sub> = ΣI<sub>out</sub>`, 15) + sm(`<b>Loop rule</b> (energy is conserved):`) + LAW(`ΣΔV = 0 around any loop`, 15) + sm(`<b>Method:</b> 1. Redraw. 2. Combine the parallel ones. 3. Add the ones in series. 4. Find the total current. 5. Go back, step by step.`) },
    words: [[`junction`, `point where 3 or more wires meet`], [`loop`, `any closed path`], [`equivalent`, `it does the same job`], [`redraw`, `make a simpler diagram`]],
    example: {
      q: `A 12 V battery is in series with 4.0 Ω and with a parallel pair of 6.0 Ω and 3.0 Ω. Find the total current and the voltage on the pair.`,
      steps: [`Asked for: I<sub>total</sub> and V of the pair.`, `12 V; 4.0 Ω in series with (6.0 Ω ∥ 3.0 Ω).`, `First the pair in parallel, and then add in series.`, `Pair: 2.0 Ω; total: 6.0 Ω; I = 2.0 A; V = 2.0 × 2.0`, `<b>2.0 A; 4.0 V on the pair</b>`, `Loop: 12 − 8.0 − 4.0 = 0. OK.`, `The pair shares 2.0 A: 0.67 A and 1.33 A.`]
    },
    watch: `Redraw the circuit after <b>each</b> step. <span class="tag c">E08</span> Don't use 1/R for the ones in series. <span class="tag c">E06</span> The voltage of the battery isn't the voltage of the pair. <span class="tag c">E06</span> Check with the loop rule. <span class="tag c">E09</span>`,
    say: [`These two are in parallel because…`, `The current that enters the junction…`]
  },
  practice: {
    subtitle: `One step at a time`,
    p1: { q: `A 16 V battery is in series with 6.0 Ω and with a pair of 4.0 Ω resistors in parallel.`, fill: `the pair: ___ Ω; total: ___ Ω<br>I = 16 ÷ ___ = ___ A<br>on the pair: V = ___ V` },
    p2: { q: `At a junction, 5.0 A come in, and 2.0 A leave by one branch. How much leaves by the other one? In a loop with a 9.0 V battery and two resistors, one drops 6.5 V. And the other one?`, hint: `nothing gets lost: neither charge nor energy.` },
    p3: { q: `A 20. V battery is in series with R₁ and with the pair R₂ ∥ R₃. Fill in the table.`, table: { head: [``, hw(`V (V)`, 160), hw(`I (A)`, 160), hw(`R (Ω)`, 160)], rows: [[`R₁`, ``, ``, `2.0`], [`R₂`, ``, ``, `12`], [`R₃`, ``, ``, `4.0`], [`Total`, `20.`, ``, ``]] }, parts: [] },
    transfer: { title: `the hook, with numbers`, q: `The wires to a house have 0.50 Ω, in series with everything inside. The source gives 120 V. With only the lights on, 1.0 A flows. When the AC starts, 30. A flow for an instant.`, cols: [[`Only the lights`, `Volts lost in the wires`], [`The AC starts`, `Volts lost in the wires`], [`The lights`, `What voltage do they get each time?`]] }
  },
  exit: {
    q1: { q: `The junction rule says that…`, opts: [`energy is conserved`, `charge is conserved`, `voltage is the same everywhere`, `resistance adds up`], inline: true, because: true },
    q2: { q: `4.0 Ω is in series with a parallel pair of 4.0 Ω and 4.0 Ω. The total is…`, opts: [`6.0 Ω`, `12 Ω`, `2.0 Ω`, `1.3 Ω`], inline: true }
  },
  guide: {
    objetivo: `El alumno reduce circuitos mixtos paso a paso y usa las reglas de Kirchhoff de nodos y mallas.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar serie (PHYS-14.05) y paralelo (PHYS-14.06).`, `Tener hojas para redibujar el circuito en cada paso.`],
    demo: `Muestra el dibujo. Pregunta qué comparten las luces y el aire acondicionado: el cable que llega a la casa.`,
    errores: [[`«El aire le roba corriente a las luces.»`, `"In parallel, does one branch take current from another?"`], [`«Sumo todo.»`, `"Which two have both ends connected together?"`], [`«El par recibe los 12 V.»`, `"What did the first resistor use?"`]],
    A: `Colorear los nodos con un color por voltaje para reconocer qué está en paralelo.`,
    B: `Dos mallas con dos fuentes y sistema de ecuaciones.`,
    nota: `Tema de 1.5 sesiones: reducción (Practice 1 y 3) en la primera hora; Kirchhoff y transfer en la siguiente.`,
    codes: [[`E08`, `no redibujar`], [`E06`, `mezclar las reglas de serie y paralelo`], [`E09`, `no comprobar con la malla`]]
  },
  key: {
    hook: `<b>B</b>. The lights and the AC are in parallel with each other, but they share the wires that come to the house, in series. When the motor starts, it draws a huge current for an instant. Those wires use more voltage (V = IR), so less is left for everything in the house.`,
    p1: `2.0, 8.0; 8.0, 2.0; 4.0.`,
    p2: `3.0 A. 9.0 − 6.5 = 2.5 V.`,
    p3: `R₁: 8.0 V, 4.0 A. R₂: 12 V, 1.0 A. R₃: 12 V, 3.0 A. Total: 4.0 A, 5.0 Ω. (The pair is 3.0 Ω.)`,
    transfer: `Only the lights: 1.0 × 0.50 = 0.50 V. The AC starts: 30. × 0.50 = 15 V. The lights: 119.5 V, and then 105 V: they get clearly dimmer. Once the motor is running, it needs less current, and the voltage goes back up.`,
    x1: `<b>B</b>: what goes in comes out.`,
    x2: `<b>A</b>: the pair is 2.0 Ω; 4.0 + 2.0.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Los números de la casa son de ejemplo.`
  }
},

/* ===================== PHYS-14.08 ===================== */
{
  code: `PHYS-14.08`, titleEs: `¿Para qué sirve el botón TEST del contacto del baño?`,
  hook: {
    q: `Why does the outlet in the bathroom have a TEST button?`, isNew: true, context: `Home`, art: `gfci`,
    intro: `The outlets in your bedroom are plain. But the ones in the bathroom and near the kitchen sink have two little buttons: TEST and RESET. Somebody paid extra for them. What are they for?`,
    notice: `Look for outlets with buttons at home. Don't touch them. In which rooms are they?`,
    wonder: `Write one question you have about electrical safety.`,
    predictQ: `What does that outlet do?`,
    options: [`It saves energy when nobody is using it`, `It gives more power, for hair dryers`, `It shuts off by itself if current leaks out`],
    leads: `Household electricity and safety`
  },
  notes: {
    subtitle: `How a home stays safe`,
    idea: `In a home, everything is in parallel, at 120 V. Several devices cut the current before it can hurt you or start a fire.`,
    diagram: { art: `homewire`, mh: 200 },
    law: { title: `Who protects what?`, html: tab([`Device`, `It acts if… (it protects…)`], [[`breaker`, `there's too much of it (the wires)`], [`GFCI outlet`, `some of it leaks out (people)`], [`ground wire`, `a case is live: it trips the breaker`]]) + sm(`<b>AC</b> changes direction 60 times a second in U.S. outlets. <b>DC</b> flows one way: batteries.`) },
    words: [[`breaker`, `a switch that opens by itself`], [`GFCI`, `ground fault circuit interrupter`], [`short circuit`, `a path with almost no R`], [`AC / DC`, `alternating / direct current`]],
    example: {
      q: `A 15 A breaker protects a 120 V circuit. Can you use a 1,500 W heater and a 600. W vacuum at once?`,
      steps: [`Asked for: total current; is it over 15 A?`, `V = 120 V; P = 1,500 W + 600. W.`, `In parallel, powers add up. I = P ÷ V`, `2,100 ÷ 120 = 17.5 A`, `<b>No: over 15 A, the breaker opens</b>`, `The limit is 15 × 120 = 1,800 W. OK.`, `The breaker isn't broken: that's its job.`]
    },
    watch: `A breaker protects the <b>wires</b>, not you: far less than 15 A can kill. <span class="tag c">E02</span> If it keeps opening, call an electrician; a bigger one can start a fire. Keep water away. <b>Never open an outlet.</b>`,
    say: [`The breaker opens because…`, `The current that goes out isn't the same as…`]
  },
  practice: {
    subtitle: `Safe at home`,
    p1: { q: `A GFCI compares the current that goes out with the one that comes back. It opens if they differ by more than 0.005 A. Out: 5.000 A. Back: 4.990 A.`, fill: `difference = ___ A<br>more than 0.005 A? ___<br>the GFCI ___` },
    p2: { q: `Do these use AC or DC: a wall outlet, a phone battery, a car battery? What does the little box of a phone charger do?`, hint: `one kind changes direction 60 times per second.` },
    p3: { q: `Which device should cut the current? Why?`, table: { head: [`What happens`, hw(`Which one acts?`, 180), hw(`Why?`, 260)], rows: [[`Three heaters are on the same circuit.`, ``, ``], [`A hair dryer falls into the sink.`, ``, ``], [`A loose hot wire touches the metal case of the washer.`, ``, ``]] }, parts: [] },
    transfer: { title: `a friend's first apartment`, q: `Your friend sends you three photos. Write one piece of advice for each, with a reason from physics.`, cols: [[`Photo 1`, `A phone charging on the edge of the bathtub`], [`Photo 2`, `A power strip plugged into another one, with a heater`], [`Photo 3`, `An outlet with brown marks that feels warm`]] }
  },
  exit: {
    q1: { q: `Homes are wired in parallel so that each device…`, opts: [`gets a smaller voltage`, `gets the full 120 V and works by itself`, `gets the same current`, `uses DC`], because: true },
    q2: { q: `A breaker opens when…`, opts: [`the current is too big`, `the voltage is too low`, `all the lights are off`, `the air is humid`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo se conecta una casa, en paralelo y con corriente alterna, y qué protege cada dispositivo de seguridad.`,
    antes: [`Repasar circuitos en paralelo (PHYS-14.06) y potencia (PHYS-14.04).`, `Tener fotos de un tablero, un contacto GFCI y una clavija de tres patas.`, `Aclarar desde el inicio: solo se observa; no se abre ni se toca nada.`],
    demo: `Muestra la foto del contacto con botones y pide que recuerde en qué cuartos los ha visto.`,
    errores: [[`«El interruptor del tablero me protege a mí.»`, `"How much current is dangerous for a body? And when does a breaker open?"`], [`«Si se bota, hay que poner uno más grande.»`, `"What would happen to the wires in the wall?"`], [`«La tercera pata no sirve.»`, `"Where would the current go if the metal case were live?"`]],
    A: `Tarjetas: situación peligrosa y dispositivo que actúa.`,
    B: `Calcular la carga de un circuito y por qué en otros países se usan 220 V.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-14.06 o PHYS-14.07 en la misma hora.`,
    codes: [[`E02`, `creer que el interruptor protege a la persona`], [`E05`, `confundir los tres dispositivos`], [`E01`, `no conocer AC y DC`]]
  },
  key: {
    hook: `<b>C</b>. It's a GFCI. It compares the current that goes out with the current that comes back. If some is missing, it may be going through water, or through a person, and it cuts the power in a few hundredths of a second. The TEST button checks that it still works.`,
    p1: `0.010; yes; opens (cuts the current).`,
    p2: `Outlet: AC. Phone and car batteries: DC. The charger lowers the voltage, from 120 V to 5 V or so, and changes AC into DC.`,
    p3: `Heaters: the breaker; the total current is too big for the wires. Hair dryer: the GFCI; current leaks into the water. Washer: the ground wire takes the current from the case, it gets very big, and the breaker opens.`,
    transfer: `Photo 1: keep it far from the tub; water lowers the resistance of your skin, so much more current could flow. Photo 2: plug the heater right into the wall; in parallel, the currents add up, and the strips can overheat. Photo 3: stop using it and call an electrician; a bad contact has resistance, and it makes heat (I²R).`,
    x1: `<b>B</b>: every branch gets the full voltage.`,
    x2: `<b>A</b>: that would overheat the wires.`,
    note: `En este transfer se califica un punto por consejo con su razón y uno por el vocabulario. Un GFCI común abre con una diferencia de unos 5 mA.`
  }
}
);
}
