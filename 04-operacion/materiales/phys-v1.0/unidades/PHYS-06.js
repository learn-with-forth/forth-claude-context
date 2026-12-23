/* Forth: kits v1.0, unidad PHYS-06 Work, Energy, and Power. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const bball = (x, y, r) => circ(x, y, r, C, 2.6) + path(`M${x} ${y - r}V${y + r}M${x - r} ${y}H${x + r}M${x - r * .7} ${y - r * .7}q${r * .6} ${r * .7} 0 ${r * 1.4}M${x + r * .7} ${y - r * .7}q-${r * .6} ${r * .7} 0 ${r * 1.4}`, 'none', 1.6);
/* Barra apilada de energía: [valor, color] de abajo hacia arriba; h = alto total. */
const ebar = (x, y, h, parts, w = 20) => { let t = 0; return parts.map(([v, c]) => { const r = `<rect x="${x}" y="${(y - (t + v) * h).toFixed(1)}" width="${w}" height="${(v * h).toFixed(1)}" fill="${c}" stroke="${F}" stroke-width="1.8"/>`; t += v; return v ? r : ''; }).join('') + `<path d="M${x - 4} ${y}h${w + 8}" stroke="${F}" stroke-width="2.4"/>`; };

window.ART = Object.assign(window.ART || {}, {
  boxhold: () => svg(300, 160, 'A tired person stands still and holds a heavy box; a clock shows ten minutes', `
    ${ground(20, 280, 148)}${fig(120, 148, 1.12, { ra: [[16, -58], [34, -58]], la: [[14, -52], [32, -52]], rot: -5, shirt: RD })}${rect(150, 62, 56, 44, C, 3, 3)}${path('M150 78H206M170 62v16h14V62', 'none', 1.8)}
    ${[[92, 34], [84, 46]].map(([x, y]) => path(`M${x} ${y}q-5 7 0 9 5-2 0-9Z`, BL, 1.6)).join('')}${circ(248, 42, 24, W, 3)}<path d="M248 42V26M248 42L262 50" stroke="${F}" stroke-width="3"/>${tt(248, 86, '10 minutes', 13.5, 'm', 700)}`),

  work4: () => {
    const b = (x, y, g, a, c) => pill(x, y, 214, 82, I) + `<g transform="translate(${x + 44} ${y + 52})"><path d="M-36 14H36" stroke="${F}" stroke-width="2.6"/>${rect(-14, -14, 28, 27, C, 2, 2.4)}${g}</g>` + tt(x + 148, y + 36, a, 14, 'm', 800) + tt(x + 148, y + 56, c, 12.5, 'm', 500);
    const v = arr(-16, -28, 18, -28, GR, 2.6);
    return svg(440, 172, 'Work is positive when the force points along the motion, negative when it points against it, zero when it is perpendicular, and uses the cosine when there is an angle', `
      ${b(2, 2, v + arr(14, 0, 40, 0, RD, 4), 'positive work', 'force along motion')}${b(224, 2, v + arr(-14, 6, -40, 6, RD, 4), 'negative work', 'force against motion')}
      ${b(2, 88, v.replace(/-28/g, '-28') + arr(0, 0, 0, -24, RD, 4), 'zero work', 'force at 90°')}${b(224, 88, v + arr(14, -4, 36, -24, RD, 4), 'W = Fd cos θ', 'force at an angle')}`);
  },

  fxgraph: () => svg(400, 128, 'Force against position: constant at 10 newtons from 0 to 4 meters, then down to 0 at 8 meters', `
    ${axes(44, 100, 300, 94, '', 'force (N)')}${[2, 4, 6, 8].map(t => `<path d="M${44 + t * 30} 97v6" stroke="${F}" stroke-width="1.8"/>` + tt(44 + t * 30, 118, t, 12)).join('')}${[5, 10].map(v => dash(44, 100 - v * 6.5, 284, 100 - v * 6.5, S, 1.4) + tt(36, 104 - v * 6.5, v, 12, 'e')).join('')}${path('M44 100V35H164L284 100Z', CR, 3.4, C)}${tt(350, 104, 'x (m)', 12.5, 's')}`),

  zone2040: () => svg(300, 160, 'A car on a street with two speed signs: 20 and 40 miles per hour', `
    <path d="M0 104H300V146H0Z" fill="${GR}"/><path d="M0 104H300M0 146H300" stroke="${F}" stroke-width="3"/><path d="M6 125H300" stroke="${W}" stroke-width="3" stroke-dasharray="14 10"/>
    ${[[56, 20], [212, 40]].map(([x, n]) => `<path d="M${x} 66V106" stroke="${F}" stroke-width="5"/>${rect(x - 26, 8, 52, 62, W, 5, 3)}${tt(x, 25, 'SPEED', 11, 'm', 800)}${tt(x, 37, 'LIMIT', 11, 'm', 800)}${tt(x, 62, n, 25, 'm', 800)}`).join('')}${car(92, 134, .98, RD)}`),

  kebars: () => svg(440, 172, 'Kinetic energy at 20, 40 and 60 miles per hour: 1, 4 and 9 blocks', `
    <path d="M20 134H300" stroke="${F}" stroke-width="3"/>${[[50, 1, 20], [136, 4, 40], [222, 9, 60]].map(([x, n, v]) => Array.from({ length: n }, (_, i) => rect(x, 134 - 12 * (i + 1), 46, 12, C, 0, 1.8)).join('') + tt(x + 23, 152, v + ' mph', 13.5, 'm', 700) + tt(x + 23, 126 - 12 * n, n + '×', 14, 'm', 800, BR)).join('')}
    ${pill(316, 26, 120, 112, I)}${tt(376, 50, 'speed × 2', 13.5, 'm', 600)}${tt(376, 70, 'energy × 4', 14.5, 'm', 800, BR)}${tt(376, 102, 'speed × 3', 13.5, 'm', 600)}${tt(376, 122, 'energy × 9', 14.5, 'm', 800, BR)}${tt(160, 169, 'kinetic energy of the same car', 13, 'm', 500)}`),

  pullback: () => svg(300, 160, 'A hand pulls a toy car backward on a table; a dashed arrow shows it will go forward', `
    <path d="M8 124H292" stroke="${F}" stroke-width="5"/>${path('M30 124V154M270 124V154', 'none', 6)}${car(104, 122, 1.02, RD)}${limb('M4 62Q50 52 92 72T128 82', 15)}${limb('M40 84Q84 96 116 92', 10)}
    ${arr(92, 142, 44, 142, F, 4)}${dash(222, 100, 262, 100, C, 4)}${path('M256 91l14 9-14 9', 'none', 4, C)}${tt(120, 146, 'pull', 13.5, 'm', 700)}${tt(244, 84, 'then?', 14, 'm', 800, BR)}`),

  pe2: () => svg(440, 178, 'Two kinds of potential energy: a book at a height h above the floor, and a compressed spring with a displacement x', `
    ${pill(4, 4, 210, 170, I)}<path d="M20 146H198" stroke="${F}" stroke-width="3"/><path d="M96 58H190" stroke="${F}" stroke-width="5"/>${rect(124, 38, 44, 18, C, 2, 2.6)}${dim(112, 60, 112, 145)}${tt(102, 108, 'h', 16, 'e', 800)}${tt(109, 24, 'gravitational', 14, 'm', 800)}${tt(154, 112, 'PE = mgh', 15, 'm', 800, BR)}${tt(109, 165, 'level where h = 0: you choose it', 12, 'm', 500)}
    ${pill(226, 4, 210, 170, I)}${tt(331, 24, 'elastic', 14, 'm', 800)}<path d="M240 40V146" stroke="${F}" stroke-width="5"/>${spring(242, 60, 372, 60, 9, 9)}${rect(372, 46, 28, 28, C, 2, 2.4)}${spring(242, 116, 326, 116, 9, 9)}${rect(326, 102, 28, 28, C, 2, 2.4)}${dash(372, 78, 372, 134)}${dash(326, 100, 326, 88)}${dim(326, 90, 372, 90)}${tt(349, 84, 'x', 14, 'm', 800)}${tt(331, 156, 'PE = ½kx²', 15, 'm', 800, BR)}`),

  coaster1: () => svg(300, 160, 'A roller coaster with a very tall first hill followed by lower hills; the train is at the top of the first one', `
    ${ground(2, 298, 148)}${[[26, 112], [50, 62], [70, 32], [90, 62], [152, 98], [174, 80], [196, 98], [256, 102], [280, 118]].map(([x, y]) => `<path d="M${x} ${y}V148" stroke="${GR}" stroke-width="3"/>`).join('')}
    <path d="M6 134Q42 96 52 52C58 20 82 20 88 52C96 100 108 120 126 120C146 120 154 78 174 78C194 78 200 120 218 120C234 120 240 100 256 100C272 100 280 118 296 134" fill="none" stroke="${F}" stroke-width="8"/><path d="M6 134Q42 96 52 52C58 20 82 20 88 52C96 100 108 120 126 120C146 120 154 78 174 78C194 78 200 120 218 120C234 120 240 100 256 100C272 100 280 118 296 134" fill="none" stroke="${RD}" stroke-width="3.500"/>
    <g transform="translate(70 18)">${[-22, 0, 22].map((d, i) => `<g transform="translate(${d} ${Math.abs(i - 1) * 4}) rotate(${(i - 1) * 14})">${rect(-10, -6, 20, 12, YE, 3, 2.2)}<circle cx="0" cy="-11" r="5" fill="${SK}" stroke="${F}" stroke-width="1.8"/></g>`).join('')}</g>`),

  ebars: () => {
    const y = 176;
    return svg(440, 200, 'A roller coaster car at three heights with energy bars: at the top it is all potential energy, at the bottom it is all kinetic, and halfway it is half and half; the total is the same', `
      <path d="M10 30H60Q104 34 140 80T220 112 300 72 380 71H430" fill="none" stroke="${F}" stroke-width="4"/>${[[40, 22, 0], [220, 104, 0], [366, 63, 0]].map(([x, q]) => rect(x - 14, q - 8, 28, 14, YE, 4, 2.4)).join('')}
      ${[[40, [[1, BL]]], [220, [[1, C]]], [366, [[.5, C], [.5, BL]]]].map(([x, p]) => ebar(x - 10, y, 46, p)).join('')}
      ${tt(62, 150, 'all PE', 13, 's', 700)}${tt(242, 150, 'all KE', 13, 's', 700)}${tt(384, 146, 'half', 13, 's', 700)}${tt(384, 162, 'and half', 13, 's', 700)}${tt(64, 22, 'at rest', 12.500, 's', 500)}${tt(220, 90, 'fastest', 12.500, 'm', 500)}${tt(220, 195, 'The total is the same in all three.', 13.5, 'm', 700)}`);
  },

  bouncelow: () => svg(300, 160, 'A basketball bounces across a floor; each bounce is lower than the one before', `
    ${ground(4, 296, 146)}<path d="M20 20Q48 36 62 134Q92 -8 126 134Q152 36 182 134Q204 68 228 134Q244 96 262 134" fill="none" stroke="${F}" stroke-width="2.4" stroke-dasharray="6 6"/>${bball(24, 24, 15)}${bball(94, 60, 15)}${bball(153, 84, 15)}${bball(205, 102, 15)}`),

  eflow: () => svg(440, 172, 'Energy of a bouncing ball: the total stays at 100 percent, but the mechanical part shrinks and the thermal part grows with each bounce', `
    ${[[24, 1, 'start'], [104, .7, 'bounce 1'], [184, .49, 'bounce 2'], [264, .34, 'bounce 3']].map(([x, m, s]) => ebar(x, 136, 116, [[m, C], [1 - m, SS]], 48) + tt(x + 24, 154, s, 13, 'm', 700) + tt(x + 24, 132 - m * 116 / 2, Math.round(m * 100) + '%', 13, 'm', 800, D)).join('')}
    ${rect(336, 38, 14, 14, SS, 1, 1.8)}${tt(358, 50, 'thermal', 13.5, 's', 700)}${tt(358, 67, '(and sound)', 12.5, 's', 500)}${rect(336, 92, 14, 14, C, 1, 1.8)}${tt(358, 104, 'mechanical', 13.5, 's', 700)}${tt(358, 121, '(KE + PE)', 12.5, 's', 500)}`),

  bikegen: () => svg(300, 160, 'A person pedals an exercise bike with a cable that leads to three things with question marks: a laptop, a microwave and a house', `
    ${ground(4, 130, 148)}${circ(100, 122, 20, S, 3.4)}${path('M40 144H112M58 144L52 78M52 78H40M100 122L88 66H102', 'none', 4.4)}<circle cx="60" cy="30" r="10" fill="${SK}" stroke="${F}" stroke-width="2.6"/><path d="M50 29a10 10 0 0 1 20 0q-10-6-20 0Z" fill="${F}"/>${path('M58 48L52 74', 'none', 20)}${path('M58 48L52 74', 'none', 15, YE)}${path('M54 76L78 92L70 120', 'none', 9)}${limb('M58 50L76 62L92 66', 5.500)}
    ${path('M120 122H150M150 30V134M150 30H176M150 82H176M150 134H176', 'none', 3, C)}
    ${rect(186, 14, 40, 26, W, 3, 2.8)}${path('M178 44H234L228 40H184Z', GR, 2.4)}${rect(182, 64, 54, 34, W, 3, 2.8)}${rect(187, 69, 32, 24, SKY, 1, 1.6)}${dot(227, 74, 2.2)}${dot(227, 82, 2.2)}${path('M182 130L209 110L236 130V154H182Z', CR, 2.8)}${rect(203, 138, 12, 16, BR, 0, 1.6)}${[36, 90, 142].map(y => tt(264, y, '?', 24, 'm', 800, BR)).join('')}`),

  powerbars: () => svg(440, 172, 'Typical power in watts: laptop 60, person pedaling 100, microwave 1100, home air conditioner 3500', `
    ${[['laptop', 60], ['you, pedaling', 100], ['microwave', 1100], ['home AC', 3500]].map(([n, v], i) => tt(118, 32 + i * 36, n, 13.5, 'e', 700) + `<rect x="126" y="${18 + i * 36}" width="${(v / 3500 * 240).toFixed(1)}" height="21" fill="${i === 1 ? C : S}" stroke="${F}" stroke-width="2"/>` + tt(134 + v / 3500 * 240, 33 + i * 36, v.toLocaleString('en-US') + ' W', 13.5, 's', 700)).join('')}${tt(220, 167, 'energy used each second (typical values)', 12.5, 'm', 500)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-06.01 ===================== */
{
  code: `PHYS-06.01`, titleEs: `Sostienes una caja diez minutos: ¿cuánto trabajo hiciste?`,
  hook: {
    q: `You hold a heavy box for ten minutes, and your arms burn. How much work did you do on it?`, isNew: true, context: `Everyday`, art: `boxhold`,
    intro: `Moving day. "Hold this for a second," says your brother. Ten minutes later, you're still there, sweating, with the box at the same height. He says you haven't done any work.`,
    notice: `Hold a book at arm's length for one minute. What do you feel? Did the book move?`,
    wonder: `Write one question you have about getting tired.`,
    predictQ: `In physics, the work you did on the box is…`,
    options: [`a lot: look at my arms`, `a little: the box is heavy, but still`, `zero`],
    leads: `Work`
  },
  notes: {
    subtitle: `Force along a distance`,
    idea: `A force does work only if the object moves, and only the part of the force along the motion counts.`,
    diagram: { art: `work4`, mh: 200 },
    law: { title: `Work`, html: LAW(`W = F × d × cos θ`) + tab([`θ`, `cos θ`, `Work`], [[`0°`, `1`, `positive: it gives energy`], [`90°`, `0`, `zero`], [`180°`, `−1`, `negative: it takes energy`]]) + sm(`θ: angle between F and d. 1 J = 1 N·m`) },
    words: [[`work, W`, `energy given by a force`], [`joule, J`, `unit of work and energy`], [`displacement, d`, `how far it moves`], [`perpendicular`, `at 90°`]],
    example: {
      q: `You pull a suitcase 20. m along a level floor. You pull with 50. N on a strap at 40.° above the floor. How much work do you do?`,
      steps: [`Asked for: work done by your pull.`, `F = 50. N; d = 20. m; θ = 40.°.`, `W = Fd cos θ`, `50. × 20. × cos 40.° = 1,000 × 0.766`, `<b>770 J</b>`, `Less than 1,000 J: part of the force only lifts. OK.`, `Its weight and the normal force do zero work: they're at 90°.`]
    },
    watch: `Getting tired isn't the same as doing work on the box. <span class="tag c">E02</span> If you carry it at a constant height, W = 0. <span class="tag c">E02</span> Use the angle between F and d. <span class="tag c">E06</span>`,
    say: [`This force does no work because…`, `The work is negative because…`]
  },
  practice: {
    subtitle: `Work or no work?`,
    p1: { q: `You lift a 12 kg box 1.5 m at a constant velocity.`, fill: `F = weight = ___ × 9.8 = ___ N<br>W = ___ × ___<br>W = ___ J` },
    p2: { q: `You carry a 150 N backpack 30. m along a level hallway. Then you go up a staircase 4.0 m high. How much work do you do on the backpack in each part?`, hint: `which way does your force point? And the motion?` },
    p3: { tag: `Graph`, q: `This is the force that pushes a crate, in the direction of its motion: <div style="max-width:345px;margin:0 auto">${window.ART.fxgraph()}</div>`, parts: [`a) How much work is done from 0 to 4 m? (The area under the graph.)`, `b) How much work is done from 0 to 8 m?`] },
    transfer: { title: `lift it or use a ramp?`, q: `You have to put a 200. N box on a truck, 1.0 m above the street. You can lift it straight up, or slide it up a smooth ramp 4.0 m long with a push of 50. N.`, cols: [[`Lifting it`, `Force and work`], [`With the ramp`, `Force and work`], [`What do you gain?`, `And what do you pay?`]] }
  },
  exit: {
    q1: { q: `The Moon moves in a circle around the Earth. The Earth's gravity does…`, opts: [`positive work on it`, `negative work on it`, `zero work on it`, `more work each month`], because: true },
    q2: { q: `You push a cart 5.0 m with 20. N in the direction of its motion. The work is…`, opts: [`4.0 J`, `25 J`, `15 J`, `100 J`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula el trabajo de una fuerza, decide si es positivo, negativo o cero, y lo lee como área en una gráfica F–x.`,
    antes: [`Repasar coseno y componentes (PHYS-02.01).`, `Tener un libro para sostener con el brazo estirado.`, `Repasar área de rectángulos y triángulos.`],
    demo: `Pide que sostenga un libro con el brazo estirado mientras lees las opciones en voz alta.`,
    errores: [[`«Me cansé, entonces hice trabajo.»`, `"Did the box gain any energy?"`], [`«Cargar algo por el pasillo es trabajo.»`, `"Which way do you push the backpack?"`], [`«El trabajo no puede ser negativo.»`, `"What does friction do to a sliding box?"`]],
    A: `Dos flechas en cada dibujo, fuerza y movimiento, para decidir el signo antes de calcular.`,
    B: `Trabajo total de varias fuerzas y fuerza variable con gráfica.`,
    codes: [[`E02`, `confundir cansancio con trabajo`], [`E06`, `usar mal el ángulo`], [`E07`, `leer mal el área`]]
  },
  key: {
    hook: `<b>C</b>. Work is force times the distance moved along that force. The box didn't move, so the work on it is zero, and it didn't gain energy. You get tired because your muscle fibers keep pulling and letting go: they use energy inside your body and turn it into heat.`,
    p1: `12, 118; 118 × 1.5; 180 J (176).`,
    p2: `Hallway: zero, because the force is up and the motion is sideways. Staircase: 150 × 4.0 = 600 J.`,
    p3: `a) 10 N × 4 m = 40 J. b) 40 + ½ × 4 × 10 = 60 J.`,
    transfer: `Lifting it: 200. N; 200. × 1.0 = 200 J. With the ramp: 50. N; 50. × 4.0 = 200 J. What you gain: a force 4 times smaller. What you pay: a distance 4 times longer. The work is the same, if there's no friction.`,
    x1: `<b>C</b>: the force is always at 90° to the motion.`,
    x2: `<b>D</b>: 20. × 5.0 = 100 J.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-06.02 ===================== */
{
  code: `PHYS-06.02`, titleEs: `A 40 mph, ¿cuánta más energía tiene un auto que a 20?`,
  hook: {
    q: `How much more energy does a car have at 40 mph than at 20 mph?`, isNew: true, context: `Travel`, art: `zone2040`,
    intro: `School zone: 20 mph. One block later: 40. It's the same car, with the same driver and the same brakes. Twice the number on the sign. But is it twice the energy to stop?`,
    notice: `Find the speed limits on your street and near your school. Write them down.`,
    wonder: `Write one question you have about speed limits.`,
    predictQ: `At 40 mph, the car has…`,
    options: [`twice as much energy`, `4 times as much energy`, `the same energy: it's the same car`],
    leads: `Kinetic energy and the work–energy theorem`
  },
  notes: {
    subtitle: `Energy of motion`,
    idea: `Kinetic energy depends on the square of the speed. To change it, a net force has to do work.`,
    diagram: { art: `kebars` },
    law: { title: `Work–energy theorem`, html: LAW(`KE = ½mv²`) + LAW(`W<sub>net</sub> = ΔKE = ½mv² − ½mv₀²`, 15) + sm(`Positive net work: it speeds up.<br>Negative net work: it slows down.`) + sm(`KE in joules, m in kg, v in m/s. It has no direction, and it's never negative.`) },
    words: [[`kinetic energy, KE`, `energy of motion`], [`net work`, `work of all the forces`], [`theorem`, `a result you can prove`], [`scalar`, `without a direction`]],
    example: {
      q: `A 1,200 kg car speeds up from 10. m/s to 20. m/s. How much net work does that take?`,
      steps: [`Asked for: W<sub>net</sub>, in J.`, `m = 1,200 kg; v₀ = 10. m/s; v = 20. m/s.`, `W<sub>net</sub> = ½mv² − ½mv₀²`, `½ × 1,200 × (400 − 100) = 600 × 300`, `<b>180,000 J</b>`, `It speeds up, so the work is positive. OK.`, `From 0 to 10. m/s it only takes 60,000 J: 3 times less.`]
    },
    watch: `Square <b>only</b> the speed, and square it before you multiply. <span class="tag c">E03</span> v² − v₀² isn't (v − v₀)². <span class="tag c">E03</span> Twice the speed isn't twice the energy. <span class="tag c">E02</span> mph to m/s first. <span class="tag c">E04</span>`,
    say: [`If the speed is ___ times as big, the energy…`, `The net work is negative because…`]
  },
  practice: {
    subtitle: `Speed and energy`,
    p1: { q: `A 0.15 kg baseball moves at 40. m/s. Find its kinetic energy.`, fill: `v² = ___<br>KE = ½ × ___ × ___<br>KE = ___ J` },
    p2: { q: `A 60. kg skier at 10. m/s slides to a stop in 25 m. How big is the average force that stops her?`, hint: `the work of that force takes away all her kinetic energy.` },
    p3: { q: `The skid marks of a car that brakes hard (example data):`, table: { head: [`Speed (m/s)`, `Skid (m)`], rows: [[`5.0`, `1.8`], [`10.`, `7.3`], [`15`, `16`], [`20.`, `29`]] }, parts: [`a) From 10. to 20. m/s, how many times longer is the skid? Why?`, `b) Predict the skid at 30. m/s.`] },
    transfer: { title: `why 20 near a school?`, q: `A 1,500 kg car brakes with a force of 10,000 N. Compare 20 mph (8.9 m/s) and 30 mph (13.4 m/s).`, cols: [[`At 20 mph`, `KE and distance to stop`], [`At 30 mph`, `KE and distance to stop`], [`To the city`, `One sentence to defend the limit of 20`]] }
  },
  exit: {
    q1: { q: `The speed of an object is 3 times as big. Its kinetic energy is…`, opts: [`3 times as big`, `6 times as big`, `9 times as big`, `the same`], inline: true, because: true },
    q2: { q: `A 4.0 kg object starts from rest, and 50. J of net work are done on it. Its speed is…`, opts: [`5.0 m/s`, `13 m/s`, `25 m/s`, `200 m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula energía cinética y usa el teorema trabajo–energía para hallar fuerza, distancia o rapidez.`,
    antes: [`Repasar trabajo con signo (PHYS-06.01).`, `Repasar cuadrados y raíces.`, `Tener la tabla mph a m/s de PHYS-00.03.`],
    demo: `Muestra los dos letreros. Pide que adivine cuántos metros más necesita el auto para detenerse.`,
    errores: [[`«El doble de rapidez, el doble de energía.»`, `"What is 2 squared? And 3 squared?"`], [`«v² − v₀² es (v − v₀)².»`, `"Try it with 20 and 10. Do you get the same?"`], [`«La energía cinética tiene dirección.»`, `"Does ½mv² change if v is negative?"`]],
    A: `Tabla v, v² y KE para un mismo objeto, con números redondos.`,
    B: `Deducir el teorema desde F = ma y v² = v₀² + 2aΔx, y problemas con fricción.`,
    codes: [[`E03`, `no elevar v al cuadrado`], [`E02`, `creer que KE es proporcional a v`], [`E04`, `usar mph`]]
  },
  key: {
    hook: `<b>B</b>. Kinetic energy depends on v². Twice the speed gives 2² = 4 times the energy, so with the same brakes the car needs 4 times the distance. That's why a small change in the speed limit matters so much.`,
    p1: `1,600; 0.15 × 1,600; 120 J.`,
    p2: `KE = ½ × 60. × 10.² = 3,000 J; F = 3,000 ÷ 25 = 120 N, backward.`,
    p3: `a) 29 ÷ 7.3 = 4 times. The speed doubles, so the energy is 4 times as big. b) 9 × 7.3 = 66 m.`,
    transfer: `At 20 mph: 59,000 J; 5.9 m. At 30 mph: 135,000 J; 13 m. To the city (example): "Ten more miles per hour more than double the distance a car needs to stop." Reaction time adds even more meters.`,
    x1: `<b>C</b>: 3² = 9.`,
    x2: `<b>A</b>: v = √(2 × 50. ÷ 4.0) = 5.0 m/s.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-06.03 ===================== */
{
  code: `PHYS-06.03`, titleEs: `¿Cómo corre un carrito de fricción sin baterías?`,
  hook: {
    q: `How does a pull-back toy car run without batteries?`, isNew: true, context: `Toys`, art: `pullback`,
    intro: `You pull the car back a few inches and hear a click-click-click. You let go, and it shoots across the kitchen, much farther than you pulled it. There's no battery and no motor.`,
    notice: `Stretch a rubber band and let it go slowly. When did you give it energy?`,
    wonder: `Write one question you have about toys that move by themselves.`,
    predictQ: `Where does its energy come from?`,
    options: [`The wheels make it as they turn`, `The floor gives it to the car`, `Your hand: the car stored it inside`],
    leads: `Potential energy`
  },
  notes: {
    subtitle: `Stored energy`,
    idea: `Potential energy is stored energy. It depends on how high something is, or on how much it's stretched or squeezed.`,
    diagram: { art: `pe2`, mh: 200 },
    law: { title: `Two kinds of potential energy`, html: LAW(`PE<sub>g</sub> = mgh`) + LAW(`PE<sub>s</sub> = ½kx²`) + sm(`<b>Hooke's law:</b> F = kx`) + sm(`<b>k</b> is the spring constant: a stiffer spring has a bigger k (N/m). <b>x</b> is the stretch from its natural length.`) },
    words: [[`potential energy, PE`, `stored energy`], [`reference level`, `where you choose h = 0`], [`elastic`, `goes back to its shape`], [`spring constant, k`, `stiffness, in N/m`]],
    example: {
      q: `The spring of a toy has k = 200. N/m. You compress it 0.050 m. How much energy does it store?`,
      steps: [`Asked for: elastic PE, in J.`, `k = 200. N/m; x = 0.050 m.`, `PE<sub>s</sub> = ½kx²`, `½ × 200. × (0.050)² = 100. × 0.0025`, `<b>0.25 J</b>`, `N/m × m² = N·m = J. OK.`, `It could lift the 0.10 kg toy about 25 cm.`]
    },
    watch: `Measure all heights from the <b>same</b> level. <span class="tag c">E06</span> x is the stretch, not the length of the spring. <span class="tag c">E05</span> Square x, in meters. <span class="tag c">E04</span> Twice the stretch: 4 times the energy. <span class="tag c">E02</span>`,
    say: [`I choose h = 0 at…`, `The energy is stored in…`]
  },
  practice: {
    subtitle: `High, stretched, squeezed`,
    p1: { q: `You put a 2.0 kg book on a shelf 1.8 m above the floor. h = 0 is the floor.`, fill: `PE = m × g × h<br>PE = ___ × ___ × ___<br>PE = ___ J` },
    p2: { q: `A force of 5.0 N stretches a spring 0.10 m. Find k and the energy stored.`, hint: `two equations: first F = kx, and then ½kx².` },
    p3: { q: `You hang weights from a spring (example data).`, table: { head: [`Force (N)`, `Stretch (m)`], rows: [[`1.0`, `0.020`], [`2.0`, `0.041`], [`3.0`, `0.060`], [`4.0`, `0.080`]] }, parts: [`a) Find k. What kind of relationship is it?`, `b) How much energy does it store at 0.080 m?`] },
    transfer: { title: `a battery made of water`, q: `Some power plants pump water up to a high lake when there's extra electricity. At night, the water comes down and makes electricity again. Take 1,000 kg of water and a lake 300. m higher.`, cols: [[`Stored energy`, `In joules`], [`In phones`, `One full charge is about 50,000 J`], [`Why at night?`, `Which plants stop working then?`]] }
  },
  exit: {
    q1: { q: `You stretch a spring twice as far. The energy it stores is…`, opts: [`the same`, `twice as big`, `4 times as big`, `half as big`], inline: true, because: true },
    q2: { q: `You lift a 5.0 kg bag 2.0 m. Its potential energy grows by…`, opts: [`10. J`, `98 J`, `49 J`, `25 J`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula energía potencial gravitatoria y elástica, y elige un nivel de referencia.`,
    antes: [`Repasar trabajo (PHYS-06.01).`, `Tener una liga o un juguete de cuerda.`, `Repasar centímetros a metros.`],
    demo: `Estira una liga y pregunta dónde está la energía antes de soltarla. No la sueltes hacia nadie.`,
    errores: [[`«Las ruedas producen la energía.»`, `"What did your hand have to do first?"`], [`«h siempre es desde el piso.»`, `"What if the ball falls onto a table?"`], [`«El doble de estiramiento, el doble de energía.»`, `"Look at the equation. What is squared?"`]],
    A: `Una sola energía por problema, con un dibujo que marque h = 0 o la longitud natural.`,
    B: `Energía elástica como área bajo F contra x, y transformaciones entre las dos.`,
    codes: [[`E06`, `medir h desde niveles distintos`], [`E04`, `centímetros sin convertir`], [`E02`, `creer que PE elástica es proporcional a x`]]
  },
  key: {
    hook: `<b>C</b>. When you pull the car back, the wheels wind up a spring inside. Your hand does work, and the spring stores it as elastic potential energy. When you let go, the spring unwinds and turns the wheels, and that energy becomes kinetic energy.`,
    p1: `2.0 × 9.8 × 1.8; 35 J.`,
    p2: `k = 5.0 ÷ 0.10 = 50. N/m; ½ × 50. × 0.10² = 0.25 J.`,
    p3: `a) k is about 50 N/m in every row. Directly proportional (linear, through zero). b) ½ × 50 × 0.080² = 0.16 J.`,
    transfer: `Stored energy: 1,000 × 9.8 × 300. = 2,900,000 J. In phones: about 59 full charges, if nothing were lost. Why at night: solar panels stop working, but people still need electricity.`,
    x1: `<b>C</b>: it depends on x², and 2² = 4.`,
    x2: `<b>B</b>: 5.0 × 9.8 × 2.0 = 98 J.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Una planta real recupera cerca de 70 a 80 % de esa energía.`
  }
},

/* ===================== PHYS-06.04 ===================== */
{
  code: `PHYS-06.04`, titleEs: `¿Por qué la primera subida de la montaña rusa es la más alta?`,
  hook: {
    q: `Why is the first hill of a roller coaster always the tallest?`, isNew: true, context: `Fun`, art: `coaster1`,
    intro: `Click, click, click. A chain pulls you up the first hill, slowly. After the big drop come more hills, loops and turns. But if you look closely, none of them is as tall as the first one.`,
    notice: `Look at a photo of a classic roller coaster. Compare the heights of its hills.`,
    wonder: `Write one question you have about roller coasters.`,
    predictQ: `Why did the designers make it that way?`,
    options: [`The train has no engine: all its energy comes from that hill`, `To scare people at the start`, `The train is heavier at the start`],
    leads: `Conservation of mechanical energy`
  },
  notes: {
    subtitle: `Energy changes form`,
    idea: `Without friction, KE + PE stays the same. The energy changes form, but the total doesn't change.`,
    diagram: { art: `ebars`, mh: 210 },
    law: { title: `Conservation of energy`, html: LAW(`KE₁ + PE₁ = KE₂ + PE₂`, 15.5) + LAW(`½mv₁² + mgh₁ = ½mv₂² + mgh₂`, 13.5) + sm(`From rest, falling a height h:`) + LAW(`v = √(2gh)`, 15.5) + sm(`The mass cancels. The shape of the path doesn't matter.`) },
    words: [[`mechanical energy`, `KE + PE`], [`conserved`, `the total doesn't change`], [`energy bar chart`, `bars that show each energy`], [`pendulum`, `a weight that swings`]],
    example: {
      q: `A roller coaster starts from rest at 40. m. How fast does it go at the top of the second hill, 15 m high? Ignore friction.`,
      steps: [`Asked for: v at 15 m.`, `h₁ = 40. m, v₁ = 0; h₂ = 15 m. h = 0 is the ground.`, `mgh₁ = ½mv₂² + mgh₂. The mass cancels.`, `v₂² = 2 × 9.8 × (40. − 15) = 490`, `<b>22 m/s</b>`, `At the bottom it's 28 m/s. Higher up, it's slower. OK.`, `A second hill of 40. m or more: it wouldn't get over it.`]
    },
    watch: `Write both energies at <b>both</b> points, even the zeros. <span class="tag c">E08</span> v² comes first: don't forget the square root at the end. <span class="tag c">E03</span> A heavier train doesn't go faster. <span class="tag c">E02</span>`,
    say: [`At the top, the energy is all…`, `Between ___ and ___, PE becomes…`]
  },
  practice: {
    subtitle: `Up and down with energy`,
    p1: { q: `You let go of a 0.50 kg pendulum 0.20 m above its lowest point. How fast is it at the bottom?`, fill: `PE = 0.50 × 9.8 × ___ = ___ J<br>KE at the bottom = ___ J<br>v = √(2 × ___ ÷ 0.50) = ___ m/s` },
    p2: { q: `You throw a ball straight up at 12 m/s. How high does it go? Use energy, not kinematics.`, hint: `at the highest point, KE = 0.` },
    p3: { q: `A 500. kg roller coaster starts from rest at A. No friction. h = 0 at B.`, table: { head: [`Point`, `Height (m)`, hw(`PE (J)`, 150), hw(`KE (J)`, 150), hw(`v (m/s)`, 130)], rows: [[`A`, `30.`, ``, ``, ``], [`B`, `0`, ``, ``, ``], [`C`, `20.`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the pole vault`, q: `A pole vaulter runs at 9.5 m/s. The pole bends and turns that kinetic energy into height. The middle of the body starts 1.0 m above the ground. The world record is a little over 6 m.`, cols: [[`Height from running`, `If all the KE becomes PE`], [`Total height`, `Add where the body starts`], [`The rest`, `Where could the extra come from?`]] }
  },
  exit: {
    q1: { q: `Two kids, 30 kg and 60 kg, go down the same slide with no friction. At the bottom, who is faster?`, opts: [`the 30 kg kid`, `the 60 kg kid`, `neither: same speed`, `it depends on the shape of the slide`], because: true },
    q2: { q: `A ball falls from rest at a height h. At half that height, its kinetic energy is…`, opts: [`zero`, `half of the total energy`, `all of the total energy`, `twice the total energy`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas con conservación de la energía mecánica y representa las transformaciones con gráficas de barras.`,
    antes: [`Repasar KE (PHYS-06.02) y PE (PHYS-06.03).`, `Tener un péndulo pequeño: una llave y un hilo.`, `Opcional: una simulación gratuita de pista con barras de energía.`],
    demo: `Suelta el péndulo pequeño desde la altura de una marca y pregunta hasta dónde subirá del otro lado.`,
    errores: [[`«El tren pesado baja más rápido.»`, `"What happens to m on both sides?"`], [`«Arriba no tiene energía porque está quieto.»`, `"What did the chain give it?"`], [`«La forma de la pista cambia la rapidez.»`, `"Which quantities are in the equation?"`]],
    A: `Barras de energía en tres puntos antes de escribir ecuaciones.`,
    B: `Resortes y loops: altura mínima para completar un loop de radio dado.`,
    nota: `Tema de 1.5 sesiones: barras y Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E08`, `no escribir las dos energías en los dos puntos`], [`E03`, `olvidar la raíz`], [`E02`, `creer que la masa importa`]]
  },
  key: {
    hook: `<b>A</b>. The chain does work and gives the train all its energy as potential energy. After that, there's no engine. The train can never go higher than where it started, and since friction takes some energy away, each hill has to be a bit lower.`,
    p1: `0.20, 0.98; 0.98; 0.98, 2.0 m/s.`,
    p2: `½mv² = mgh; h = 12² ÷ 19.6 = 7.3 m.`,
    p3: `A: 147,000 J; 0; 0. B: 0; 147,000 J; 24 m/s. C: 98,000 J; 49,000 J; 14 m/s. In every row, PE + KE = 147,000 J.`,
    transfer: `Height from running: 9.5² ÷ 19.6 = 4.6 m. Total height: about 5.6 m. The rest: the vaulter also jumps at takeoff, and pulls and pushes on the pole with the arms, which adds more energy.`,
    x1: `<b>C</b>: v = √(2gh) has no mass and no shape.`,
    x2: `<b>B</b>: half of the PE has become KE.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Hay montañas rusas modernas con lanzamiento por motor: para ellas la regla no aplica.`
  }
},

/* ===================== PHYS-06.05 ===================== */
{
  code: `PHYS-06.05`, titleEs: `¿Por qué rebota un balón de basquetbol?`,
  hook: {
    q: `Why does a basketball bounce?`, isNew: false, context: `Sports`, art: `bouncelow`,
    intro: `When it hits the floor, the ball gets squashed for an instant, and then it springs back. But if you just drop it and don't touch it again, each bounce is lower than the last one.`,
    notice: `Drop a ball and don't touch it. Count its bounces. Listen, too.`,
    wonder: `Write one question you have about balls that bounce.`,
    predictQ: `Each bounce is a little lower. Where does the energy go?`,
    options: [`It disappears`, `It turns into heat and sound`, `The ball saves it for the next bounce`],
    leads: `Energy with friction`
  },
  notes: {
    subtitle: `Where did the energy go?`,
    idea: `Friction and squashing turn mechanical energy into thermal energy. It isn't destroyed, but you can't easily get it back.`,
    diagram: { art: `eflow` },
    law: { title: `Energy with losses`, html: LAW(`E<sub>initial</sub> + W<sub>nc</sub> = E<sub>final</sub>`, 15.5) + sm(`E is KE + PE. <b>W<sub>nc</sub></b> is the work of friction and other forces that aren't gravity or springs.`) + LAW(`W<sub>friction</sub> = −f × d`, 15.5) + sm(`The thermal energy produced is f × d.`) },
    words: [[`thermal energy`, `energy of moving particles`], [`dissipated`, `spread out as heat`], [`nonconservative`, `it depends on the path`], [`deform`, `change shape`]],
    example: {
      q: `A 20. kg child starts from rest at the top of a slide 3.0 m high. At the bottom, the child moves at 4.0 m/s. How much energy became thermal?`,
      steps: [`Asked for: mechanical energy lost, in J.`, `m = 20. kg; h = 3.0 m; v₀ = 0; v = 4.0 m/s.`, `E<sub>initial</sub> = mgh; E<sub>final</sub> = ½mv². The loss is the difference.`, `588 J − 160 J = 428 J`, `<b>about 430 J</b>`, `Without friction it would be 7.7 m/s. It's slower. OK.`, `That energy warmed up the slide and the child's pants.`]
    },
    watch: `The energy isn't "used up": say where it went. <span class="tag c">E02</span> The work of friction is negative. <span class="tag c">E03</span> d is the length of the path, not the height. <span class="tag c">E05</span>`,
    say: [`The energy went from ___ to ___.`, `The ball can't bounce higher than before because…`]
  },
  practice: {
    subtitle: `Follow the energy`,
    p1: { q: `A 0.60 kg basketball drops from 1.8 m and bounces up to 1.2 m.`, fill: `E₁ = 0.60 × 9.8 × ___ = ___ J<br>E₂ = 0.60 × 9.8 × ___ = ___ J<br>lost = ___ J` },
    p2: { q: `A 40. kg sled moves at 6.0 m/s on level snow. The friction is 48 N. How far does it slide until it stops?`, hint: `friction has to take away all the kinetic energy.` },
    p3: { q: `The height of each bounce of a ball that drops from 200 cm (example data):`, table: { head: [`Bounce`, `Height (cm)`], rows: [[`1`, `140`], [`2`, `98`], [`3`, `69`], [`4`, `48`]] }, parts: [`a) What fraction of its energy does the ball keep in each bounce?`, `b) Predict the height of bounce 5.`] },
    transfer: { title: `hot brakes`, q: `A 1,500 kg car goes 20. m/s and stops. All its kinetic energy ends up in its four steel brake discs, 10. kg each. It takes 450 J to warm 1 kg of steel by 1 °C.`, cols: [[`Energy`, `KE of the car, in J`], [`Warm-up`, `How many °C do the discs heat up?`], [`Down a mountain`, `What happens if you brake all the way?`]] }
  },
  exit: {
    q1: { q: `A box slides on the floor and stops. Its kinetic energy…`, opts: [`was destroyed`, `became thermal energy`, `became potential energy`, `went into its mass`], because: true },
    q2: { q: `A friction force of 10. N acts along a 5.0 m path. It takes away…`, opts: [`50. J`, `2.0 J`, `15 J`, `0.50 J`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la energía que la fricción o la deformación convierten en energía térmica y la incluye en el balance.`,
    antes: [`Repasar conservación de la energía (PHYS-06.04) y fricción (PHYS-03.07).`, `Tener una pelota que rebote.`, `Repasar porcentajes y fracciones.`],
    demo: `Deja caer una pelota y pide que cuente rebotes en silencio. Pregunta qué oyó: el sonido también es energía.`,
    errores: [[`«La energía se gasta.»`, `"If it's gone, where is it now?"`], [`«La pelota se cansa.»`, `"What's warmer after 100 bounces?"`], [`«Uso la altura para la fricción.»`, `"How long is the path where it rubs?"`]],
    A: `Barras de energía con una tercera barra, «thermal», que completa el total.`,
    B: `Planos con fricción y resortes en un mismo problema, y coeficiente de restitución.`,
    codes: [[`E02`, `creer que la energía desaparece`], [`E03`, `signo del trabajo de la fricción`], [`E05`, `usar altura en lugar de recorrido`]]
  },
  key: {
    hook: `<b>B</b>. The ball bounces because the squashed air and rubber store energy, like a spring, and give it back. But not all of it: the rubber, the floor and the air warm up a little, and you hear a sound. With less mechanical energy, it can't reach the same height.`,
    p1: `1.8, 10.6; 1.2, 7.1; 3.5 J.`,
    p2: `KE = ½ × 40. × 6.0² = 720 J; d = 720 ÷ 48 = 15 m.`,
    p3: `a) 140 ÷ 200 = 0.70; the same in the others: it keeps 70%. b) 0.70 × 48 = 34 cm.`,
    transfer: `Energy: ½ × 1,500 × 20.² = 300,000 J. Warm-up: 300,000 ÷ (40. × 450) = 17 °C. Down a mountain: the discs keep getting hotter and can fail, so drivers use a low gear. Hybrid cars turn part of that energy back into electricity.`,
    x1: `<b>B</b>: friction warmed up the box and the floor.`,
    x2: `<b>A</b>: 10. × 5.0 = 50. J.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-06.06 ===================== */
{
  code: `PHYS-06.06`, titleEs: `¿Qué podrías encender con una bicicleta fija?`,
  hook: {
    q: `What could you run with an exercise bike?`, isNew: true, context: `Fitness`, art: `bikegen`,
    intro: `Some gyms connect their bikes to generators, so that people make electricity while they sweat. You pedal at a good, steady pace. What could you plug in?`,
    notice: `Find the label on a charger or an appliance. Write the number next to the W.`,
    wonder: `Write one question you have about electricity and effort.`,
    predictQ: `With a steady effort, you could run…`,
    options: [`a laptop`, `a microwave oven`, `a whole house`],
    leads: `Power and efficiency`
  },
  notes: {
    subtitle: `How fast energy moves`,
    idea: `Power tells how fast energy is used or transferred. One watt is one joule per second.`,
    diagram: { art: `powerbars` },
    law: { title: `Power and efficiency`, html: LAW(`P = ${fr(`W`, `t`)} = F × v`) + LAW(`efficiency = ${fr(`useful energy`, `total energy`)} × 100%`, 14) + sm(`Unit of power: <b>watt</b>, 1 W = 1 J/s<br>1 horsepower (hp) = 746 W<br>1 kilowatt-hour (kWh) = 3,600,000 J`) },
    words: [[`power, P`, `energy per second`], [`watt, W`, `one joule per second`], [`efficiency`, `useful part of the energy`], [`wasted energy`, `it usually ends up as heat`]],
    example: {
      q: `A 60. kg student runs up a staircase 3.0 m high in 4.0 s. What is her power, in watts and in horsepower?`,
      steps: [`Asked for: P, in W and hp.`, `m = 60. kg; h = 3.0 m; t = 4.0 s.`, `Work = mgh; then P = W ÷ t.`, `60. × 9.8 × 3.0 = 1,764 J; 1,764 ÷ 4.0 = 441 W`, `<b>440 W, or 0.59 hp</b>`, `J ÷ s = W. OK.`, `She can do it for a few seconds, but not for an hour.`]
    },
    watch: `Power isn't energy: a small power for a long time can be a lot of energy. <span class="tag c">E02</span> kW and kWh are different units. <span class="tag c">E04</span> Efficiency is never more than 100%. <span class="tag c">E09</span>`,
    say: [`It does the same work in less time, so…`, `The rest of the energy becomes…`]
  },
  practice: {
    subtitle: `How fast? How well?`,
    p1: { q: `A motor lifts a 500. N load 12 m in 10. s.`, fill: `W = ___ × ___ = ___ J<br>P = ___ ÷ ___<br>P = ___ W` },
    p2: { q: `A car engine gets 150,000 J from its gasoline, and it's 25% efficient. How much of that moves the car? What happens to the rest?`, hint: `25% means 25 out of every 100.` },
    p3: { q: `Four devices that change energy from one form to another (typical values):`, table: { head: [`Device`, `In (J)`, `Useful (J)`, hw(`Efficiency`, 130), hw(`Wasted (J)`, 130)], rows: [[`old light bulb`, `100`, `5`, ``, ``], [`LED bulb`, `100`, `40`, ``, ``], [`electric motor`, `200`, `180`, ``, ``], [`solar panel`, `500`, `100`, ``, ``]] }, parts: [] },
    transfer: { title: `solar panels for a house`, q: `A house uses 30. kWh a day. One solar panel gets 1.7 kW of sunlight for about 5.0 hours a day and turns 20.% of it into electricity.`, cols: [[`One panel`, `kWh of electricity per day`], [`The house`, `How many panels?`], [`Not so simple`, `What else would you need to think about?`]] }
  },
  exit: {
    q1: { q: `Ana and Ben carry equal boxes up the same stairs. Ana takes 10 s, and Ben takes 20 s.`, opts: [`Ana does more work`, `Ben does more work`, `Same work, but Ana has more power`, `Same work and same power`], because: true },
    q2: { q: `A machine takes in 200 J and gives 150 J of useful energy. Its efficiency is…`, opts: [`50%`, `75%`, `133%`, `25%`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula potencia y eficiencia, y compara dispositivos que convierten energía de una forma a otra.`,
    antes: [`Repasar trabajo y energía (PHYS-06.01 a 06.05).`, `Tener a la mano la etiqueta de un cargador o de un electrodoméstico, sin desarmar nada.`, `Repasar porcentajes.`],
    demo: `Pide que lea los watts de un cargador y que compare con los de un microondas.`,
    errores: [[`«Más potencia es más energía.»`, `"For how long is it on?"`], [`«kW y kWh son lo mismo.»`, `"Which one is like speed, and which one is like distance?"`], [`«Una máquina buena no pierde nada.»`, `"Why is your phone warm when it charges?"`]],
    A: `Etiquetas reales: ordenar aparatos por potencia y calcular energía en una hora.`,
    B: `P = Fv con fricción y diseño de un dispositivo que convierta energía (HS-PS3-3).`,
    codes: [[`E02`, `confundir potencia con energía`], [`E04`, `mezclar kW con kWh`], [`E09`, `aceptar eficiencias mayores a 100 %`]]
  },
  key: {
    hook: `<b>A</b>. A person can keep up about 100 W for an hour. A laptop needs around 60 W. A microwave takes about 1,100 W, and a house with air conditioning, several thousand. Feeling tired isn't the same as making a lot of electricity.`,
    p1: `500. × 12 = 6,000 J; 6,000 ÷ 10.; 600 W.`,
    p2: `0.25 × 150,000 = 38,000 J (37,500) moves the car. The rest leaves as heat, in the engine and in the exhaust.`,
    p3: `Old light bulb: 5%, 95 J. LED bulb: 40%, 60 J. Electric motor: 90%, 20 J. Solar panel: 20%, 400 J. The wasted energy ends up as heat.`,
    transfer: `One panel: 1.7 × 5.0 × 0.20 = 1.7 kWh a day. The house: 30. ÷ 1.7 = 18 panels. Not so simple: clouds, winter, nights, the direction of the roof, the price, and how to store energy.`,
    x1: `<b>C</b>: same mgh, half the time.`,
    x2: `<b>B</b>: 150 ÷ 200 = 0.75.`,
    note: `Este transfer retoma la pregunta «Can renewable energy replace fossil fuels?» que sugiere el temario. Se califica un punto por columna correcta y uno por las unidades. Potencias y eficiencias son valores típicos.`
  }
}
);
}
