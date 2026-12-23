/* Forth: kits v1.0, unidad PHYS-12 Thermal Physics. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b', OR = '#e08a3c';
const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${path('M0 0q-17-3-15-18 2-10 9-16 0 8 5 9 0-16 10-25 0 12 6 18 6 8 4 17-2 14-19 15Z', OR, 2.6)}${path('M0-2q-7-3-6-10 3-6 6-10 6 6 7 11 0 7-7 9Z', YE, 0.1, YE)}</g>`;
const sunny = (x, y, r) => circ(x, y, r, YE, 3) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${(x + (r + 6) * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(y + (r + 6) * Math.sin(a * Math.PI / 180)).toFixed(1)}L${(x + (r + 14) * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(y + (r + 14) * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${YE}" stroke-width="3.6" stroke-linecap="round"/>`).join('');
const thermo = (x, y0, y1, yl, c = RD) => `<path d="M${x} ${y0}V${y1}" stroke="${F}" stroke-width="17" stroke-linecap="round"/><path d="M${x} ${y0}V${y1}" stroke="${W}" stroke-width="11.5" stroke-linecap="round"/><path d="M${x} ${yl}V${y1}" stroke="${c}" stroke-width="6"/>${circ(x, y1 + 6, 10, c, 2.8)}`;

window.ART = Object.assign(window.ART || {}, {
  twodays: () => svg(300, 160, 'A weather forecast with two days: today 10 degrees Celsius and tomorrow 20 degrees Celsius', `
    ${rect(18, 12, 124, 136, W, 12, 3.2)}${rect(158, 12, 124, 136, W, 12, 3.2)}${tt(80, 36, 'today', 15, 'm', 700)}${tt(220, 36, 'tomorrow', 15, 'm', 700)}
    <path transform="translate(80 76) scale(1.05)" d="M-34 10a12 12 0 0 1 6-22 18 18 0 0 1 34-4 13 13 0 0 1 20 26Z" fill="${S}" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>${sunny(220, 72, 15)}${tt(80, 130, '10 °C', 28, 'm', 800)}${tt(220, 130, '20 °C', 28, 'm', 800)}`),

  scalesT: () => {
    const Y = k => 172 - k * .385, r = [[373, 'water boils', '212', '100', '373'], [310, 'your body', '99', '37', '310'], [273, 'water freezes', '32', '0', '273'], [0, 'absolute zero', '−460', '−273', '0']];
    return svg(440, 192, 'Fahrenheit, Celsius and Kelvin scales side by side: water boils at 212, 100 and 373; it freezes at 32, 0 and 273; absolute zero is minus 460, minus 273 and 0', `
      ${[[170, '°F'], [270, '°C'], [370, 'K']].map(([x, u]) => tt(x, 14, u, 14, 'm', 800)).join('')}${r.map(([k, n, a, b, c]) => dash(130, Y(k), 420, Y(k), S, 1.4) + tt(122, Y(k) + 4, n, 13, 'e', 700)).join('')}
      ${[170, 270, 370].map(x => `<path d="M${x} 21V174" stroke="${F}" stroke-width="3"/>`).join('')}${r.map(([k, n, a, b, c]) => [[170, a], [270, b], [370, c]].map(([x, s]) => dot(x, Y(k), 4.5, k ? C : BL) + tt(x + 9, Y(k) + (k === 273 ? 13 : k === 0 ? -5 : 4), s, 13, 's', 800)).join('')).join('')}${tt(270, 189, 'one degree Celsius = one kelvin', 12.5, 'm', 600)}`);
  },

  thermos: () => svg(300, 160, 'The same thermos bottle in winter with hot soup and in summer with cold lemonade', `
    <rect width="150" height="160" fill="${SKY}"/><rect x="150" width="150" height="160" fill="#f6e3b4"/><path d="M150 0V160" stroke="${F}" stroke-width="2.6"/>
    ${[[24, 30], [56, 18], [120, 36], [30, 82], [126, 96], [20, 128]].map(([x, y]) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7" stroke="${W}" stroke-width="2"/>`).join('')}${sunny(272, 28, 11)}
    ${[75, 225].map(x => `${rect(x - 22, 50, 44, 94, RD, 9, 3.2)}${rect(x - 16, 32, 32, 18, GR, 4, 3)}<path d="M${x - 22} 74h44M${x - 22} 122h44" stroke="${F}" stroke-width="2.4"/>`).join('')}${[64, 76, 88].map(x => path(`M${x} 26q-5-5 0-10t0-9`, 'none', 2.6)).join('')}
    ${tt(75, 104, 'soup', 14, 'm', 800, W)}${tt(225, 96, 'lemon-', 13, 'm', 800, W)}${tt(225, 111, 'ade', 13, 'm', 800, W)}${tt(128, 62, 'hot', 13.5, 'm', 700)}${tt(276, 66, 'cold', 13.5, 'm', 700)}`),

  heat3: () => svg(440, 180, 'A pot of water on a campfire shows conduction through the metal, convection in the water, and radiation toward a hand', `
    ${flame(120, 166, 1.25)}${flame(94, 168, .9)}${flame(148, 168, .9)}<path d="M66 172H176" stroke="${BR}" stroke-width="7" stroke-linecap="round"/><path d="M80 52V122H160V52Z" fill="${SKY}"/>${path('M80 44V122H160V44', 'none', 6)}<path d="M160 60H214" stroke="${F}" stroke-width="7" stroke-linecap="round"/><path d="M80 58H160" stroke="${BL}" stroke-width="2.6"/>
    ${path('M112 112V76q0-8-8-8t-8 8V100m-5-6l5 7 5-7M128 112V76q0-8 8-8t8 8V100m-5-6l5 7 5-7', 'none', 2.6, RD)}${arr(166, 50, 208, 50, C, 3)}${[136, 150, 164].map(y => path(`M178 ${y}q5-5 10 0t10 0 10 0 10 0`, 'none', 2.4, OR)).join('')}${limb('M262 158H240L226 152', 7)}
    ${tt(228, 44, 'conduction:', 14, 's', 800)}${tt(228, 62, 'through solid metal, by contact', 12.5, 's', 500)}${tt(228, 88, 'convection:', 14, 's', 800)}${tt(228, 106, 'hot water rises, cool water sinks', 12.5, 's', 500)}${tt(276, 142, 'radiation:', 14, 's', 800)}${tt(276, 160, 'waves, even in a vacuum', 12.5, 's', 500)}`),

  beach: () => svg(300, 160, 'On a sunny beach, a person hops on hot sand toward the cool ocean', `
    <rect width="300" height="160" fill="${SKY}"/>${sunny(48, 34, 16)}<path d="M150 88H300V160H150Z" fill="${BL}"/><path d="M0 104Q90 88 168 104T196 160H0Z" fill="${YE}" stroke="${F}" stroke-width="3"/>${path('M176 104q10-8 20 0t20 0 20 0 20 0 20 0 24 0M194 128q10-8 20 0t20 0 20 0 20 0 20 0', 'none', 2.4, W)}
    ${fig(96, 128, .92, { ll: [[-16, -30], [-24, -14]], lr: [[14, -36], [2, -22]], la: [[-18, -78], [-30, -88]], ra: [[18, -78], [30, -88]], shirt: RD })}${tt(54, 146, 'ouch!', 14.5, 'm', 800)}${tt(244, 80, 'ahh…', 14.5, 'm', 800)}`),

  sandwater: () => svg(440, 172, 'The same energy, 4180 joules, warms one kilogram of water by 1 degree and one kilogram of dry sand by about 5 degrees', `
    ${path('M42 58V130H132V58', 'none', 4)}<path d="M44 70H130V128H44Z" fill="${BL}"/>${path('M262 58V130H352V58', 'none', 4)}<path d="M264 70H350V128H264Z" fill="${YE}"/>${tt(87, 104, '1 kg water', 13.5, 'm', 800, W)}${tt(307, 104, '1 kg sand', 13.5, 'm', 800)}
    ${thermo(158, 40, 112, 100)}${thermo(378, 40, 112, 54)}${tt(174, 78, '+1 °C', 16, 's', 800, BR)}${tt(394, 78, '+5 °C', 16, 's', 800, BR)}
    ${flame(87, 164, .66)}${flame(307, 164, .66)}${tt(87, 38, '4,180 J', 14.5, 'm', 700)}${tt(307, 38, '4,180 J', 14.5, 'm', 700)}${tt(220, 16, 'the same energy into each one', 14, 'm', 700)}`),

  wetswim: () => svg(300, 160, 'A person dripping with water shivers next to a pool on a hot, sunny day', `
    <rect width="300" height="160" fill="#f6e3b4"/>${sunny(40, 36, 15)}<path d="M168 112H300V160H168Z" fill="${BL}"/><path d="M0 112H168V160H0Z" fill="${CR}"/><path d="M0 112H300M168 112V160" stroke="${F}" stroke-width="3"/>${path('M178 126q10-7 20 0t20 0 20 0 20 0 20 0 16 0', 'none', 2.4, W)}
    ${fig(112, 118, .96, { la: [[-13, -62], [2, -62]], ra: [[13, -62], [-2, -58]], shirt: BL })}${[[92, 40], [134, 52], [90, 74], [138, 86], [96, 100]].map(([x, y]) => path(`M${x} ${y}q-5 7 0 9 5-2 0-9Z`, BL, 1.6)).join('')}${[[78, 56], [146, 66]].map(([x, y]) => path(`M${x} ${y}l4 6-4 6 4 6`, 'none', 2.4)).join('')}${tt(214, 40, 'brrr!', 18, 'm', 800)}${thermo(262, 26, 80, 32)}${tt(236, 72, '35 °C', 13, 'e', 700)}`),

  heatscale: () => {
    const X = q => 52 + q * .1155; const p = [[0, 142], [42, 124], [376, 124], [794, 46], [3054, 46], [3094, 34]].map(([q, y]) => [X(q), y]);
    return svg(440, 182, 'Heating 1 kilogram of ice, drawn to scale: melting takes 334 kilojoules, warming the water from 0 to 100 degrees takes 418, and boiling it all away takes 2260', `
      ${arr(52, 152, 432, 152, F, 2.2)}${arr(52, 152, 52, 14, F, 2.2)}${dash(52, 124, X(376), 124, GR)}${dash(52, 46, X(794), 46, GR)}${line(p, C, 4.5)}${tt(46, 128, '0 °C', 12.5, 'e', 700)}${tt(46, 50, '100 °C', 12.5, 'e', 700)}
      ${tt(X(210), 142, 'melt', 12.5, 'm', 700)}${tt(X(660), 100, 'warm', 12.5, 's', 700)}${tt(X(1900), 36, 'boil: 2,260 kJ', 14, 'm', 800, BR)}${tt(X(1900), 68, 'the temperature doesn’t change', 12.5, 'm', 500)}
      ${tt(X(1100), 124, 'melt: 334 kJ', 13, 's', 700)}${tt(X(1100), 142, 'warm to 100 °C: 418 kJ', 13, 's', 700)}${tt(430, 172, 'energy added to 1 kg (to scale)', 12.5, 'e', 600)}`);
  },

  bridgegap: () => svg(300, 160, 'Close-up of a road on a bridge with a gap that has interlocking metal teeth', `
    <rect width="300" height="160" fill="${GR}"/><path d="M0 14H300M0 146H300" stroke="${W}" stroke-width="5"/><path d="M0 80H110M190 80H300" stroke="${YE}" stroke-width="5" stroke-dasharray="26 14"/><rect x="104" y="0" width="92" height="160" fill="#c5ccc7"/>
    <path d="M118 0V160M182 0V160" stroke="${F}" stroke-width="2"/><path d="M144 0${Array.from({ length: 9 }, (_, i) => `V${i * 20 + 3}L170 ${i * 20 + 8}V${i * 20 + 12}L144 ${i * 20 + 17}`).join('')}V160H156${Array.from({ length: 9 }, (_, j) => { const i = 8 - j; return `L182 ${i * 20 + 14}V${i * 20 + 6}`.replace(/182/g, '178') + `L152 ${i * 20 - 1}`; }).join('')}V0Z" fill="${D}"/>${tt(56, 50, 'bridge', 14, 'm', 800, W)}${tt(244, 50, 'bridge', 14, 'm', 800, W)}${tt(244, 122, '?', 30, 'm', 800, YE)}`),

  gapWS: () => {
    const b = (y, g, c, t) => `<rect x="70" y="${y}" width="${140 - g / 2}" height="26" fill="${c}" stroke="${F}" stroke-width="3"/><rect x="${210 + g / 2}" y="${y}" width="${140 - g / 2}" height="26" fill="${c}" stroke="${F}" stroke-width="3"/>${path(`M100 ${y + 27}l-10 18h20ZM320 ${y + 27}l-10 18h20Z`, GR, 2.4)}` + tt(58, y + 18, t, 14, 'e', 800) + arr(210 - g / 2 - 30, y - 8, 210 - g / 2, y - 8, C, 2.4) + arr(210 + g / 2 + 30, y - 8, 210 + g / 2, y - 8, C, 2.4);
    return svg(440, 172, 'A bridge in winter with a wide gap and in summer with a narrow gap; the growth is alpha times length times the change in temperature', `${b(24, 34, SKY, 'winter')}${b(96, 8, '#e0a08c', 'summer')}${tt(362, 42, 'wide gap', 13, 's', 600)}${tt(362, 114, 'small gap', 13, 's', 600)}${tt(210, 164, 'warmer → longer: ΔL = α × L₀ × ΔT', 15, 'm', 800, BR)}`);
  },

  openfridge: () => svg(300, 160, 'In a hot kitchen, a person stands in front of a refrigerator with its door wide open', `
    <path d="M0 146H300V160H0Z" fill="${BR}"/><path d="M0 146H300" stroke="${F}" stroke-width="3"/>${rect(170, 12, 78, 134, W, 5, 3.4)}${rect(178, 20, 62, 118, SKY, 2, 2.4)}<path d="M178 50H240M178 82H240M178 112H240" stroke="${F}" stroke-width="2.2"/>${path('M170 12L132 24V156L170 146Z', W, 3.2)}
    ${rect(186, 30, 12, 20, RD, 2, 1.8)}${rect(204, 34, 26, 16, GN, 2, 1.8)}${circ(194, 74, 7, OR, 1.8)}${circ(212, 74, 7, OR, 1.8)}${rect(188, 92, 34, 20, YE, 2, 1.8)}${rect(190, 118, 30, 18, S, 2, 1.8)}${fig(74, 148, 1.12, { ra: [[18, -64], [34, -74]], la: [[-16, -76], [-6, -92]], shirt: YE })}${[[52, 32], [96, 28]].map(([x, y]) => path(`M${x} ${y}q-5 7 0 9 5-2 0-9Z`, BL, 1.6)).join('')}${tt(274, 60, '?', 28, 'm', 800, BR)}${path('M254 116q5-5 10 0t10 0 10 0M254 130q5-5 10 0t10 0 10 0', 'none', 2.4)}`),

  engine2: () => {
    const e = (x, t, a, b, w, up, wt) => tt(x + 88, 14, t, 14, 'm', 800) + rect(x + 22, 22, 132, 28, '#e0a08c', 4, 2.6) + tt(x + 88, 41, 'hot', 14, 'm', 800) + rect(x + 22, 132, 132, 28, SKY, 4, 2.6) + tt(x + 88, 151, 'cold', 14, 'm', 800) + circ(x + 88, 91, 19, YE, 2.8) + (up ? arr(x + 88, 131, x + 88, 111, C, 2.8) + arr(x + 88, 71, x + 88, 51, C, 4) + arr(x + 168, 91, x + 110, 91, F, 4) : arr(x + 88, 51, x + 88, 71, C, 4) + arr(x + 88, 111, x + 88, 131, C, 2.8) + arr(x + 108, 91, x + 166, 91, F, 4)) + tt(x + 78, 65, sb('Q', 'h'), 14, 'e', 800, BR) + tt(x + 78, 125, sb('Q', 'c'), 14, 'e', 800, BR) + tt(x + 142, 82, wt, 13, 'm', 700);
    return svg(440, 180, 'An engine takes heat from a hot place, does work and leaves heat in a cold place; a refrigerator uses work to move heat from cold to hot', `${e(12, 'engine', 0, 0, 0, 0, 'work')}${e(236, 'refrigerator', 0, 0, 0, 1, 'work')}<path d="M216 20V160" stroke="${GR}" stroke-width="2"/>${tt(220, 177, 'In both: Qh = Qc + work', 13.5, 'm', 700).replace('Qh = Qc + work', sb('Q', 'h', ' = ') + sb('Q', 'c', ' + work'))}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-12.01 ===================== */
{
  code: `PHYS-12.01`, titleEs: `Hoy 10 °C, mañana 20 °C: ¿hará el doble de calor?`,
  hook: {
    q: `It's 10 °C today, and tomorrow it will be 20 °C. Will it be twice as hot?`, isNew: true, context: `Weather`, art: `twodays`,
    intro: `Twice the number, twice the heat? In Fahrenheit, those same two days are 50 °F and 68 °F, and 68 isn't twice 50. The weather is the same. Only the scale changed.`,
    notice: `Find today's temperature in °C and in °F. Which number is bigger?`,
    wonder: `Write one question you have about temperature.`,
    predictQ: `For the particles of the air, tomorrow will be…`,
    options: [`twice as hot`, `only about 4% hotter`, `the same: only the scale changes`],
    leads: `Temperature and thermal energy`
  },
  notes: {
    subtitle: `What a thermometer measures`,
    idea: `Temperature tells the average kinetic energy of the particles. Only on the Kelvin scale does zero really mean zero.`,
    diagram: { art: `scalesT`, mh: 200 },
    law: { title: `Three scales`, html: LAW(`K = °C + 273`, 15.5) + LAW(`°C = (°F − 32) ÷ 1.8`, 15.5) + LAW(`°F = 1.8 × °C + 32`, 15.5) + sm(`<b>Temperature:</b> average energy of each particle.<br><b>Thermal energy:</b> the total for all of them. It also depends on how much matter there is.`) },
    words: [[`kelvin, K`, `starts at absolute zero`], [`absolute zero`, `the least possible energy`], [`average`, `per particle`], [`thermal energy`, `total energy of the particles`]],
    example: {
      q: `It's 104 °F in Dallas. What is that in degrees Celsius and in kelvins?`,
      steps: [`Asked for: °C and K.`, `104 °F.`, `First °F → °C, and then °C → K.`, `(104 − 32) ÷ 1.8 = 40.; 40. + 273 = 313`, `<b>40. °C; 313 K</b>`, `Between freezing (0 °C) and boiling (100 °C). OK.`, `Kelvins don't use the word "degrees" or the ° sign.`]
    },
    watch: `To compare "how many times as hot", use kelvins. <span class="tag c">E04</span> Subtract 32 <b>before</b> you divide by 1.8. <span class="tag c">E03</span> A small, very hot object can have less thermal energy than a big, warm one. <span class="tag c">E02</span>`,
    say: [`Its particles move faster, on average, so…`, `It has more thermal energy because…`]
  },
  practice: {
    subtitle: `Changing scales`,
    p1: { q: `A classroom is at 25 °C.`, fill: `K = 25 + ___ = ___ K<br>°F = 1.8 × ___ + 32<br>°F = ___` },
    p2: { q: `Which one has the higher temperature: a candle flame or a heated swimming pool? Which one has more thermal energy?`, hint: `one question is about each particle, and the other one is about all of them.` },
    p3: { q: `Fill in the missing temperatures.`, table: { head: [``, hw(`°F`, 170), hw(`°C`, 170), hw(`K`, 170)], rows: [[`home freezer`, ``, `−18`, ``], [`a hot day in the desert`, ``, ``, `318`], [`liquid nitrogen`, ``, ``, `77`]] }, parts: [] },
    transfer: { title: `a fever`, q: `Your normal temperature is 98.6 °F. With a fever, you're at 102.2 °F.`, cols: [[`In Celsius`, `Both temperatures`], [`The change`, `In °F, in °C and in K`], [`In kelvins`, `What percent hotter are you?`]] }
  },
  exit: {
    q1: { q: `Two objects are at the same temperature. Their particles have the same…`, opts: [`total energy`, `mass`, `average kinetic energy`, `speed, every one of them`], because: true },
    q2: { q: `At 0 K…`, opts: [`water freezes`, `particles have the least possible energy`, `it's 0 °C`, `particles disappear`], inline: true }
  },
  guide: {
    objetivo: `El alumno relaciona la temperatura con la energía cinética promedio, la distingue de la energía térmica y convierte entre °C, °F y K.`,
    antes: [`Repasar energía cinética (PHYS-06.02).`, `Tener el pronóstico del tiempo en °C y en °F.`, `Repasar el orden de las operaciones.`],
    demo: `Muestra el pronóstico en los dos sistemas. Pregunta si «el doble» funciona en ambos.`,
    errores: [[`«20 °C es el doble de 10 °C.»`, `"What are those two numbers in °F? And in K?"`], [`«Más temperatura es más energía térmica.»`, `"Could a match warm up a whole pool?"`], [`«0 °C es que no hay energía.»`, `"Can it get colder than 0 °C?"`]],
    A: `Termómetros dibujados con tres escalas y un punto de referencia conocido en cada una.`,
    B: `Comparar energías cinéticas promedio con razones en kelvin.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-12.02 en la misma hora.`,
    codes: [[`E04`, `comparar con °C o °F en lugar de K`], [`E03`, `dividir antes de restar 32`], [`E02`, `confundir temperatura con energía térmica`]]
  },
  key: {
    hook: `<b>B</b>. In kelvins, the two days are 283 K and 293 K. 293 ÷ 283 = 1.04, so the particles have about 4% more energy (3.5%). The zero of the Celsius scale is just where water freezes; it isn't "no heat".`,
    p1: `273, 298; 25, 77.`,
    p2: `The flame has the higher temperature: its particles move much faster on average. The pool has far more thermal energy, because it has enormously more particles.`,
    p3: `Freezer: 0 °F (−0.4), 255 K. Desert: 45 °C, 113 °F. Liquid nitrogen: −196 °C, −321 °F.`,
    transfer: `In Celsius: 37.0 and 39.0 °C. The change: 3.6 °F, 2.0 °C, 2.0 K. In kelvins: 310 → 312, only 0.6% hotter. Your body works well only in a very narrow range.`,
    x1: `<b>C</b>: that's what temperature measures.`,
    x2: `<b>B</b>: it's absolute zero.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-12.02 ===================== */
{
  code: `PHYS-12.02`, titleEs: `¿Cómo conserva un termo la sopa caliente y la limonada fría?`,
  hook: {
    q: `How does a thermos keep soup hot and lemonade cold?`, isNew: true, context: `Food & drinks`, art: `thermos`,
    intro: `In January, your thermos keeps the soup steaming until noon. In July, the same thermos keeps the lemonade icy. It has no battery, no switch and no idea what you put in it.`,
    notice: `Touch the outside of a thermos with something hot in it. What do you feel?`,
    wonder: `Write one question you have about keeping things hot or cold.`,
    predictQ: `What does a thermos do?`,
    options: [`It slows heat down, both in and out`, `It makes heat in winter and cold in summer`, `It lets heat in, but never out`],
    leads: `Heat transfer`
  },
  notes: {
    subtitle: `Three ways to move heat`,
    idea: `Heat always goes from hot to cold. It travels by conduction, by convection or by radiation.`,
    diagram: { art: `heat3`, mh: 200 },
    law: { title: `How does it travel?`, html: tab([`Way`, `It needs…`], [[`conduction`, `contact`], [`convection`, `a fluid that moves`], [`radiation`, `nothing: it's a wave`]]) + sm(`<b>Conductors</b> (metals) pass heat fast. <b>Insulators</b> (air, foam, wool, wood) pass it slowly.`) },
    words: [[`heat`, `energy moving from hot to cold`], [`fluid`, `a liquid or a gas`], [`insulator`, `slows heat down`], [`equilibrium`, `the same temperature everywhere`]],
    example: {
      q: `You sit next to a campfire. How does its heat get to your face, to the tip of a metal stick in the fire, and to the top of a tree?`,
      steps: [`Asked for: the main way in each case.`, `Face: at the side. Stick: solid metal. Tree: above the fire.`, `Look for contact, for a moving fluid, or for neither.`, `Face: no contact. Stick: metal. Tree: hot air going up.`, `<b>Radiation; conduction; convection</b>`, `Hot air goes up, not sideways, so it doesn't heat your face. OK.`, `That's why your back stays cold: radiation goes straight.`]
    },
    watch: `Cold doesn't move: heat leaves. <span class="tag c">E02</span> A blanket doesn't make heat; it slows down yours. <span class="tag c">E02</span> Metal isn't colder than the wood next to it: it takes your heat faster. <span class="tag c">E02</span>`,
    say: [`Heat goes from ___ to ___ by…`, `It's a good insulator because…`]
  },
  practice: {
    subtitle: `Follow the heat`,
    p1: { q: `You heat soup in a metal pot on an electric stove.`, fill: `The burner heats the pot by ___<br>The soup moves in circles: ___<br>From the side, you feel the burner: ___` },
    p2: { q: `A down jacket is mostly tiny feathers with a lot of air between them. Does it make heat? Why does it keep you warm?`, hint: `is air a good conductor? Can that air move around?` },
    p3: { q: `The heat that a house loses on a winter day (example data):`, table: { head: [`Through the…`, `Heat lost each second (J)`], rows: [[`roof`, `3,000`], [`walls`, `2,500`], [`windows`, `2,000`], [`floor`, `500`]] }, parts: [`a) What percent goes through the roof?`, `b) The family can fix only one thing. Which one, and how?`] },
    transfer: { title: `open up the thermos`, q: `A thermos has two walls with a vacuum between them. The walls are shiny like a mirror, and the lid is made of thick plastic. What does each part stop?`, cols: [[`The vacuum`, `Which ways of moving heat?`], [`The shiny walls`, `Which way?`], [`The plastic lid`, `Which ways?`]] }
  },
  exit: {
    q1: { q: `The Sun's heat gets to the Earth by…`, opts: [`conduction`, `convection`, `radiation`, `the solar wind`], inline: true, because: true },
    q2: { q: `A metal bench feels colder than a wooden one at the same temperature because the metal…`, opts: [`is colder inside`, `takes heat from you faster`, `gives off cold`, `has no thermal energy`] }
  },
  guide: {
    objetivo: `El alumno explica conducción, convección y radiación con ejemplos, y distingue conductores de aislantes.`,
    antes: [`Repasar temperatura y energía térmica (PHYS-12.01).`, `Tener una cuchara de metal, otra de madera y agua tibia, no hirviendo.`, `Si el alumno vio CHEM-14.01, retomar el metal que se siente más frío.`],
    demo: `Mete una cuchara de metal y otra de madera en agua tibia. Después de un minuto, pide que compare los mangos.`,
    errores: [[`«El termo produce frío.»`, `"Where would that energy go?"`], [`«La cobija calienta.»`, `"Would a blanket warm up a rock?"`], [`«El frío entra por la ventana.»`, `"What's really going through the glass, and which way?"`]],
    A: `Clasificar tarjetas de situaciones en tres columnas y dibujar la flecha de caliente a frío.`,
    B: `Comparar materiales con conductividad térmica y grosor, y diseñar un aislante.`,
    codes: [[`E02`, `creer que el frío se mueve`], [`E01`, `confundir convección con conducción`], [`E05`, `no ver que hay más de una forma a la vez`]]
  },
  key: {
    hook: `<b>A</b>. A thermos doesn't make anything hot or cold. It makes it very hard for heat to cross its walls. In winter, the soup's heat takes hours to get out. In summer, the heat of the day takes hours to get in.`,
    p1: `conduction; convection; radiation.`,
    p2: `It doesn't make heat: your body does. The feathers trap air in tiny spaces. Air is a bad conductor, and trapped air can't move around, so there's little conduction and almost no convection.`,
    p3: `a) 3,000 ÷ 8,000 = 38%. b) The roof loses the most: put in thick insulation, such as foam or fiberglass, to slow down conduction. Other answers count if they use the data.`,
    transfer: `The vacuum: conduction and convection, because there's no matter to touch or to move. The shiny walls: radiation; they reflect it back in. The plastic lid: conduction, because plastic is an insulator, and convection, because hot air can't rise out.`,
    x1: `<b>C</b>: there's almost no matter in between.`,
    x2: `<b>B</b>: metal is a good conductor.`,
    note: `El temario sugería «Why does metal feel colder than wood?», que ya se usa en CHEM-14.01; aquí quedó en las notas y en el exit ticket. En este transfer se califica un punto por columna correcta y uno por el vocabulario.`
  }
},

