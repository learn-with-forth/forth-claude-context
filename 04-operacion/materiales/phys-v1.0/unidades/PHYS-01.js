/* Forth: kits v1.0, unidad PHYS-01 Motion in One Dimension. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const limb = (d, w = 13, c = SK) => `<path d="${d}" fill="none" stroke="${F}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const run = { la: [[-15, -62], [-6, -50]], ra: [[13, -60], [22, -70]], ll: [[12, -28], [4, -8]], lr: [[-8, -26], [-24, -18]], rot: 6 };

window.ART = Object.assign(window.ART || {}, {
  lap: () => svg(300, 160, 'A runner at the start line of an oval track; a sports watch shows 400 meters', `
    ${rect(12, 34, 212, 116, C, 58, 3)}${rect(24, 46, 188, 92, 'none', 46, 1.6, I)}${rect(38, 60, 160, 64, S, 32, 3)}
    <path d="M112 122V150" stroke="${W}" stroke-width="6"/>${fig(118, 138, .72, { ...run, shirt: BL })}
    ${rect(244, 34, 40, 86, F, 8, 2)}${rect(234, 52, 60, 48, W, 10, 3.5)}${tt(264, 74, '400', 18, 'm', 800)}${tt(264, 90, 'meters', 11)}`),

  walkline: () => {
    const X = v => 60 + v * 45;
    return svg(440, 172, 'On a number line, a person walks from 0 to 6 meters and then back to 2 meters: the distance is 10 meters and the displacement is plus 2 meters', `
      ${fig(X(0), 112, .62, {})}${fig(X(2), 112, .62, { shirt: BL })}${tt(X(0), 42, 'start', 12.5)}${tt(X(2), 42, 'end', 12.5)}
      ${arr(X(0) + 16, 72, X(6), 72, C, 4)}${arr(X(6), 92, X(2) + 18, 92, C, 4)}${tt(X(4.2), 62, '6 m', 13.5, 'm', 700)}${tt(X(4.2), 108, '4 m', 13.5, 'm', 700)}
      <path d="M20 114H424" stroke="${F}" stroke-width="2.6"/>${[-0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => `<path d="M${X(v)} 109v10" stroke="${F}" stroke-width="2"/>` + tt(X(v), 133, v, 12)).join('')}${tt(436, 133, 'm', 12, 'e')}
      ${tt(110, 160, 'distance = 10 m', 14.5, 'm', 800, BR)}${tt(320, 160, 'displacement = +2 m', 14.5, 'm', 800)}`);
  },

  gotrip: () => svg(300, 160, 'A road between two houses: a car goes there at 60 miles per hour and comes back at 30 miles per hour', `
    ${[[6, RD], [246, BL]].map(([x, c]) => rect(x + 4, 34, 40, 34, CR, 0, 2.8) + path(`M${x} 36L${x + 24} 14L${x + 48} 36Z`, c, 2.8) + rect(x + 18, 50, 12, 18, BR, 0, 2)).join('')}
    <path d="M0 74H300V146H0Z" fill="${GR}"/><path d="M0 74H300M0 146H300" stroke="${F}" stroke-width="3"/><path d="M8 110H300" stroke="${W}" stroke-width="3" stroke-dasharray="14 10"/>
    ${car(60, 104, .74, C)}${car(150, 142, .74, YE, -1)}${tt(178, 96, '60 mph', 17, 'm', 800, W)}${tt(100, 134, '30 mph', 17, 'm', 800, W)}${tt(150, 34, 'same road,', 13)}${tt(150, 51, 'there and back', 13)}`),

  tripbars: () => svg(440, 172, 'The trip there takes 1 hour at 60 miles per hour and the trip back takes 2 hours at 30 miles per hour; 120 miles in 3 hours is 40 miles per hour', `
    ${rect(10, 34, 138, 48, CR, 0, 2.8)}${rect(148, 34, 276, 48, SS, 0, 2.8)}${tt(79, 55, 'there: 60 mi', 13.5, 'm', 700)}${tt(79, 73, '60 mph', 13, 'm', 500)}${tt(286, 55, 'back: 60 mi', 13.5, 'm', 700)}${tt(286, 73, '30 mph', 13, 'm', 500)}
    ${tt(10, 24, 'Each box is as wide as the time it takes.', 13, 's', 500)}${dim(10, 96, 148, 96)}${dim(148, 96, 424, 96)}${tt(79, 114, '1 h', 14, 'm', 800)}${tt(286, 114, '2 h', 14, 'm', 800)}
    ${pill(70, 128, 300, 38, I)}${tt(220, 153, '120 mi ÷ 3 h = 40 mph', 18, 'm', 800)}`),

  jetkid: () => svg(300, 160, 'A jet cruises high in the sky at 550 miles per hour while a kid pushes off on a scooter', `
    <g transform="translate(150 40)">${path('M-10 6L-34 34H-20L18 6Z', S, 2.8)}${path('M-86-8q-2-6 4-6h112q34 2 44 14 0 10-20 12H-60q-20-4-26-20Z', W, 3)}${path('M-84-12L-98-36H-84L-62-14Z', RD, 2.8)}${[-44, -28, -12, 4, 20].map(x => `<rect x="${x}" y="-6" width="8" height="7" rx="2" fill="${SKY}" stroke="${F}" stroke-width="1.6"/>`).join('')}${path('M52-8h12q6 4 8 7H54Z', SKY, 1.8)}</g>
    ${tt(262, 24, '550 mph,', 13.5, 'm', 700)}${tt(262, 40, 'steady', 13, 'm', 500)}${[[22, 30], [10, 44], [26, 58]].map(([x, y]) => path(`M${x} ${y}h20`, 'none', 2.6)).join('')}
    ${ground(4, 296, 146)}<g transform="translate(96 0)">${path('M88 134h58', 'none', 6)}${circ(92, 138, 7, W, 3)}${circ(146, 138, 7, W, 3)}${path('M144 132L134 84M124 84h20', 'none', 4.5)}
    ${fig(110, 134, .74, { rot: 9, ra: [[14, -66], [30, -62]], la: [[12, -64], [29, -60]], ll: [[4, -24], [2, -2]], lr: [[-12, -26], [-30, -6]], shirt: YE })}</g>${tt(100, 118, 'just starting', 14, 'm', 700)}`),

  signs4: () => {
    const p = (x, y, v, a, t, dir) => pill(x, y, 214, 82, I) + car(x + 10, y + 64, .62, C, dir) + (v > 0 ? arr(x + 92, y + 28, x + 146, y + 28, F, 4) : arr(x + 146, y + 28, x + 92, y + 28, F, 4)) + tt(x + 156, y + 33, 'v', 15, 's', 800) + (a > 0 ? arr(x + 92, y + 48, x + 132, y + 48, C, 4) : arr(x + 132, y + 48, x + 92, y + 48, C, 4)) + tt(x + 156, y + 53, 'a', 15, 's', 800, BR) + tt(x + 90, y + 73, t, 13.5, 's', 700);
    return svg(440, 172, 'Four cars: when velocity and acceleration point the same way the car speeds up, and when they point opposite ways it slows down', `
      ${p(2, 2, 1, 1, 'speeds up', 1)}${p(224, 2, 1, -1, 'slows down', 1)}${p(2, 88, -1, -1, 'speeds up', -1)}${p(224, 88, -1, 1, 'slows down', -1)}`);
  },

  runapp: () => svg(300, 160, 'A phone running app shows a graph of distance against time: the line goes up, stays flat in the middle, and goes up again', `
    ${rect(66, 4, 168, 152, F, 14, 3)}${rect(76, 16, 148, 128, W, 4, 1.5)}${axes(94, 126, 122, 84)}${line([[95, 125], [132, 92], [168, 92], [206, 52]], C, 5)}
    ${tt(100, 36, 'distance', 12, 's')}${tt(216, 140, 'time', 12, 'e')}${tt(150, 82, '?', 20, 'm', 800, BR)}
    ${fig(32, 152, .86, { ...run, shirt: RD })}${fig(270, 152, .86, { ...run, shirt: BL })}`),

  xva: () => {
    const g = (x, yl, p, a, b) => axes(x, 112, 116, 88, 'time', yl) + p + tt(x + 58, 146, a, 13, 'm', 700) + tt(x + 58, 163, b, 12.5, 'm', 500);
    return svg(440, 170, 'Position, velocity and acceleration graphs of the same motion: the object speeds up from rest and then moves at constant velocity', `
      ${g(16, 'position', line([...plot(t => 112 - (t - 16) ** 2 * .013, 17, 60, 20), [108, 45.3 - 0]].map(([a, b], i, l) => i === l.length - 1 ? [104, 112 - 24 - 44 * 1.12] : [a, b]), C, 4), 'curve, then line', 'slope = velocity')}
      ${g(164, 'velocity', line([[165, 111], [208, 56], [254, 56]], C, 4), 'rises, then flat', 'slope = acceleration')}
      ${g(312, 'acceleration', line([[313, 70], [356, 70], [356, 111], [402, 111]], C, 4), 'constant, then zero', 'area = change in v')}
      ${[60, 208, 356].map(x => dash(x, 112, x, 40, GR, 1.4)).join('')}`);
  },

  vt3: () => {
    const X = t => 40 + t * 34, Y = v => 108 - v * 9.5;
    return svg(432, 132, 'Velocity against time: from 0 to 8 meters per second in 2 seconds, constant until 5 seconds, then down to 0 at 9 seconds', `
      ${axes(40, 108, 330, 100, '', 'velocity (m/s)')}${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(t => `<path d="M${X(t)} 105v6" stroke="${F}" stroke-width="1.8"/>` + tt(X(t), 124, t, 12)).join('')}${[4, 8].map(v => dash(40, Y(v), X(9), Y(v), S, 1.4) + tt(32, Y(v) + 4, v, 12, 'e')).join('')}
      ${line([[40, 108], [X(2), Y(8)], [X(5), Y(8)], [X(9), 108]], C, 4)}${tt(376, 112, 'time (s)', 12.5, 's')}`);
  },

  brakes: () => svg(300, 160, 'A car moving at 60 miles per hour on a long road; a stop sign is far ahead and the distance has a question mark', `
    <path d="M0 96H300V142H0Z" fill="${GR}"/><path d="M0 96H300M0 142H300" stroke="${F}" stroke-width="3"/><path d="M6 119H300" stroke="${W}" stroke-width="3" stroke-dasharray="14 10"/>
    ${car(26, 126, .92, RD)}${tt(74, 64, '60 mph', 19, 'm', 800)}${[84, 94, 104].map(y => `<path d="M4 ${y + 12}h14" stroke="${W}" stroke-width="3"/>`).join('')}
    <path d="M272 40V104" stroke="${F}" stroke-width="5"/>${path('M262 6h20l13 13v20l-13 13h-20l-13-13V19Z', RD, 3)}${tt(272, 34, 'STOP', 12.5, 'm', 800, W)}
    ${dim(126, 84, 262, 84)}${tt(194, 74, '?', 26, 'm', 800, BR)}`),

  brake2: () => svg(440, 172, 'A car at 26.8 meters per second travels 40 meters while the driver reacts and 51 meters while it brakes: 91 meters in total', `
    <path d="M8 88H432" stroke="${F}" stroke-width="3"/>${car(8, 86, .6, RD)}${car(188, 86, .6, RD)}${car(368, 86, .6, RD)}
    ${tt(40, 40, '26.8 m/s', 13, 'm', 700)}${tt(220, 40, '26.8 m/s', 13, 'm', 700)}${tt(400, 40, '0 m/s', 13, 'm', 700)}
    ${rect(70, 98, 148, 30, SS, 0, 2.2)}${rect(218, 98, 182, 30, CR, 0, 2.2)}${tt(144, 118, 'reaction: 40 m', 13.5, 'm', 700)}${tt(309, 118, 'braking: 51 m', 13.5, 'm', 700)}
    ${tt(144, 146, '1.5 s, constant v', 12.5, 'm', 500)}${tt(309, 146, 'a = −7.0 m/s²', 12.5, 'm', 500)}${tt(235, 168, 'total: 91 m, or 300 ft', 14.5, 'm', 800)}`),

  dollar: () => svg(300, 168, 'One hand holds a dollar bill by the top; another hand waits with open fingers around the middle of the bill', `
    ${limb('M244 128Q200 74 112 92T100 116', 11)}${rect(124, 38, 50, 112, '#b9d0b0', 2, 3)}${rect(131, 46, 36, 96, 'none', 2, 1.6)}${circ(149, 94, 14, W, 2.2)}${tt(149, 100, '1', 17, 'm', 800)}
    ${limb('M10 20Q60 12 92 22T140 36', 15)}${limb('M66 30Q100 52 130 52', 10)}${path('M0 6h26v32H0Z', RD, 3)}
    ${limb('M296 134H244', 21)}${limb('M242 138Q212 140 192 118', 12)}${path('M274 116h26v36h-26Z', BL, 3)}${tt(236, 40, 'let go…', 14, 'm', 700)}`),

  tossup: () => svg(440, 184, 'A ball thrown straight up slows down, stops for an instant at the top and speeds up on the way down; its acceleration is always 9.8 meters per second squared downward', `
    ${ground(20, 240, 170)}${[[60, 128, 26], [60, 80, 17], [60, 42, 10]].map(([x, y, v]) => circ(x, y, 9, C, 2.5) + arr(x, y - 11, x, y - 11 - v, F, 3.2)).join('')}
    ${circ(125, 26, 9, C, 2.5)}${[[190, 42, 10], [190, 80, 17], [190, 128, 26]].map(([x, y, v]) => circ(x, y, 9, C, 2.5) + arr(x, y + 11, x, y + 11 + v, F, 3.2)).join('')}
    ${tt(125, 58, 'top:', 13, 'm', 700)}${tt(125, 74, 'v = 0', 14.5, 'm', 800)}${tt(125, 110, 'going up', 12.5, 'm', 500)}${tt(125, 126, '= going down', 12.5, 'm', 500)}
    ${pill(262, 20, 172, 132, I)}${tt(348, 44, 'acceleration,', 13.5, 'm', 700)}${tt(348, 61, 'all the way:', 13.5, 'm', 700)}${arr(290, 76, 290, 138, C, 5)}${tt(304, 104, '9.8 m/s²', 18, 's', 800, BR)}${tt(304, 124, 'downward', 13.5, 's', 600)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-01.01 ===================== */
{
  code: `PHYS-01.01`, titleEs: `Corres una vuelta completa a la pista: ¿qué tan lejos llegaste?`,
  hook: {
    q: `You run a whole lap on the school track. How far did you get?`, isNew: true, context: `Sports`, art: `lap`,
    intro: `Your watch says 400 meters and your legs agree. But your water bottle is right there on the start line, exactly where you left it, next to your feet.`,
    notice: `Walk around your room and come back to your chair. What changed, and what didn't?`,
    wonder: `Write one question you have about describing where things are.`,
    predictQ: `After the lap, how far are you from where you started?`,
    options: [`400 m`, `200 m`, `0 m`],
    leads: `Position, distance and displacement`
  },
  notes: {
    subtitle: `How far, and from where`,
    idea: `Distance is all the ground you cover. Displacement is how far, and in which direction, you end up from the start.`,
    diagram: { art: `walkline` },
    law: { title: `Two different questions`, html: LAW(`Δx = x − x₀`) + tab([`Distance`, `Displacement`], [[`scalar`, `vector`], [`never negative`, `+ or −: the direction`], [`adds up every step`, `only start and end count`]]) },
    words: [[`position, x`, `where you are on the axis`], [`origin`, `the point where x = 0`], [`displacement, Δx`, `change in position`], [`reference frame`, `the axis you measure from`]],
    example: {
      q: `You walk 6 m to the right and then 4 m to the left. Find your distance and your displacement.`,
      steps: [`Asked for: distance and displacement, in m.`, `Start at x₀ = 0. Right is positive. Turn at 6 m.`, `Distance adds every part; Δx = x − x₀.`, `Distance = 6 + 4 = 10 m. x = 6 − 4 = 2; Δx = 2 − 0 = +2 m`, `<b>10 m of distance; +2 m of displacement</b>`, `Displacement can't be bigger than distance. OK.`, `You end up 2 m to the right of the start.`]
    },
    watch: `A negative displacement isn't "less than nothing": the sign tells the direction. <span class="tag c">E02</span> Choose which way is positive before you start, and don't change it. <span class="tag c">E03</span>`,
    say: [`The distance is ___, but the displacement is ___.`, `The sign is negative because…`]
  },
  practice: {
    subtitle: `Distance or displacement?`,
    p1: { q: `A dog starts at x = 3 m, runs to x = 12 m and comes back to x = 5 m.`, fill: `distance = ___ + ___<br>distance = ___ m<br>Δx = ___ − ___ = ___ m` },
    p2: { q: `An elevator goes from floor 2 up to floor 9 and then down to floor 1. Each floor is 3 m tall. Up is positive. Find the distance and the displacement.`, hint: `count the floors it moves, not the floor numbers.` },
    p3: { q: `Three people walk along a straight street. East is positive.`, table: { head: [`Person`, `Positions (m)`], rows: [[`Ana`, `0 → 50 → 20`], [`Ben`, `10 → −20`], [`Cam`, `0 → 40 → 0`]] }, parts: [`a) Find each person's distance.`, `b) Find each person's displacement. Who ended up farthest west?`] },
    transfer: { title: `the delivery van`, q: `At night, a delivery van is parked in the same garage where it started. Its odometer went up 120 miles. The driver's friend says: "You went nowhere today." Is that right? Explain.` }
  },
  exit: {
    q1: { q: `You walk 8 m east and then 8 m west. Your displacement is…`, opts: [`16 m`, `8 m east`, `0 m`, `−16 m`], inline: true, because: true },
    q2: { q: `Which one can never be negative?`, opts: [`displacement`, `velocity`, `position`, `distance`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue distancia de desplazamiento en una dimensión y usa el signo para indicar la dirección.`,
    antes: [`Dibujar una recta numérica en la pizarra compartida.`, `Repasar suma y resta con negativos (MATH-01).`, `Acordar qué sentido será positivo en cada problema.`],
    demo: `Pide que camine hasta la puerta y regrese. Pregunta cuánto caminó y dónde está ahora.`,
    errores: [[`«Corrí 400 m, así que estoy a 400 m.»`, `"Where's your water bottle?"`], [`«Negativo es menos que nada.»`, `"If right is positive, what does −3 m tell you?"`], [`«Desplazamiento es sumar todo.»`, `"Which two points matter?"`]],
    A: `Caminar los problemas en una recta con objetos pequeños sobre la mesa antes de calcular.`,
    B: `Desplazamientos con origen distinto de cero y con varios cambios de sentido.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de PHYS-01.02 en la misma hora.`,
    codes: [[`E02`, `confundir distancia con desplazamiento`], [`E03`, `errores de signo`], [`E05`, `no ver que piden las dos`]]
  },
  key: {
    hook: `<b>C</b>. You covered a distance of 400 m, but you ended up where you started. Your displacement is zero. Both numbers are true: they answer different questions.`,
    p1: `9 + 7 = 16 m; 5 − 3 = +2 m.`,
    p2: `Distance: 7 + 8 = 15 floors = 45 m. Displacement: from floor 2 to floor 1 is −1 floor = −3 m.`,
    p3: `a) Ana 80 m; Ben 30 m; Cam 80 m. b) Ana +20 m; Ben −30 m; Cam 0. Ben: he's at x = −20 m.`,
    transfer: `Claim: the friend is only half right. Evidence: the van is in the same place, but the odometer shows 120 more miles. Reasoning: displacement compares only the start and the end, so it's zero. Distance adds up every street, so it's 120 miles.`,
    x1: `<b>C</b>: you end where you started.`,
    x2: `<b>D</b>: distance only adds up.`
  }
},

