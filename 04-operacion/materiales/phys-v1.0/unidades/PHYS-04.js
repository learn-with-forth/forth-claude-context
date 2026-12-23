/* Forth: kits v1.0, unidad PHYS-04 Circular Motion and Gravitation. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const earth = (x, y, r) => circ(x, y, r, BL, 3) + `<path d="M${x - r * .7} ${y - r * .35}q${r * .3}-${r * .4} ${r * .7}-${r * .3} ${r * .1} ${r * .3}-${r * .2} ${r * .4}-${r * .3} ${r * .3}-${r * .5}-${r * .1}ZM${x + r * .1} ${y + r * .2}q${r * .4}-${r * .2} ${r * .6} ${r * .05}-${r * .1} ${r * .4}-${r * .4} ${r * .5}-${r * .3}-${r * .2}-${r * .2}-${r * .55}Z" fill="#6d9a6b"/>`;
const star = (x, y) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="${I}" stroke-width="1.6"/>`;

window.ART = Object.assign(window.ART || {}, {
  carousel: () => {
    const horse = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-44V26" stroke="${F}" stroke-width="3"/>${path('M-20-6q2-8 12-8h14l8-14 10 4-2 8 6 6-4 5-10-3-4 10H-16ZM-14 0l-6 16M-8 0l-2 16M8 0l6 14M14-2l12 10', c, 2.6)}</g>`;
    return svg(300, 164, 'A merry-go-round with a horse near the center and a horse near the edge', `
      ${path('M26 44L150 6L274 44Z', RD, 3.2)}${path('M88 25L110 44M150 6V44M212 25L190 44', 'none', 2)}${rect(26, 42, 248, 10, YE, 3, 2.6)}${rect(140, 52, 20, 86, SS, 0, 3)}<ellipse cx="150" cy="142" rx="136" ry="17" fill="${CR}" stroke="${F}" stroke-width="3.2"/>
      ${horse(196, 106, .82, W)}${horse(48, 106, .95, YE)}${tt(204, 74, 'inside', 13.5, 's', 700)}${tt(66, 74, 'outside', 13.5, 's', 700)}`);
  },

  circvec: () => {
    const q = (a, r) => [112 + r * Math.cos(a * Math.PI / 180), 90 - r * Math.sin(a * Math.PI / 180)];
    const b = a => { const [x, y] = q(a, 62), t = [-Math.sin(a * Math.PI / 180), -Math.cos(a * Math.PI / 180)], [cx, cy] = q(a, 26); return arr(x, y, x + t[0] * 44, y + t[1] * 44, F, 4) + arr(x, y, cx, cy, C, 4) + circ(x, y, 7, YE, 2.4); };
    return svg(440, 182, 'An object in uniform circular motion at three points: the velocity is tangent to the circle and the acceleration points to the center', `
      <circle cx="112" cy="90" r="62" fill="none" stroke="${GR}" stroke-width="2.4" stroke-dasharray="6 5"/>${dot(112, 90, 4)}${b(10)}${b(130)}${b(250)}
      ${tt(236, 48, 'velocity', 15, 's', 800)}${tt(236, 67, 'tangent to the circle:', 13, 's', 500)}${tt(236, 84, 'same size, new direction', 13, 's', 500)}
      ${tt(236, 122, 'acceleration', 15, 's', 800, BR)}${tt(236, 141, 'always to the center', 13, 's', 500)}`);
  },

  loopride: () => svg(300, 160, 'A roller coaster train with passengers upside down at the top of a loop', `
    ${ground(4, 296, 148)}<path d="M4 138H128C236 138 226 22 160 22S84 138 190 138H296" fill="none" stroke="${F}" stroke-width="9"/><path d="M4 138H128C236 138 226 22 160 22S84 138 190 138H296" fill="none" stroke="${RD}" stroke-width="4"/>
    ${[[-26, -14], [2, 0], [30, 14]].map(([d, r]) => `<g transform="translate(${158 + d} ${28 + Math.abs(d - 2) * .22}) rotate(${r})">${rect(-12, 0, 24, 14, YE, 4, 2.6)}<circle cx="0" cy="21" r="6.500" fill="${SK}" stroke="${F}" stroke-width="2.2"/>${path('M-5 24l-6 10M5 24l6 10', 'none', 3)}</g>`).join('')}${tt(44, 70, '?', 30, 'm', 800, BR)}`),

  centri4: () => {
    const b = (x, g, a, c) => pill(x, 4, 104, 134, I) + `<g transform="translate(${x + 52} 58)">${g}</g>` + tt(x + 52, 116, a, 13, 'm', 700) + tt(x + 52, 131, c, 12, 'm', 500);
    return svg(440, 172, 'Four cases of centripetal force: the tension of a string, the friction on a car in a curve, gravity plus normal force at the top of a loop, and gravity on the Moon', `
      ${b(2, `<circle r="34" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="4 4"/>${dot(0, 0, 3)}<path d="M0 0L30-16" stroke="${F}" stroke-width="2"/>${circ(30, -16, 7, YE, 2.2)}${arr(30, -16, 8, -4, C, 3.4)}`, 'string', 'tension')}
      ${b(113, `<path d="M-34 34A60 60 0 0 1 34-30" fill="none" stroke="${GR}" stroke-width="22"/><path d="M-34 34A60 60 0 0 1 34-30" fill="none" stroke="${W}" stroke-width="2" stroke-dasharray="6 5"/><g transform="rotate(-48 -14 -8)">${rect(-26, -15, 24, 13, RD, 3, 2.2)}</g>${arr(-14, -8, 12, 20, C, 3.4)}`, 'flat curve', 'friction')}
      ${b(224, `<path d="M-34 32A34 34 0 1 1 34 32" fill="none" stroke="${F}" stroke-width="4"/>${rect(-9, -31, 18, 11, YE, 3, 2.2)}${arr(-5, -18, -5, 4, C, 3)}${arr(5, -18, 5, 14, C, 3)}`, 'top of a loop', 'gravity + normal')}
      ${b(335, `${earth(0, 6, 14)}<circle cy="6" r="38" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="4 4"/>${circ(-32, -14, 6, W, 2.2)}${arr(-32, -14, -14, -3, C, 3)}`, 'the Moon', 'gravity')}
      ${tt(220, 162, 'The arrow is always the net force toward the center.', 13.5, 'm', 700)}`);
  },

  friendspull: () => svg(300, 160, 'Two friends stand side by side; a dotted line with a question mark joins them', `
    ${ground(30, 270, 148)}${fig(84, 148, 1.1, { shirt: RD })}${fig(216, 148, 1.1, { shirt: BL })}${dash(112, 84, 188, 84, C, 3.4)}${tt(150, 66, '?', 32, 'm', 800, BR)}${tt(150, 112, 'gravity', 14, 'm', 700)}`),

  invsq: () => svg(440, 176, 'Two masses pull each other with equal forces; at distance r the force is F, at 2r it is one fourth, and at 3r it is one ninth', `
    ${[[36, 110, 40, 4, 'r', 'F'], [92, 220, 15, 3.2, '2r', 'F ÷ 4'], [148, 330, 9, 1.8, '3r', 'F ÷ 9']].map(([y, d, a, w, l, f]) => circ(24, y, 12, C, 2.8) + circ(24 + d, y, 12, C, 2.8) + arr(37, y, 37 + a, y, F, w) + arr(11 + d, y, 11 + d - a, y, F, w) + dim(24, y - 20, 24 + d, y - 20, GR) + tt(24 + d / 2, y - 25, l, 14, 'm', 700) + tt(438, y + 5, f, 16, 'e', 800, BR)).join('')}`),

  astrofloat: () => svg(300, 160, 'An astronaut floats inside a space station next to a floating cup and a window with the Earth outside', `
    <rect x="4" y="4" width="292" height="152" rx="16" fill="${SS}" stroke="${F}" stroke-width="3.6"/>${circ(236, 62, 40, D, 4)}<clipPath id="ven404"><circle cx="236" cy="62" r="38"/></clipPath><g clip-path="url(#ven404)">${earth(250, 112, 50)}${star(214, 40)}${star(238, 34)}${star(258, 46)}</g>
    ${[24, 48, 72].map(x => rect(x, 14, 18, 14, YE, 2, 2)).join('')}<path d="M14 142H286" stroke="${GR}" stroke-width="6"/>
    <g transform="rotate(68 108 92)">${fig(108, 142, .98, { la: [[-18, -70], [-28, -84]], ra: [[18, -66], [30, -58]], ll: [[-10, -26], [-20, -8]], lr: [[12, -28], [10, -8]], shirt: BL })}</g>${rect(168, 116, 18, 20, W, 3, 2.6)}${path('M186 120q8 0 8 6t-8 6', 'none', 2.4)}`),

  cannon: () => svg(440, 182, 'Newton’s cannon: a slow ball falls near the mountain, a faster one falls farther, and one fast enough keeps falling around the Earth without landing', `
    ${earth(108, 104, 54)}${path('M96 54L108 30L120 54Z', GR, 2.6)}<circle cx="108" cy="104" r="76" fill="none" stroke="${C}" stroke-width="4"/><path d="M110 28Q140 32 146 66" fill="none" stroke="${F}" stroke-width="2.6" stroke-dasharray="5 4"/><path d="M110 28Q176 40 160 118" fill="none" stroke="${F}" stroke-width="2.6" stroke-dasharray="5 4"/>${circ(184, 104, 6, YE, 2.2)}${arr(184, 104, 150, 104, F, 3.4)}
    ${tt(216, 34, 'slow: it lands', 13.5, 's', 600)}${tt(216, 58, 'faster: it lands farther', 13.5, 's', 600)}${tt(216, 86, 'about 8 km/s: it keeps', 13.5, 's', 800, BR)}${tt(216, 103, 'falling, but never lands', 13.5, 's', 800, BR)}
    ${pill(212, 118, 222, 54, I)}${tt(323, 140, 'g on the ground: 9.8 m/s²', 13, 'm', 600)}${tt(323, 160, 'g at 400 km up: 8.7 m/s²', 13, 'm', 600)}`),

  dishroof: () => svg(300, 164, 'A satellite dish on a roof points at a satellite in the night sky', `
    <rect x="0" y="0" width="300" height="164" fill="${D}"/>${[[24, 26], [70, 52], [120, 20], [160, 66], [276, 30], [262, 88], [40, 84]].map(([x, y]) => star(x, y)).join('')}
    <g transform="translate(222 38) rotate(24)">${rect(-10, -12, 20, 24, YE, 2, 2.4, I)}${rect(-44, -8, 30, 16, BL, 1, 2, I)}${rect(14, -8, 30, 16, BL, 1, 2, I)}</g>
    ${path('M0 164V128L64 96L160 144V164Z', RD, 3, I)}${rect(18, 130, 24, 34, CR, 0, 2.4)}<path d="M84 108V84" stroke="${I}" stroke-width="5"/><g transform="translate(86 76) rotate(-32)">${path('M-4-26A34 34 0 0 0-4 26Z', W, 3, F)}<path d="M-8 0H20" stroke="${I}" stroke-width="3"/>${circ(22, 0, 4, YE, 1.6)}</g>${dash(116, 60, 196, 44, YE, 2.6)}`),

  orbits3: () => svg(440, 184, 'Three orbits around the Earth: the space station is close and fast, GPS satellites are farther and slower, and TV satellites are the farthest and slowest', `
    ${earth(100, 92, 15)}${[[24, F], [54, F], [86, C]].map(([r, c]) => `<circle cx="100" cy="92" r="${r}" fill="none" stroke="${c}" stroke-width="2.6"/>`).join('')}${circ(124, 92, 5, W, 2.2)}${circ(138, 54, 5.500, W, 2.2)}${circ(161, 31, 6.500, YE, 2.4)}
    ${tt(214, 22, 'orbit', 12.5, 's', 700)}${tt(342, 22, 'speed', 12.5, 'm', 700)}${tt(406, 22, 'one lap', 12.5, 'm', 700)}<path d="M212 30H436" stroke="${F}" stroke-width="2"/>
    ${[[54, 'Space Station', '400 km up', '7.7 km/s', '92 min'], [104, 'GPS', '20,200 km up', '3.9 km/s', '12 h'], [154, 'TV satellite', '35,800 km up', '3.1 km/s', '24 h']].map(([y, a, b, v, t], i) => tt(210, y, a, 13.5, 's', 800, i === 2 ? BR : F) + tt(210, y + 17, b, 12.5, 's', 500) + tt(342, y + 7, v, 13.5, 'm', 700) + tt(406, y + 7, t, 14, 'm', 700)).join('')}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-04.01 ===================== */
{
  code: `PHYS-04.01`, titleEs: `En el carrusel, ¿qué caballo va más rápido?`,
  hook: {
    q: `On a merry-go-round, which horse goes faster: an inside one or an outside one?`, isNew: true, context: `Everyday`, art: `carousel`,
    intro: `You and your cousin choose two horses in the same row. You start together, you finish every lap together, and you never pass each other. So who's going faster?`,
    notice: `Hold a pencil at its middle and spin it. Which parts look blurrier?`,
    wonder: `Write one question you have about things that go around.`,
    predictQ: `The faster horse is…`,
    options: [`the outside one`, `the inside one`, `neither: they take the same time`],
    leads: `Uniform circular motion`
  },
  notes: {
    subtitle: `Going around at a steady speed`,
    idea: `In a circle at a steady speed, the direction of the velocity keeps changing. So there's an acceleration, toward the center.`,
    diagram: { art: `circvec`, mh: 200 },
    law: { title: `Circular motion`, html: LAW(`v = ${fr(`2πr`, `T`)}`) + LAW(`a<sub>c</sub> = ${fr(`v²`, `r`)}`) + sm(`<b>T</b> is the period: the time for one lap (s).<br><b>f</b> is the frequency: laps per second (Hz). f = 1 ÷ T`) },
    words: [[`uniform`, `at a constant speed`], [`period, T`, `time for one lap`], [`centripetal`, `toward the center`], [`tangent`, `touches the circle at one point`]],
    example: {
      q: `A horse is 5.0 m from the center of a merry-go-round. One lap takes 20. s. Find its speed and its acceleration.`,
      steps: [`Asked for: v and a<sub>c</sub>.`, `r = 5.0 m; T = 20. s.`, `v = 2πr ÷ T; then a<sub>c</sub> = v² ÷ r`, `v = 2π × 5.0 ÷ 20. = 1.57 m/s; a = 1.57² ÷ 5.0`, `<b>1.6 m/s; 0.49 m/s², toward the center</b>`, `(m/s)² ÷ m = m/s². OK.`, `It's 20 times less than g: a very gentle ride.`]
    },
    watch: `Constant speed isn't constant velocity: here there <b>is</b> acceleration. <span class="tag c">E02</span> Square v before you divide by r. <span class="tag c">E03</span> The period is seconds per lap, not laps per second. <span class="tag c">E05</span>`,
    say: [`The acceleration points…`, `With a bigger radius and the same period, the speed…`]
  },
  practice: {
    subtitle: `Around and around`,
    p1: { q: `On a swing ride, a chair moves in a circle with a radius of 8.0 m at 6.0 m/s.`, fill: `a<sub>c</sub> = ___² ÷ ___<br>a<sub>c</sub> = ___ m/s²<br>T = 2π × ___ ÷ ___<br>T = ___ s` },
    p2: { q: `A bike wheel with a radius of 0.30 m turns 5.0 times per second. How fast does a point on its edge move?`, hint: `how long does one turn take?` },
    p3: { q: `Three horses on the same merry-go-round. One lap takes 20. s.`, table: { head: [`Horse`, `r (m)`, hw(`v (m/s)`, 180), hw(`a<sub>c</sub> (m/s²)`, 180)], rows: [[`inside`, `3.0`, ``, ``], [`middle`, `5.0`, ``, ``], [`outside`, `7.0`, ``, ``]] }, parts: [] },
    transfer: { title: `the spin cycle`, q: `The drum of a washing machine has a radius of 0.25 m and many small holes. In the spin cycle, it turns 20. times per second.`, cols: [[`Speed`, `Of the clothes on the edge`], [`Acceleration`, `How many times g?`], [`The water`, `Why does it leave through the holes?`]] }
  },
  exit: {
    q1: { q: `A car goes around a circular track at a constant 20 m/s. Its acceleration is…`, opts: [`zero`, `away from the center`, `forward`, `toward the center`], inline: true, because: true },
    q2: { q: `Same circle, twice the speed. The centripetal acceleration is…`, opts: [`the same`, `twice as big`, `half as big`, `4 times as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula rapidez y aceleración centrípeta en un movimiento circular uniforme y describe sus direcciones.`,
    antes: [`Repasar velocidad como vector (PHYS-01.02) y aceleración (PHYS-01.03).`, `Tener un lápiz o una tapa para hacer girar.`, `Repasar circunferencia = 2πr.`],
    demo: `Gira un lápiz por el centro frente a la cámara. Pregunta qué punto recorre más distancia en una vuelta.`,
    errores: [[`«Dan la vuelta juntos, van igual de rápido.»`, `"Which one travels more meters per lap?"`], [`«Rapidez constante, aceleración cero.»`, `"Is the direction of the velocity changing?"`], [`«La aceleración va hacia delante.»`, `"Subtract two velocity arrows. Where does the change point?"`]],
    A: `Marcar con flechas v y a en cuatro puntos de un círculo antes de calcular.`,
    B: `Comparar cómo cambia la aceleración con r si se mantiene v o si se mantiene T.`,
    codes: [[`E02`, `creer que a = 0 si la rapidez es constante`], [`E03`, `no elevar v al cuadrado`], [`E05`, `confundir periodo con frecuencia`]]
  },
  key: {
    hook: `<b>A</b>. Both take the same time for one lap, but the outside horse travels a bigger circle. More distance in the same time means more speed.`,
    p1: `6.0² ÷ 8.0 = 4.5; 8.0 ÷ 6.0; 8.4 s.`,
    p2: `T = 1 ÷ 5.0 = 0.20 s; v = 2π × 0.30 ÷ 0.20 = 9.4 m/s.`,
    p3: `Inside: 0.94 m/s, 0.30 m/s². Middle: 1.6 m/s, 0.49 m/s². Outside: 2.2 m/s, 0.69 m/s². With the same period, both grow with r.`,
    transfer: `Speed: T = 0.050 s; v = 2π × 0.25 ÷ 0.050 = 31 m/s. Acceleration: 31.4² ÷ 0.25 = 3,900 m/s², about 400 times g. The water: the drum pushes the clothes toward the center, but nothing pushes the water at the holes, so it keeps going straight and gets out.`,
    x1: `<b>D</b>: the direction of the velocity changes all the time.`,
    x2: `<b>D</b>: a<sub>c</sub> depends on v².`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-04.02 ===================== */
{
  code: `PHYS-04.02`, titleEs: `¿Por qué no te caes de la montaña rusa en un loop?`,
  hook: {
    q: `Why don't you fall out of a roller coaster during a loop?`, isNew: true, context: `Fun`, art: `loopride`,
    intro: `You're upside down, 60 feet above the ground. Your hair, your phone and your stomach should all be falling. Yet you feel pressed into your seat, not hanging from the belt.`,
    notice: `Watch a video of a loop. Where does the train go fastest? And slowest?`,
    wonder: `Write one question you have about rides that turn or spin.`,
    predictQ: `At the top of the loop, what keeps you in your seat?`,
    options: [`A force that throws you outward`, `The air, which presses you in`, `The track turns you faster than you would fall`],
    leads: `Centripetal force`
  },
  notes: {
    subtitle: `Which force turns it?`,
    idea: `Centripetal force isn't a new force. It's the net force toward the center, made by forces you already know.`,
    diagram: { art: `centri4` },
    law: { title: `Newton's second law in a circle`, html: LAW(`ΣF<sub>toward the center</sub> = ${fr(`mv²`, `r`)}`, 15.5) + sm(`<b>Top of a loop:</b> mg + N = mv² ÷ r<br>Slowest safe speed (N = 0): v = √(gr)`) + sm(`<b>Flat curve:</b> friction = mv² ÷ r<br>Fastest safe speed: v = √(μ<sub>s</sub>gr)`) },
    words: [[`centripetal force`, `net force toward the center`], [`tangent`, `the way it goes if you let go`], [`loop`, `a vertical circle`], [`inertia`, `why it "wants" to go straight`]],
    example: {
      q: `A 500. kg roller coaster car goes over the top of a loop at 14 m/s. The radius is 10. m. How hard does the track push it?`,
      steps: [`Asked for: normal force at the top.`, `m = 500. kg; v = 14 m/s; r = 10. m.`, `At the top, both forces point down: mg + N = mv² ÷ r`, `mv² ÷ r = 9,800 N; mg = 4,900 N; N = 9,800 − 4,900`, `<b>4,900 N, downward</b>`, `N isn't negative, so the car stays on the track. OK.`, `The slowest speed would be √(9.8 × 10.) = 9.9 m/s.`]
    },
    watch: `Don't draw an extra arrow called "centripetal force": it's the sum of the real ones. <span class="tag c">E06</span> There's no outward force on you. Your body tries to go straight, and the seat turns it. <span class="tag c">E02</span>`,
    say: [`The force toward the center is the…`, `If that force disappeared, it would…`]
  },
  practice: {
    subtitle: `Name it, then calculate it`,
    p1: { q: `A 0.20 kg ball on a string moves in a horizontal circle with a radius of 0.50 m, at 3.0 m/s.`, fill: `The ___ of the string pulls it in<br>F = ___ × ___² ÷ ___<br>F = ___ N` },
    p2: { q: `A 1,200 kg car takes a flat curve with a radius of 50. m at 15 m/s. Which force turns the car? How big is it?`, hint: `what is touching the car?` },
    p3: { q: `Find the force and imagine that it disappears.`, table: { head: [`Situation`, hw(`Which force points to the center?`, 230), hw(`What if it disappeared?`, 230)], rows: [[`The Moon goes around the Earth`, ``, ``], [`A car turns on a flat road`, ``, ``], [`Clothes spin in a dryer drum`, ``, ``]] }, parts: [] },
    transfer: { title: `the speed limit on a curve`, q: `A flat curve has a radius of 60. m. The fastest safe speed is v = √(μ<sub>s</sub>gr). On a dry road, μ<sub>s</sub> = 1.0. On ice, μ<sub>s</sub> = 0.10.`, cols: [[`Dry road`, `Speed in m/s`], [`Ice`, `Speed in m/s`], [`A truck`, `Does its mass change the limit?`]] }
  },
  exit: {
    q1: { q: `A ball on a string moves in a circle, and the string breaks. The ball…`, opts: [`goes in a straight line, tangent to the circle`, `flies straight away from the center`, `keeps moving in a circle`, `falls toward the center`], because: true },
    q2: { q: `In a free-body diagram, the centripetal force is…`, opts: [`one more arrow, inward`, `always the weight`, `the sum of the forces toward the center`, `an arrow that points outward`] }
  },
  guide: {
    objetivo: `El alumno identifica qué fuerza produce la fuerza centrípeta en cada caso y resuelve problemas de movimiento circular.`,
    antes: [`Repasar diagramas de cuerpo libre (PHYS-03.02) y a = v²/r (PHYS-04.01).`, `Buscar un video corto de un loop visto desde el tren.`, `Repasar fricción estática (PHYS-03.07).`],
    demo: `Muestra el video del loop. Pregunta hacia dónde empuja el asiento cuando están de cabeza.`,
    errores: [[`«Una fuerza te empuja hacia afuera.»`, `"Which object makes that force?"`], [`«La fuerza centrípeta es una flecha más.»`, `"Is it the string, the road or gravity?"`], [`«Si se rompe la cuerda, sale hacia afuera.»`, `"Which way was it moving at that moment?"`]],
    A: `Primero nombrar la fuerza en cada dibujo; calcular solo casos con una fuerza.`,
    B: `Parte alta y baja de un círculo vertical, y curvas peraltadas en forma conceptual.`,
    codes: [[`E06`, `agregar la centrípeta como fuerza extra`], [`E02`, `creer en una fuerza hacia afuera`], [`E03`, `errores al despejar v o r`]]
  },
  key: {
    hook: `<b>C</b>. At the top, you're moving fast, and your body would go straight. Gravity and the track pull and push you down into a curve. If the train is fast enough, it curves more sharply than a falling path, so the seat still has to push you. The belt is there in case it slows down.`,
    p1: `tension; 0.20 × 3.0² ÷ 0.50; 3.6 N.`,
    p2: `Static friction between the tires and the road: 1,200 × 15² ÷ 50. = 5,400 N.`,
    p3: `Moon: gravity; it would go off in a straight line. Car: friction; it would slide straight ahead. Clothes: the normal force of the drum; they'd go straight, along the tangent.`,
    transfer: `Dry road: √(1.0 × 9.8 × 60.) = 24 m/s (54 mph). Ice: √(0.10 × 9.8 × 60.) = 7.7 m/s (17 mph). A truck: no, the mass cancels, because a heavier truck also has more friction. (In real life, a tall truck can tip over sooner.)`,
    x1: `<b>A</b>: with no force, it keeps the velocity it had.`,
    x2: `<b>C</b>: it's a net force, not a new one.`,
    note: `El temario marca este hook como del banco, pero no está en la tabla 2.8.3. En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-04.03 ===================== */
{
  code: `PHYS-04.03`, titleEs: `¿Tú y tu mejor amigo se atraen por gravedad?`,
  hook: {
    q: `Do you and your best friend pull on each other with gravity?`, isNew: true, context: `Everyday`, art: `friendspull`,
    intro: `The Earth pulls on you, that's clear. The Moon pulls on the oceans. But you and your friend, just standing there, talking about nothing? Is there a pull between you two?`,
    notice: `Put two books close together on a table. Do they move toward each other?`,
    wonder: `Write one question you have about gravity.`,
    predictQ: `Is there gravity between two people?`,
    options: [`Yes, but the pull is tiny`, `No: only planets and stars have gravity`, `Only if they're touching`],
    leads: `Universal gravitation`
  },
  notes: {
    subtitle: `Every mass pulls every mass`,
    idea: `Any two masses attract each other. The force grows with both masses, and it drops with the square of the distance.`,
    diagram: { art: `invsq` },
    law: { title: `Newton's law of gravitation`, html: LAW(`F = G ${fr(`m₁m₂`, `r²`)}`) + sm(`G = 6.67 × 10⁻¹¹ N·m²/kg²<br><b>r</b> goes from center to center.`) + tab([`If you change…`, `F becomes`], [[`one mass × 2`, `2 times as big`], [`distance × 2`, `4 times as small`], [`distance × 3`, `9 times as small`]]) },
    words: [[`attract`, `pull toward each other`], [`inverse square`, `depends on 1 ÷ r²`], [`G`, `the same all over the universe`], [`center to center`, `not from the surface`]],
    example: {
      q: `Two friends, 60. kg each, stand 1.0 m apart. How strong is the gravity between them?`,
      steps: [`Asked for: F, in N.`, `m₁ = m₂ = 60. kg; r = 1.0 m; G = 6.67 × 10⁻¹¹.`, `F = Gm₁m₂ ÷ r²`, `6.67 × 10⁻¹¹ × 60. × 60. ÷ 1.0²`, `<b>2.4 × 10⁻⁷ N</b>`, `Very small, because G is very small. OK.`, `A mosquito weighs about 100 times more than that.`]
    },
    watch: `Square the distance: twice as far is 4 times weaker, not 2. <span class="tag c">E03</span> Both objects feel the <b>same</b> force, even if one is huge. <span class="tag c">E02</span> Add the Earth's radius to the height. <span class="tag c">E05</span>`,
    say: [`If the distance is ___ times as big, the force…`, `The two forces are equal because…`]
  },
  practice: {
    subtitle: `Masses and distances`,
    p1: { q: `At a distance r from a planet, a probe is pulled with 900. N. How strong is the pull at 3r?`, fill: `3² = ___<br>F = 900. ÷ ___<br>F = ___ N` },
    p2: { q: `Find the force between the Earth (5.97 × 10²⁴ kg) and the Moon (7.35 × 10²² kg). They're 3.84 × 10⁸ m apart.`, hint: `square the distance, and its power of ten too.` },
    p3: { q: `The weight of a space probe at different distances from the center of the Earth (R is the Earth's radius):`, table: { head: [`Distance`, `Weight (N)`], rows: [[`1R (ground)`, `3,600`], [`2R`, `900`], [`3R`, `400`], [`4R`, `225`]] }, parts: [`a) What happens to the weight when the distance doubles?`, `b) Predict the weight at 6R.`] },
    transfer: { title: `the Sun or the Moon?`, q: `Which one pulls harder on the Earth? The Sun has 27 million times the mass of the Moon, but it's 390 times farther away.`, cols: [[`Effect of the mass`, `How many times stronger?`], [`Effect of the distance`, `How many times weaker?`], [`Both together`, `Who wins, and by how much?`]] }
  },
  exit: {
    q1: { q: `The distance between two masses doubles. The force between them is…`, opts: [`half as big`, `one fourth as big`, `twice as big`, `4 times as big`], inline: true, because: true },
    q2: { q: `The Earth pulls the Moon with a force F. The Moon pulls the Earth with…`, opts: [`the same force F`, `a much smaller force`, `a bigger force`, `no force`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa la ley de la gravitación universal y razona con proporciones cómo cambia la fuerza con las masas y la distancia.`,
    antes: [`Repasar notación científica en la calculadora (MATH-01).`, `Repasar tercera ley de Newton (PHYS-03.05).`, `Repasar relación inversa (PHYS-00.04).`],
    demo: `Pregunta por qué dos libros sobre la mesa no se juntan si se atraen.`,
    errores: [[`«Solo los planetas tienen gravedad.»`, `"What is a planet made of?"`], [`«La Tierra jala más fuerte a la Luna.»`, `"What does the third law say?"`], [`«Al doble de distancia, la mitad de fuerza.»`, `"What is r² if r doubles?"`]],
    A: `Solo razonamiento proporcional con números enteros, sin G.`,
    B: `Hallar el punto entre la Tierra y la Luna donde las dos atracciones son iguales.`,
    codes: [[`E03`, `no elevar r al cuadrado`], [`E02`, `creer que la masa mayor jala más`], [`E05`, `usar la altura en lugar de la distancia al centro`]]
  },
  key: {
    hook: `<b>A</b>. All masses attract each other. But G is so small that you notice it only if at least one of the masses is huge, like a planet. Between two people, friction with the floor is millions of times stronger.`,
    p1: `9; 9; 100. N.`,
    p2: `6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 7.35 × 10²² ÷ (3.84 × 10⁸)² = 1.98 × 10²⁰ N.`,
    p3: `a) It becomes one fourth: 3,600 → 900, and 900 → 225. b) 3,600 ÷ 36 = 100 N.`,
    transfer: `Mass: 27 million times stronger. Distance: 390² = about 152,000 times weaker. Both: 27,000,000 ÷ 152,000 = about 180. The Sun pulls the Earth about 180 times harder than the Moon does.`,
    x1: `<b>B</b>: 1 ÷ 2² = 1/4.`,
    x2: `<b>A</b>: it's a third-law pair.`,
    note: `En este transfer se califica un punto por columna correcta y uno por elevar la distancia al cuadrado. Si el alumno pregunta por las mareas: dependen de la diferencia de atracción entre los dos lados de la Tierra, y ahí gana la Luna.`
  }
},

/* ===================== PHYS-04.04 ===================== */
{
  code: `PHYS-04.04`, titleEs: `¿Por qué flotan los astronautas?`,
  hook: {
    q: `Why do astronauts float?`, isNew: false, context: `Space`, art: `astrofloat`,
    intro: `On the International Space Station, people sleep on the walls and their cups drift away. The station is about 250 miles up. That's about as far as the drive from Dallas to Houston.`,
    notice: `Watch a short video from the Space Station. Write two things that would be impossible at home.`,
    wonder: `Write one question you have about living in space.`,
    predictQ: `Why do they float?`,
    options: [`There's no gravity up there`, `There's no air to press them down`, `They're falling together with their station`],
    leads: `Gravitational field and weight in orbit`
  },
  notes: {
    subtitle: `How strong is g?`,
    idea: `At the Space Station, gravity is almost as strong as here. Astronauts float because they and their station fall together.`,
    diagram: { art: `cannon`, mh: 200 },
    law: { title: `Gravitational field`, html: LAW(`g = ${fr(`GM`, `r²`)}`) + sm(`M is the mass of the planet. r goes to its center.`) + tab([`Place`, `g (m/s²)`, `Place`, `g (m/s²)`], [[`Moon`, `1.6`, `Earth`, `9.8`], [`Mars`, `3.7`, `Jupiter`, `24.8`]]) },
    words: [[`field, g`, `force per kilogram, N/kg`], [`weightless`, `nothing pushes back on you`], [`free fall`, `only gravity acts`], [`orbit`, `falling around a planet`]],
    example: {
      q: `The Space Station is 4.0 × 10⁵ m above the ground. What is g up there? The Earth: M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m.`,
      steps: [`Asked for: g, in m/s².`, `r = 6.37 × 10⁶ + 0.40 × 10⁶ = 6.77 × 10⁶ m`, `g = GM ÷ r²`, `6.67 × 10⁻¹¹ × 5.97 × 10²⁴ ÷ (6.77 × 10⁶)²`, `<b>8.7 m/s²</b>`, `A bit less than 9.8, because it's a bit farther. OK.`, `That's 89% of g on the ground: far from zero.`]
    },
    watch: `"Weightless" doesn't mean "without gravity". <span class="tag c">E02</span> Your <b>mass</b> is the same everywhere; your <b>weight</b> changes with g. <span class="tag c">E02</span> r is the radius <b>plus</b> the height. <span class="tag c">E06</span>`,
    say: [`In orbit, gravity is ___, but they float because…`, `On ___, I'd weigh…`]
  },
  practice: {
    subtitle: `Your weight on other worlds`,
    p1: { q: `Mars has a mass of 6.42 × 10²³ kg and a radius of 3.39 × 10⁶ m. Find g on its surface.`, fill: `GM = 6.67 × 10⁻¹¹ × ___<br>r² = (___)²<br>g = ___ m/s²` },
    p2: { q: `An astronaut has a mass of 70. kg on Earth. What are her mass and her weight on the Moon?`, hint: `only one of them changes.` },
    p3: { q: `A 50.0 kg student visits three worlds. Use g from your notes.`, table: { head: [`World`, hw(`Mass (kg)`, 160), hw(`Weight (N)`, 160), hw(`Compared with Earth`, 180)], rows: [[`Earth`, ``, ``, ``], [`Mars`, ``, ``, ``], [`Jupiter`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `floating in a plane`, q: `To train astronauts, a plane flies up and then follows the same curve as a thrown ball. For about 20 seconds, everybody inside floats. They never leave the Earth's atmosphere. Why do they float?` }
  },
  exit: {
    q1: { q: `An astronaut in orbit seems weightless because…`, opts: [`there's no gravity in space`, `the space suit blocks gravity`, `the ship is too far from the Earth`, `the astronaut and the ship fall together`], because: true },
    q2: { q: `A planet has the Earth's radius and twice its mass. On its surface, g is…`, opts: [`4.9 m/s²`, `9.8 m/s²`, `20. m/s²`, `39 m/s²`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula g y el peso en otros planetas y en órbita, y explica la aparente ingravidez como caída libre.`,
    antes: [`Repasar gravitación (PHYS-04.03) y peso aparente (PHYS-03.06).`, `Tener un video corto de la Estación Espacial.`, `Tener un vaso de papel con dos agujeros abajo, si se quiere hacer la demostración sobre el fregadero.`],
    demo: `Un vaso con agua y agujeros gotea. Si se suelta sobre el fregadero, deja de gotear mientras cae.`,
    errores: [[`«En el espacio no hay gravedad.»`, `"Then what keeps the Moon near us?"`], [`«Flotan porque no hay aire.»`, `"Is there air inside the station?"`], [`«En la Luna tengo menos masa.»`, `"Did you lose any matter on the trip?"`]],
    A: `Tabla de pesos con g conocida, y dos columnas: qué cambia y qué no.`,
    B: `Comparar g de planetas con razones de masa y radio, sin calculadora.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-04.03 en la misma hora.`,
    codes: [[`E02`, `creer que en órbita no hay gravedad`], [`E06`, `olvidar sumar el radio del planeta`], [`E03`, `errores con potencias de diez`]]
  },
  key: {
    hook: `<b>C</b>. At 250 miles up, gravity is still 89% as strong as on the ground. But the station moves sideways so fast that it falls around the Earth without hitting it. Everything inside falls at the same rate, so nothing presses on the floor.`,
    p1: `6.42 × 10²³; 3.39 × 10⁶; 3.7 m/s².`,
    p2: `Mass: 70. kg, the same. Weight: 70. × 1.6 = 110 N (112). On Earth, it was 690 N.`,
    p3: `Earth: 50.0 kg, 490 N, 1. Mars: 50.0 kg, 185 N (190), 0.38. Jupiter: 50.0 kg, 1,240 N, 2.5. The mass is always the same.`,
    transfer: `Claim: they float because they're in free fall with the plane. Evidence: the plane follows the same path as a thrown ball, and gravity up there is almost 9.8 m/s². Reasoning: if the plane and the people fall with the same acceleration, the floor doesn't push on them. With no normal force, they feel weightless.`,
    x1: `<b>D</b>: gravity is there, and it makes them fall together.`,
    x2: `<b>C</b>: g depends directly on M: 2 × 9.8 = 20. m/s² (19.6).`,
    note: `Júpiter no tiene superficie sólida; su g se da en la parte alta de las nubes.`
  }
},

/* ===================== PHYS-04.05 ===================== */
{
  code: `PHYS-04.05`, titleEs: `La antena de TV no se mueve: ¿cómo sigue al satélite?`,
  hook: {
    q: `A satellite TV dish never moves. How does it always point at its satellite?`, isNew: true, context: `Technology`, art: `dishroof`,
    intro: `Satellites move at thousands of miles per hour. But the dish on the roof was bolted down years ago, and nobody has touched it since. And you never miss your show.`,
    notice: `Look at the satellite dishes on your street. Do they all point the same way?`,
    wonder: `Write one question you have about satellites.`,
    predictQ: `How is that possible?`,
    options: [`The satellite goes around as fast as the Earth turns`, `The satellite stands still in space`, `The dish catches any satellite that passes`],
    leads: `Orbits and Kepler's laws`
  },
  notes: {
    subtitle: `Orbits`,
    idea: `Gravity is the centripetal force of an orbit. The farther the satellite, the slower it moves and the longer it takes.`,
    diagram: { art: `orbits3`, mh: 200 },
    law: { title: `Speed and Kepler's laws`, html: LAW(`v = √(GM ÷ r)`) + sm(`<b>1.</b> Orbits are ellipses, with the Sun at one focus.<br><b>2.</b> Planets move faster when they're closer to the Sun.<br><b>3.</b> T² is proportional to r³.`) + sm(`Around the Sun, in years and AU: <b>T² = r³</b>`) },
    words: [[`ellipse`, `a stretched circle`], [`AU`, `distance from the Earth to the Sun`], [`geostationary`, `stays above one place`], [`period, T`, `time for one orbit`]],
    example: {
      q: `Find the speed of the Space Station. r = 6.77 × 10⁶ m, and for the Earth, GM = 3.98 × 10¹⁴ m³/s².`,
      steps: [`Asked for: orbital speed.`, `r = 6.77 × 10⁶ m, from the center of the Earth.`, `Gravity is the centripetal force, so v = √(GM ÷ r).`, `√(3.98 × 10¹⁴ ÷ 6.77 × 10⁶) = √(5.88 × 10⁷)`, `<b>7,670 m/s</b>`, `The mass of the station isn't needed. OK.`, `That's 17,000 mph: around the Earth in about 92 minutes.`]
    },
    watch: `Farther means <b>slower</b>, not faster. <span class="tag c">E02</span> It's T² and r³: don't swap the powers. <span class="tag c">E06</span> T² = r³ works only in years and AU, around the Sun. <span class="tag c">E04</span>`,
    say: [`It moves faster because it's…`, `T squared equals…`]
  },
  practice: {
    subtitle: `Orbits and periods`,
    p1: { q: `An asteroid orbits the Sun at an average distance of 4.0 AU. How long is its year?`, fill: `T² = (___)³ = ___<br>T = √___<br>T = ___ years` },
    p2: { q: `A TV satellite is 4.22 × 10⁷ m from the center of the Earth. Find its speed. GM = 3.98 × 10¹⁴ m³/s².`, hint: `it's farther than the Space Station. Should it be faster or slower?` },
    p3: { q: `Real data from the solar system:`, table: { head: [`Planet`, `r (AU)`, `T (years)`], rows: [[`Earth`, `1.00`, `1.00`], [`Mars`, `1.52`, `1.88`], [`Jupiter`, `5.20`, `11.9`], [`Saturn`, `9.58`, `29.5`]] }, parts: [`a) Find T² and r³ for Mars and Jupiter. Does the third law work?`, `b) Ceres is 2.77 AU from the Sun. How long is its year?`] },
    transfer: { title: `the comet that comes back`, q: `Halley's comet comes near the Sun about every 75 years. The last time was in 1986. Its orbit is a very long ellipse.`, cols: [[`Average distance`, `In AU, from T² = r³`], [`Its speed`, `Where is it fastest? Why?`], [`Next visit`, `Around which year? How old will you be?`]] }
  },
  exit: {
    q1: { q: `Compared with a satellite in a low orbit, one in a high orbit…`, opts: [`moves faster`, `moves at the same speed`, `moves more slowly and takes longer`, `doesn't move`], because: true },
    q2: { q: `A comet moves fastest when it's…`, opts: [`closest to the Sun`, `farthest from the Sun`, `halfway`, `always the same speed`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la rapidez orbital y aplica las leyes de Kepler a satélites, planetas y cometas.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar fuerza centrípeta (PHYS-04.02) y gravitación (PHYS-04.03).`, `Repasar raíces y cubos en la calculadora.`],
    demo: `Muestra el dibujo. Pregunta cuánto tarda la Tierra en dar una vuelta y qué tendría que hacer el satélite.`,
    errores: [[`«El satélite está quieto.»`, `"What would gravity do to it if it stopped?"`], [`«Más lejos, más rápido.»`, `"Look at the table. Who takes longer?"`], [`«Los satélites pesados van más lento.»`, `"What happens to its mass in the equation?"`]],
    A: `Leer la tabla de órbitas y usar T² = r³ con números exactos (1, 4 y 9 AU).`,
    B: `Deducir v = √(GM/r) y la tercera ley a partir de la fuerza centrípeta.`,
    codes: [[`E02`, `creer que más lejos es más rápido`], [`E06`, `intercambiar cuadrado y cubo`], [`E04`, `mezclar AU con metros`]]
  },
  key: {
    hook: `<b>A</b>. At 35,800 km above the equator, one orbit takes 24 hours, the same time the Earth takes to turn. So the satellite always stays above the same place, and the dish never has to move.`,
    p1: `4.0, 64; 64; 8.0 years.`,
    p2: `√(3.98 × 10¹⁴ ÷ 4.22 × 10⁷) = 3,070 m/s, slower than the Space Station.`,
    p3: `a) Mars: 3.53 and 3.51. Jupiter: 142 and 141. Yes: they're almost equal. b) T² = 2.77³ = 21.3; T = 4.61 years.`,
    transfer: `Average distance: T² = 5,625, so r = 17.8 AU. Its speed: it's fastest near the Sun, where gravity is stronger (Kepler's second law). Next visit: 1986 + 75 = 2061. The age depends on the student.`,
    x1: `<b>C</b>: v = √(GM ÷ r) gets smaller, and the orbit is longer.`,
    x2: `<b>A</b>: that's Kepler's second law.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
}
);
}