/* ===================== PHYS-12.03 ===================== */
{
  code: `PHYS-12.03`, titleEs: `¿Por qué quema la arena y el mar está fresco el mismo día?`,
  hook: {
    q: `Why is the sand so hot and the ocean so cool on the same day?`, isNew: true, context: `Travel`, art: `beach`,
    intro: `Noon at the beach. You run across the sand on your toes: ouch, ouch, ouch. Two steps later, your feet are in cool water. The Sun has been shining on both since six in the morning.`,
    notice: `On a sunny day, compare how warm the street, the grass and a bucket of water get.`,
    wonder: `Write one question you have about beaches or lakes.`,
    predictQ: `Why isn't the water just as hot?`,
    options: [`The Sun shines more on the sand`, `The ocean reflects almost all the sunlight`, `Water needs much more energy to warm up`],
    leads: `Specific heat and calorimetry`
  },
  notes: {
    subtitle: `Specific heat`,
    idea: `Specific heat is the energy that warms 1 kg by 1 °C. Water has a very high one, so it warms up and cools down slowly.`,
    diagram: { art: `sandwater`, mh: 200 },
    law: { title: `Heat and temperature`, html: LAW(`Q = m × c × ΔT`) + sm(`<b>c</b> in J/(kg·°C), with m in <b>kg</b>:`) + tab(null, [[`water`, `4,180`, `aluminum`, `897`], [`dry sand`, `about 800`, `iron`, `449`]]) + sm(`<b>In a mixture</b> with no losses:`) + LAW(`heat lost = heat gained`, 15) },
    words: [[`specific heat, c`, `energy per kg per °C`], [`ΔT`, `final − initial temperature`], [`calorimeter`, `insulated cup for mixtures`], [`mixture`, `things put together`]],
    example: {
      q: `You pour 0.050 kg of milk at 5.0 °C into 0.200 kg of coffee at 80. °C. Both are almost all water. What is the final temperature?`,
      steps: [`Asked for: final temperature, T.`, `Hot: 0.200 kg at 80. °C. Cold: 0.050 kg at 5.0 °C. Same c.`, `Heat lost = heat gained; c cancels.`, `0.200 (80. − T) = 0.050 (T − 5.0); 16.25 = 0.250 T`, `<b>65 °C</b>`, `Between 5 and 80, and closer to the coffee: there's more of it. OK.`, `The simple average, 42.5 °C, would be wrong.`]
    },
    watch: `The final temperature isn't the average, unless both have the same m and c. <span class="tag c">E02</span> Use kg with these values of c. <span class="tag c">E04</span> The smaller the c, the bigger the change in temperature. <span class="tag c">E03</span>`,
    say: [`It warms up more because its specific heat…`, `The heat lost by ___ goes to…`]
  },
  practice: {
    subtitle: `How much heat?`,
    p1: { q: `You heat 1.5 kg of water for pasta from 20. °C to 100. °C.`, fill: `ΔT = ___ °C<br>Q = ___ × ___ × ___<br>Q = ___ J` },
    p2: { q: `A 0.30 kg iron pan loses 10,000 J as it cools on the stove. By how many degrees does its temperature drop?`, hint: `solve Q = mcΔT for ΔT.` },
    p3: { q: `A hot piece of metal goes into water in a foam cup (example data):`, table: { head: [``, `Metal`, `Water`], rows: [[`m (kg)`, `0.100`, `0.200`], [`T initial (°C)`, `100.0`, `20.0`], [`T final (°C)`, `27.8`, `27.8`]] }, parts: [`a) How much heat does the water gain?`, `b) Find the specific heat of the metal. Which one is it?`] },
    transfer: { title: `what does a shower cost?`, q: `A 10-minute shower uses about 75 kg of water, warmed from 15 °C to 40. °C. 1 kWh = 3.6 × 10⁶ J, and it costs about $0.18.`, cols: [[`Energy`, `In joules`], [`In kWh`, `And its price`], [`One year`, `What if you take 5 minutes, not 10?`]] }
  },
  exit: {
    q1: { q: `1 kg of water and 1 kg of sand get the same heat. Which one gets hotter?`, opts: [`the sand: its c is smaller`, `the water: its c is bigger`, `both the same`, `neither one`], because: true },
    q2: { q: `Hot metal goes into cold water, and no heat is lost outside. Then…`, opts: [`the final temperature is the average`, `the heat lost by the metal equals the heat gained by the water`, `cold goes from the water to the metal`, `both change by the same number of degrees`] }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de calorimetría con Q = mcΔT y con mezclas que llegan al equilibrio térmico.`,
    antes: [`Repasar transferencia de calor (PHYS-12.02) y despejes.`, `Tener la tabla de calores específicos a la vista.`, `Si vio CHEM-14.02: aquí c va en J/(kg·°C), mil veces el valor en J/(g·°C).`],
    demo: `Pregunta qué se calienta más rápido en la estufa: un sartén vacío o una olla con agua.`,
    errores: [[`«La temperatura final es el promedio.»`, `"What if you mix a drop with a bucket?"`], [`«El que cambia más grados recibió más calor.»`, `"Look at the sand and the water. How much did each one get?"`], [`«El agua es más fría por naturaleza.»`, `"What happens to the sea in September?"`]],
    A: `Un solo cuerpo con tabla Q, m, c, ΔT; después, mezclas de agua con agua.`,
    B: `Mezclas de tres cuerpos y planear una investigación con mezclas (HS-PS3-4).`,
    codes: [[`E02`, `promediar las temperaturas`], [`E04`, `usar gramos con c en J/(kg·°C)`], [`E03`, `despejar mal T final`]]
  },
  key: {
    hook: `<b>C</b>. Each kilogram of water needs about 5 times more energy than a kilogram of sand for each degree. Sunlight also goes deep into the water, and waves mix it, while the sand keeps all the heat in a thin layer on top.`,
    p1: `80.; 1.5 × 4,180 × 80.; 5.0 × 10⁵ J (501,600).`,
    p2: `ΔT = 10,000 ÷ (0.30 × 449) = 74 °C.`,
    p3: `a) 0.200 × 4,180 × 7.8 = 6,520 J (6,500). b) c = 6,520 ÷ (0.100 × 72.2) = 903 J/(kg·°C): aluminum.`,
    transfer: `Energy: 75 × 4,180 × 25 = 7.8 × 10⁶ J. In kWh: 2.2 kWh, about $0.39. One year: about $143; with 5 minutes, about half, so you'd save around $70. The heater also loses some, so the real cost is a bit higher.`,
    x1: `<b>A</b>: less energy per degree, more degrees.`,
    x2: `<b>B</b>: that's conservation of energy.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. El precio de la electricidad cambia según el estado.`
  }
},