/* ===================== PHYS-01.02 ===================== */
{
  code: `PHYS-01.02`, titleEs: `Vas a 60 mph y regresas a 30: ¿tu promedio es 45?`,
  hook: {
    q: `You drive to a friend's house at 60 mph and come back at 30 mph. Is your average speed 45 mph?`, isNew: true, context: `Travel`, art: `gotrip`,
    intro: `On the way there, the highway is empty. On the way back, there's traffic on the same road. Adding 60 and 30 and dividing by 2 seems like the obvious thing to do.`,
    notice: `Think of a trip you make often. Which way takes longer?`,
    wonder: `Write one question you have about speed.`,
    predictQ: `Your average speed for the whole trip is…`,
    options: [`less than 45 mph`, `exactly 45 mph`, `more than 45 mph`],
    leads: `Average speed and average velocity`
  },
  notes: {
    subtitle: `Speed and velocity`,
    idea: `Average speed is total distance over total time. You spend more time going slowly, so slow parts count more.`,
    diagram: { art: `tripbars` },
    law: { title: `Two averages`, html: LAW(`speed = ${fr(`total distance`, `total time`)}`, 15) + LAW(`velocity: v = ${fr(`Δx`, `Δt`)}`, 15) + sm(`Speed is a scalar. Velocity is a vector: it has a direction, or a sign.`) + sm(`Both use the same SI unit: <b>m/s</b>.`) },
    words: [[`average`, `for the whole trip`], [`instantaneous`, `at one moment`], [`velocity`, `speed with a direction`], [`Δt`, `time that passes`]],
    example: {
      q: `You bike 6.0 km to a friend's house in 20. min and come back on the same road in 40. min. Find your average speed and your average velocity.`,
      steps: [`Asked for: average speed and average velocity.`, `6.0 km each way; 20. + 40. = 60. min = 1.0 h.`, `Speed uses distance; velocity uses displacement.`, `speed = 12.0 km ÷ 1.0 h; v = 0 km ÷ 1.0 h`, `<b>12 km/h of speed; 0 km/h of velocity</b>`, `There: 18 km/h. Back: 9 km/h. 12 is in between. OK.`, `The average is closer to 9, because that part took longer.`]
    },
    watch: `Don't add two speeds and divide by 2: use total distance and total time. <span class="tag c">E02</span> Time stopped at a light or for lunch also counts. <span class="tag c">E05</span> Minutes and hours don't mix. <span class="tag c">E04</span>`,
    say: [`The total distance is ___ and the total time is ___.`, `Its velocity is negative because…`]
  },
  practice: {
    subtitle: `How fast, on average?`,
    p1: { q: `A sprinter runs 100. m to the east in 12.5 s.`, fill: `v = Δx ÷ Δt = ___ ÷ ___<br>v = ___ m/s<br>direction: ___` },
    p2: { q: `A bus goes 30 km at 60 km/h and then another 30 km at 30 km/h. What is its average speed?`, hint: `find the time for each part first.` },
    p3: { q: `A person walks along a hallway:`, table: { head: [`Time (s)`, `Position (m)`], rows: [[`0`, `0`], [`10.`, `15`], [`20.`, `15`], [`30.`, `−5.0`]] }, parts: [`a) Find the average velocity in each 10 s interval.`, `b) For the whole 30 s, find the average speed and velocity.`] },
    transfer: { title: `two cameras on the highway`, q: `Some countries photograph your car at two points of a highway. These are 10.0 km apart, and the limit is 100 km/h. A car passes at 2:00 and 2:05. The driver says: "Your cameras saw me at 100 km/h."`, cols: [[`Average speed`, `In km/h`], [`The driver's words`, `Can they be true?`], [`The ticket`, `Is it fair? Why?`]] }
  },
  exit: {
    q1: { q: `You drive 150 km in 2 h, and then you stop for 1 h. The average speed for the 3 h is…`, opts: [`75 km/h`, `50 km/h`, `150 km/h`, `37.5 km/h`], inline: true, because: true },
    q2: { q: `A car's speedometer shows its…`, opts: [`average speed`, `average velocity`, `displacement`, `instantaneous speed`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula rapidez y velocidad promedio con distancia o desplazamiento totales y tiempo total, y las distingue de la velocidad instantánea.`,
    antes: [`Repasar PHYS-01.01 (distancia y desplazamiento).`, `Repasar cambio de minutos a horas (PHYS-00.03).`, `Tener a la mano una ruta real en un mapa, con distancia y tiempo.`],
    demo: `Muestra el dibujo. Deja que calcule 45 y pregunta cuánto tiempo pasa en cada sentido.`,
    errores: [[`«El promedio de 60 y 30 es 45.»`, `"Which part of the trip takes longer?"`], [`«El tiempo parado no cuenta.»`, `"Did the clock stop at lunch?"`], [`«Velocidad cero es que no se movió.»`, `"Where did the bike end up?"`]],
    A: `Tabla de tres columnas por tramo: distancia, rapidez, tiempo. Sumar solo distancias y tiempos.`,
    B: `Probar que con distancias iguales el promedio no depende de la distancia, y velocidades con signo.`,
    codes: [[`E02`, `promediar las rapideces`], [`E04`, `mezclar minutos con horas`], [`E05`, `no contar el tiempo detenido`]]
  },
  key: {
    hook: `<b>A</b>. Say it's 60 miles away. Going there takes 1 h, and coming back takes 2 h. That's 120 miles in 3 h: 40 mph. You spend twice as much time at 30 mph, so the average ends up closer to 30.`,
    p1: `100. ÷ 12.5; 8.00 m/s; east.`,
    p2: `30 ÷ 60 = 0.5 h; 30 ÷ 30 = 1 h. 60 km ÷ 1.5 h = 40 km/h.`,
    p3: `a) +1.5 m/s; 0 m/s; (−5.0 − 15) ÷ 10. = −2.0 m/s. b) Distance: 15 + 0 + 20 = 35 m, so the speed is 1.2 m/s. Velocity: −5.0 ÷ 30. = −0.17 m/s.`,
    transfer: `Average speed: 5 min = 0.0833 h; 10.0 ÷ 0.0833 = 120 km/h. The driver's words: they can be true, because each camera sees only one moment. The ticket: it's fair. To average 120, the car had to go faster than 100 km/h somewhere between the cameras.`,
    x1: `<b>B</b>: 150 km ÷ 3 h. The hour stopped counts.`,
    x2: `<b>D</b>: it shows how fast you go right now.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-01.03 ===================== */
{
  code: `PHYS-01.03`, titleEs: `¿Quién acelera más: un avión a 550 mph o un niño que arranca en patineta?`,
  hook: {
    q: `Which has more acceleration: a jet cruising at 550 mph or a kid starting on a scooter?`, isNew: true, context: `Travel`, art: `jetkid`,
    intro: `The jet crosses a whole state in less than an hour. The scooter goes from zero to the speed of a jog. In physics, though, "fast" and "accelerating" don't mean the same thing.`,
    notice: `Think of a car, bus or plane ride. When could you feel the motion with your eyes closed?`,
    wonder: `Write one question you have about speeding up.`,
    predictQ: `The one with more acceleration is…`,
    options: [`the jet: it's much faster`, `the kid on the scooter`, `neither: they're both moving`],
    leads: `Acceleration`
  },
  notes: {
    subtitle: `How quickly velocity changes`,
    idea: `Acceleration is how much the velocity changes each second. If you go fast but steady in a straight line, it's zero.`,
    diagram: { art: `signs4` },
    law: { title: `Acceleration`, html: LAW(`a = ${fr(`Δv`, `Δt`)} = ${fr(`v − v₀`, `t`)}`) + sm(`Unit: <b>m/s²</b>. For example, 3 m/s² means the velocity changes by 3 m/s <b>every second</b>.`) + sm(`<b>Same signs</b> of v and a: it speeds up.<br><b>Opposite signs:</b> it slows down.`) },
    words: [[`acceleration, a`, `change of velocity per second`], [`v₀`, `initial velocity (at the start)`], [`v`, `final velocity`], [`constant`, `it doesn't change`]],
    example: {
      q: `A car is moving at 24 m/s. The driver brakes, and it stops in 6.0 s. What is its acceleration?`,
      steps: [`Asked for: a, in m/s².`, `v₀ = 24 m/s; v = 0, because it stops; t = 6.0 s.`, `a = (v − v₀) ÷ t`, `(0 − 24) ÷ 6.0`, `<b>−4.0 m/s²</b>`, `v is positive and a is negative: it slows down. OK.`, `It loses 4 m/s each second: 24, 20, 16, 12, 8, 4, 0.`]
    },
    watch: `Negative acceleration doesn't always mean slowing down. Compare it with the sign of v. <span class="tag c">E02</span> It's always final − initial. <span class="tag c">E03</span> Change mph to m/s first. <span class="tag c">E04</span>`,
    say: [`The velocity changes by ___ every second.`, `It slows down because v and a…`]
  },
  practice: {
    subtitle: `Speeding up, slowing down`,
    p1: { q: `A scooter goes from rest to 3.0 m/s in 1.5 s.`, fill: `Δv = ___ − ___ = ___ m/s<br>a = ___ ÷ ___<br>a = ___ m/s²` },
    p2: { q: `A car ad says "0 to 60 mph in 8.0 seconds". What is the car's average acceleration in m/s²?`, hint: `60 mph isn't 60 m/s.` },
    p3: { q: `Right is positive. Each object takes the time in the table to change its velocity.`, table: { head: [`Object`, `v₀ → v (m/s)`, `t (s)`], rows: [[`bike`, `+5 → +15`, `5.0`], [`car`, `+20 → +5`, `3.0`], [`cart`, `−4 → −10`, `2.0`]] }, parts: [`a) Find the acceleration of each one.`, `b) Which ones speed up? How do you know?`] },
    transfer: { title: `a train for people standing up`, q: `A subway train has a normal limit of 1.3 m/s², so that people standing up don't fall. It has to reach 20. m/s. In an emergency, it can stop from 20. m/s in 8.0 s.`, cols: [[`Normal start`, `Shortest time to reach 20. m/s`], [`Emergency stop`, `Its acceleration`], [`On board`, `What do the riders feel?`]] }
  },
  exit: {
    q1: { q: `A car moves in a straight line at a constant 30 m/s. Its acceleration is…`, opts: [`30 m/s²`, `9.8 m/s²`, `0 m/s²`, `impossible to know`], inline: true, because: true },
    q2: { q: `An object has v = −6 m/s and a = −2 m/s². It is…`, opts: [`slowing down`, `standing still`, `moving at a constant velocity`, `speeding up`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula aceleración con cambio de velocidad y tiempo, y usa los signos de v y a para decidir si el objeto acelera o frena.`,
    antes: [`Repasar velocidad con signo (PHYS-01.02).`, `Repasar resta con números negativos.`, `Tener una recta con sentido positivo marcado.`],
    demo: `Muestra el dibujo. Pregunta qué se siente dentro de un avión a media altura.`,
    errores: [[`«Más rápido es más aceleración.»`, `"Can you feel a jet cruising with your eyes closed?"`], [`«Aceleración negativa es frenar.»`, `"The cart goes from −4 to −10. Is it faster or slower?"`], [`«m/s² no significa nada.»`, `"How much does the velocity change each second?"`]],
    A: `Lista segundo a segundo de la velocidad (24, 20, 16…) antes de usar la ecuación.`,
    B: `Casos con cambio de sentido, como +5 a −5 m/s, y despejes de v o t.`,
    codes: [[`E02`, `confundir rapidez con aceleración`], [`E03`, `restar al revés`], [`E04`, `usar mph sin convertir`]]
  },
  key: {
    hook: `<b>B</b>. The jet is very fast, but its velocity hardly changes: its acceleration is about zero. The kid goes from 0 to 3 m/s in a second or two, so the kid has more acceleration.`,
    p1: `3.0 − 0 = 3.0; 3.0 ÷ 1.5; 2.0 m/s².`,
    p2: `60 mph × 0.447 = 26.8 m/s; 26.8 ÷ 8.0 = 3.4 m/s².`,
    p3: `a) Bike +2 m/s²; car −5 m/s²; cart −3 m/s². b) The bike and the cart: their v and a have the same sign. The car slows down.`,
    transfer: `Normal start: 20. ÷ 1.3 = 15 s. Emergency stop: (0 − 20.) ÷ 8.0 = −2.5 m/s², almost twice the normal limit. On board: the train slows down under their feet and they lean forward, so they need to hold on.`,
    x1: `<b>C</b>: the velocity doesn't change.`,
    x2: `<b>D</b>: both are negative, so it goes faster in the negative direction.`,
    note: `En este transfer se califica un punto por columna correcta y uno por el signo y las unidades. El límite de 1.3 m/s² es un valor de ejemplo.`
  }
},

/* ===================== PHYS-01.04 ===================== */
{
  code: `PHYS-01.04`, titleEs: `La app de correr muestra una línea plana: ¿qué hacías?`,
  hook: {
    q: `Your running app shows a flat line in the middle of your run. What were you doing?`, isNew: true, context: `Sports`, art: `runapp`,
    intro: `You finish your run and open the app. It draws your distance against time. The line goes up, then it's flat for a few minutes, and then it goes up again.`,
    notice: `Read the names of the two axes. Write what each one measures.`,
    wonder: `Write one question you have about graphs of motion.`,
    predictQ: `During the flat part, you were…`,
    options: [`running on flat ground`, `running at a steady speed`, `standing still`],
    leads: `Motion graphs`
  },
  notes: {
    subtitle: `One motion, three graphs`,
    idea: `Slope of position–time is velocity. Slope of velocity–time is acceleration, and the area under it is displacement.`,
    diagram: { art: `xva` },
    law: { title: `Slope or area?`, html: tab([`Graph`, `Slope`, `Area`], [[`x–t`, `velocity`, `—`], [`v–t`, `acceleration`, `displacement`], [`a–t`, `—`, `change in v`]]) + sm(`<b>x–t flat:</b> at rest. <b>x–t straight:</b> constant velocity. <b>x–t curved:</b> it accelerates.`) },
    words: [[`slope`, `rise ÷ run`], [`area under the graph`, `from the line to the axis`], [`at rest`, `not moving`], [`motion map`, `one dot per second`]],
    example: {
      q: `A bike goes from 0 to 6.0 m/s in 4.0 s, in a straight line on the v–t graph. Then it stays at 6.0 m/s for 5.0 s. How far does it go?`,
      steps: [`Asked for: displacement, in m.`, `v–t graph: a triangle, then a rectangle.`, `Displacement = area under the v–t graph`, `½ × 4.0 × 6.0 = 12 m; 5.0 × 6.0 = 30. m`, `12 + 30. = <b>42 m</b>`, `s × m/s = m. OK.`, `At 6.0 m/s for all 9.0 s it would be 54 m, so 42 m makes sense.`]
    },
    watch: `A graph isn't a picture of the road: a line going up isn't a hill. <span class="tag c">E07</span> Flat on v–t is <b>constant velocity</b>, not "stopped". <span class="tag c">E07</span> Read the axes before anything else. <span class="tag c">E05</span>`,
    say: [`The slope here means…`, `Between ___ and ___, the object…`]
  },
  practice: {
    subtitle: `Reading motion graphs`,
    p1: { q: `On an x–t graph, a line goes from (0 s, 2 m) to (4 s, 14 m). Then it's flat until 6 s.`, fill: `0 to 4 s: (___ − ___) ÷ 4<br>v = ___ m/s<br>4 to 6 s: v = ___ m/s` },
    p2: { q: `A v–t graph is a straight line from 10. m/s at 0 s down to 0 m/s at 5.0 s. Find the acceleration and how far the object goes.`, hint: `one answer is a slope, and the other one is an area.` },
    p3: { tag: `Graph`, q: `This is the velocity of a cart: <div style="max-width:390px;margin:2px auto 0">${window.ART.vt3()}</div>`, parts: [`a) Find the acceleration in each of the three parts.`, `b) How far does the cart go in the 9 s?`] },
    transfer: { title: `the forgotten homework`, q: `Your position from home on the way to school. At 0 min: 0 m. At 2 min: 200 m. At 3 min: 200 m. At 4 min: 0 m. At 9 min: 800 m.`, cols: [[`Tell the story`, `What happened in each part?`], [`The fastest part`, `Which one? How fast?`], [`The whole trip`, `Distance and displacement`]] }
  },
  exit: {
    q1: { q: `A v–t graph is a flat line at 5 m/s. The object is…`, opts: [`moving at a constant velocity`, `standing still`, `speeding up`, `going up a hill`], because: true },
    q2: { q: `The area under a velocity–time graph gives the…`, opts: [`displacement`, `acceleration`, `average speed`, `time`], inline: true }
  },
  guide: {
    objetivo: `El alumno interpreta y dibuja gráficas de posición, velocidad y aceleración contra tiempo, con pendiente y área, y pasa de una a otra.`,
    antes: [`Repasar pendiente con unidades (PHYS-00.04) y área de triángulos y rectángulos.`, `Tener papel cuadriculado o una graficadora en línea.`, `Opcional: una simulación gratuita de movimiento con gráficas en vivo.`],
    demo: `Muestra la pantalla de la app. Pide que lea los ejes en voz alta antes de predecir.`,
    errores: [[`«Línea plana es terreno plano.»`, `"What does the vertical axis say?"`], [`«En v–t, plana es detenido.»`, `"What is the velocity at that height of the graph?"`], [`«La línea que baja va cuesta abajo.»`, `"Is the distance from home growing or shrinking?"`]],
    A: `Actuar la gráfica: caminar frente a la cámara según la línea x–t, antes de calcular pendientes.`,
    B: `De v–t a x–t y a a–t con tramos negativos, y velocidad instantánea como pendiente de la tangente.`,
    nota: `Tema de 1.5 sesiones: x–t en la primera hora; v–t, área y transfer en la siguiente.`,
    codes: [[`E07`, `leer la gráfica como un dibujo`], [`E05`, `no leer los ejes`], [`E06`, `usar pendiente cuando toca área`]]
  },
  key: {
    hook: `<b>C</b>. The vertical axis is distance. In the flat part, time goes by but the distance doesn't grow, so you were standing still. If you had kept a steady speed, the line would go up with a constant slope.`,
    p1: `(14 − 2) ÷ 4 = 3 m/s; 0 m/s.`,
    p2: `Slope: (0 − 10.) ÷ 5.0 = −2.0 m/s². Area: ½ × 5.0 × 10. = 25 m.`,
    p3: `a) 0 to 2 s: 8 ÷ 2 = +4 m/s². 2 to 5 s: 0. 5 to 9 s: −8 ÷ 4 = −2 m/s². b) 8 + 24 + 16 = 48 m.`,
    transfer: `The story: you walk 200 m in 2 min, stop for 1 min, go back home for your homework, and then go all the way to school. The fastest part: going back home, 200 m in 1 min (3.3 m/s). The whole trip: distance 200 + 200 + 800 = 1,200 m; displacement +800 m.`,
    x1: `<b>A</b>: the velocity is 5 m/s all the time.`,
    x2: `<b>A</b>: (m/s) × s = m.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La última parte va a 160 m/min (2.7 m/s), más lento que el regreso.`
  }
},

/* ===================== PHYS-01.05 ===================== */
{
  code: `PHYS-01.05`, titleEs: `¿Cuánta calle necesita un auto a 60 mph para detenerse?`,
  hook: {
    q: `How much road does a car going 60 mph need to stop?`, isNew: true, context: `Travel`, art: `brakes`,
    intro: `Someone steps into the street, far ahead. The driver sees them, moves a foot to the brake and pushes hard. The road is dry and the brakes are good.`,
    notice: `Next time you're in a car, count one second and look how far the car goes.`,
    wonder: `Write one question you have about braking.`,
    predictQ: `From the moment the driver sees the danger, the car needs…`,
    options: [`almost a football field (300 ft)`, `about a basketball court (94 ft)`, `about three car lengths (45 ft)`],
    leads: `Kinematic equations`
  },
  notes: {
    subtitle: `Four equations, five quantities`,
    idea: `With constant acceleration, five quantities describe the motion: Δx, v₀, v, a and t. Know three, and you can find the others.`,
    diagram: { art: `brake2` },
    law: { title: `Choose by what's missing`, html: tab([`Equation`, `It doesn't use`], [[`v = v₀ + at`, `Δx`], [`Δx = v₀t + ½at²`, `v`], [`v² = v₀² + 2aΔx`, `t`], [`Δx = ½(v₀ + v)t`, `a`]]) + sm(`Only for <b>constant acceleration</b>.`) },
    words: [[`from rest`, `v₀ = 0`], [`comes to a stop`, `v = 0`], [`reaction time`, `before you start to brake`], [`constant`, `the same all the time`]],
    example: {
      q: `A car going 26.8 m/s (60 mph) brakes at −7.0 m/s² until it stops. How far does it go while it brakes?`,
      steps: [`Asked for: Δx while braking.`, `v₀ = 26.8 m/s; v = 0; a = −7.0 m/s². Time isn't given.`, `The one without t: v² = v₀² + 2aΔx`, `0 = 26.8² + 2(−7.0)Δx; Δx = 718 ÷ 14`, `<b>51 m</b>`, `Δx is positive: the car keeps moving forward. OK.`, `Add 40 m of reaction (1.5 s), and it's 91 m: about 300 ft.`]
    },
    watch: `If the object slows down, a has the opposite sign of v₀. <span class="tag c">E03</span> Make a "given / find" list first: "from rest" and "stops" are data too. <span class="tag c">E05</span> If a changes, split the problem in parts. <span class="tag c">E06</span>`,
    say: [`I know ___, and I want ___, so I use…`, `This equation works because it doesn't need…`]
  },
  practice: {
    subtitle: `Given, find, choose`,
    p1: { q: `A bus starts from rest and accelerates at 1.5 m/s² for 8.0 s. How far does it go?`, fill: `v₀ = ___; a = ___; t = ___<br>Δx = 0 + ½ × ___ × (___)²<br>Δx = ___ m` },
    p2: { q: `A plane starts from rest and has to reach 80. m/s on 1,600 m of runway. What constant acceleration does it need?`, hint: `which quantity isn't given and isn't asked for?` },
    p3: { q: `Choose an equation, then solve.`, table: { head: [`Given`, `Find`, hw(`Equation`, 230), hw(`Answer`, 130)], rows: [[`v₀ = 12 m/s, v = 0, a = −4.0 m/s²`, `Δx`, ``, ``], [`v₀ = 0, Δx = 50. m, t = 5.0 s`, `a`, ``, ``], [`v₀ = 5.0 m/s, a = 2.0 m/s², t = 6.0 s`, `v`, ``, ``]] }, parts: [] },
    transfer: { title: `a deer on the road`, q: `You're driving at 25 m/s (56 mph) when you see a deer 80. m ahead. You need 1.0 s to react. Then you brake at −6.0 m/s².`, cols: [[`Reaction`, `Meters at constant velocity`], [`Braking`, `Meters until v = 0`], [`The deer`, `Do you stop in time? And at 30. m/s?`]] }
  },
  exit: {
    q1: { q: `You double your speed and brake with the same acceleration. Your braking distance…`, opts: [`stays the same`, `doubles`, `is 4 times as long`, `is cut in half`], inline: true, because: true },
    q2: { q: `A car starts from rest with a = 3.0 m/s². After 4.0 s, its velocity is…`, opts: [`12 m/s`, `7.0 m/s`, `0.75 m/s`, `24 m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno elige y usa las ecuaciones de aceleración constante a partir de una lista de datos y lo que se busca.`,
    antes: [`Repasar despejes y raíz cuadrada (MATH-03).`, `Tener las cuatro ecuaciones y la columna «no usa» a la vista.`, `Revisar qué notación usa su escuela: d, x o s; vi o v₀.`],
    demo: `Muestra el dibujo. Pide la predicción en objetos: autos, cancha de básquetbol, campo de futbol americano.`,
    errores: [[`«El doble de rapidez, el doble de frenado.»`, `"Look at v². What happens if v doubles?"`], [`«Al frenar, a es positiva.»`, `"Is the velocity growing or shrinking?"`], [`«Faltan datos.»`, `"What does 'from rest' tell you?"`]],
    A: `Tabla «dado / busco» obligatoria, con los cinco renglones, y una sola ecuación por problema.`,
    B: `Problemas de dos etapas (reacción y frenado) y persecuciones.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente. El transfer de dos etapas es de nivel Honors.`,
    codes: [[`E06`, `elegir mal la ecuación`], [`E03`, `signo de a o despeje`], [`E05`, `no ver que v = 0 es un dato`]]
  },
  key: {
    hook: `<b>A</b>. During 1.5 s of reaction, the car keeps going at 26.8 m/s: that's 40 m. Then it brakes for another 51 m. In total, it needs about 91 m, or 300 ft: a football field without the end zones.`,
    p1: `0; 1.5 m/s²; 8.0 s; ½ × 1.5 × (8.0)²; 48 m.`,
    p2: `Time is missing: v² = v₀² + 2aΔx. a = 80.² ÷ (2 × 1,600) = 2.0 m/s².`,
    p3: `1) v² = v₀² + 2aΔx: Δx = 144 ÷ 8.0 = 18 m. 2) Δx = v₀t + ½at²: a = 2 × 50. ÷ 25 = 4.0 m/s². 3) v = v₀ + at = 5.0 + 12 = 17 m/s.`,
    transfer: `Reaction: 25 × 1.0 = 25 m. Braking: 25² ÷ (2 × 6.0) = 52 m. The deer: 25 + 52 = 77 m, so you stop just 3 m before it. At 30. m/s: 30 + 75 = 105 m; you don't stop in time.`,
    x1: `<b>C</b>: with v = 0, Δx depends on v₀². 2² = 4.`,
    x2: `<b>A</b>: v = 0 + 3.0 × 4.0 = 12 m/s.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. El tiempo de reacción de 1.5 s y la frenada de 7.0 m/s² son valores usuales en pavimento seco. Las fuentes dan de 240 a más de 400 ft, según lo que suponen.`
  }
},

/* ===================== PHYS-01.06 ===================== */
{
  code: `PHYS-01.06`, titleEs: `¿Podrías atrapar un billete que cae entre tus dedos?`,
  hook: {
    q: `Could you catch a dollar bill dropped between your fingers?`, isNew: true, context: `Everyday`, art: `dollar`,
    intro: `A friend holds a dollar bill by the top. Your thumb and finger are open around the middle of it, without touching it. Your friend lets go without warning. Catch it and it's yours.`,
    notice: `Try it with a friend and a strip of paper. Write how many times you catch it out of 5.`,
    wonder: `Write one question you have about falling things.`,
    predictQ: `Can you catch it?`,
    options: [`Yes, if you pay attention`, `Almost never: it falls before you can react`, `Yes, because paper always falls slowly`],
    leads: `Free fall`
  },
  notes: {
    subtitle: `Only gravity`,
    idea: `In free fall, gravity is the only force. Every object gains 9.8 m/s of downward velocity each second, whatever its mass.`,
    diagram: { art: `tossup` },
    law: { title: `Same equations, a = −g`, html: sm(`Up is positive, and g = 9.8 m/s².`) + LAW(`v = v₀ − gt`, 15.5) + LAW(`Δy = v₀t − ½gt²`, 15.5) + LAW(`v² = v₀² − 2gΔy`, 15.5) + sm(`If you just drop it, v₀ = 0, and it falls <b>½gt²</b>.`) },
    words: [[`free fall`, `gravity is the only force`], [`g`, `9.8 m/s² near Earth's surface`], [`drop`, `let go with v₀ = 0`], [`symmetry`, `same height, same speed`]],
    example: {
      q: `You throw a ball straight up at 14.7 m/s and catch it at the same height. How high does it go? How long is it in the air?`,
      steps: [`Asked for: maximum height and total time.`, `v₀ = +14.7 m/s; at the top v = 0; a = −9.8 m/s².`, `Height: v² = v₀² − 2gΔy. Time up: v = v₀ − gt.`, `Δy = 14.7² ÷ 19.6 = 11.0 m; t = 14.7 ÷ 9.8 = 1.50 s`, `<b>11.0 m high; 2 × 1.50 = 3.00 s in the air</b>`, `The way up and the way down take the same time. OK.`, `It's as high as a three-story building.`]
    },
    watch: `At the top, the velocity is zero, but the acceleration is <b>not</b>: it's still 9.8 m/s² downward. <span class="tag c">E02</span> Heavier things don't fall faster if you ignore the air. <span class="tag c">E02</span> Keep one sign for "up". <span class="tag c">E03</span>`,
    say: [`At the top, v is ___, but a is ___.`, `It takes the same time to go up as to…`]
  },
  practice: {
    subtitle: `Falling and rising`,
    p1: { q: `A phone falls from a table 1.2 m high. How long does it take to hit the floor?`, fill: `1.2 = ½ × ___ × t²<br>t² = 2 × ___ ÷ ___ = ___<br>t = ___ s` },
    p2: { q: `A coconut falls from a palm tree and hits the sand 1.5 s later. How high was it? How fast does it hit?`, hint: `it starts from rest.` },
    p3: { q: `Your friend drops a ruler, and you grab it. The distance it falls tells your reaction time (example data).`, table: { head: [`Student`, `Ruler falls (cm)`], rows: [[`Ana`, `12`], [`Ben`, `18`], [`Cam`, `25`]] }, parts: [`a) Find the three reaction times. Remember: meters.`, `b) Half a dollar bill is 7.8 cm. Who could catch it?`] },
    transfer: { title: `a jump on the Moon`, q: `You jump straight up and leave the ground at 2.6 m/s. On Earth, g = 9.8 m/s². On the Moon, g = 1.6 m/s².`, cols: [[`On Earth`, `Height and time in the air`], [`On the Moon`, `Height and time in the air`], [`Compare`, `How many times as much? Why?`]] }
  },
  exit: {
    q1: { q: `You throw a ball straight up. At its highest point, its acceleration is…`, opts: [`zero`, `9.8 m/s² upward`, `9.8 m/s² downward`, `different for each mass`], inline: true, because: true },
    q2: { q: `You drop a rock from rest. After 2.0 s, its speed is about…`, opts: [`4.9 m/s`, `9.8 m/s`, `39 m/s`, `20. m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de caída libre y lanzamiento vertical, y explica la velocidad y la aceleración en el punto más alto.`,
    antes: [`Repasar las ecuaciones de PHYS-01.05.`, `Tener una tira de papel del tamaño de un billete (15.6 cm) y una regla.`, `Acordar el signo: hacia arriba es positivo.`],
    demo: `Pide que lo intente con alguien de su casa, o hazlo frente a la cámara. Sentados, sobre una mesa.`,
    errores: [[`«Arriba la aceleración es cero.»`, `"If a were zero, would the ball ever come down?"`], [`«Lo pesado cae más rápido.»`, `"Drop a pen and a book at the same time. What do you hear?"`], [`«Sube y deja de actuar la gravedad.»`, `"What is slowing it down on the way up?"`]],
    A: `Solo caídas desde el reposo, con tabla de velocidad cada segundo (0, 9.8, 19.6…).`,
    B: `Lanzamientos desde una altura (tiempo total con ecuación cuadrática) y dos objetos que se cruzan.`,
    codes: [[`E02`, `creer que a = 0 en el punto más alto`], [`E03`, `signos de v₀ y g`], [`E04`, `centímetros sin convertir`]]
  },
  key: {
    hook: `<b>B</b>. Your fingers are at the middle, so only about 7.8 cm of the bill has to pass. That takes 0.13 s. Most people need about 0.2 s to see it, decide and close their fingers. It's gone before you react.`,
    p1: `9.8; 2 × 1.2 ÷ 9.8 = 0.245; 0.49 s.`,
    p2: `½ × 9.8 × 1.5² = 11 m; v = 9.8 × 1.5 = 15 m/s.`,
    p3: `a) t = √(2d ÷ g): Ana 0.16 s; Ben 0.19 s; Cam 0.23 s. b) The bill needs √(2 × 0.078 ÷ 9.8) = 0.13 s to pass. None of them could.`,
    transfer: `On Earth: 2.6² ÷ 19.6 = 0.34 m; 2 × 2.6 ÷ 9.8 = 0.53 s. On the Moon: 2.6² ÷ 3.2 = 2.1 m; 2 × 2.6 ÷ 1.6 = 3.3 s. Compare: about 6 times as high and as long, because the Moon's g is about 6 times as small.`,
    x1: `<b>C</b>: gravity never turns off.`,
    x2: `<b>D</b>: 9.8 × 2.0 = 19.6, about 20. m/s.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Con papel, el aire influye poco en los primeros centímetros si la tira cae de canto.`
  }
}
);
}
