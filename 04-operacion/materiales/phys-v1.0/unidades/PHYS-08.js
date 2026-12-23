/* Forth: kits v1.0, unidad PHYS-08 Simple Harmonic Motion. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const ebar = (x, y, h, parts, w = 20) => { let t = 0; return parts.map(([v, c]) => { const r = `<rect x="${x}" y="${(y - (t + v) * h).toFixed(1)}" width="${w}" height="${(v * h).toFixed(1)}" fill="${c}" stroke="${F}" stroke-width="1.8"/>`; t += v; return v ? r : ''; }).join('') + `<path d="M${x - 4} ${y}h${w + 8}" stroke="${F}" stroke-width="2.4"/>`; };

window.ART = Object.assign(window.ART || {}, {
  oldcar: () => svg(300, 160, 'An old car has just passed a speed bump and keeps bouncing up and down', `
    <path d="M4 130H60Q82 104 104 130H296" fill="none" stroke="${F}" stroke-width="4"/>${path('M60 130Q82 104 104 130Z', YE, 2.6)}<g transform="translate(150 118) scale(1.12) rotate(-4)"><path d="M3-20V-35q0-6 9-8l14-2 15-15h30l15 16q14 2 16 9V-20Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M33-45L44-55H54V-45ZM60-55H69L78-45H60Z" fill="${W}" stroke="${F}" stroke-width="2"/></g>
    ${circ(180, 118, 12, D, 1)}${circ(180, 118, 5, S, 1)}${circ(242, 118, 12, D, 1)}${circ(242, 118, 5, S, 1)}${spring(180, 108, 180, 92, 3, 6, F, 2.4)}${spring(242, 108, 242, 92, 3, 6, F, 2.4)}
    ${arr(286, 74, 286, 44, C, 4)}${arr(286, 74, 286, 104, C, 4)}${dash(18, 80, 144, 80, GR)}<path d="${plot(x => 78 - 26 * Math.exp(-(x - 60) / 110) * Math.sin((x - 60) / 7.2), 60, 144, 60).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')}" fill="none" stroke="${F}" stroke-width="2.4" stroke-dasharray="5 4"/>`),

  xtgraph: () => svg(440, 176, 'Position against time for simple harmonic motion: a wave with its amplitude and its period marked', `
    ${axes(34, 86, 396, 0, '', '')}${arr(34, 166, 34, 8, F, 2.2)}${wave(34, 86, 240, 56, 160, C, 4.5, .25)}${tt(42, 14, 'position', 12.5, 's')}${tt(430, 104, 'time', 12.5, 'e')}
    ${dash(34, 30, 214, 30, GR)}${dim(194, 30, 194, 85)}${tt(186, 62, 'amplitude, A', 13, 'e', 700)}${dim(34, 158, 194, 158)}${tt(114, 173, 'period, T', 13, 'm', 700)}${dash(194, 86, 194, 160, GR)}
    ${dot(274, 142, 5, BR)}${tt(296, 138, 'ends: at rest', 13, 's', 700)}${tt(296, 155, 'for an instant', 13, 's', 500)}${dot(234, 86, 5, BR)}${tt(296, 44, 'middle:', 13, 's', 700)}${tt(296, 61, 'the fastest', 13, 's', 500)}${path('M290 52L241 82', 'none', 1.5)}${path('M290 140H281', 'none', 1.5)}`),

  shmgraph: () => {
    const X = t => 48 + t * 74, Y = v => 60 - v * 11;
    return svg(420, 126, 'Position of a mass on a spring: it goes from 0 to plus 4 centimeters at 0.5 seconds, back through 0 at 1 second, to minus 4 at 1.5 seconds and 0 at 2 seconds, and repeats', `
      ${arr(48, 60, 372, 60, F, 2)}${arr(48, 114, 48, 6, F, 2)}${[4, -4].map(v => dash(48, Y(v), X(4), Y(v), S, 1.4) + tt(40, Y(v) + 4, v > 0 ? '+4' : '−4', 12, 'e')).join('')}${[1, 2, 3, 4].map(t => `<path d="M${X(t)} 56v8" stroke="${F}" stroke-width="1.8"/>` + tt(X(t) + 9, 76, t, 12)).join('')}${wave(48, 60, 296, 44, 148, C, 4)}${tt(56, 12, 'x (cm)', 12.5, 's')}${tt(378, 64, 't (s)', 12.5, 's')}`);
  },

  astromass: () => svg(300, 160, `Inside a space station, an astronaut floats above a bathroom scale that reads zero`, `
    <rect x="4" y="4" width="292" height="152" rx="16" fill="${SS}" stroke="${F}" stroke-width="3.6"/><path d="M16 140H284" stroke="${GR}" stroke-width="6"/>${[28, 56, 84].map(x => rect(x, 18, 20, 16, YE, 2, 2.2)).join("")}${circ(248, 52, 28, D, 4)}${[[238, 44], [258, 58], [246, 66]].map(([x, y]) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="${I}" stroke-width="1.6"/>`).join("")}
    ${rect(112, 118, 76, 18, W, 4, 3)}${rect(134, 121, 32, 12, F, 2, 1)}${tt(150, 131, "0", 11.5, "m", 800, YE)}
    <g transform="rotate(-14 150 60)">${fig(152, 112, .92, { la: [[-20, -74], [-32, -88]], ra: [[20, -72], [34, -82]], ll: [[-10, -26], [-14, -6]], lr: [[12, -28], [10, -8]], shirt: BL })}</g>${tt(56, 90, "?", 28, "m", 800, BR)}`),

  springmass: () => {
    const sp = (x, m, t) => `<path d="M${x - 30} 12H${x + 30}" stroke="${F}" stroke-width="5"/>${spring(x, 12, x, 74, 6, 9)}${m > 1 ? rect(x - 22, 74, 44, 44, C, 3, 2.8) + tt(x, 101, '4m', 15, 'm', 800) : rect(x - 12, 74, 24, 24, C, 3, 2.8) + tt(x, 91, 'm', 13, 'm', 800)}`;
    return svg(440, 172, 'The same spring with mass m has period T; with mass 4m its period is 2T', `
      ${sp(46, 1)}${sp(252, 4)}${wave(96, 62, 96, 26, 32, C, 3.500)}${wave(306, 62, 120, 26, 64, C, 3.500)}${arr(96, 98, 200, 98, F, 1.8)}${arr(306, 98, 434, 98, F, 1.8)}${tt(198, 113, 'time', 12, 'e')}${tt(432, 113, 'time', 12, 'e')}
      ${dim(104, 28, 136, 28)}${tt(120, 22, 'T', 14, 'm', 800)}${dim(322, 28, 386, 28)}${tt(354, 22, '2T', 14, 'm', 800)}
      ${pill(30, 130, 380, 36, I)}${tt(220, 153, '4 times the mass → twice the period', 15, 'm', 800)}`);
  },

  swingset: () => svg(300, 160, 'Two swings of different lengths; a person sits on the long one', `
    ${ground(8, 292, 148)}${path('M30 148L54 12H246L270 148', 'none', 6)}<g transform="rotate(14 106 14)"><path d="M98 14V112M114 14V112" stroke="${GR}" stroke-width="3"/>${rect(90, 112, 32, 7, BR, 2, 2.4)}${fig(106, 156, .8, { ll: [[22, -42], [30, -20]], lr: [[24, -40], [36, -20]], la: [[-9, -80], [-10, -96]], ra: [[9, -80], [10, -96]], shirt: RD })}</g>
    <path d="M196 14V70M212 14V70" stroke="${GR}" stroke-width="3"/>${rect(188, 70, 32, 7, BR, 2, 2.4)}${tt(156, 92, '?', 28, 'm', 800, BR)}`),

  pendlen: () => svg(440, 176, 'Pendulums: four times the length gives twice the period; a different mass gives the same period', `
    <path d="M20 12H420" stroke="${F}" stroke-width="5"/><path d="M70 12L52 48" stroke="${F}" stroke-width="2.4"/>${circ(51, 52, 10, C, 2.6)}<path d="M130 12L88 130" stroke="${F}" stroke-width="2.4"/>${circ(86, 135, 10, C, 2.6)}<path d="M70 12V54M130 12V140" stroke="${GR}" stroke-width="1.6" stroke-dasharray="4 4"/>
    ${tt(76, 44, 'L', 14.5, 's', 800)}${tt(76, 64, 'T', 14.500, 's', 800, BR)}${tt(138, 88, '4L', 14.5, 's', 800)}${tt(138, 108, '2T', 14.500, 's', 800, BR)}
    <path d="M206 20V168" stroke="${GR}" stroke-width="2"/><path d="M280 12L252 96" stroke="${F}" stroke-width="2.4"/>${circ(250, 101, 9, S, 2.6)}<path d="M366 12L338 96" stroke="${F}" stroke-width="2.4"/>${circ(334, 107, 18, C, 2.6)}${tt(274, 100, 'T', 15, 's', 800, BR)}${tt(368, 100, 'T', 15, 's', 800, BR)}
    ${tt(100, 168, 'length matters', 13.5, 'm', 700)}${tt(320, 152, 'mass doesn’t', 13.5, 'm', 700)}`),

  bobble: () => svg(300, 160, 'A bobblehead toy on a car dashboard; its big head moves from side to side on a spring', `
    ${path('M0 160V126Q150 104 300 126V160Z', F, 2)}<path d="M20 12H280V108Q150 92 20 108Z" fill="${SKY}" stroke="${F}" stroke-width="3"/>
    <ellipse cx="150" cy="128" rx="30" ry="7" fill="${W}" stroke="${F}" stroke-width="2.6"/>${path('M136 126L134 96Q150 86 166 96L164 126Z', RD, 3)}${path('M134 100l-12 12M166 100l12 12', 'none', 5)}${spring(150, 92, 150, 76, 3, 6, F, 2.4)}
    ${[-36, 36].map(d => `<circle cx="${150 + d}" cy="50" r="27" fill="none" stroke="${F}" stroke-width="2" stroke-dasharray="4 5"/>`).join('')}${circ(150, 50, 27, SK, 3)}${path('M124 44Q150 6 176 44Q150 30 124 44Z', BL, 2.8)}${path('M174 40h16', 'none', 5)}${dot(141, 52, 3)}${dot(159, 52, 3)}${path('M141 62q9 7 18 0', 'none', 2.4)}${arr(196, 90, 234, 90, C, 4)}${arr(104, 90, 66, 90, C, 4)}`),

  shmbars: () => {
    const m = (x, c, a, b, p) => rect(x - 13, 47, 26, 26, C, 2, 2.6) + ebar(x - 10, 134, 44, p) + tt(x, 152, a, 13, 'm', 700) + tt(x, 169, b, 12.5, 'm', 500);
    return svg(440, 176, 'A mass on a spring at three positions with energy bars: all potential at both ends and all kinetic in the middle', `
      <path d="M18 74H424" stroke="${F}" stroke-width="3"/><path d="M18 30V74" stroke="${F}" stroke-width="5"/>${spring(18, 60, 77, 60, 7, 8)}${dash(220, 30, 220, 74, GR)}${m(90, 0, 'end: v = 0', 'all potential', [[1, BL]])}${m(220, 0, 'middle: fastest', 'all kinetic', [[1, C]])}${m(350, 0, 'end: v = 0', 'all potential', [[1, BL]])}
      ${tt(90, 38, '−A', 14, 'm', 800)}${tt(220, 24, 'x = 0', 14, 'm', 800)}${tt(350, 38, '+A', 14, 'm', 800)}${arr(240, 60, 282, 60, F, 3.6)}${arr(200, 60, 158, 60, F, 3.6)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-08.01 ===================== */
{
  code: `PHYS-08.01`, titleEs: `¿Por qué un auto viejo sigue rebotando después del tope?`,
  hook: {
    q: `Why does an old car keep bouncing after a speed bump?`, isNew: true, context: `Travel`, art: `oldcar`,
    intro: `Bump! The car has already passed it. The road is flat again. But the car goes up, down, up, down, at a steady rhythm, like a boat. A new car would have stopped after one bounce.`,
    notice: `Push down on the corner of a couch cushion or a mattress and let go. What does it do?`,
    wonder: `Write one question you have about things that go back and forth.`,
    predictQ: `The road is flat now. What keeps it going up and down?`,
    options: [`Its springs pull it back, and it goes past the middle`, `The road keeps pushing it`, `The air in its tires moves around`],
    leads: `Periodic motion and simple harmonic motion`
  },
  notes: {
    subtitle: `Back and forth`,
    idea: `In simple harmonic motion, a force always pulls the object back to the middle. The farther away it is, the stronger the pull.`,
    diagram: { art: `xtgraph`, mh: 200 },
    law: { title: `Describing the motion`, html: LAW(`T = 1 ÷ f &nbsp;·&nbsp; f = 1 ÷ T`, 15.5) + LAW(`F = −kx`, 15.5) + tab([``, `Speed`, `Force`], [[`middle, x = 0`, `biggest`, `zero`], [`ends, x = ±A`, `zero`, `biggest`]]) },
    words: [[`period, T`, `time for one full cycle`], [`frequency, f`, `cycles per second, Hz`], [`amplitude, A`, `from the middle to one end`], [`restoring force`, `it points to the middle`]],
    example: {
      q: `An old car bounces 5 full times in 4.0 s. Find its period and its frequency.`,
      steps: [`Asked for: T, in s, and f, in Hz.`, `5 cycles in 4.0 s. A cycle is down <b>and</b> up again.`, `T = time ÷ cycles; f = 1 ÷ T`, `T = 4.0 ÷ 5 = 0.80 s; f = 1 ÷ 0.80`, `<b>T = 0.80 s; f = 1.3 Hz</b>`, `T × f = 1. OK.`, `A bit more than one bounce per second: you could count them.`]
    },
    watch: `The amplitude goes from the <b>middle</b> to one end, not from end to end. <span class="tag c">E07</span> One cycle is a full round trip. <span class="tag c">E05</span> In the middle, the force is zero, but it keeps moving. <span class="tag c">E02</span>`,
    say: [`One full cycle takes…`, `It goes past the middle because…`]
  },
  practice: {
    subtitle: `Reading the rhythm`,
    p1: { q: `A heart beats 72 times in one minute.`, fill: `f = ___ ÷ ___ s = ___ Hz<br>T = 1 ÷ ___<br>T = ___ s` },
    p2: { q: `A mass on a spring moves from one end to the other, 10. cm apart, in 0.50 s. Find its amplitude and its period.`, hint: `what counts as a full cycle?` },
    p3: { tag: `Graph`, q: `This is the position of a mass on a spring: <div style="max-width:380px;margin:2px auto 0">${window.ART.shmgraph()}</div>`, parts: [`a) Find the amplitude, the period and the frequency.`, `b) At which times is it fastest? And at rest?`] },
    transfer: { title: `new shock absorbers`, q: `After the mechanic puts in new shock absorbers, the car goes down and up only once and stays still. A shock absorber is a piston that moves through thick oil. Explain what it does to the motion.` }
  },
  exit: {
    q1: { q: `A mass moves back and forth on a spring. As it passes through the middle, it has…`, opts: [`zero speed`, `its biggest speed`, `its biggest force`, `its biggest displacement`], inline: true, because: true },
    q2: { q: `The frequency is 4.0 Hz. The period is…`, opts: [`0.25 s`, `4.0 s`, `2.5 s`, `8.0 s`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe el movimiento armónico simple con periodo, frecuencia y amplitud, y los lee en una gráfica posición–tiempo.`,
    antes: [`Repasar resortes y ley de Hooke (PHYS-06.03).`, `Tener una liga o un resorte suave con un objeto pequeño colgado.`, `Repasar cómo leer una gráfica x–t (PHYS-01.04).`],
    demo: `Cuelga un objeto pequeño de una liga y déjalo oscilar. Pide que cuente ciclos en 10 segundos.`,
    errores: [[`«La amplitud es de extremo a extremo.»`, `"How far does it get from the middle?"`], [`«En el centro se detiene.»`, `"Then why does it go past?"`], [`«Ir de un lado al otro es un ciclo.»`, `"Is it back where it started, moving the same way?"`]],
    A: `Contar ciclos con cronómetro y calcular T y f con datos propios.`,
    B: `Relacionar las gráficas de x, v y a contra t, y su desfase.`,
    codes: [[`E07`, `leer mal amplitud o periodo`], [`E05`, `contar medio ciclo`], [`E02`, `creer que se detiene en el centro`]]
  },
  key: {
    hook: `<b>A</b>. The springs push or pull the car toward its middle position. But when it gets there, it's moving, so it goes past, and the springs pull it back again. In a new car, the shock absorbers take that energy away quickly.`,
    p1: `72 ÷ 60. = 1.2; 1.2; 0.83 s.`,
    p2: `Amplitude: 5.0 cm, half of the distance between the ends. Period: 1.0 s, there and back.`,
    p3: `a) A = 4 cm; T = 2 s; f = 0.5 Hz. b) Fastest at 0, 1, 2, 3 and 4 s, as it passes through zero. At rest at 0.5, 1.5, 2.5 and 3.5 s.`,
    transfer: `Claim: the shock absorber takes energy out of the motion. Evidence: with it, the car stops bouncing after one cycle. Reasoning: the oil pushes against the piston whenever it moves, like friction. It turns the energy of the bounce into heat, so the amplitude drops quickly.`,
    x1: `<b>B</b>: the force is zero there, but the speed is the biggest.`,
    x2: `<b>A</b>: T = 1 ÷ 4.0.`
  }
},

/* ===================== PHYS-08.02 ===================== */
{
  code: `PHYS-08.02`, titleEs: `En órbita no sirve la báscula: ¿cómo miden su masa los astronautas?`,
  hook: {
    q: `A bathroom scale doesn't work in orbit. How do astronauts measure their mass?`, isNew: true, context: `Space`, art: `astromass`,
    intro: `Doctors want to know if astronauts lose muscle on long missions. But in orbit, if you step on a scale, you float away, and it reads zero. They still have all their mass, though.`,
    notice: `Hang something light and then something heavy from a rubber band. Which one bounces faster?`,
    wonder: `Write one question you have about staying healthy in space.`,
    predictQ: `What could they do?`,
    options: [`Nothing: without weight, there's no mass`, `Use a scale with magnets on their shoes`, `Ride back and forth on a spring, and time it`],
    leads: `Mass–spring systems`
  },
  notes: {
    subtitle: `Period of a mass on a spring`,
    idea: `On the same spring, a bigger mass goes back and forth more slowly. How far you pull it doesn't change the period.`,
    diagram: { art: `springmass`, mh: 200 },
    law: { title: `Mass on a spring`, html: LAW(`T = 2π √(m ÷ k)`) + tab([`If you change…`, `T is…`], [[`mass × 4`, `2 times as long`], [`k × 4 (stiffer)`, `half as long`], [`amplitude`, `the same`], [`g (another planet)`, `the same`]]) },
    words: [[`spring constant, k`, `stiffness, in N/m`], [`stiff`, `hard to stretch`], [`oscillate`, `move back and forth`], [`inertia`, `resistance to speeding up`]],
    example: {
      q: `A 0.50 kg mass is on a spring with k = 200. N/m. Find its period.`,
      steps: [`Asked for: T, in s.`, `m = 0.50 kg; k = 200. N/m.`, `T = 2π √(m ÷ k)`, `0.50 ÷ 200. = 0.0025; √0.0025 = 0.050; 2π × 0.050`, `<b>0.31 s</b>`, `The square root goes before you multiply by 2π. OK.`, `That's more than 3 full cycles every second.`]
    },
    watch: `Divide first, then take the square root, then multiply by 2π. <span class="tag c">E03</span> 4 times the mass isn't 4 times the period: it's 2 times. <span class="tag c">E02</span> The amplitude isn't in the equation. <span class="tag c">E02</span> Mass in kg. <span class="tag c">E04</span>`,
    say: [`It moves more slowly because its mass…`, `The period doesn't depend on…`]
  },
  practice: {
    subtitle: `How long is one cycle?`,
    p1: { q: `A 4.0 kg mass is on a spring with k = 100. N/m.`, fill: `m ÷ k = ___ ÷ ___ = ___<br>√ = ___<br>T = 2π × ___ = ___ s` },
    p2: { q: `An astronaut moves back and forth on a seat with k = 600. N/m. One cycle takes 2.2 s. What is her mass? Ignore the seat.`, hint: `square both sides: T² = 4π² m ÷ k.` },
    p3: { q: `The same spring with different masses (example data):`, table: { head: [`m (kg)`, `T (s)`], rows: [[`0.10`, `0.44`], [`0.20`, `0.63`], [`0.40`, `0.89`], [`0.80`, `1.26`]] }, parts: [`a) From 0.10 to 0.40 kg, the mass is 4 times as big. What about T?`, `b) Predict T for 1.6 kg.`] },
    transfer: { title: `a full car`, q: `The four springs of a car act like one with k = 80,000 N/m. Empty, the car's body is 1,200 kg. With passengers and bags, 1,600 kg.`, cols: [[`Empty`, `Its period`], [`Full`, `Its period`], [`How far does it sink?`, `With the extra 400 kg`]] }
  },
  exit: {
    q1: { q: `You pull a mass on a spring twice as far and let go. Its period is…`, opts: [`twice as long`, `the same`, `half as long`, `4 times as long`], inline: true, because: true },
    q2: { q: `You put 4 times the mass on the same spring. The period is…`, opts: [`2 times as long`, `4 times as long`, `the same`, `half as long`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula el periodo de un sistema masa–resorte y explica qué lo cambia y qué no.`,
    antes: [`Repasar periodo y amplitud (PHYS-08.01).`, `Repasar raíz cuadrada en la calculadora.`, `Tener una liga con dos objetos de distinta masa.`],
    demo: `Cuelga un objeto ligero y luego uno pesado de la misma liga. Pregunta cuál oscila más despacio.`,
    errores: [[`«Si lo jalo más, tarda más.»`, `"It goes farther, but does it also go faster?"`], [`«Sin peso no hay masa.»`, `"Is it easy to push a floating astronaut?"`], [`«Cuatro veces la masa, cuatro veces el periodo.»`, `"What is the square root of 4?"`]],
    A: `Razonar con masas de 1, 4 y 9 veces antes de usar la ecuación completa.`,
    B: `Despejar m o k, y graficar T² contra m para hallar k con la pendiente.`,
    codes: [[`E03`, `orden de las operaciones con la raíz`], [`E02`, `creer que la amplitud cambia T`], [`E04`, `usar gramos`]]
  },
  key: {
    hook: `<b>C</b>. Astronauts hold on to a seat with a spring, and a clock times the cycles. A bigger mass is harder to speed up, so it takes longer to go back and forth. That works without weight, because it depends on inertia, not on gravity.`,
    p1: `4.0 ÷ 100. = 0.040; 0.20; 0.20, 1.3 s.`,
    p2: `m = kT² ÷ 4π² = 600. × 2.2² ÷ 39.5 = 74 kg.`,
    p3: `a) It's 2 times as long: 0.89 ÷ 0.44 = 2.0, because √4 = 2. b) 4 times 0.40 kg, so 2 × 0.89 = 1.8 s.`,
    transfer: `Empty: 2π √(1,200 ÷ 80,000) = 0.77 s. Full: 2π √(1,600 ÷ 80,000) = 0.89 s. How far does it sink: x = F ÷ k = 400 × 9.8 ÷ 80,000 = 0.049 m, about 5 cm.`,
    x1: `<b>B</b>: it goes farther, but also faster.`,
    x2: `<b>A</b>: √4 = 2.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Los datos del asiento del astronauta son de ejemplo. En la Estación Espacial hay un aparato que oscila sobre un resorte y otro que usa F = ma: jala al astronauta con una fuerza conocida y mide su aceleración.`
  }
},

/* ===================== PHYS-08.03 ===================== */
{
  code: `PHYS-08.03`, titleEs: `¿Por qué cada columpio tiene su propio ritmo?`,
  hook: {
    q: `Why does a playground swing have its own rhythm?`, isNew: true, context: `Everyday`, art: `swingset`,
    intro: `If you push a friend at the right moment, the swing goes higher and higher. Push at the wrong moment, and you just hurt your hands. The swing decides the rhythm, not you.`,
    notice: `Tie a key to a string. Time 10 swings. Then make the string shorter and try again.`,
    wonder: `Write one question you have about swings or clocks.`,
    predictQ: `What would make each trip back and forth take longer?`,
    options: [`A heavier person`, `Longer chains`, `A harder push`],
    leads: `Pendulums`
  },
  notes: {
    subtitle: `Period of a pendulum`,
    idea: `The period of a pendulum depends on its length and on g. The mass doesn't matter, and neither does the size of a small swing.`,
    diagram: { art: `pendlen`, mh: 200 },
    law: { title: `Simple pendulum`, html: LAW(`T = 2π √(L ÷ g)`) + tab([`If you change…`, `T is…`], [[`length × 4`, `2 times as long`], [`mass`, `the same`], [`g (on the Moon)`, `longer, g is smaller`]]) + sm(`Good for small angles, less than about 15°.`) },
    words: [[`pendulum`, `a weight that swings`], [`length, L`, `from the pivot to the weight`], [`small angle`, `less than about 15°`], [`rhythm`, `a steady repeating time`]],
    example: {
      q: `The chains of a swing are 2.5 m long. How long does it take to go back and forth once?`,
      steps: [`Asked for: T, in s.`, `L = 2.5 m; g = 9.8 m/s². The mass isn't needed.`, `T = 2π √(L ÷ g)`, `2.5 ÷ 9.8 = 0.255; √0.255 = 0.505; 2π × 0.505`, `<b>3.2 s</b>`, `Real swings take about 3 s. OK.`, `So push your friend once every 3.2 s.`]
    },
    watch: `The mass isn't in the equation: a heavy and a light person have the same period. <span class="tag c">E02</span> L over g, not g over L. <span class="tag c">E06</span> Measure L to the center of the weight, in meters. <span class="tag c">E04</span>`,
    say: [`The mass doesn't change the period because…`, `To make it slower, I would…`]
  },
  practice: {
    subtitle: `Long and short`,
    p1: { q: `A pendulum is 1.0 m long.`, fill: `L ÷ g = ___ ÷ ___ = ___<br>√ = ___<br>T = 2π × ___ = ___ s` },
    p2: { q: `You want a pendulum with a period of exactly 1.0 s. How long should it be?`, hint: `square both sides: T² = 4π² L ÷ g.` },
    p3: { q: `A class timed a pendulum with small swings (example data).`, table: { head: [`L (m)`, `Mass (g)`, `T (s)`], rows: [[`0.25`, `50`, `1.00`], [`0.25`, `100`, `1.01`], [`1.00`, `50`, `2.01`], [`1.00`, `100`, `2.00`]] }, parts: [`a) What does changing the mass do? And the length?`, `b) Predict T for a length of 4.00 m.`] },
    transfer: { title: `the clock that runs slow`, q: `An old clock keeps time with a pendulum on a metal rod. In summer, the rod gets a little longer.`, cols: [[`In summer`, `Is it fast or slow? Why?`], [`Fix it`, `Which way do you move the weight?`], [`On the Moon`, `T of a 0.25 m pendulum, g = 1.6 m/s²`]] }
  },
  exit: {
    q1: { q: `To make a pendulum swing more slowly, you should…`, opts: [`add mass`, `make the string longer`, `push it harder`, `make the string shorter`], inline: true, because: true },
    q2: { q: `A pendulum is made 4 times as long. Its period is…`, opts: [`the same`, `4 times as long`, `2 times as long`, `half as long`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula el periodo de un péndulo simple y explica por qué no depende de la masa ni de la amplitud pequeña.`,
    antes: [`Repasar periodo (PHYS-08.01) y el sistema masa–resorte (PHYS-08.02).`, `Tener un hilo, una llave o tuerca y un cronómetro.`, `Acordar que se miden 10 ciclos y se divide entre 10.`],
    demo: `Haz oscilar una llave con hilo largo y luego corto. Pide que anticipe cuál va más despacio.`,
    errores: [[`«Alguien pesado se columpia más rápido.»`, `"Do heavy things fall faster?"`], [`«Con un empujón más fuerte tarda más.»`, `"It goes farther. Does it also go faster?"`], [`«T es g entre L.»`, `"Should a longer one be faster or slower?"`]],
    A: `Experimento con hilo: cambiar una sola variable y llenar la tabla.`,
    B: `Hallar g a partir de T y L, y discutir cuándo falla la aproximación de ángulo pequeño.`,
    codes: [[`E02`, `creer que la masa importa`], [`E06`, `invertir L y g`], [`E03`, `errores con la raíz`]]
  },
  key: {
    hook: `<b>B</b>. The period of a swing depends on the length of its chains and on g. A heavier person has the same rhythm. A harder push makes it go farther, but also faster, so the time is almost the same.`,
    p1: `1.0 ÷ 9.8 = 0.102; 0.32; 0.32, 2.0 s.`,
    p2: `L = gT² ÷ 4π² = 9.8 ÷ 39.5 = 0.25 m.`,
    p3: `a) The mass does nothing: 1.00 and 1.01 s. With 4 times the length, T is 2 times as long. b) 2 × 2.00 = 4.0 s.`,
    transfer: `In summer: slow, because a longer pendulum has a longer period. Fix it: move the weight up, to make it shorter again. On the Moon: 2π √(0.25 ÷ 1.6) = 2.5 s; on Earth it's 1.0 s.`,
    x1: `<b>B</b>: T grows with the length.`,
    x2: `<b>C</b>: √4 = 2.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Una persona en un columpio es un péndulo aproximado: su centro de masa queda un poco arriba del asiento.`
  }
},

/* ===================== PHYS-08.04 ===================== */
{
  code: `PHYS-08.04`, titleEs: `¿Cuándo se mueve más rápido la cabeza de un muñeco cabezón?`,
  hook: {
    q: `When does a bobblehead's head move the fastest?`, isNew: true, context: `Toys`, art: `bobble`,
    intro: `You tap the little figure on the dashboard, and its giant head starts to rock on its spring: left, right, left, right. Its speed changes all the time. When is it the biggest?`,
    notice: `Film a swinging key in slow motion. Where is it blurry? Where is it sharp?`,
    wonder: `Write one question you have about energy in toys.`,
    predictQ: `The head is moving fastest…`,
    options: [`at the two ends, where it turns around`, `at every moment: its speed is constant`, `as it passes through the middle`],
    leads: `Energy in simple harmonic motion`
  },
  notes: {
    subtitle: `Energy goes back and forth`,
    idea: `At the ends, all the energy is potential. In the middle, it's all kinetic. The total doesn't change.`,
    diagram: { art: `shmbars`, mh: 200 },
    law: { title: `Total energy`, html: LAW(`E = ½kA²`) + LAW(`½kA² = ½mv² + ½kx²`, 15) + sm(`<b>Ends:</b> x = ±A and v = 0.<br><b>Middle:</b> x = 0 and ½mv<sub>max</sub>² = ½kA².`) + LAW(`v<sub>max</sub> = A √(k ÷ m)`, 15) },
    words: [[`amplitude, A`, `biggest distance from the middle`], [`equilibrium`, `x = 0, no net force`], [`v max`, `speed in the middle`], [`damping`, `slow loss of energy`]],
    example: {
      q: `A 0.50 kg mass is on a spring with k = 200. N/m. You pull it 0.10 m and let go. Find its total energy and its highest speed.`,
      steps: [`Asked for: E, in J, and v<sub>max</sub>.`, `m = 0.50 kg; k = 200. N/m; A = 0.10 m.`, `E = ½kA²; in the middle, E = ½mv<sub>max</sub>²`, `E = ½ × 200. × 0.010 = 1.0 J; v = √(2 × 1.0 ÷ 0.50)`, `<b>1.0 J; 2.0 m/s</b>`, `With the other formula: 0.10 × √400 = 2.0 m/s. OK.`, `At the ends, its speed is zero.`]
    },
    watch: `Where the speed is zero, the energy isn't: it's stored in the spring. <span class="tag c">E02</span> Halfway (x = A/2), it isn't half and half: PE is only ¼. <span class="tag c">E03</span> Square A, in meters. <span class="tag c">E04</span>`,
    say: [`At the ends, the energy is…`, `It speeds up while PE becomes…`]
  },
  practice: {
    subtitle: `PE, KE, PE, KE…`,
    p1: { q: `A 0.20 kg toy is on a spring with k = 80. N/m. Its amplitude is 0.050 m.`, fill: `E = ½ × ___ × (___)²<br>E = ___ J<br>½ × 0.20 × v² = ___<br>v<sub>max</sub> = ___ m/s` },
    p2: { q: `A mass on a spring is halfway between the middle and one end: x = A/2. What fraction of the energy is potential? And kinetic?`, hint: `what is (½)²?` },
    p3: { q: `The total energy of a mass on a spring is 4.0 J. Fill in the table.`, table: { head: [`Position`, hw(`PE (J)`, 170), hw(`KE (J)`, 170), hw(`Faster or slower than in the middle?`, 190)], rows: [[`x = +A`, ``, ``, ``], [`x = +A/2`, ``, ``, ``], [`x = 0`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `back to the playground`, q: `The seat of a swing is 1.2 m above the ground at the ends and 0.40 m above it at the lowest point. Nobody is pushing.`, cols: [[`The energy`, `Where is it all PE? And all KE?`], [`Highest speed`, `Use mgh = ½mv²`], [`After a while`, `Why does it stop? How do you keep it going?`]] }
  },
  exit: {
    q1: { q: `At the ends of its motion, the energy of a mass on a spring is…`, opts: [`all kinetic`, `all potential`, `half and half`, `zero`], inline: true, because: true },
    q2: { q: `You double the amplitude. The total energy is…`, opts: [`the same`, `twice as big`, `half as big`, `4 times as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno analiza el intercambio entre energía cinética y potencial en un oscilador y calcula su rapidez máxima.`,
    antes: [`Repasar conservación de la energía (PHYS-06.04) y energía elástica (PHYS-06.03).`, `Tener un péndulo pequeño con una llave.`, `Opcional: cámara lenta del teléfono.`],
    demo: `Graba un péndulo en cámara lenta y pide que señale dónde se ve borroso.`,
    errores: [[`«En los extremos no hay energía.»`, `"If it had no energy, why would it come back?"`], [`«A la mitad del camino, mitad y mitad.»`, `"What is x² when x is A/2?"`], [`«En el centro la fuerza es máxima, por eso va rápido.»`, `"Is the spring stretched there?"`]],
    A: `Barras de energía en tres posiciones, sin números; después, una sola ecuación.`,
    B: `Rapidez en cualquier posición y gráfica de energía contra x.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-08.03 en la misma hora.`,
    codes: [[`E02`, `creer que en los extremos no hay energía`], [`E03`, `no elevar al cuadrado`], [`E04`, `centímetros sin convertir`]]
  },
  key: {
    hook: `<b>C</b>. At the ends, the head stops for an instant, and all the energy is stored in the spring. As it comes back, that energy becomes motion. In the middle, the spring isn't bent, so all the energy is kinetic, and the speed is the biggest.`,
    p1: `80., 0.050, 0.10; 0.10; 1.0 m/s.`,
    p2: `PE = ½k(A/2)² = ¼ of the total. KE = ¾ of the total.`,
    p3: `x = +A: 4.0, 0, slower (it's at rest). x = +A/2: 1.0, 3.0, slower. x = 0: 0, 4.0, this is the middle: its biggest speed.`,
    transfer: `The energy: all PE at the ends; the KE is biggest at the lowest point. Highest speed: √(2 × 9.8 × 0.80) = 4.0 m/s. After a while: air and friction take energy away. You keep it going by pumping your legs, or with a small push at the right moment.`,
    x1: `<b>B</b>: it's at rest for an instant.`,
    x2: `<b>D</b>: E depends on A², and 2² = 4.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
}
);
}