/* ===================== PHYS-12.04 ===================== */
{
  code: `PHYS-12.04`, titleEs: `¿Por qué te da frío al salir de la alberca en un día caluroso?`,
  hook: {
    q: `Why do you feel cold when you get out of a pool on a hot day?`, isNew: true, context: `Summer`, art: `wetswim`,
    intro: `It's 35 °C, hotter than the pool. In the water, you were fine. You climb out into the hot air, and suddenly you're shivering. Once you dry off, you're hot again.`,
    notice: `Wet one hand, leave the other one dry, and blow on both. What do you feel?`,
    wonder: `Write one question you have about sweating or drying.`,
    predictQ: `What makes you feel cold?`,
    options: [`The air is colder than the pool`, `The water takes heat from you as it evaporates`, `Your skin soaked up the cold of the water`],
    leads: `Phase changes and latent heat`
  },
  notes: {
    subtitle: `Energy without a change in temperature`,
    idea: `Melting and evaporating take energy, even though the temperature doesn't change while they happen.`,
    diagram: { art: `heatscale`, mh: 200 },
    law: { title: `Two equations`, html: sm(`<b>While it changes phase</b> (flat part):`) + LAW(`Q = m × L`, 15.5) + sm(`<b>While it warms up</b> (slope):`) + LAW(`Q = m × c × ΔT`, 15.5) + tab([`Water`, `L (J/kg)`], [[`to melt, L<sub>f</sub>`, `3.34 × 10⁵`], [`to boil, L<sub>v</sub>`, `2.26 × 10⁶`]]) },
    words: [[`latent heat, L`, `energy per kg to change phase`], [`evaporate`, `turn into gas at the surface`], [`fusion`, `melting`], [`vaporization`, `turning into gas`]],
    example: {
      q: `How much energy does it take to melt 0.50 kg of ice at 0 °C and warm the water to 20. °C?`,
      steps: [`Asked for: total Q, in J.`, `m = 0.50 kg; ice at 0 °C; final 20. °C.`, `Two steps: Q = mL<sub>f</sub> to melt, and then Q = mcΔT to warm up.`, `0.50 × 334,000 = 167,000; 0.50 × 4,180 × 20. = 41,800`, `<b>2.1 × 10⁵ J</b>`, `Both steps are positive, so you add them. OK.`, `Melting took 4 times as much as warming up.`]
    },
    watch: `During a phase change, there's no ΔT: use Q = mL. <span class="tag c">E06</span> Don't skip a step: melt, warm up, boil. <span class="tag c">E08</span> Boiling water stays at 100 °C. <span class="tag c">E02</span>`,
    say: [`The energy goes into changing the phase, not…`, `Sweat cools me because…`]
  },
  practice: {
    subtitle: `Melt, warm, boil`,
    p1: { q: `You melt 0.25 kg of ice that's already at 0 °C.`, fill: `Does T change? ___<br>Q = ___ × ___<br>Q = ___ J` },
    p2: { q: `A runner sweats 0.80 kg on a hot day, and all of it evaporates. About how much energy does it take away? Use L<sub>v</sub> from your notes.`, hint: `the sweat changes from liquid to gas.` },
    p3: { q: `A 400. W electric cup (400. J each second) heats 0.20 kg of ice at 0 °C until all of it has boiled away. Ignore losses.`, table: { head: [`Step`, hw(`Equation`, 170), hw(`Q (J)`, 170), hw(`Time (s)`, 150)], rows: [[`melt`, ``, ``, ``], [`warm to 100 °C`, ``, ``, ``], [`boil away`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the desert cooler`, q: `In El Paso, where the air is dry, many homes are cooled with a fan that blows air through wet pads. In Houston, where the air is very humid, almost nobody uses them. Why do they work in one city and not in the other?` }
  },
  exit: {
    q1: { q: `While water boils on the stove, its temperature…`, opts: [`goes up slowly`, `stays the same`, `goes down`, `depends on the size of the flame`], inline: true, because: true },
    q2: { q: `For 1 kg of water, which one takes the most energy?`, opts: [`melting it`, `warming it from 0 to 100 °C`, `boiling it all away`, `warming it by 1 °C`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la energía de los cambios de fase con Q = mL y la combina con Q = mcΔT en una curva de calentamiento.`,
    antes: [`Repasar Q = mcΔT (PHYS-12.03).`, `Tener un poco de agua para mojar una mano.`, `Repasar notación científica.`],
    demo: `Pide que moje una mano y sople sobre las dos. Pregunta de dónde sale la energía que se lleva el agua.`,
    errores: [[`«Si no sube la temperatura, no entra energía.»`, `"Is the stove still on?"`], [`«El aire de afuera está más frío.»`, `"What does the thermometer in the picture say?"`], [`«Evaporar es lo mismo que hervir.»`, `"Does a puddle have to boil to dry up?"`]],
    A: `Señalar en la curva las partes planas y las inclinadas, y elegir la ecuación antes de calcular.`,
    B: `Mezclas de hielo con agua: decidir si se derrite todo el hielo.`,
    codes: [[`E06`, `usar mcΔT en un cambio de fase`], [`E08`, `olvidar un paso`], [`E02`, `creer que siempre sube la temperatura`]]
  },
  key: {
    hook: `<b>B</b>. The water on your skin evaporates, and that takes a lot of energy: more than 2 million joules per kilogram. Much of it comes from your skin, so you cool down, even in hot air. Sweating works the same way.`,
    p1: `No; 0.25 × 3.34 × 10⁵; 83,500 J (84,000).`,
    p2: `0.80 × 2.26 × 10⁶ = 1.8 × 10⁶ J.`,
    p3: `Melt: Q = mL, 66,800 J, 167 s. Warm: Q = mcΔT, 83,600 J, 209 s. Boil away: Q = mL, 452,000 J, 1,130 s. Boiling takes about 19 of the 25 minutes.`,
    transfer: `Claim: these coolers work only in dry air. Evidence: they're common in El Paso, but not in Houston. Reasoning: the air cools down because the water in the pads takes heat from it to evaporate. Humid air already has a lot of water vapor, so little water evaporates, and it hardly gets cooler.`,
    x1: `<b>B</b>: the energy goes into the phase change.`,
    x2: `<b>C</b>: 2,260 kJ, against 334 and 418.`,
    note: `A la temperatura de la piel, el calor de vaporización es un poco mayor (unos 2.4 × 10⁶ J/kg).`
  }
},

/* ===================== PHYS-12.05 ===================== */
{
  code: `PHYS-12.05`, titleEs: `¿Por qué los puentes tienen separaciones con dientes de metal?`,
  hook: {
    q: `Why do bridges have gaps with metal teeth?`, isNew: true, context: `Cities`, art: `bridgegap`,
    intro: `Ka-thunk. Every time the car gets on a long bridge, you feel it. If you look down, there's a line of metal teeth across the road, and between them, a gap. On purpose.`,
    notice: `Look for gaps on bridges, railings or big buildings. What are they filled with?`,
    wonder: `Write one question you have about how things are built.`,
    predictQ: `What's the gap for?`,
    options: [`To let the rain through`, `To make drivers slow down`, `To give the bridge room to grow`],
    leads: `Thermal expansion`
  },
  notes: {
    subtitle: `Hot things grow`,
    idea: `Most materials get a little bigger when they heat up, because their particles move more and need more room.`,
    diagram: { art: `gapWS` },
    law: { title: `Linear expansion`, html: LAW(`ΔL = α × L₀ × ΔT`) + sm(`<b>L₀</b> is the first length. <b>α</b> depends on the material:`) + tab([`Material`, `α (per °C)`], [[`glass`, `9 × 10⁻⁶`], [`steel, concrete`, `12 × 10⁻⁶`], [`brass`, `19 × 10⁻⁶`], [`aluminum`, `24 × 10⁻⁶`]]) },
    words: [[`expand`, `get bigger`], [`contract`, `get smaller`], [`coefficient, α`, `growth per meter per °C`], [`expansion joint`, `a gap left on purpose`]],
    example: {
      q: `A steel bridge is 500. m long. In winter it's at −10. °C, and in summer at 40. °C. How much longer is it in summer?`,
      steps: [`Asked for: ΔL, in m.`, `L₀ = 500. m; ΔT = 40. − (−10.) = 50. °C; α = 12 × 10⁻⁶.`, `ΔL = α × L₀ × ΔT`, `12 × 10⁻⁶ × 500. × 50.`, `<b>0.30 m</b>`, `°C cancels and leaves meters. OK.`, `One foot longer! Without gaps, the bridge would bend or crack.`]
    },
    watch: `ΔL is only the <b>change</b>, not the final length. <span class="tag c">E05</span> Winter to summer: subtract a negative. <span class="tag c">E03</span> A hole grows too, like the rest of the piece. <span class="tag c">E02</span>`,
    say: [`It gets longer because its particles…`, `The aluminum grows more because…`]
  },
  practice: {
    subtitle: `How much does it grow?`,
    p1: { q: `A steel rail is 25 m long at 15 °C. In the summer sun, it gets to 45 °C.`, fill: `ΔT = ___ °C<br>ΔL = ___ × ___ × ___<br>ΔL = ___ m = ___ mm` },
    p2: { q: `The metal lid of a glass jar is stuck. You hold it under hot water for a moment, and it opens. Why?`, hint: `compare α for metals and for glass.` },
    p3: { q: `Three rods, each 1.00 m long, are heated by 80. °C (example data).`, table: { head: [`Rod`, `It grows (mm)`], rows: [[`A`, `0.96`], [`B`, `1.92`], [`C`, `0.72`]] }, parts: [`a) Find α for each rod.`, `b) What material could each one be?`] },
    transfer: { title: `the strip that bends`, q: `In an old thermostat, two metal strips are glued together: brass and steel. When the room warms up, the strip bends and touches or leaves an electric contact.`, cols: [[`Which one grows more?`, `Brass or steel?`], [`Which way does it bend?`, `Toward the brass or toward the steel?`], [`The heater`, `How could this turn it off by itself?`]] }
  },
  exit: {
    q1: { q: `You heat a metal ring. The hole in the middle…`, opts: [`gets smaller`, `gets bigger`, `stays the same`, `closes up`], inline: true, because: true },
    q2: { q: `A 2.0 m aluminum bar warms up by 100. °C. It grows by…`, opts: [`4.8 mm`, `0.48 mm`, `48 mm`, `2.4 mm`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica la dilatación térmica con el movimiento de las partículas y calcula cambios de longitud.`,
    antes: [`Repasar temperatura (PHYS-12.01) y potencias de diez.`, `Tener la foto de una junta de expansión de un puente.`, `Tener un frasco de vidrio con tapa de metal.`],
    demo: `Muestra la foto de la junta y pide tres razones posibles para dejar un hueco en un puente.`,
    errores: [[`«Al calentarse, el hoyo se cierra.»`, `"If you heat the piece that was cut out, does it grow or shrink?"`], [`«Las partículas se hacen más grandes.»`, `"Do they get bigger, or do they move more?"`], [`«ΔL es el largo final.»`, `"Is the bridge 30 cm long?"`]],
    A: `Comparar materiales con la misma longitud y el mismo ΔT antes de usar notación científica.`,
    B: `Dos materiales unidos, dilatación de volumen y esfuerzo cuando no hay espacio.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-12.04 en la misma hora.`,
    codes: [[`E02`, `creer que el hueco se reduce`], [`E05`, `confundir ΔL con L final`], [`E03`, `errores con potencias de diez`]]
  },
  key: {
    hook: `<b>C</b>. In the summer, a long bridge can be a foot longer than in the winter. The gap lets it grow and shrink without bending or cracking. The teeth keep the road smooth, so that wheels don't fall in.`,
    p1: `30.; 12 × 10⁻⁶ × 25 × 30.; 0.0090 m = 9.0 mm.`,
    p2: `Both the lid and the glass grow, but metals grow more than glass for the same change in temperature. The lid also heats up first. So it gets a bit loose.`,
    p3: `a) α = ΔL ÷ (L₀ΔT). A: 12 × 10⁻⁶. B: 24 × 10⁻⁶. C: 9.0 × 10⁻⁶ per °C. b) A: steel; B: aluminum; C: glass.`,
    transfer: `Which one grows more: brass, 19 against 12. Which way: toward the steel, because the longer strip stays on the outside of the curve. The heater: when the room is warm enough, the strip bends away from the contact, the circuit opens, and the heater goes off. When it cools down, the strip gets straight again.`,
    x1: `<b>B</b>: the whole piece grows, and the hole grows with it.`,
    x2: `<b>A</b>: 24 × 10⁻⁶ × 2.0 × 100. = 0.0048 m.`,
    note: `En este transfer se califica un punto por columna correcta y uno por la explicación.`
  }
},

/* ===================== PHYS-12.06 ===================== */
{
  code: `PHYS-12.06`, titleEs: `¿Puedes enfriar la cocina dejando abierto el refrigerador?`,
  hook: {
    q: `Could you cool your kitchen by leaving the fridge door open?`, isNew: true, context: `Home`, art: `openfridge`,
    intro: `The air conditioner is broken, and it's 95 °F in the kitchen. You open the fridge and feel that lovely cold air on your face. What if you just leave it open all day?`,
    notice: `Put your hand near the back or the bottom of a fridge. What do you feel?`,
    wonder: `Write one question you have about engines or refrigerators.`,
    predictQ: `After a few hours, the kitchen would be…`,
    options: [`warmer than before`, `colder than before`, `just the same`],
    leads: `Laws of thermodynamics and heat engines`
  },
  notes: {
    subtitle: `The rules of energy`,
    idea: `Energy is never created or destroyed. And heat never goes from cold to hot by itself: you have to pay with work.`,
    diagram: { art: `engine2`, mh: 200 },
    law: { title: `Two laws`, html: sm(`<b>First law:</b> energy is conserved.`) + LAW(`ΔU = Q − W`, 15.5) + sm(`Q goes <b>into</b> the gas; W is done <b>by</b> it. (Some courses: ΔU = Q + W, with W done <b>on</b> it.)`) + sm(`<b>Second law:</b> e is always less than 100%.`) + LAW(`e = ${fr(`W`, `Q<sub>h</sub>`)} &nbsp; e<sub>max</sub> = 1 − ${fr(`T<sub>c</sub>`, `T<sub>h</sub>`)}`, 14.5) },
    words: [[`internal energy, U`, `energy of all the particles`], [`heat engine`, `turns part of the heat into work`], [`efficiency, e`, `work ÷ heat taken in`], [`entropy`, `how spread out energy is`]],
    example: {
      q: `An engine takes in 2,000 J of heat and does 500. J of work. What is its efficiency? Where does the rest go?`,
      steps: [`Asked for: e, and the wasted heat Q<sub>c</sub>.`, `Q<sub>h</sub> = 2,000 J; W = 500. J.`, `e = W ÷ Q<sub>h</sub>; Q<sub>c</sub> = Q<sub>h</sub> − W`, `500. ÷ 2,000 = 0.250; 2,000 − 500. = 1,500 J`, `<b>25.0%; 1,500 J go to the cold side</b>`, `Work + wasted heat = 2,000 J: the first law. OK.`, `In a car, that heat leaves by the exhaust and the radiator.`]
    },
    watch: `Use <b>kelvins</b> in T<sub>c</sub> ÷ T<sub>h</sub>. <span class="tag c">E04</span> Check which sign rule your teacher uses for W. <span class="tag c">E06</span> The second law isn't about bad design: not even a perfect engine gets to 100%. <span class="tag c">E02</span>`,
    say: [`The energy that isn't work…`, `Heat can go from cold to hot only if…`]
  },
  practice: {
    subtitle: `Follow every joule`,
    p1: { q: `The gas in a cylinder absorbs 800. J of heat and does 300. J of work as it pushes a piston.`, fill: `Q = ___ J; W = ___ J<br>ΔU = ___ − ___<br>ΔU = ___ J` },
    p2: { q: `Steam enters an engine at 327 °C, and it leaves at 27 °C. What is the highest possible efficiency?`, hint: `which temperature scale do you need?` },
    p3: { q: `Three engines, each with 100 J of heat from its fuel (typical values):`, table: { head: [`Engine`, `Work (J)`, hw(`Wasted heat (J)`, 180), hw(`Efficiency`, 160)], rows: [[`old steam train`, `8`, ``, ``], [`gasoline car`, `25`, ``, ``], [`power plant`, `40`, ``, ``]] }, parts: [] },
    transfer: { title: `the air conditioner`, q: `For every 1,000 J of electricity it uses, an air conditioner takes 3,000 J of heat out of your room.`, cols: [[`Outside`, `How much heat does it throw out?`], [`Indoors?`, `What if the whole machine were inside the room?`], [`The fridge`, `Use this to explain the hook`]] }
  },
  exit: {
    q1: { q: `An inventor says: "My engine turns 100% of its heat into work." This breaks…`, opts: [`Newton's first law`, `the second law of thermodynamics`, `the conservation of mass`, `no law at all`], because: true },
    q2: { q: `A gas gets 500 J of heat and does 200 J of work. Its internal energy changes by…`, opts: [`+700 J`, `−300 J`, `+200 J`, `+300 J`], inline: true }
  },
  guide: {
    objetivo: `El alumno aplica la primera ley, calcula eficiencias y explica con la segunda ley por qué ninguna máquina térmica llega al 100 %.`,
    antes: [`Repasar trabajo y eficiencia (PHYS-06.06).`, `Revisar la convención de signos del curso del alumno para W.`, `Tener la foto de la parte de atrás de un refrigerador.`],
    demo: `Pregunta qué se siente detrás de un refrigerador y por qué está caliente si «hace frío».`,
    errores: [[`«El refrigerador produce frío.»`, `"What comes out of the back?"`], [`«Con mejor diseño llegará a 100 %.»`, `"Where would the heat go if there were no cold side?"`], [`«Uso °C en la eficiencia máxima.»`, `"What would you get if the cold side were at 0 °C?"`]],
    A: `Diagramas de flujo de energía con flechas del ancho de cada cantidad.`,
    B: `Eficiencia de Carnot, coeficiente de rendimiento y entropía en forma cualitativa.`,
    codes: [[`E06`, `convención de signos de la primera ley`], [`E04`, `usar °C en la eficiencia máxima`], [`E02`, `creer que el frío se produce`]]
  },
  key: {
    hook: `<b>A</b>. A fridge moves heat from inside to outside, into the kitchen. With the door open, it takes heat from the kitchen and gives it back to the kitchen, plus the electricity it uses, which also ends up as heat. So the room slowly gets warmer.`,
    p1: `800., 300.; 800. − 300.; +500. J.`,
    p2: `600. K and 300. K: 1 − 300. ÷ 600. = 0.500, 50%. A real engine gets less.`,
    p3: `Steam train: 92 J, 8%. Car: 75 J, 25%. Power plant: 60 J, 40%.`,
    transfer: `Outside: 3,000 + 1,000 = 4,000 J. Indoors: it would take out 3,000 J and give back 4,000 J, so the room would get warmer. The fridge: with its door open, it's exactly that: the hot side and the cold side are in the same room.`,
    x1: `<b>B</b>: part of the heat has to go to the cold side.`,
    x2: `<b>D</b>: 500 − 200 = +300 J.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Si el curso usa ΔU = Q + W, en Practice 1 W = −300 J y el resultado es el mismo.`
  }
}
);
}
